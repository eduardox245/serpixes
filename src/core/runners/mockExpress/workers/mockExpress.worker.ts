import { runMockExpressCode } from '../mockExpressEngine';
import type { MockExpressRequest } from '../mockExpressTypes';

interface ExpressWorkerIn {
  id: number;
  code: string;
  requests: MockExpressRequest[];
}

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
