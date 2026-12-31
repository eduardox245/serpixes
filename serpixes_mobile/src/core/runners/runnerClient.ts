export type RunnerLanguage = 'javascript' | 'typescript' | 'python' | 'sql' | 'html' | 'css';

export interface CodeRunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  friendlyError?: string;
  durationMs: number;
  timedOut: boolean;
  truncated: boolean;
  htmlPreview?: string;
}

export interface MockHttpResult {
  status: number;
  statusText: string;
  body: unknown;
  durationMs: number;
  timedOut?: boolean;
}

export interface MockNoSqlResult {
  ok: boolean;
  data?: unknown;
  rawJson?: string;
  friendlyMessage?: string;
  error?: string;
  friendlyError?: string;
}

export interface MockExpressResult {
  ok: boolean;
  responses: Array<{ status: number; body: unknown }>;
  logs: string[];
  durationMs: number;
  friendlyMessage?: string;
  friendlyError?: string;
}

export type BridgeCommand =
  | { id: string; kind: 'ping' }
  | {
      id: string;
      kind: 'code';
      request: {
        language: RunnerLanguage;
        code: string;
        timeoutMs?: number;
        sqlSeed?: string;
      };
    }
  | {
      id: string;
      kind: 'http';
      request: {
        method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
        path: string;
        body?: unknown;
        headers?: Record<string, string>;
      };
      reset?: boolean;
    }
  | { id: string; kind: 'nosql'; query: string; reset?: boolean }
  | {
      id: string;
      kind: 'express';
      code: string;
      requests: Array<{
        method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
        path: string;
        body?: unknown;
        headers?: Record<string, string>;
      }>;
      timeoutMs?: number;
    };

type PendingRequest = {
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
  timer: ReturnType<typeof setTimeout>;
};

class OfflineRunnerClient {
  private dispatchFn: ((json: string) => void) | null = null;
  private restartFn: (() => void) | null = null;
  private isBridgeReady = false;
  private readyWaiters: Array<() => void> = [];
  private pending = new Map<string, PendingRequest>();
  private seq = 1;

  attach(dispatch: (json: string) => void, restart: () => void): void {
    this.dispatchFn = dispatch;
    this.restartFn = restart;
  }

  markReady(): void {
    this.isBridgeReady = true;
    const waiters = this.readyWaiters.splice(0);
    waiters.forEach((fn) => fn());
  }

  markNotReady(): void {
    this.isBridgeReady = false;
  }

  handleMessage(raw: string): void {
    let msg: { type?: string; id?: string; ok?: boolean; result?: unknown; error?: string };
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }

    if (msg.type === 'bridge-ready') {
      this.markReady();
      return;
    }

    if (!msg.id) return;
    const entry = this.pending.get(msg.id);
    if (!entry) return;
    clearTimeout(entry.timer);
    this.pending.delete(msg.id);

    if (msg.ok) {
      entry.resolve(msg.result);
    } else {
      entry.reject(new Error(msg.error ?? 'Error desconocido en el motor offline.'));
    }
  }

  private async waitUntilReady(maxWaitMs = 15000): Promise<void> {
    if (this.isBridgeReady && this.dispatchFn) return;
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error('El motor offline tardó demasiado en iniciar.'));
      }, maxWaitMs);
      this.readyWaiters.push(() => {
        clearTimeout(timer);
        resolve();
      });
    });
  }

  private async send<T>(cmd: BridgeCommand, hardTimeoutMs: number): Promise<T> {
    await this.waitUntilReady();
    if (!this.dispatchFn) {
      throw new Error('El WebView oculto no está montado.');
    }

    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(cmd.id);
        this.isBridgeReady = false;
        this.restartFn?.();
        reject(new Error('TIMEOUT'));
      }, hardTimeoutMs);

      this.pending.set(cmd.id, {
        resolve: resolve as (v: unknown) => void,
        reject,
        timer,
      });

      this.dispatchFn!(JSON.stringify(cmd));
    });
  }

  async runCode(
    language: RunnerLanguage,
    code: string,
    options?: { timeoutMs?: number; sqlSeed?: string }
  ): Promise<CodeRunResult> {
    const id = `code-${this.seq++}`;
    const timeoutMs = options?.timeoutMs ?? (language === 'python' ? 25000 : 5000);
    const started = Date.now();
    try {
      return await this.send<CodeRunResult>(
        {
          id,
          kind: 'code',
          request: {
            language,
            code,
            timeoutMs,
            sqlSeed: options?.sqlSeed,
          },
        },
        timeoutMs + 2500
      );
    } catch (err) {
      if (err instanceof Error && err.message === 'TIMEOUT') {
        return {
          ok: false,
          stdout: '',
          stderr: 'Execution timed out',
          friendlyError: 'Tu código tardó demasiado y se detuvo por seguridad.',
          durationMs: Date.now() - started,
          timedOut: true,
          truncated: false,
        };
      }
      throw err;
    }
  }

  async runHttp(
    request: {
      method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
      path: string;
      body?: unknown;
      headers?: Record<string, string>;
    },
    reset = false
  ): Promise<MockHttpResult> {
    const id = `http-${this.seq++}`;
    return this.send<MockHttpResult>({ id, kind: 'http', request, reset }, 6000);
  }

  async runNoSql(query: string, reset = false): Promise<MockNoSqlResult> {
    const id = `nosql-${this.seq++}`;
    return this.send<MockNoSqlResult>({ id, kind: 'nosql', query, reset }, 6000);
  }

  async runExpress(
    code: string,
    requests: Array<{
      method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
      path: string;
      body?: unknown;
      headers?: Record<string, string>;
    }>,
    timeoutMs = 2500
  ): Promise<MockExpressResult> {
    const id = `express-${this.seq++}`;
    return this.send<MockExpressResult>(
      { id, kind: 'express', code, requests, timeoutMs },
      timeoutMs + 2500
    );
  }
}

export const offlineRunnerClient = new OfflineRunnerClient();
