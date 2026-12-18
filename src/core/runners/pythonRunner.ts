import { simulateBasicOutput } from '@/features/exercises/validator';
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

function evaluatePythonTests(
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

export class PyodidePythonRunner implements CodeRunner {
  readonly id = 'pyodide-worker';
  readonly languages = ['python'] as const;
  private status: RunnerStatus = 'idle';
  private worker: Worker | null = null;
  private pyodideAvailable: boolean | null = null;
  private readonly indexURL = './pyodide/';

  getStatus(): RunnerStatus {
    return this.status;
  }

  private async hasLocalPyodideBundle(): Promise<boolean> {
    if (this.pyodideAvailable !== null) return this.pyodideAvailable;
    if (typeof Worker === 'undefined' || typeof fetch === 'undefined') {
      this.pyodideAvailable = false;
      return false;
    }
    try {
      const res = await fetch(`${this.indexURL}pyodide.js`, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') ?? '';
      this.pyodideAvailable = res.ok && !contentType.includes('text/html');
    } catch {
      this.pyodideAvailable = false;
    }
    return this.pyodideAvailable;
  }

  private runFallback(request: CodeRunRequest, started: number): CodeRunResult {
    const maxOutputChars = request.maxOutputChars ?? DEFAULT_MAX_OUTPUT_CHARS;
    const rawOut = simulateBasicOutput(request.code);
    const truncated = rawOut.length > maxOutputChars;
    const stdout = truncated ? rawOut.slice(0, maxOutputChars) : rawOut;
    const testResults = evaluatePythonTests(request.code, stdout, request.tests);
    const allTestsPassed = testResults ? testResults.every((t) => t.passed) : true;

    return {
      ok: allTestsPassed,
      stdout,
      stderr: '',
      durationMs: Math.round(performance.now() - started),
      timedOut: false,
      truncated,
      testResults,
    };
  }

  async run(request: CodeRunRequest): Promise<CodeRunResult> {
    const started = performance.now();
    const timeoutMs = request.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const maxOutputChars = request.maxOutputChars ?? DEFAULT_MAX_OUTPUT_CHARS;

    const canUsePyodide = await this.hasLocalPyodideBundle();
    if (!canUsePyodide) {
      this.status = 'ready';
      return this.runFallback(request, started);
    }

    if (!this.worker) {
      this.status = 'loading';
      request.onStatusChange?.('loading', 'Preparando entorno de Python (WebAssembly)...');
      this.worker = new Worker(new URL('./workers/pyodide.worker.ts', import.meta.url));
    }

    const activeWorker = this.worker;

    return new Promise<CodeRunResult>((resolve) => {
      const effectiveTimeout = this.status === 'loading' ? Math.max(timeoutMs, 15000) : timeoutMs;

      const timer = window.setTimeout(() => {
        activeWorker.terminate();
        this.worker = null;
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
      }, effectiveTimeout);

      activeWorker.onmessage = (
        e: MessageEvent<
          | { type: 'status'; status: RunnerStatus }
          | { type: 'result'; ok: boolean; stdout: string; stderr: string; truncated: boolean }
        >
      ) => {
        if (e.data.type === 'status') {
          this.status = e.data.status;
          request.onStatusChange?.(
            e.data.status,
            e.data.status === 'loading'
              ? 'Preparando entorno de Python...'
              : 'Entorno de Python listo.'
          );
          return;
        }

        window.clearTimeout(timer);
        this.status = 'ready';
        const { ok, stdout, stderr, truncated } = e.data;
        const testResults = evaluatePythonTests(request.code, stdout, request.tests);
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

      activeWorker.onerror = () => {
        window.clearTimeout(timer);
        activeWorker.terminate();
        this.worker = null;
        this.pyodideAvailable = false;
        this.status = 'ready';
        resolve(this.runFallback(request, started));
      };

      const resolvedIndexURL =
        typeof window !== 'undefined'
          ? new URL(this.indexURL, window.location.href).href
          : this.indexURL;

      activeWorker.postMessage({
        code: request.code,
        maxOutputChars,
        indexURL: resolvedIndexURL,
      });
    });
  }
}
