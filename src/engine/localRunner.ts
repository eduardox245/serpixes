import { ExecutionResult, HiddenTest, LanguageId } from '../types/game';

interface RunPayload {
  language: LanguageId;
  code: string;
  setupSql?: string;
  tests?: HiddenTest[];
}

function runJsFallback(code: string, tests: HiddenTest[] = []): ExecutionResult {
  const logs: string[] = [];
  const fakeConsole = {
    log: (...args: unknown[]) =>
      logs.push(
        args
          .map((a) => (typeof a === 'string' ? a : JSON.stringify(a)))
          .join(' ')
      ),
    warn: (...args: unknown[]) => logs.push(args.map(String).join(' ')),
    error: (...args: unknown[]) => logs.push(args.map(String).join(' ')),
  };

  try {
    // Capture declared top-level identifiers for tests by evaluating in an isolated function scope
    const runner = new Function(
      'console',
      'tests',
      `
      "use strict";
      ${code}
      return tests.map((t) => {
        try {
          const passed = (function() {
            ${''}
            return eval("(function() { " + t.assertion + " })()");
          })();
          if (passed === false) {
            return { id: t.id, name: t.name, passed: false, hidden: !!t.hidden, feedback: t.failMessage || "El resultado no coincide con lo esperado." };
          }
          return { id: t.id, name: t.name, passed: true, hidden: !!t.hidden, feedback: t.passMessage || "Prueba superada" };
        } catch (err) {
          return { id: t.id, name: t.name, passed: false, hidden: !!t.hidden, feedback: err.message || t.failMessage || "Revisa tu código." };
        }
      });
      `
    );

    const testResults = runner(fakeConsole, tests);
    const allPassed = tests.length === 0 ? true : testResults.every((r: { passed: boolean }) => r.passed);
    return {
      ok: true,
      stdout: logs.join('\n'),
      stderr: '',
      allPassed,
      testResults,
    };
  } catch (err) {
    const e = err as Error;
    return {
      ok: false,
      stdout: logs.join('\n'),
      stderr: `${e.name}: ${e.message}`,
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
}

function runHtmlFallback(code: string, tests: HiddenTest[] = []): ExecutionResult {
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
          ? t.passMessage || 'Estructura y estilos verificados'
          : t.failMessage || 'Revisa los elementos HTML o reglas CSS solicitadas.',
      };
    } catch (err) {
      return {
        id: t.id,
        name: t.name,
        passed: false,
        hidden: Boolean(t.hidden),
        feedback: (err as Error).message || t.failMessage || 'Error evaluando HTML/CSS.',
      };
    }
  });

  const allPassed = tests.length === 0 ? true : testResults.every((r) => r.passed);
  return {
    ok: true,
    stdout: allPassed
      ? 'Vista previa actualizada. Todas las verificaciones pasaron.'
      : 'Vista previa actualizada. Revisa las pruebas pendientes.',
    stderr: '',
    allPassed,
    testResults,
  };
}

export async function executeCode(payload: RunPayload): Promise<ExecutionResult> {
  if (window.neonbyte?.runCode) {
    return window.neonbyte.runCode(payload);
  }

  if (payload.language === 'javascript' || payload.language === 'logic') {
    return runJsFallback(payload.code, payload.tests);
  }

  if (payload.language === 'html') {
    return runHtmlFallback(payload.code, payload.tests);
  }

  return {
    ok: false,
    stdout: '',
    stderr: 'Inicia la aplicación de escritorio (npm start) para ejecutar Python y SQLite localmente.',
    allPassed: false,
    testResults: (payload.tests || []).map((t) => ({
      id: t.id,
      name: t.name,
      passed: false,
      hidden: Boolean(t.hidden),
      feedback: 'Requiere ejecución desde la ventana de escritorio.',
    })),
  };
}
