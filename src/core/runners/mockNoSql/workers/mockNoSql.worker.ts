/// <reference lib="webworker" />
import { MockNoSqlEngine } from '../mockNoSqlEngine';
import type { NoSqlDocument, NoSqlQueryResult } from '../mockNoSqlTypes';

const engine = new MockNoSqlEngine();

type WorkerInMessage =
  | { id: number; action: 'execute'; query: string }
  | { id: number; action: 'reset' }
  | { id: number; action: 'snapshot' };

type WorkerOutMessage =
  | { id: number; action: 'execute'; result: NoSqlQueryResult }
  | { id: number; action: 'reset'; snapshot: Record<string, NoSqlDocument[]> }
  | { id: number; action: 'snapshot'; snapshot: Record<string, NoSqlDocument[]> };

self.onmessage = (event: MessageEvent<WorkerInMessage>) => {
  const msg = event.data;
  if (msg.action === 'reset') {
    engine.reset();
    const out: WorkerOutMessage = {
      id: msg.id,
      action: 'reset',
      snapshot: engine.getSnapshot(),
    };
    self.postMessage(out);
    return;
  }

  if (msg.action === 'snapshot') {
    const out: WorkerOutMessage = {
      id: msg.id,
      action: 'snapshot',
      snapshot: engine.getSnapshot(),
    };
    self.postMessage(out);
    return;
  }

  const result = engine.execute(msg.query);
  const out: WorkerOutMessage = { id: msg.id, action: 'execute', result };
  self.postMessage(out);
};
