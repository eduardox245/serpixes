import { MockHttpServer } from './mockHttpServer';
import type { MockHttpRequest, MockHttpResponse } from './mockHttpTypes';

/**
 * Offline HTTP runner backed by a lightweight Web Worker in browser/Electron/WebView,
 * with an in-memory fallback in headless test environments (Vitest/jsdom).
 * Supports configurable simulated latency and network timeouts. Zero network calls.
 */
export class MockHttpRunner {
  private worker: Worker | null = null;
  private fallbackServer: MockHttpServer | null = null;
  private nextId = 1;

  private ensureWorker(): Worker {
    if (!this.worker) {
      this.worker = new Worker(
        new URL('./workers/mockHttp.worker.ts', import.meta.url),
        { type: 'module' }
      );
    }
    return this.worker;
  }

  private ensureFallback(): MockHttpServer {
    if (!this.fallbackServer) {
      this.fallbackServer = new MockHttpServer();
    }
    return this.fallbackServer;
  }

  async send(request: MockHttpRequest): Promise<MockHttpResponse> {
    if (typeof Worker === 'undefined') {
      const rawPath = (request.path ?? '').trim();
      const isSlowRoute = rawPath.startsWith('/api/lento');
      const delayMs = Math.min(
        3000,
        Math.max(0, request.delayMs ?? (isSlowRoute ? 20 : 0))
      );
      if (delayMs > 0) {
        await new Promise((r) => setTimeout(r, delayMs));
      }
      const res = this.ensureFallback().handle(request);
      if (delayMs > 0 && !res.timedOut) {
        res.durationMs = Math.max(res.durationMs, delayMs);
      }
      return res;
    }

    const worker = this.ensureWorker();
    const id = this.nextId++;

    return new Promise<MockHttpResponse>((resolve) => {
      const onMessage = (
        e: MessageEvent<{ id: number; action: string; response?: MockHttpResponse }>
      ) => {
        if (e.data.id !== id) return;
        worker.removeEventListener('message', onMessage);
        resolve(e.data.response!);
      };

      worker.addEventListener('message', onMessage);
      worker.postMessage({ id, action: 'request', request });
    });
  }

  async reset(): Promise<void> {
    if (typeof Worker === 'undefined') {
      this.ensureFallback().reset();
      return;
    }

    const worker = this.ensureWorker();
    const id = this.nextId++;

    return new Promise<void>((resolve) => {
      const onMessage = (e: MessageEvent<{ id: number; action: string }>) => {
        if (e.data.id !== id) return;
        worker.removeEventListener('message', onMessage);
        resolve();
      };

      worker.addEventListener('message', onMessage);
      worker.postMessage({ id, action: 'reset' });
    });
  }

  dispose(): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.fallbackServer = null;
  }
}

export * from './mockHttpTypes';
export { DEMO_AUTH_TOKEN, DEMO_ADMIN_TOKEN } from './mockHttpServer';
