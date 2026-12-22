import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEMO_ADMIN_TOKEN,
  DEMO_AUTH_TOKEN,
  MockHttpRunner,
} from './mockHttpRunner';

describe('MockHttpRunner (offline local REST simulator)', () => {
  let runner: MockHttpRunner;

  beforeEach(async () => {
    runner = new MockHttpRunner();
    await runner.reset();
  });

  it('responds 200 OK on GET /api/estado, GET /api/productos with filters and pagination', async () => {
    const statusRes = await runner.send({ method: 'GET', path: '/api/estado' });
    expect(statusRes.status).toBe(200);
    expect(statusRes.ok).toBe(true);
    expect(statusRes.headers['x-powered-by']).toBe('Serpixes-MockHTTP');

    const allRes = await runner.send({ method: 'GET', path: '/api/productos' });
    expect(allRes.status).toBe(200);
    expect((allRes.body as { total: number }).total).toBe(4);

    const bebidasRes = await runner.send({
      method: 'GET',
      path: '/api/productos?categoria=bebidas',
    });
    expect(bebidasRes.status).toBe(200);
    expect((bebidasRes.body as { total: number }).total).toBe(2);

    const searchRes = await runner.send({
      method: 'GET',
      path: '/api/productos?q=pan',
    });
    expect((searchRes.body as { total: number }).total).toBe(1);

    const page2 = await runner.send({
      method: 'GET',
      path: '/api/productos?page=2&limit=2',
    });
    expect(page2.status).toBe(200);
    const pageBody = page2.body as { total: number; page: number; limit: number; items: { id: number }[] };
    expect(pageBody.total).toBe(4);
    expect(pageBody.page).toBe(2);
    expect(pageBody.limit).toBe(2);
    expect(pageBody.items.map((i) => i.id)).toEqual([3, 4]);
  });

  it('supports full CRUD lifecycle (POST -> GET -> PATCH -> PUT -> DELETE -> 404) and reset()', async () => {
    const createRes = await runner.send({
      method: 'POST',
      path: '/api/productos',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: 'Queso fresco', precio: 9.5, categoria: 'lacteos' }),
    });
    expect(createRes.status).toBe(201);
    expect(createRes.headers['location']).toBe('/api/productos/5');

    const getRes = await runner.send({ method: 'GET', path: '/api/productos/5' });
    expect(getRes.status).toBe(200);
    expect((getRes.body as { nombre: string }).nombre).toBe('Queso fresco');

    const patchRes = await runner.send({
      method: 'PATCH',
      path: '/api/productos/5',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ precio: 10 }),
    });
    expect(patchRes.status).toBe(200);
    expect((patchRes.body as { precio: number }).precio).toBe(10);

    const putRes = await runner.send({
      method: 'PUT',
      path: '/api/productos/5',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: 'Queso andino',
        categoria: 'lacteos',
        precio: 12,
        stock: 8,
      }),
    });
    expect(putRes.status).toBe(200);
    expect((putRes.body as { nombre: string }).nombre).toBe('Queso andino');

    const delRes = await runner.send({ method: 'DELETE', path: '/api/productos/5' });
    expect(delRes.status).toBe(204);
    expect(delRes.rawBody).toBe('');

    const missingRes = await runner.send({ method: 'GET', path: '/api/productos/5' });
    expect(missingRes.status).toBe(404);
    expect(missingRes.friendlyError).toContain('No se encontró el producto #5');

    await runner.reset();
    const afterReset = await runner.send({ method: 'GET', path: '/api/productos' });
    expect((afterReset.body as { total: number }).total).toBe(4);
  });

  it('enforces 415, 400 (malformed JSON / missing fields), 422 (business validation), and 409 (duplicate)', async () => {
    const noHeader = await runner.send({
      method: 'POST',
      path: '/api/productos',
      body: '{"nombre":"Té","precio":4}',
    });
    expect(noHeader.status).toBe(415);
    expect(noHeader.friendlyError).toContain('Content-Type: application/json');

    const badJson = await runner.send({
      method: 'POST',
      path: '/api/productos',
      headers: { 'Content-Type': 'application/json' },
      body: '{nombre: sin comillas}',
    });
    expect(badJson.status).toBe(400);
    expect(badJson.friendlyError).toContain('comillas dobles');

    const missingPrice = await runner.send({
      method: 'POST',
      path: '/api/productos',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: 'Té verde' }),
    });
    expect(missingPrice.status).toBe(400);

    // 422 Unprocessable Entity: valid JSON & number type, invalid business value
    const negativePrice = await runner.send({
      method: 'POST',
      path: '/api/productos',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: 'Té verde', precio: -3 }),
    });
    expect(negativePrice.status).toBe(422);
    expect(negativePrice.friendlyError).toContain('422');

    // 409 Conflict: duplicate product name
    const duplicate = await runner.send({
      method: 'POST',
      path: '/api/productos',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: 'Pan francés', precio: 0.5 }),
    });
    expect(duplicate.status).toBe(409);
    expect(duplicate.friendlyError).toContain('duplicado');
  });

  it('handles 401 (unauthenticated), 403 (forbidden role), and 200 (admin) cleanly', async () => {
    const noAuth = await runner.send({ method: 'GET', path: '/api/admin/caja' });
    expect(noAuth.status).toBe(401);

    const demoForbidden = await runner.send({
      method: 'GET',
      path: '/api/admin/caja',
      headers: { Authorization: `Bearer ${DEMO_AUTH_TOKEN}` },
    });
    expect(demoForbidden.status).toBe(403);
    expect(demoForbidden.friendlyError).toContain('403');

    const adminOk = await runner.send({
      method: 'GET',
      path: '/api/admin/caja',
      headers: { Authorization: `Bearer ${DEMO_ADMIN_TOKEN}` },
    });
    expect(adminOk.status).toBe(200);
  });

  it('handles 429 Too Many Requests with Retry-After, simulated latency, and network timeout', async () => {
    const rateLimited = await runner.send({
      method: 'GET',
      path: '/api/limite-demo',
    });
    expect(rateLimited.status).toBe(429);
    expect(rateLimited.headers['retry-after']).toBe('5');
    expect(rateLimited.friendlyError).toContain('Retry-After: 5');

    const slowRes = await runner.send({
      method: 'GET',
      path: '/api/estado',
      delayMs: 30,
    });
    expect(slowRes.status).toBe(200);
    expect(slowRes.durationMs).toBeGreaterThanOrEqual(30);

    const timeoutRes = await runner.send({
      method: 'GET',
      path: '/api/productos',
      simulateTimeout: true,
    });
    expect(timeoutRes.status).toBe(0);
    expect(timeoutRes.timedOut).toBe(true);
    expect(timeoutRes.ok).toBe(false);
    expect(timeoutRes.friendlyMessage).toBe('La conexión tardó demasiado.');
  });

  it('supports mototaxi order CRUD (/api/mototaxi/pedidos) for U2 mini-project', async () => {
    const createMoto = await runner.send({
      method: 'POST',
      path: '/api/mototaxi/pedidos',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pasajero: 'Carlos',
        origen: 'Bodega Sol',
        destino: 'Estación Norte',
        tarifa: 7,
      }),
    });
    expect(createMoto.status).toBe(201);

    const patchMoto = await runner.send({
      method: 'PATCH',
      path: '/api/mototaxi/pedidos/2',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ estado: 'en_camino' }),
    });
    expect(patchMoto.status).toBe(200);
    expect((patchMoto.body as { estado: string }).estado).toBe('en_camino');

    const delMoto = await runner.send({
      method: 'DELETE',
      path: '/api/mototaxi/pedidos/2',
    });
    expect(delMoto.status).toBe(204);
  });

  it('returns 405 Method Not Allowed, 404 for unknown routes, and 500 on /api/error-demo', async () => {
    const wrongMethod = await runner.send({
      method: 'DELETE',
      path: '/api/productos',
    });
    expect(wrongMethod.status).toBe(405);
    expect(wrongMethod.headers['allow']).toBe('GET, POST');

    const unknownRoute = await runner.send({
      method: 'GET',
      path: '/api/no-existe',
    });
    expect(unknownRoute.status).toBe(404);
    expect(unknownRoute.friendlyError).toContain('/api/productos');

    const serverErr = await runner.send({
      method: 'GET',
      path: '/api/error-demo',
    });
    expect(serverErr.status).toBe(500);
    expect(serverErr.friendlyError).toContain('500');
  });
});
