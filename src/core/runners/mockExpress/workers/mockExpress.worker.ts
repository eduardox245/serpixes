import { runMockExpressCode } from '../mockExpressEngine';
import type { MockExpressRequest } from '../mockExpressTypes';

interface ExpressWorkerIn {
  id: number;
  code: string;
  requests: MockExpressRequest[];
}

const BLOCKED_WORKER_GLOBALS = [
  'fetch',
  'XMLHttpRequest',
  'importScripts',
  'WebSocket',
] as const;

/**
 * Disables network and script-loading globals inside the Express Worker scope
 * so student code cannot perform network requests or load external scripts.
 */
export function hardenExpressWorkerScope(scope: Record<string, unknown>): void {
  for (const name of BLOCKED_WORKER_GLOBALS) {
    try {
      Object.defineProperty(scope, name, {
        value: undefined,
        writable: false,
        configurable: false,
      });
    } catch {
      try {
        scope[name] = undefined;
      } catch {
        // Ignore non-writable host globals
      }
    }
  }
}

if (typeof self !== 'undefined' && typeof window === 'undefined') {
  hardenExpressWorkerScope(self as unknown as Record<string, unknown>);

  self.onmessage = async (event: MessageEvent<ExpressWorkerIn>) => {
    const { id, code, requests } = event.data;
    try {
      const result = await runMockExpressCode(code, requests);
      self.postMessage({ id, result });
    } catch (err) {
      self.postMessage({
        id,
        result: {
          ok: false,
          responses: [],
          logs: [],
          durationMs: 1,
          friendlyMessage: 'Error inesperado al ejecutar el simulador de Express.',
          friendlyError: err instanceof Error ? err.message : String(err),
        },
      });
    }
  };
}
