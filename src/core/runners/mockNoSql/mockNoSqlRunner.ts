import { MockNoSqlEngine } from './mockNoSqlEngine';
import type { NoSqlDocument, NoSqlQueryResult } from './mockNoSqlTypes';

/**
 * Offline NoSQL collection runner backed by a Web Worker in browser/Electron/WebView,
 * with a synchronous in-memory fallback in Vitest/jsdom. Zero network calls.
 */
export class MockNoSqlRunner {
  private worker: Worker | null = null;
  private fallback: MockNoSqlEngine | null = null;
  private nextId = 1;

  private ensureWorker(): Worker {
    if (!this.worker) {
      this.worker = new Worker(
        new URL('./workers/mockNoSql.worker.ts', import.meta.url),
        { type: 'module' }
      );
    }
    return this.worker;
  }

  private ensureFallback(): MockNoSqlEngine {
    if (!this.fallback) {
      this.fallback = new MockNoSqlEngine();
    }
    return this.fallback;
  }

  async execute(query: string): Promise<NoSqlQueryResult> {
    if (typeof Worker === 'undefined') {
      return this.ensureFallback().execute(query);
    }

    const worker = this.ensureWorker();
    const id = this.nextId++;
    return new Promise<NoSqlQueryResult>((resolve) => {
      const onMessage = (
        e: MessageEvent<{ id: number; result?: NoSqlQueryResult }>
      ) => {
        if (e.data.id !== id) return;
        worker.removeEventListener('message', onMessage);
        resolve(e.data.result!);
      };
      worker.addEventListener('message', onMessage);
      worker.postMessage({ id, action: 'execute', query });
    });
  }

  async reset(): Promise<Record<string, NoSqlDocument[]>> {
    if (typeof Worker === 'undefined') {
      const eng = this.ensureFallback();
      eng.reset();
      return eng.getSnapshot();
    }

    const worker = this.ensureWorker();
    const id = this.nextId++;
    return new Promise<Record<string, NoSqlDocument[]>>((resolve) => {
      const onMessage = (
        e: MessageEvent<{ id: number; snapshot?: Record<string, NoSqlDocument[]> }>
      ) => {
        if (e.data.id !== id) return;
        worker.removeEventListener('message', onMessage);
        resolve(e.data.snapshot ?? {});
      };
      worker.addEventListener('message', onMessage);
      worker.postMessage({ id, action: 'reset' });
    });
  }

  async getSnapshot(): Promise<Record<string, NoSqlDocument[]>> {
    if (typeof Worker === 'undefined') {
      return this.ensureFallback().getSnapshot();
    }

    const worker = this.ensureWorker();
    const id = this.nextId++;
    return new Promise<Record<string, NoSqlDocument[]>>((resolve) => {
      const onMessage = (
        e: MessageEvent<{ id: number; snapshot?: Record<string, NoSqlDocument[]> }>
      ) => {
        if (e.data.id !== id) return;
        worker.removeEventListener('message', onMessage);
        resolve(e.data.snapshot ?? {});
      };
      worker.addEventListener('message', onMessage);
      worker.postMessage({ id, action: 'snapshot' });
    });
  }

  dispose(): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.fallback = null;
  }
}

export * from './mockNoSqlTypes';
