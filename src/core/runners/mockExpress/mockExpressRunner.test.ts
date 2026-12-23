import { describe, expect, it } from 'vitest';
import { MockExpressRunner } from './mockExpressRunner';

describe('MockExpressRunner (offline Express simulator)', () => {
  it('supports GET, POST, PUT, PATCH, DELETE, req.params, req.query, req.body, req.headers, and res.set()', async () => {
    const runner = new MockExpressRunner();
    const code = `
      const productos = [{ id: "1", nombre: "Pan francés", precio: 0.4 }];
      app.use(express.json());

      app.get('/api/productos', (req, res) => {
        res.set('X-Bodega', 'Serpixes');
        res.json({ filtro: req.query.categoria || 'todos', total: productos.length });
      });

      app.get('/api/productos/:id', (req, res) => {
        const item = productos.find((p) => p.id === req.params.id);
        if (!item) return res.status(404).json({ error: 'No existe' });
        res.json({ item, token: req.headers['x-token'] || null });
      });

      app.post('/api/productos', (req, res) => {
        const nuevo = { id: "2", nombre: req.body.nombre, precio: req.body.precio };
        productos.push(nuevo);
        res.status(201).json(nuevo);
      });

      app.put('/api/productos/:id', (req, res) => {
        res.status(200).json({ reemplazado: req.params.id, nombre: req.body.nombre });
      });

      app.patch('/api/productos/:id', (req, res) => {
        res.status(200).json({ actualizado: req.params.id, precio: req.body.precio });
      });

      app.delete('/api/productos/:id', (req, res) => {
        res.status(200).send('Eliminado ' + req.params.id);
      });
    `;

    const result = await runner.run(code, [
      { method: 'GET', path: '/api/productos?categoria=bebidas' },
      { method: 'GET', path: '/api/productos/1', headers: { 'X-Token': 'demo-123' } },
      { method: 'POST', path: '/api/productos', body: { nombre: 'Miel', precio: 18 } },
      { method: 'PUT', path: '/api/productos/2', body: { nombre: 'Miel orgánica' } },
      { method: 'PATCH', path: '/api/productos/2', body: { precio: 20 } },
      { method: 'DELETE', path: '/api/productos/2' },
      { method: 'GET', path: '/api/no-existe' },
    ]);

    expect(result.ok).toBe(true);
    expect(result.responses).toHaveLength(7);

    expect(result.responses[0].status).toBe(200);
    expect(result.responses[0].headers['x-bodega']).toBe('Serpixes');
    expect(result.responses[0].body).toEqual({ filtro: 'bebidas', total: 1 });

    expect(result.responses[1].status).toBe(200);
    expect(result.responses[1].body).toEqual({
      item: { id: '1', nombre: 'Pan francés', precio: 0.4 },
      token: 'demo-123',
    });

    expect(result.responses[2].status).toBe(201);
    expect(result.responses[2].body).toEqual({ id: '2', nombre: 'Miel', precio: 18 });

    expect(result.responses[3].body).toEqual({ reemplazado: '2', nombre: 'Miel orgánica' });
    expect(result.responses[4].body).toEqual({ actualizado: '2', precio: 20 });
    expect(result.responses[5].rawBody).toBe('Eliminado 2');

    // Default 404
    expect(result.responses[6].status).toBe(404);
    expect(result.responses[6].rawBody).toContain('Ruta no encontrada');
  });

  it('supports app.use middlewares with next(), Router mounting, and 4-arg error middleware', async () => {
    const runner = new MockExpressRunner();
    const code = `
      const express = require('express');
      const app = express();

      app.use((req, res, next) => {
        req.visitante = 'Rosa';
        next();
      });

      const pedidosRouter = express.Router();
      pedidosRouter.get('/saludo', (req, res) => {
        res.json({ hola: req.visitante });
      });
      pedidosRouter.get('/fallo', (req, res, next) => {
        next(new Error('Sin stock en bodega'));
      });
      pedidosRouter.get('/throw', () => {
        throw new Error('Error lanzado');
      });

      app.use('/api/pedidos', pedidosRouter);

      app.use((err, req, res, next) => {
        res.status(500).json({ atrapado: true, detalle: err.message });
      });
    `;

    const result = await runner.run(code, [
      { method: 'GET', path: '/api/pedidos/saludo' },
      { method: 'GET', path: '/api/pedidos/fallo' },
      { method: 'GET', path: '/api/pedidos/throw' },
    ]);

    expect(result.ok).toBe(true);
    expect(result.responses[0].status).toBe(200);
    expect(result.responses[0].body).toEqual({ hola: 'Rosa' });

    expect(result.responses[1].status).toBe(500);
    expect(result.responses[1].body).toEqual({ atrapado: true, detalle: 'Sin stock en bodega' });

    expect(result.responses[2].status).toBe(500);
    expect(result.responses[2].body).toEqual({ atrapado: true, detalle: 'Error lanzado' });
  });

  it('returns clear non-blaming Spanish suggestions for app.listen, require(fs), require(other), fs, and process', async () => {
    const runner = new MockExpressRunner();

    const listenRes = await runner.run('app.listen(3000);', []);
    expect(listenRes.ok).toBe(false);
    expect(listenRes.friendlyError).toContain('app.listen()');
    expect(listenRes.friendlyError).toContain('quita esa línea');

    const reqFs = await runner.run('const fs = require("fs");', []);
    expect(reqFs.ok).toBe(false);
    expect(reqFs.friendlyError).toContain('"fs"');
    expect(reqFs.friendlyError).toContain('arreglo en memoria');

    const reqOther = await runner.run('const axios = require("axios");', []);
    expect(reqOther.ok).toBe(false);
    expect(reqOther.friendlyError).toContain('"axios"');
    expect(reqOther.friendlyError).toContain('express');

    const directFs = await runner.run('fs.readFileSync("datos.json");', []);
    expect(directFs.ok).toBe(false);
    expect(directFs.friendlyError).toContain('no incluye fs');

    const procRes = await runner.run('const port = process.env.PORT;', []);
    expect(procRes.ok).toBe(false);
    expect(procRes.friendlyError).toContain('no incluye process');
    expect(procRes.friendlyError).toContain('constantes normales');
  });

  it('reports clearly when a handler forgets both res.json/send and next()', async () => {
    const runner = new MockExpressRunner();
    const result = await runner.run(
      `app.get('/colgado', (req, res) => { const x = 1 + 1; });`,
      [{ method: 'GET', path: '/colgado' }]
    );

    expect(result.ok).toBe(true);
    expect(result.responses[0].status).toBe(500);
    expect(result.responses[0].rawBody).toContain('sin enviar respuesta');
  });

  it('terminates the Worker on infinite loop without freezing UI and recovers on a fresh Worker', async () => {
    const originalWorker = globalThis.Worker;
    const spawnedWorkers: Array<{ terminated: boolean; id: number }> = [];

    class FakeExpressWorker {
      onmessage: ((ev: MessageEvent) => void) | null = null;
      onerror: ((ev: ErrorEvent) => void) | null = null;
      private record: { terminated: boolean; id: number };

      constructor() {
        this.record = { terminated: false, id: spawnedWorkers.length + 1 };
        spawnedWorkers.push(this.record);
      }

      postMessage(msg: { id: number; code: string }) {
        if (msg.code.includes('while (true)')) {
          // Simulate hung infinite loop: worker never replies until terminated
          return;
        }
        // Second call on fresh worker responds cleanly
        setTimeout(() => {
          if (this.record.terminated) return;
          this.onmessage?.({
            data: {
              id: msg.id,
              result: {
                ok: true,
                responses: [
                  {
                    status: 200,
                    headers: { 'content-type': 'application/json' },
                    body: { ok: true },
                    rawBody: '{"ok":true}',
                    durationMs: 2,
                  },
                ],
                logs: [],
                durationMs: 2,
                friendlyMessage: 'Se probaron 1 petición(es).',
              },
            },
          } as MessageEvent);
        }, 5);
      }

      terminate() {
        this.record.terminated = true;
      }
    }

    (globalThis as unknown as { Worker: unknown }).Worker = FakeExpressWorker;
    try {
      const runner = new MockExpressRunner();

      // 1. Infinite loop times out cleanly and terminates Worker #1
      const t0 = Date.now();
      const loopRes = await runner.run('while (true) {}', [{ method: 'GET', path: '/' }], 50);
      const elapsed = Date.now() - t0;

      expect(loopRes.ok).toBe(false);
      expect(loopRes.friendlyError).toContain('bucle infinito');
      expect(elapsed).toBeLessThan(500);
      expect(spawnedWorkers).toHaveLength(1);
      expect(spawnedWorkers[0].terminated).toBe(true);

      // 2. Next request spawns a brand-new Worker #2 and succeeds
      const nextRes = await runner.run(
        `app.get('/ok', (req, res) => res.json({ ok: true }));`,
        [{ method: 'GET', path: '/ok' }],
        500
      );
      expect(spawnedWorkers).toHaveLength(2);
      expect(spawnedWorkers[1].terminated).toBe(false);
      expect(nextRes.ok).toBe(true);
      expect(nextRes.responses[0].status).toBe(200);
      runner.dispose();
    } finally {
      (globalThis as unknown as { Worker: unknown }).Worker = originalWorker;
    }
  });

  it('disables fetch, XMLHttpRequest, importScripts, and WebSocket inside Worker and engine scope', async () => {
    const { hardenExpressWorkerScope } = await import('./workers/mockExpress.worker');
    const fakeSelf: Record<string, unknown> = {
      fetch: () => 'real-fetch',
      XMLHttpRequest: class {},
      importScripts: () => {},
      WebSocket: class {},
    };
    hardenExpressWorkerScope(fakeSelf);
    expect(fakeSelf.fetch).toBeUndefined();
    expect(fakeSelf.XMLHttpRequest).toBeUndefined();
    expect(fakeSelf.importScripts).toBeUndefined();
    expect(fakeSelf.WebSocket).toBeUndefined();

    const runner = new MockExpressRunner();
    const res = await runner.run(
      `app.get('/check', (req, res) => {
        res.json({
          fetch: typeof fetch,
          xhr: typeof XMLHttpRequest,
          importScripts: typeof importScripts,
          ws: typeof WebSocket,
        });
      });`,
      [{ method: 'GET', path: '/check' }]
    );
    expect(res.ok).toBe(true);
    expect(res.responses[0].body).toEqual({
      fetch: 'undefined',
      xhr: 'undefined',
      importScripts: 'undefined',
      ws: 'undefined',
    });
  });
});
