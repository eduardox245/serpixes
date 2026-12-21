import { translateRuntimeError } from './errorTranslator';
import { checkAndTranspileTypeScript } from './tsTypeChecker';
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

function runJsInIsolationSync(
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

  const formatArg = (arg: unknown): string => {
    if (typeof arg === 'string') return arg;
    try {
      return JSON.stringify(arg);
    } catch {
      return String(arg);
    }
  };

  const sandboxConsole = {
    log: (...args: unknown[]) => append(`${args.map(formatArg).join(' ')}\n`),
    info: (...args: unknown[]) => append(`${args.map(formatArg).join(' ')}\n`),
    warn: (...args: unknown[]) => append(`${args.map(formatArg).join(' ')}\n`),
    error: (...args: unknown[]) => append(`${args.map(formatArg).join(' ')}\n`),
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
    const message =
      err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    return { ok: false, stdout: output.trimEnd(), stderr: message, truncated };
  }
}

export class TsCodeRunner implements CodeRunner {
  readonly id = 'ts-compiler-worker';
  readonly languages = ['typescript'] as const;
  private status: RunnerStatus = 'idle';
  private worker: Worker | null = null;
  private nextRequestId = 1;

  getStatus(): RunnerStatus {
    return this.status;
  }

  private ensureWorker(): Worker {
    if (!this.worker) {
      this.worker = new Worker(
        new URL('./workers/ts.worker.ts', import.meta.url),
        { type: 'module' }
      );
    }
    return this.worker;
  }

  private resetWorker(): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }

  async run(request: CodeRunRequest): Promise<CodeRunResult> {
    const started = performance.now();
    // Give the first cold compiler load a generous timeout so mobile WebViews never false-timeout
    const baseTimeout = request.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const timeoutMs =
      this.status === 'idle' ? Math.max(baseTimeout, 10000) : baseTimeout;
    const maxOutputChars = request.maxOutputChars ?? DEFAULT_MAX_OUTPUT_CHARS;

    if (this.status === 'idle') {
      this.status = 'loading';
      request.onStatusChange?.('loading', 'Preparando el editor...');
    }

    // Headless / Vitest fallback (uses the exact same real TypeScript compiler)
    if (typeof Worker === 'undefined') {
      const check = await checkAndTranspileTypeScript(request.code);
      this.status = 'ready';
      request.onStatusChange?.('ready');

      if (!check.ok) {
        return {
          ok: false,
          stdout: '',
          stderr: check.rawError,
          friendlyError: check.friendlyError,
          durationMs: Math.round(performance.now() - started),
          timedOut: false,
          truncated: false,
        };
      }

      const exec = runJsInIsolationSync(check.jsCode, maxOutputChars);
      const testResults = evaluateTests(request.code, exec.stdout, request.tests);
      const allTestsPassed = testResults ? testResults.every((t) => t.passed) : true;

      return {
        ok: exec.ok && allTestsPassed,
        stdout: exec.stdout,
        stderr: exec.stderr,
        friendlyError: exec.stderr ? translateRuntimeError(exec.stderr) : undefined,
        durationMs: Math.round(performance.now() - started),
        timedOut: false,
        truncated: exec.truncated,
        testResults,
      };
    }

    const worker = this.ensureWorker();
    const requestId = this.nextRequestId++;

    return new Promise<CodeRunResult>((resolve) => {
      const cleanup = () => {
        window.clearTimeout(timer);
        worker.removeEventListener('message', onMessage);
        worker.removeEventListener('error', onError);
      };

      const timer = window.setTimeout(() => {
        cleanup();
        this.resetWorker();
        this.status = 'idle';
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

      const onMessage = (
        e: MessageEvent<{
          id: number;
          ok: boolean;
          stdout: string;
          stderr: string;
          friendlyError?: string;
          truncated: boolean;
          isTypeError?: boolean;
        }>
      ) => {
        if (e.data.id !== requestId) return;
        cleanup();
        this.status = 'ready';
        request.onStatusChange?.('ready');

        const { ok, stdout, stderr, friendlyError, truncated, isTypeError } =
          e.data;
        if (isTypeError) {
          resolve({
            ok: false,
            stdout: '',
            stderr,
            friendlyError,
            durationMs: Math.round(performance.now() - started),
            timedOut: false,
            truncated: false,
          });
          return;
        }

        const testResults = evaluateTests(request.code, stdout, request.tests);
        const allTestsPassed = testResults
          ? testResults.every((t) => t.passed)
          : true;

        resolve({
          ok: ok && allTestsPassed,
          stdout,
          stderr,
          friendlyError:
            friendlyError ?? (stderr ? translateRuntimeError(stderr) : undefined),
          durationMs: Math.round(performance.now() - started),
          timedOut: false,
          truncated,
          testResults,
        });
      };

      const onError = (err: ErrorEvent) => {
        cleanup();
        this.resetWorker();
        this.status = 'error';
        const msg = err.message || 'TypeScript worker error';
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

      worker.addEventListener('message', onMessage);
      worker.addEventListener('error', onError);
      worker.postMessage({ id: requestId, code: request.code, maxOutputChars });
    });
  }
}
