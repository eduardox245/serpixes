import { runMockExpressCode } from './mockExpressEngine';
import type {
  MockExpressRequest,
  MockExpressRunResult,
} from './mockExpressTypes';

export type {
  ExpressHttpMethod,
  MockExpressRequest,
  MockExpressResponse,
  MockExpressRunResult,
} from './mockExpressTypes';

const DEFAULT_TIMEOUT_MS = 1500;

/**
 * Offline Express simulator runner.
 * Uses a dedicated Web Worker with a hard timeout in browsers/WebView to guard
 * against infinite loops, and falls back to the in-process engine in Node/Vitest.
 */
export class MockExpressRunner {
  private worker: Worker | null = null;
  private reqId = 1;
  private pending = new Map<
    number,
    {
      resolve: (res: MockExpressRunResult) => void;
      timer: ReturnType<typeof setTimeout>;
    }
  >();

  private canUseWorker(): boolean {
    return typeof Worker !== 'undefined' && typeof window !== 'undefined';
  }

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;
    this.worker = new Worker(
      new URL('./workers/mockExpress.worker.ts', import.meta.url),
      { type: 'module' }
    );
    this.worker.onmessage = (
      ev: MessageEvent<{ id: number; result: MockExpressRunResult }>
    ) => {
      const entry = this.pending.get(ev.data.id);
      if (!entry) return;
      clearTimeout(entry.timer);
      this.pending.delete(ev.data.id);
      entry.resolve(ev.data.result);
    };
    this.worker.onerror = () => {
      this.rejectAllWithError(
        'Ocurrió un error interno en el trabajador del simulador Express.'
      );
      this.dispose();
    };
    return this.worker;
  }

  private rejectAllWithError(message: string): void {
    for (const [, entry] of this.pending) {
      clearTimeout(entry.timer);
      entry.resolve({
        ok: false,
        responses: [],
        logs: [],
        durationMs: DEFAULT_TIMEOUT_MS,
        friendlyMessage: 'Ejecución detenida.',
        friendlyError: message,
      });
    }
    this.pending.clear();
  }

  async run(
    code: string,
    requests: MockExpressRequest[],
    timeoutMs = DEFAULT_TIMEOUT_MS
  ): Promise<MockExpressRunResult> {
    if (!this.canUseWorker()) {
      return runMockExpressCode(code, requests);
    }

    const worker = this.ensureWorker();
    const id = this.reqId++;

    return new Promise<MockExpressRunResult>((resolve) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        this.dispose();
        resolve({
          ok: false,
          responses: [],
          logs: [],
          durationMs: timeoutMs,
          friendlyMessage: 'Tiempo límite excedido.',
          friendlyError:
            'Tu código tardó demasiado y se detuvo por seguridad (posible bucle infinito). Revisa tus ciclos while o for.',
        });
      }, timeoutMs);

      this.pending.set(id, { resolve, timer });
      worker.postMessage({ id, code, requests });
    });
  }

  dispose(): void {
    for (const [, entry] of this.pending) {
      clearTimeout(entry.timer);
    }
    this.pending.clear();
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }
}
