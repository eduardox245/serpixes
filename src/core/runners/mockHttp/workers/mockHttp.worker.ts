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

  const response = server.handle(msg.request);
  const out: WorkerOutMessage = { id: msg.id, action: 'request', response };
  self.postMessage(out);
};
