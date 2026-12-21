import {
  SUPPORTED_HTTP_METHODS,
  type HttpMethod,
  type MockHttpRequest,
  type MockHttpResponse,
  type MockOrder,
  type MockProduct,
} from './mockHttpTypes';

export const DEMO_AUTH_TOKEN = 'serpixes-demo-token';

const STATUS_TEXT: Record<number, string> = {
  200: 'OK',
  201: 'Created',
  204: 'No Content',
  400: 'Bad Request',
  401: 'Unauthorized',
  404: 'Not Found',
  405: 'Method Not Allowed',
  415: 'Unsupported Media Type',
  500: 'Internal Server Error',
};

function createInitialProducts(): MockProduct[] {
  return [
    { id: 1, nombre: 'Pan francés', categoria: 'panaderia', precio: 0.4, stock: 50 },
    { id: 2, nombre: 'Leche evaporada', categoria: 'lacteos', precio: 5.5, stock: 24 },
    { id: 3, nombre: 'Café pasado', categoria: 'bebidas', precio: 8.0, stock: 15 },
    { id: 4, nombre: 'Jugo de papaya', categoria: 'bebidas', precio: 6.5, stock: 12 },
  ];
}

function createInitialOrders(): MockOrder[] {
  return [
    {
      id: 101,
      productoId: 1,
      productoNombre: 'Pan francés',
      cantidad: 5,
      total: 2.0,
      estado: 'confirmado',
    },
  ];
}

function normalizeHeaders(headers?: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  if (!headers) return out;
  for (const [k, v] of Object.entries(headers)) {
    const key = k.trim().toLowerCase();
    if (key) out[key] = v.trim();
  }
  return out;
}

function parsePathAndQuery(rawPath: string): {
  pathname: string;
  query: Record<string, string>;
} {
  const trimmed = rawPath.trim();
  // Strip optional mock origin if a student pastes http://localhost:3000/api/...
  const withoutOrigin = trimmed.replace(/^https?:\/\/[^/]+/i, '');
  const withLeadingSlash = withoutOrigin.startsWith('/')
    ? withoutOrigin
    : `/${withoutOrigin}`;

  const [pathPart, queryPart] = withLeadingSlash.split('?');
  const pathname =
    pathPart.length > 1 && pathPart.endsWith('/')
      ? pathPart.slice(0, -1)
      : pathPart;

  const query: Record<string, string> = {};
  if (queryPart) {
    for (const pair of queryPart.split('&')) {
      if (!pair) continue;
      const [rawKey, rawVal = ''] = pair.split('=');
      try {
        query[decodeURIComponent(rawKey).trim()] = decodeURIComponent(rawVal).trim();
      } catch {
        query[rawKey.trim()] = rawVal.trim();
      }
    }
  }

  return { pathname, query };
}

/**
 * Pure offline simulated REST server ("Bodega Serpixes API").
 * Deterministic, zero network access, resettable in-memory state.
 */
export class MockHttpServer {
  private products: MockProduct[] = createInitialProducts();
  private orders: MockOrder[] = createInitialOrders();
  private nextProductId = 5;
  private nextOrderId = 102;
  private requestCounter = 1;

  reset(): void {
    this.products = createInitialProducts();
    this.orders = createInitialOrders();
    this.nextProductId = 5;
    this.nextOrderId = 102;
  }

  private buildResponse(
    status: number,
    body: unknown,
    friendlyMessage: string,
    friendlyError?: string,
    extraHeaders?: Record<string, string>,
    startedAt = performance.now()
  ): MockHttpResponse {
    const requestId = `mock-${String(this.requestCounter++).padStart(4, '0')}`;
    const rawBody =
      status === 204 || body === null || body === undefined
        ? ''
        : JSON.stringify(body, null, 2);

    const headers: Record<string, string> = {
      'x-powered-by': 'Serpixes-MockHTTP',
      'x-request-id': requestId,
      ...(status !== 204 ? { 'content-type': 'application/json; charset=utf-8' } : {}),
      ...extraHeaders,
    };

    return {
      status,
      statusText: STATUS_TEXT[status] ?? 'Unknown',
      ok: status >= 200 && status < 300,
      headers,
      body: status === 204 ? null : body,
      rawBody,
      durationMs: Math.max(1, Math.round(performance.now() - startedAt)),
      friendlyMessage,
      friendlyError,
    };
  }

  private requireJsonBody(
    headers: Record<string, string>,
    rawBody: string | undefined,
    startedAt: number
  ): { ok: true; data: Record<string, unknown> } | { ok: false; response: MockHttpResponse } {
    const contentType = headers['content-type'] ?? '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return {
        ok: false,
        response: this.buildResponse(
          415,
          { error: 'Content-Type debe ser application/json' },
          'El servidor rechazó el formato del cuerpo (415).',
          'Falta la cabecera "Content-Type: application/json". Agrégala en Cabeceras para avisar al servidor que envías JSON.',
          undefined,
          startedAt
        ),
      };
    }

    if (!rawBody || !rawBody.trim()) {
      return {
        ok: false,
        response: this.buildResponse(
          400,
          { error: 'El cuerpo JSON está vacío' },
          'La petición llegó sin cuerpo JSON (400).',
          'Esta operación necesita un cuerpo JSON en el panel "Cuerpo", por ejemplo: {"nombre": "Té", "precio": 4}.',
          undefined,
          startedAt
        ),
      };
    }

    try {
      const parsed = JSON.parse(rawBody);
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        return {
          ok: false,
          response: this.buildResponse(
            400,
            { error: 'El cuerpo debe ser un objeto JSON' },
            'El JSON debe ser un objeto entre llaves { ... } (400).',
            'Envía un objeto JSON con llaves, por ejemplo {"nombre": "Té", "precio": 4}, no un número ni un arreglo suelto.',
            undefined,
            startedAt
          ),
        };
      }
      return { ok: true, data: parsed as Record<string, unknown> };
    } catch {
      return {
        ok: false,
        response: this.buildResponse(
          400,
          { error: 'JSON mal formado' },
          'El cuerpo tiene un error de escritura JSON (400).',
          'No se pudo leer tu JSON. Revisa que todas las claves y textos usen comillas dobles (" ") y no falten comas ni llaves.',
          undefined,
          startedAt
        ),
      };
    }
  }

  private requireAuth(
    headers: Record<string, string>,
    startedAt: number
  ): MockHttpResponse | null {
    const auth = headers['authorization'] ?? '';
    if (auth !== `Bearer ${DEMO_AUTH_TOKEN}`) {
      return this.buildResponse(
        401,
        { error: 'Token de autorización ausente o inválido' },
        'Acceso denegado: falta autorización (401).',
        `Esta ruta está protegida. Agrega la cabecera "Authorization: Bearer ${DEMO_AUTH_TOKEN}" para identificarte.`,
        { 'www-authenticate': 'Bearer realm="Serpixes-MockHTTP"' },
        startedAt
      );
    }
    return null;
  }

  handle(request: MockHttpRequest): MockHttpResponse {
    const startedAt = performance.now();
    const method = String(request.method ?? '').trim().toUpperCase() as HttpMethod;

    if (!SUPPORTED_HTTP_METHODS.includes(method)) {
      return this.buildResponse(
        405,
        { error: `Método ${method || '(vacío)'} no soportado` },
        `El método HTTP "${method || '(vacío)'}" no está soportado (405).`,
        `Usa uno de los 5 verbos soportados: ${SUPPORTED_HTTP_METHODS.join(', ')}.`,
        { allow: SUPPORTED_HTTP_METHODS.join(', ') },
        startedAt
      );
    }

    const headers = normalizeHeaders(request.headers);
    const { pathname, query } = parsePathAndQuery(request.path ?? '');

    // 1. GET /api/estado
    if (pathname === '/api/estado') {
      if (method !== 'GET') {
        return this.buildResponse(
          405,
          { error: 'Solo se permite GET en /api/estado' },
          'Método no permitido en /api/estado (405).',
          'La ruta /api/estado solo consulta el estado del servidor: cambia el método a GET.',
          { allow: 'GET' },
          startedAt
        );
      }
      return this.buildResponse(
        200,
        {
          servicio: 'Bodega Serpixes API (Mock local)',
          estado: 'activo',
          productos: this.products.length,
          pedidos: this.orders.length,
        },
        'Servidor simulado activo y respondiendo correctamente (200 OK).',
        undefined,
        undefined,
        startedAt
      );
    }

    // 2. GET /api/error-demo (simulated 500 for teaching server errors)
    if (pathname === '/api/error-demo') {
      return this.buildResponse(
        500,
        { error: 'Fallo interno simulado en el servidor' },
        'Error interno del servidor simulado (500).',
        'Un código 500 indica un fallo dentro del servidor, no en tu petición. Esta ruta existe para practicar cómo reconocer errores 5xx.',
        undefined,
        startedAt
      );
    }

    // 3. /api/productos (collection)
    if (pathname === '/api/productos') {
      if (method === 'GET') {
        let items = [...this.products];
        if (query.categoria) {
          const cat = query.categoria.toLowerCase();
          items = items.filter((p) => p.categoria.toLowerCase() === cat);
        }
        if (query.q) {
          const q = query.q.toLowerCase();
          items = items.filter((p) => p.nombre.toLowerCase().includes(q));
        }
        return this.buildResponse(
          200,
          { total: items.length, items },
          `Consulta exitosa: se devolvieron ${items.length} producto(s) (200 OK).`,
          undefined,
          undefined,
          startedAt
        );
      }

      if (method === 'POST') {
        const parsed = this.requireJsonBody(headers, request.body, startedAt);
        if (!parsed.ok) return parsed.response;

        const { nombre, precio, categoria, stock } = parsed.data;
        if (typeof nombre !== 'string' || nombre.trim().length === 0) {
          return this.buildResponse(
            400,
            { error: 'El campo "nombre" es obligatorio y debe ser texto' },
            'Falta el campo obligatorio "nombre" (400).',
            'Para crear un producto incluye `"nombre"` como texto no vacío, por ejemplo: `{"nombre": "Queso", "precio": 9}`.',
            undefined,
            startedAt
          );
        }
        if (typeof precio !== 'number' || Number.isNaN(precio) || precio <= 0) {
          return this.buildResponse(
            400,
            { error: 'El campo "precio" es obligatorio y debe ser un número mayor que 0' },
            'El campo "precio" falta o no es un número válido (400).',
            'Incluye `"precio"` como número mayor que 0 (sin comillas), por ejemplo: `"precio": 9.5`.',
            undefined,
            startedAt
          );
        }

        const created: MockProduct = {
          id: this.nextProductId++,
          nombre: nombre.trim(),
          categoria:
            typeof categoria === 'string' && categoria.trim()
              ? categoria.trim().toLowerCase()
              : 'general',
          precio,
          stock: typeof stock === 'number' && stock >= 0 ? Math.floor(stock) : 10,
        };
        this.products.push(created);

        return this.buildResponse(
          201,
          created,
          `Recurso creado con éxito: "${created.nombre}" recibió id ${created.id} (201 Created).`,
          undefined,
          { location: `/api/productos/${created.id}` },
          startedAt
        );
      }

      return this.buildResponse(
        405,
        { error: `Método ${method} no permitido en /api/productos` },
        `Método ${method} no permitido en la colección /api/productos (405).`,
        'En /api/productos usa GET para listar o POST para crear. Para PUT, PATCH o DELETE indica el id en la ruta, ej. /api/productos/1.',
        { allow: 'GET, POST' },
        startedAt
      );
    }

    // 4. /api/productos/:id (single item)
    const productMatch = pathname.match(/^\/api\/productos\/([^/]+)$/);
    if (productMatch) {
      const id = Number(productMatch[1]);
      if (!Number.isInteger(id) || id <= 0) {
        return this.buildResponse(
          400,
          { error: 'El id del producto debe ser un número entero positivo' },
          'Identificador inválido en la ruta (400).',
          `El id "${productMatch[1]}" no es un número entero válido. Prueba con /api/productos/1.`,
          undefined,
          startedAt
        );
      }

      const idx = this.products.findIndex((p) => p.id === id);
      if (idx === -1) {
        return this.buildResponse(
          404,
          { error: `Producto ${id} no encontrado` },
          `No existe un producto con id ${id} (404 Not Found).`,
          `No se encontró el producto #${id}. Haz GET /api/productos para ver qué ids existen actualmente.`,
          undefined,
          startedAt
        );
      }

      if (method === 'GET') {
        return this.buildResponse(
          200,
          this.products[idx],
          `Producto #${id} encontrado (200 OK).`,
          undefined,
          undefined,
          startedAt
        );
      }

      if (method === 'PUT') {
        const parsed = this.requireJsonBody(headers, request.body, startedAt);
        if (!parsed.ok) return parsed.response;

        const { nombre, precio, categoria, stock } = parsed.data;
        if (
          typeof nombre !== 'string' ||
          !nombre.trim() ||
          typeof precio !== 'number' ||
          precio <= 0 ||
          typeof categoria !== 'string' ||
          !categoria.trim() ||
          typeof stock !== 'number' ||
          stock < 0
        ) {
          return this.buildResponse(
            400,
            {
              error:
                'PUT requiere el objeto completo: nombre (texto), categoria (texto), precio (>0) y stock (>=0)',
            },
            'PUT requiere enviar todos los campos del producto (400).',
            'PUT reemplaza el recurso completo, así que debes enviar nombre, categoria, precio y stock. Si solo quieres cambiar un campo, usa PATCH.',
            undefined,
            startedAt
          );
        }

        const updated: MockProduct = {
          id,
          nombre: nombre.trim(),
          categoria: categoria.trim().toLowerCase(),
          precio,
          stock: Math.floor(stock),
        };
        this.products[idx] = updated;

        return this.buildResponse(
          200,
          updated,
          `Producto #${id} reemplazado por completo con PUT (200 OK).`,
          undefined,
          undefined,
          startedAt
        );
      }

      if (method === 'PATCH') {
        const parsed = this.requireJsonBody(headers, request.body, startedAt);
        if (!parsed.ok) return parsed.response;

        const current = this.products[idx];
        const next: MockProduct = { ...current };
        let changed = false;

        if ('nombre' in parsed.data) {
          if (typeof parsed.data.nombre !== 'string' || !parsed.data.nombre.trim()) {
            return this.buildResponse(
              400,
              { error: 'nombre debe ser texto no vacío' },
              'Valor inválido para "nombre" (400).',
              'El campo "nombre" debe ser un texto no vacío.',
              undefined,
              startedAt
            );
          }
          next.nombre = parsed.data.nombre.trim();
          changed = true;
        }
        if ('precio' in parsed.data) {
          if (typeof parsed.data.precio !== 'number' || parsed.data.precio <= 0) {
            return this.buildResponse(
              400,
              { error: 'precio debe ser número mayor que 0' },
              'Valor inválido para "precio" (400).',
              'El campo "precio" debe ser un número mayor que 0.',
              undefined,
              startedAt
            );
          }
          next.precio = parsed.data.precio;
          changed = true;
        }
        if ('categoria' in parsed.data) {
          if (typeof parsed.data.categoria !== 'string' || !parsed.data.categoria.trim()) {
            return this.buildResponse(
              400,
              { error: 'categoria debe ser texto no vacío' },
              'Valor inválido para "categoria" (400).',
              'El campo "categoria" debe ser un texto no vacío.',
              undefined,
              startedAt
            );
          }
          next.categoria = parsed.data.categoria.trim().toLowerCase();
          changed = true;
        }
        if ('stock' in parsed.data) {
          if (typeof parsed.data.stock !== 'number' || parsed.data.stock < 0) {
            return this.buildResponse(
              400,
              { error: 'stock debe ser número mayor o igual a 0' },
              'Valor inválido para "stock" (400).',
              'El campo "stock" debe ser un número mayor o igual a 0.',
              undefined,
              startedAt
            );
          }
          next.stock = Math.floor(parsed.data.stock);
          changed = true;
        }

        if (!changed) {
          return this.buildResponse(
            400,
            { error: 'Envía al menos un campo válido para actualizar (nombre, precio, categoria o stock)' },
            'No enviaste ningún campo conocido para actualizar (400).',
            'En PATCH envía al menos un campo válido, por ejemplo: {"precio": 6.5}.',
            undefined,
            startedAt
          );
        }

        this.products[idx] = next;
        return this.buildResponse(
          200,
          next,
          `Producto #${id} actualizado parcialmente con PATCH (200 OK).`,
          undefined,
          undefined,
          startedAt
        );
      }

      if (method === 'DELETE') {
        this.products.splice(idx, 1);
        return this.buildResponse(
          204,
          null,
          `Producto #${id} eliminado correctamente (204 No Content).`,
          undefined,
          undefined,
          startedAt
        );
      }

      return this.buildResponse(
        405,
        { error: `Método ${method} no permitido en /api/productos/${id}` },
        `Método ${method} no permitido en un producto individual (405).`,
        'Sobre un producto por id usa GET, PUT, PATCH o DELETE. Para crear uno nuevo usa POST /api/productos.',
        { allow: 'GET, PUT, PATCH, DELETE' },
        startedAt
      );
    }

    // 5. /api/pedidos (protected with Bearer token)
    if (pathname === '/api/pedidos') {
      const authError = this.requireAuth(headers, startedAt);
      if (authError) return authError;

      if (method === 'GET') {
        return this.buildResponse(
          200,
          { total: this.orders.length, items: [...this.orders] },
          `Autorización válida: se listaron ${this.orders.length} pedido(s) (200 OK).`,
          undefined,
          undefined,
          startedAt
        );
      }

      if (method === 'POST') {
        const parsed = this.requireJsonBody(headers, request.body, startedAt);
        if (!parsed.ok) return parsed.response;

        const { productoId, cantidad } = parsed.data;
        if (typeof productoId !== 'number' || !Number.isInteger(productoId)) {
          return this.buildResponse(
            400,
            { error: 'productoId es obligatorio y debe ser un número entero' },
            'Falta "productoId" numérico (400).',
            'Envía `{"productoId": 1, "cantidad": 2}` usando un id existente de /api/productos.',
            undefined,
            startedAt
          );
        }
        if (typeof cantidad !== 'number' || !Number.isInteger(cantidad) || cantidad <= 0) {
          return this.buildResponse(
            400,
            { error: 'cantidad es obligatoria y debe ser un entero mayor que 0' },
            'El campo "cantidad" debe ser un entero positivo (400).',
            'Indica cuántas unidades pides con un número entero mayor que 0, por ejemplo `"cantidad": 2`.',
            undefined,
            startedAt
          );
        }

        const prod = this.products.find((p) => p.id === productoId);
        if (!prod) {
          return this.buildResponse(
            404,
            { error: `No existe el producto ${productoId}` },
            `Producto #${productoId} no encontrado al crear pedido (404).`,
            `No existe un producto con id ${productoId}. Consulta primero GET /api/productos.`,
            undefined,
            startedAt
          );
        }

        const order: MockOrder = {
          id: this.nextOrderId++,
          productoId: prod.id,
          productoNombre: prod.nombre,
          cantidad,
          total: Number((prod.precio * cantidad).toFixed(2)),
          estado: 'confirmado',
        };
        this.orders.push(order);

        return this.buildResponse(
          201,
          order,
          `Pedido #${order.id} creado para ${cantidad}× ${prod.nombre} (201 Created).`,
          undefined,
          { location: `/api/pedidos/${order.id}` },
          startedAt
        );
      }

      return this.buildResponse(
        405,
        { error: `Método ${method} no permitido en /api/pedidos` },
        `Método ${method} no permitido en /api/pedidos (405).`,
        'En /api/pedidos usa GET para ver tus pedidos o POST para registrar uno nuevo.',
        { allow: 'GET, POST' },
        startedAt
      );
    }

    // 6. Unknown route -> 404
    return this.buildResponse(
      404,
      { error: `Ruta no encontrada: ${pathname}` },
      `La ruta "${pathname}" no existe en este servidor simulado (404 Not Found).`,
      `No existe la ruta "${pathname}". Rutas disponibles: /api/estado, /api/productos, /api/productos/:id, /api/pedidos y /api/error-demo.`,
      undefined,
      startedAt
    );
  }
}
