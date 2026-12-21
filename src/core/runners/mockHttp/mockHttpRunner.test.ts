import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO_AUTH_TOKEN, MockHttpRunner } from './mockHttpRunner';

describe('MockHttpRunner (offline local REST simulator)', () => {
  let runner: MockHttpRunner;

  beforeEach(async () => {
    runner = new MockHttpRunner();
    await runner.reset();
  });

  it('responds 200 OK on GET /api/estado and GET /api/productos with query filtering', async () => {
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

  it('enforces Content-Type (415), valid JSON (400), and required fields (400) with Spanish errors', async () => {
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
    expect(missingPrice.friendlyError).toContain('"precio"');
  });

  it('protects /api/pedidos with Bearer token (401) and allows authorized GET/POST', async () => {
    const unauth = await runner.send({ method: 'GET', path: '/api/pedidos' });
    expect(unauth.status).toBe(401);
    expect(unauth.friendlyError).toContain(`Bearer ${DEMO_AUTH_TOKEN}`);

    const authGet = await runner.send({
      method: 'GET',
      path: '/api/pedidos',
      headers: { Authorization: `Bearer ${DEMO_AUTH_TOKEN}` },
    });
    expect(authGet.status).toBe(200);
    expect((authGet.body as { total: number }).total).toBe(1);

    const authPost = await runner.send({
      method: 'POST',
      path: '/api/pedidos',
      headers: {
        Authorization: `Bearer ${DEMO_AUTH_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ productoId: 3, cantidad: 2 }),
    });
    expect(authPost.status).toBe(201);
    expect((authPost.body as { total: number }).total).toBe(16);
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
