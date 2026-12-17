import { transform } from 'sucrase';
import { translateRuntimeError } from './errorTranslator';
import {
  DEFAULT_MAX_OUTPUT_CHARS,
  DEFAULT_TIMEOUT_MS,
  type CodeRunner,
  type CodeRunRequest,
  type CodeRunResult,
  type RunnerStatus,
  type RunnerTestOutcome,
  type RunnerTestSpec,
} from './types';

function evaluateTests(
  code: string,
  stdout: string,
  tests?: RunnerTestSpec[]
): RunnerTestOutcome[] | undefined {
  if (!tests || tests.length === 0) return undefined;
  const normStdout = stdout.replace(/\r\n/g, '\n').trim();
  const normCode = code.replace(/\s+/g, ' ');

  return tests.map((t) => {
    let passed = true;
    let detail: string | undefined;

    if (t.expectedStdout !== undefined) {
      const expected = t.expectedStdout.replace(/\r\n/g, '\n').trim();
      passed = normStdout === expected || normStdout.includes(expected);
      if (!passed) {
        detail = t.hidden
          ? 'La salida no coincide con el caso de prueba oculto.'
          : `Se esperaba "${expected}", pero se obtuvo "${normStdout || '(vacío)'}".`;
      }
    } else if (t.assertionCode) {
      passed = normCode.includes(t.assertionCode.trim());
      if (!passed && !t.hidden) {
        detail = `Asegúrate de incluir \`${t.assertionCode.trim()}\`.`;
      }
    }

    return {
      id: t.id,
      description: t.description,
      hidden: Boolean(t.hidden),
      passed,
      detail,
    };
  });
}

function runSynchronouslyInIsolation(
  jsCode: string,
  maxOutputChars: number
): { ok: boolean; stdout: string; stderr: string; truncated: boolean } {
  let output = '';
  let truncated = false;

  const append = (chunk: string) => {
    if (truncated) return;
    if (output.length + chunk.length > maxOutputChars) {
      output += chunk.slice(0, Math.max(0, maxOutputChars - output.length));
      truncated = true;
    } else {
      output += chunk;
    }
  };

  const sandboxConsole = {
    log: (...args: unknown[]) =>
      append(`${args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ')}\n`),
    info: (...args: unknown[]) =>
      append(`${args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ')}\n`),
    warn: (...args: unknown[]) =>
      append(`${args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ')}\n`),
    error: (...args: unknown[]) =>
      append(`${args.map((a) => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ')}\n`),
  };

  try {
    const fn = new Function(
      'console',
      'fetch',
      'XMLHttpRequest',
      'WebSocket',
      'EventSource',
      'window',
      'document',
      'globalThis',
      `"use strict";\n${jsCode}`
    );
    fn(
      sandboxConsole,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined
    );
    return { ok: true, stdout: output.trimEnd(), stderr: '', truncated };
  } catch (err) {
    const message = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    return { ok: false, stdout: output.trimEnd(), stderr: message, truncated };
  }
}

export class JsTsCodeRunner implements CodeRunner {
  readonly id = 'js-ts-worker';
  readonly languages = ['javascript', 'typescript'] as const;
  private status: RunnerStatus = 'ready';

  getStatus(): RunnerStatus {
    return this.status;
  }

  async run(request: CodeRunRequest): Promise<CodeRunResult> {
    const started = performance.now();
    const timeoutMs = request.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const maxOutputChars = request.maxOutputChars ?? DEFAULT_MAX_OUTPUT_CHARS;

    let jsCode = request.code;
    if (request.language === 'typescript') {
      try {
        jsCode = transform(request.code, { transforms: ['typescript'] }).code;
      } catch (err) {
        const raw = err instanceof Error ? err.message : String(err);
        return {
          ok: false,
          stdout: '',
          stderr: raw,
          friendlyError: translateRuntimeError(`SyntaxError: ${raw}`),
          durationMs: Math.round(performance.now() - started),
          timedOut: false,
          truncated: false,
        };
      }
    }

    // Use Web Worker in browser/Electron/Capacitor; fallback in headless jsdom
    if (typeof Worker === 'undefined') {
      const syncRes = runSynchronouslyInIsolation(jsCode, maxOutputChars);
      const testResults = evaluateTests(request.code, syncRes.stdout, request.tests);
      const allTestsPassed = testResults ? testResults.every((t) => t.passed) : true;
      return {
        ok: syncRes.ok && allTestsPassed,
        stdout: syncRes.stdout,
        stderr: syncRes.stderr,
        friendlyError: syncRes.stderr ? translateRuntimeError(syncRes.stderr) : undefined,
        durationMs: Math.round(performance.now() - started),
        timedOut: false,
        truncated: syncRes.truncated,
        testResults,
      };
    }

    return new Promise<CodeRunResult>((resolve) => {
      const worker = new Worker(new URL('./workers/js.worker.ts', import.meta.url), {
        type: 'module',
      });

      const timer = window.setTimeout(() => {
        worker.terminate();
        resolve({
          ok: false,
          stdout: '',
          stderr: 'Execution timed out',
          friendlyError: translateRuntimeError('Execution timed out'),
          durationMs: timeoutMs,
          timedOut: true,
          truncated: false,
        });
      }, timeoutMs);

      worker.onmessage = (
        e: MessageEvent<{ ok: boolean; stdout: string; stderr: string; truncated: boolean }>
      ) => {
        window.clearTimeout(timer);
        worker.terminate();
        const { ok, stdout, stderr, truncated } = e.data;
        const testResults = evaluateTests(request.code, stdout, request.tests);
        const allTestsPassed = testResults ? testResults.every((t) => t.passed) : true;

        resolve({
          ok: ok && allTestsPassed,
          stdout,
          stderr,
          friendlyError: stderr ? translateRuntimeError(stderr) : undefined,
          durationMs: Math.round(performance.now() - started),
          timedOut: false,
          truncated,
          testResults,
        });
      };

      worker.onerror = (err) => {
        window.clearTimeout(timer);
        worker.terminate();
        const msg = err.message || 'Worker runtime error';
        resolve({
          ok: false,
          stdout: '',
          stderr: msg,
          friendlyError: translateRuntimeError(msg),
          durationMs: Math.round(performance.now() - started),
          timedOut: false,
          truncated: false,
        });
      };

      worker.postMessage({ code: jsCode, maxOutputChars });
    });
  }
}
