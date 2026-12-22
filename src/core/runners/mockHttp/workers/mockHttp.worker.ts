/// <reference lib="webworker" />
import { MockHttpServer } from '../mockHttpServer';
import type { MockHttpRequest, MockHttpResponse } from '../mockHttpTypes';

const server = new MockHttpServer();

type WorkerInMessage =
  | { id: number; action: 'request'; request: MockHttpRequest }
  | { id: number; action: 'reset' };

type WorkerOutMessage =
  | { id: number; action: 'request'; response: MockHttpResponse }
  | { id: number; action: 'reset'; ok: true };

self.onmessage = (event: MessageEvent<WorkerInMessage>) => {
  const msg = event.data;
  if (msg.action === 'reset') {
    server.reset();
    const out: WorkerOutMessage = { id: msg.id, action: 'reset', ok: true };
    self.postMessage(out);
    return;
  }

  const req = msg.request;
  const rawPath = (req.path ?? '').trim();
  const isSlowRoute = rawPath.startsWith('/api/lento');
  const delayMs = Math.min(
    3000,
    Math.max(0, req.delayMs ?? (isSlowRoute ? 800 : 0))
  );

  const respond = () => {
    const response = server.handle(req);
    if (delayMs > 0 && !response.timedOut) {
      response.durationMs = Math.max(response.durationMs, delayMs);
    }
    const out: WorkerOutMessage = { id: msg.id, action: 'request', response };
    self.postMessage(out);
  };

  if (delayMs > 0) {
    setTimeout(respond, delayMs);
  } else {
    respond();
  }
};
