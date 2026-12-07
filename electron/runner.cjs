const { spawn } = require('child_process');
const vm = require('vm');
const fs = require('fs');
const os = require('os');
const path = require('path');

let cachedPythonCmd = null;

function resolvePythonCmd() {
  if (cachedPythonCmd) return Promise.resolve(cachedPythonCmd);
  const candidates = process.platform === 'win32' ? ['python', 'py', 'python3'] : ['python3', 'python'];
  return new Promise((resolve) => {
    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) {
        resolve(null);
        return;
      }
      const cmd = candidates[idx++];
      const p = spawn(cmd, ['--version'], { windowsHide: true });
      p.on('error', () => tryNext());
      p.on('close', (code) => {
        if (code === 0) {
          cachedPythonCmd = cmd;
          resolve(cmd);
        } else {
          tryNext();
        }
      });
    };
    tryNext();
  });
}

function runPythonProcess(scriptSource, timeoutMs = 4500) {
  return new Promise(async (resolve) => {
    const pyCmd = await resolvePythonCmd();
    if (!pyCmd) {
      resolve({
        ok: false,
        stdout: '',
        stderr: 'Python 3 no fue detectado en el sistema. Instala Python 3 para ejecutar retos de Python.',
        exitCode: -1,
      });
      return;
    }

    const tmpFile = path.join(os.tmpdir(), `neonbyte_${Date.now()}_${Math.random().toString(36).slice(2)}.py`);
    try {
      fs.writeFileSync(tmpFile, scriptSource, 'utf8');
    } catch (err) {
      resolve({ ok: false, stdout: '', stderr: String(err), exitCode: -1 });
      return;
    }

    const args = pyCmd === 'py' ? ['-3', '-I', tmpFile] : ['-I', tmpFile];
    const child = spawn(pyCmd, args, {
      windowsHide: true,
      env: { ...process.env, PYTHONIOENCODING: 'utf-8', PYTHONUTF8: '1' },
    });

    let stdout = '';
    let stderr = '';
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      try {
        child.kill('SIGKILL');
      } catch {}
    }, timeoutMs);

    child.stdout.on('data', (d) => {
      stdout += d.toString('utf8');
      if (stdout.length > 64000) stdout = stdout.slice(0, 64000) + '\n...[salida truncada]';
    });

    child.stderr.on('data', (d) => {
      stderr += d.toString('utf8');
      if (stderr.length > 32000) stderr = stderr.slice(0, 32000);
    });

    child.on('error', (err) => {
      clearTimeout(timer);
      try { fs.unlinkSync(tmpFile); } catch {}
      resolve({ ok: false, stdout, stderr: String(err), exitCode: -1 });
    });

    child.on('close', (code) => {
      clearTimeout(timer);
      try { fs.unlinkSync(tmpFile); } catch {}
      if (timedOut) {
        resolve({
          ok: false,
          stdout,
          stderr: 'Tiempo límite excedido (4.5s). Revisa si tienes un bucle infinito.',
          exitCode: -1,
        });
      } else {
        resolve({ ok: code === 0, stdout, stderr, exitCode: code ?? 0 });
      }
    });
  });
}

async function executePython({ code, tests = [] }) {
  // First run user's own code so we capture their stdout & syntax/runtime errors cleanly
  const userRun = await runPythonProcess(code);
  if (!userRun.ok) {
    return {
      ok: false,
      stdout: userRun.stdout,
      stderr: userRun.stderr,
      allPassed: false,
      testResults: tests.map((t) => ({
        id: t.id,
        name: t.name,
        passed: false,
        hidden: Boolean(t.hidden),
        feedback: 'Corrige el error de ejecución antes de validar las pruebas.',
      })),
    };
  }

  if (!tests.length) {
    return {
      ok: true,
      stdout: userRun.stdout,
      stderr: userRun.stderr,
      allPassed: true,
      testResults: [],
    };
  }

  // Run all unit tests in a single isolated Python harness
  const serializedTests = JSON.stringify(tests);
  const harness = `
import json, sys, io, traceback
from contextlib import redirect_stdout

__nb_user_code = ${JSON.stringify(code)}
__nb_user_stdout = ${JSON.stringify(userRun.stdout)}
__nb_tests = json.loads(${JSON.stringify(serializedTests)})
__nb_results = []

__nb_env = {}
try:
    with redirect_stdout(io.StringIO()):
        exec(compile(__nb_user_code, "<coderunner>", "exec"), __nb_env, __nb_env)
except Exception as e:
    for t in __nb_tests:
        __nb_results.append({
            "id": t["id"],
            "name": t["name"],
            "passed": False,
            "hidden": bool(t.get("hidden", False)),
            "feedback": f"Error cargando código: {type(e).__name__}: {e}"
        })
    print("__NEONBYTE_RESULTS__" + json.dumps(__nb_results, ensure_ascii=False))
    sys.exit(0)

__nb_env["__stdout__"] = __nb_user_stdout
__nb_env["__code__"] = __nb_user_code

for t in __nb_tests:
    try:
        local_ctx = dict(__nb_env)
        exec(t["assertion"], local_ctx, local_ctx)
        __nb_results.append({
            "id": t["id"],
            "name": t["name"],
            "passed": True,
            "hidden": bool(t.get("hidden", False)),
            "feedback": t.get("passMessage", "Prueba superada")
        })
    except AssertionError as ae:
        msg = str(ae).strip() or t.get("failMessage", "El resultado no coincide con lo esperado.")
        __nb_results.append({
            "id": t["id"],
            "name": t["name"],
            "passed": False,
            "hidden": bool(t.get("hidden", False)),
            "feedback": msg
        })
    except Exception as e:
        __nb_results.append({
            "id": t["id"],
            "name": t["name"],
            "passed": False,
            "hidden": bool(t.get("hidden", False)),
            "feedback": f"{t.get('failMessage', 'Error en prueba')} ({type(e).__name__}: {e})"
        })

print("__NEONBYTE_RESULTS__" + json.dumps(__nb_results, ensure_ascii=False))
`;

  const harnessRun = await runPythonProcess(harness, 5500);
  const marker = '__NEONBYTE_RESULTS__';
  const markerIdx = harnessRun.stdout.lastIndexOf(marker);

  if (markerIdx === -1) {
    return {
      ok: false,
      stdout: userRun.stdout,
      stderr: harnessRun.stderr || 'No se pudieron evaluar las pruebas unitarias.',
      allPassed: false,
      testResults: [],
    };
  }

  try {
    const testResults = JSON.parse(harnessRun.stdout.slice(markerIdx + marker.length).trim());
    const allPassed = testResults.length > 0 && testResults.every((r) => r.passed);
    return {
      ok: true,
      stdout: userRun.stdout,
      stderr: userRun.stderr,
      allPassed,
      testResults,
    };
  } catch (err) {
    return {
      ok: false,
      stdout: userRun.stdout,
      stderr: 'Error interpretando resultados de pruebas: ' + String(err),
      allPassed: false,
      testResults: [],
    };
  }
}

function executeJavaScript({ code, tests = [] }) {
  const logs = [];
  const formatVal = (v) => {
    if (typeof v === 'string') return v;
    try {
      return JSON.stringify(v);
    } catch {
      return String(v);
    }
  };

  const sandbox = {
    console: {
      log: (...args) => logs.push(args.map(formatVal).join(' ')),
      warn: (...args) => logs.push('[WARN] ' + args.map(formatVal).join(' ')),
      error: (...args) => logs.push('[ERR] ' + args.map(formatVal).join(' ')),
    },
    Math,
    Date,
    JSON,
    Array,
    Object,
    String,
    Number,
    Boolean,
    Map,
    Set,
    RegExp,
    Error,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
  };

  const context = vm.createContext(sandbox);
  try {
    const script = new vm.Script(code, { filename: 'coderunner.js' });
    script.runInContext(context, { timeout: 2500 });
  } catch (err) {
    return {
      ok: false,
      stdout: logs.join('\n'),
      stderr: `${err.name}: ${err.message}`,
      allPassed: false,
      testResults: tests.map((t) => ({
        id: t.id,
        name: t.name,
        passed: false,
        hidden: Boolean(t.hidden),
        feedback: 'Corrige el error de sintaxis o ejecución primero.',
      })),
    };
  }

  const stdout = logs.join('\n');
  sandbox.__stdout__ = stdout;
  sandbox.__code__ = code;

  const testResults = tests.map((t) => {
    try {
      const check = new vm.Script(`(function() {\n${t.assertion}\n})()`, { filename: `test_${t.id}.js` });
      const res = check.runInContext(context, { timeout: 1500 });
      if (res === false) {
        return {
          id: t.id,
          name: t.name,
          passed: false,
          hidden: Boolean(t.hidden),
          feedback: t.failMessage || 'El resultado no cumple la condición esperada.',
        };
      }
      return {
        id: t.id,
        name: t.name,
        passed: true,
        hidden: Boolean(t.hidden),
        feedback: t.passMessage || 'Prueba superada',
      };
    } catch (err) {
      return {
        id: t.id,
        name: t.name,
        passed: false,
        hidden: Boolean(t.hidden),
        feedback: err.message || t.failMessage || 'Error en la verificación.',
      };
    }
  });

  const allPassed = tests.length === 0 ? true : testResults.every((r) => r.passed);
  return { ok: true, stdout, stderr: '', allPassed, testResults };
}

function executeHtmlCss({ code, tests = [] }) {
  // Structural, CSS & semantic validator running offline in Node vm
  const normalized = code.replace(/\s+/g, ' ');
  const testResults = tests.map((t) => {
    try {
      const fn = new Function('code', 'normalized', t.assertion);
      const passed = Boolean(fn(code, normalized));
      return {
        id: t.id,
        name: t.name,
        passed,
        hidden: Boolean(t.hidden),
        feedback: passed
          ? (t.passMessage || 'Estructura y estilos verificados')
          : (t.failMessage || 'Revisa los elementos HTML o reglas CSS solicitadas.'),
      };
    } catch (err) {
      return {
        id: t.id,
        name: t.name,
        passed: false,
        hidden: Boolean(t.hidden),
        feedback: err.message || t.failMessage || 'Error evaluando HTML/CSS.',
      };
    }
  });

  const allPassed = tests.length === 0 ? true : testResults.every((r) => r.passed);
  return {
    ok: true,
    stdout: allPassed
      ? 'Renderizado HTML5/CSS3 actualizado en vista previa en vivo.'
      : 'Vista previa actualizada. Revisa las pruebas pendientes.',
    stderr: '',
    allPassed,
    testResults,
  };
}

let sqlJsPromise = null;
async function getSqlJs() {
  if (!sqlJsPromise) {
    const initSqlJs = require('sql.js');
    sqlJsPromise = initSqlJs();
  }
  return sqlJsPromise;
}

async function executeSql({ code, setupSql = '', tests = [] }) {
  try {
    const SQL = await getSqlJs();
    const db = new SQL.Database();
    if (setupSql) {
      db.run(setupSql);
    }
    const execResults = db.exec(code);
    const formatted = execResults
      .map((r) => {
        const header = r.columns.join(' | ');
        const sep = r.columns.map(() => '---').join(' | ');
        const rows = r.values.map((row) => row.join(' | ')).join('\n');
        return `${header}\n${sep}\n${rows}`;
      })
      .join('\n\n');

    const testResults = tests.map((t) => {
      try {
        const fn = new Function('results', 'code', t.assertion);
        const passed = Boolean(fn(execResults, code));
        return {
          id: t.id,
          name: t.name,
          passed,
          hidden: Boolean(t.hidden),
          feedback: passed ? (t.passMessage || 'Consulta SQL correcta') : (t.failMessage || 'Resultado SQL inesperado.'),
        };
      } catch (err) {
        return {
          id: t.id,
          name: t.name,
          passed: false,
          hidden: Boolean(t.hidden),
          feedback: err.message || t.failMessage || 'Error evaluando consulta SQL.',
        };
      }
    });

    db.close();
    const allPassed = tests.length === 0 ? true : testResults.every((r) => r.passed);
    return {
      ok: true,
      stdout: formatted || '(Consulta ejecutada sin filas de retorno)',
      stderr: '',
      allPassed,
      testResults,
    };
  } catch (err) {
    return {
      ok: false,
      stdout: '',
      stderr: `SQLite Error: ${err.message}`,
      allPassed: false,
      testResults: tests.map((t) => ({
        id: t.id,
        name: t.name,
        passed: false,
        hidden: Boolean(t.hidden),
        feedback: 'Corrige la sintaxis SQL primero.',
      })),
    };
  }
}

async function runCodePayload(payload) {
  const { language } = payload;
  if (language === 'python') return executePython(payload);
  if (language === 'javascript' || language === 'logic') return executeJavaScript(payload);
  if (language === 'html') return executeHtmlCss(payload);
  if (language === 'sql') return executeSql(payload);
  return {
    ok: false,
    stdout: '',
    stderr: `Lenguaje no soportado: ${language}`,
    allPassed: false,
    testResults: [],
  };
}

module.exports = { runCodePayload, resolvePythonCmd };
