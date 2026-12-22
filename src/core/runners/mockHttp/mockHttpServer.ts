import {
  SUPPORTED_HTTP_METHODS,
  type HttpMethod,
  type MockHttpRequest,
  type MockHttpResponse,
  type MockMototaxiOrder,
  type MockOrder,
  type MockProduct,
} from './mockHttpTypes';

export const DEMO_AUTH_TOKEN = 'serpixes-demo-token';
export const DEMO_ADMIN_TOKEN = 'serpixes-admin-token';

const STATUS_TEXT: Record<number, string> = {
  0: 'Timeout',
  200: 'OK',
  201: 'Created',
  204: 'No Content',
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  405: 'Method Not Allowed',
  409: 'Conflict',
  415: 'Unsupported Media Type',
  422: 'Unprocessable Entity',
  429: 'Too Many Requests',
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

function createInitialMototaxiOrders(): MockMototaxiOrder[] {
  return [
    {
      id: 1,
      pasajero: 'Rosa',
      origen: 'Mercado Central',
      destino: 'Plaza Mayor',
      tarifa: 6,
      estado: 'pendiente',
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
 * Pure offline simulated REST server ("Bodega & Mototaxi Serpixes API").
 * Deterministic, zero network access, resettable in-memory state.
 */
export class MockHttpServer {
  private products: MockProduct[] = createInitialProducts();
  private orders: MockOrder[] = createInitialOrders();
  private mototaxiOrders: MockMototaxiOrder[] = createInitialMototaxiOrders();
  private nextProductId = 5;
  private nextOrderId = 102;
  private nextMototaxiId = 2;
  private requestCounter = 1;

  reset(): void {
    this.products = createInitialProducts();
    this.orders = createInitialOrders();
    this.mototaxiOrders = createInitialMototaxiOrders();
    this.nextProductId = 5;
    this.nextOrderId = 102;
    this.nextMototaxiId = 2;
  }

  buildTimeoutResponse(durationMs = 4000): MockHttpResponse {
    const requestId = `mock-${String(this.requestCounter++).padStart(4, '0')}`;
    return {
      status: 0,
      statusText: STATUS_TEXT[0],
      ok: false,
      timedOut: true,
      headers: {
        'x-powered-by': 'Serpixes-MockHTTP',
        'x-request-id': requestId,
      },
      body: null,
      rawBody: '',
      durationMs,
      friendlyMessage: 'La conexión tardó demasiado.',
      friendlyError:
        'La conexión tardó demasiado y el mesero volvió sin respuesta de la cocina (timeout). Revisa tu señal o intenta de nuevo.',
    };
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
          'Falta la cabecera "Content-Type: application/json". Agrégala en Cabeceras para avisar a la cocina que envías JSON.',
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
          'No se pudo leer tu comanda JSON. Revisa que todas las claves y textos usen comillas dobles (" ") y no falten comas ni llaves.',
          undefined,
          startedAt
        ),
      };
    }
  }

  private requireAuth(
    headers: Record<string, string>,
    startedAt: number,
    requireAdmin = false
  ): MockHttpResponse | null {
    const auth = headers['authorization'] ?? '';
    const isDemo = auth === `Bearer ${DEMO_AUTH_TOKEN}`;
    const isAdmin = auth === `Bearer ${DEMO_ADMIN_TOKEN}`;

    if (!isDemo && !isAdmin) {
      return this.buildResponse(
        401,
        { error: 'Token de autorización ausente o inválido' },
        'Acceso denegado: falta identificación (401).',
        `Esta ruta está protegida. Agrega la cabecera "Authorization: Bearer ${DEMO_AUTH_TOKEN}" (token falso de demostración) para identificarte.`,
        { 'www-authenticate': 'Bearer realm="Serpixes-MockHTTP"' },
        startedAt
      );
    }

    if (requireAdmin && !isAdmin) {
      return this.buildResponse(
        403,
        { error: 'Permisos insuficientes: se requiere rol administrador' },
        'Sin permiso para esta acción (403 Forbidden).',
        'El mesero reconoció tu pase (401 superado), pero esta zona es solo para administradores (403). Necesitas un permiso superior.',
        undefined,
        startedAt
      );
    }

    return null;
  }

  handle(request: MockHttpRequest): MockHttpResponse {
    const startedAt = performance.now();
    const { pathname, query } = parsePathAndQuery(request.path ?? '');

    if (request.simulateTimeout || pathname === '/api/timeout-demo') {
      return this.buildTimeoutResponse(request.delayMs ?? 4000);
    }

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

    // Simulated rate limiting (429 Too Many Requests)
    if (pathname === '/api/limite-demo' || headers['x-simular-limite'] === '1') {
      return this.buildResponse(
        429,
        { error: 'Demasiadas peticiones en poco tiempo', retryAfterSeconds: 5 },
        'Demasiadas peticiones seguidas (429 Too Many Requests).',
        'La cocina está saturada por tantos pedidos seguidos. Lee la cabecera "Retry-After: 5" y espera 5 segundos antes de volver a intentar.',
        { 'retry-after': '5' },
        startedAt
      );
    }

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
          mototaxis: this.mototaxiOrders.length,
        },
        'Servidor simulado activo y respondiendo correctamente (200 OK).',
        undefined,
        undefined,
        startedAt
      );
    }

    // 2. GET /api/lento (simulates slow kitchen response)
    if (pathname === '/api/lento') {
      return this.buildResponse(
        200,
        { mensaje: 'Respuesta recibida tras espera larga', demoraSimuladaMs: request.delayMs ?? 800 },
        'La cocina tardó más de lo normal, pero respondió con éxito (200 OK).',
        undefined,
        undefined,
        startedAt
      );
    }

    // 3. GET /api/error-demo (simulated 500)
    if (pathname === '/api/error-demo') {
      return this.buildResponse(
        500,
        { error: 'Fallo interno simulado en el servidor' },
        'Error interno del servidor simulado (500).',
        'Un código 500 indica un fallo dentro de la cocina (servidor), no en tu pedido. Esta ruta sirve para reconocer errores 5xx.',
        undefined,
        startedAt
      );
    }

    // 4. GET /api/admin/caja (401 without token, 403 with demo token, 200 with admin token)
    if (pathname === '/api/admin/caja') {
      const authError = this.requireAuth(headers, startedAt, true);
      if (authError) return authError;
      return this.buildResponse(
        200,
        { cajaAbierta: true, ventasHoySoles: 245.5 },
        'Acceso de administrador concedido (200 OK).',
        undefined,
        undefined,
        startedAt
      );
    }

    // 5. /api/productos (collection with filters + optional pagination)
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

        const total = items.length;
        const hasPagination = Boolean(query.page || query.limit);
        if (hasPagination) {
          const page = Math.max(1, Number.parseInt(query.page ?? '1', 10) || 1);
          const limit = Math.max(1, Math.min(20, Number.parseInt(query.limit ?? '2', 10) || 2));
          const start = (page - 1) * limit;
          const sliced = items.slice(start, start + limit);
          return this.buildResponse(
            200,
            { total, page, limit, items: sliced },
            `Página ${page} devuelta con ${sliced.length} de ${total} producto(s) (200 OK).`,
            undefined,
            undefined,
            startedAt
          );
        }

        return this.buildResponse(
          200,
          { total, items },
          `Consulta exitosa: se devolvieron ${total} producto(s) (200 OK).`,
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
        if (typeof precio !== 'number' || Number.isNaN(precio)) {
          return this.buildResponse(
            400,
            { error: 'El campo "precio" es obligatorio y debe ser un número' },
            'El campo "precio" falta o no es un número (400).',
            'Incluye `"precio"` como número (sin comillas), por ejemplo: `"precio": 9.5`.',
            undefined,
            startedAt
          );
        }

        // 422 Unprocessable Entity: valid JSON & types, invalid business rules
        if (precio <= 0) {
          return this.buildResponse(
            422,
            { error: 'El precio debe ser mayor que 0', campo: 'precio' },
            'Datos bien escritos pero inválidos por regla de negocio (422).',
            'Tu JSON está bien escrito, pero un producto no puede costar 0 ni un precio negativo (422). Envía un precio mayor que 0.',
            undefined,
            startedAt
          );
        }
        if (stock !== undefined && (typeof stock !== 'number' || stock < 0)) {
          return this.buildResponse(
            422,
            { error: 'El stock no puede ser negativo', campo: 'stock' },
            'Regla de negocio incumplida en "stock" (422).',
            'El formato JSON es correcto, pero el stock no puede ser negativo (422). Usa 0 o un número positivo.',
            undefined,
            startedAt
          );
        }

        // 409 Conflict: duplicate product name
        const duplicate = this.products.find(
          (p) => p.nombre.toLowerCase() === nombre.trim().toLowerCase()
        );
        if (duplicate) {
          return this.buildResponse(
            409,
            { error: `Ya existe el producto "${duplicate.nombre}"`, existingId: duplicate.id },
            `Conflicto: "${duplicate.nombre}" ya existe en el catálogo (409).`,
            `No se puede crear un producto duplicado (409 Conflict). Cambia el nombre o actualiza el #${duplicate.id} con PATCH.`,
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
          stock: typeof stock === 'number' ? Math.floor(stock) : 10,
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

    // 6. /api/productos/:id (single item)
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
          typeof categoria !== 'string' ||
          !categoria.trim() ||
          typeof stock !== 'number'
        ) {
          return this.buildResponse(
            400,
            {
              error:
                'PUT requiere el objeto completo: nombre (texto), categoria (texto), precio (número) y stock (número)',
            },
            'PUT requiere enviar todos los campos del producto (400).',
            'PUT reemplaza la ficha completa, así que debes enviar nombre, categoria, precio y stock. Si solo quieres cambiar un campo, usa PATCH.',
            undefined,
            startedAt
          );
        }

        if (precio <= 0 || stock < 0) {
          return this.buildResponse(
            422,
            { error: 'precio debe ser mayor que 0 y stock mayor o igual a 0' },
            'Valores de negocio inválidos en PUT (422).',
            'El JSON está completo, pero precio debe ser > 0 y stock >= 0 (422 Unprocessable Entity).',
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
              422,
              { error: 'nombre debe ser texto no vacío' },
              'Valor inválido para "nombre" (422).',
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
              422,
              { error: 'precio debe ser número mayor que 0' },
              'Valor inválido para "precio" (422).',
              'El campo "precio" debe ser un número mayor que 0 (422).',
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
              422,
              { error: 'categoria debe ser texto no vacío' },
              'Valor inválido para "categoria" (422).',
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
              422,
              { error: 'stock debe ser número mayor o igual a 0' },
              'Valor inválido para "stock" (422).',
              'El campo "stock" debe ser un número mayor o igual a 0 (422).',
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

    // 7. /api/pedidos (protected with Bearer token)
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
        if (typeof cantidad !== 'number' || !Number.isInteger(cantidad)) {
          return this.buildResponse(
            400,
            { error: 'cantidad es obligatoria y debe ser un número entero' },
            'Falta el campo numérico "cantidad" (400).',
            'Indica cuántas unidades pides con un número entero, por ejemplo `"cantidad": 2`.',
            undefined,
            startedAt
          );
        }
        if (cantidad <= 0) {
          return this.buildResponse(
            422,
            { error: 'cantidad debe ser mayor que 0', campo: 'cantidad' },
            'Cantidad inválida por regla de negocio (422).',
            'Tu JSON está bien formado, pero no puedes pedir 0 ni una cantidad negativa (422). Envía `"cantidad": 1` o mayor.',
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

    // 8. /api/mototaxi/pedidos (collection for U2 CRUD mini-project)
    if (pathname === '/api/mototaxi/pedidos') {
      if (method === 'GET') {
        return this.buildResponse(
          200,
          { total: this.mototaxiOrders.length, items: [...this.mototaxiOrders] },
          `Se listaron ${this.mototaxiOrders.length} pedido(s) de mototaxi (200 OK).`,
          undefined,
          undefined,
          startedAt
        );
      }

      if (method === 'POST') {
        const parsed = this.requireJsonBody(headers, request.body, startedAt);
        if (!parsed.ok) return parsed.response;

        const { pasajero, origen, destino, tarifa } = parsed.data;
        if (
          typeof pasajero !== 'string' ||
          !pasajero.trim() ||
          typeof origen !== 'string' ||
          !origen.trim() ||
          typeof destino !== 'string' ||
          !destino.trim() ||
          typeof tarifa !== 'number'
        ) {
          return this.buildResponse(
            400,
            { error: 'Envía pasajero, origen, destino (texto) y tarifa (número)' },
            'Faltan campos obligatorios del viaje de mototaxi (400).',
            'Envía `{"pasajero": "Luis", "origen": "Bodega", "destino": "Estación", "tarifa": 5}`.',
            undefined,
            startedAt
          );
        }

        if (tarifa <= 0) {
          return this.buildResponse(
            422,
            { error: 'La tarifa debe ser mayor que 0', campo: 'tarifa' },
            'Tarifa inválida (422).',
            'La tarifa debe ser un número mayor que 0 soles (422).',
            undefined,
            startedAt
          );
        }

        const created: MockMototaxiOrder = {
          id: this.nextMototaxiId++,
          pasajero: pasajero.trim(),
          origen: origen.trim(),
          destino: destino.trim(),
          tarifa,
          estado: 'pendiente',
        };
        this.mototaxiOrders.push(created);

        return this.buildResponse(
          201,
          created,
          `Viaje de mototaxi #${created.id} creado para ${created.pasajero} (201 Created).`,
          undefined,
          { location: `/api/mototaxi/pedidos/${created.id}` },
          startedAt
        );
      }

      return this.buildResponse(
        405,
        { error: `Método ${method} no permitido en /api/mototaxi/pedidos` },
        `Método ${method} no permitido en /api/mototaxi/pedidos (405).`,
        'Usa GET para listar viajes o POST para pedir una mototaxi.',
        { allow: 'GET, POST' },
        startedAt
      );
    }

    // 9. /api/mototaxi/pedidos/:id
    const motoMatch = pathname.match(/^\/api\/mototaxi\/pedidos\/([^/]+)$/);
    if (motoMatch) {
      const id = Number(motoMatch[1]);
      if (!Number.isInteger(id) || id <= 0) {
        return this.buildResponse(
          400,
          { error: 'El id del viaje debe ser un número entero positivo' },
          'Identificador inválido en /api/mototaxi/pedidos (400).',
          `Usa un número entero como /api/mototaxi/pedidos/1.`,
          undefined,
          startedAt
        );
      }
      const idx = this.mototaxiOrders.findIndex((m) => m.id === id);
      if (idx === -1) {
        return this.buildResponse(
          404,
          { error: `Viaje #${id} no encontrado` },
          `No existe el viaje de mototaxi #${id} (404 Not Found).`,
          `Haz GET /api/mototaxi/pedidos para ver los viajes activos.`,
          undefined,
          startedAt
        );
      }

      if (method === 'GET') {
        return this.buildResponse(
          200,
          this.mototaxiOrders[idx],
          `Viaje de mototaxi #${id} encontrado (200 OK).`,
          undefined,
          undefined,
          startedAt
        );
      }

      if (method === 'PATCH') {
        const parsed = this.requireJsonBody(headers, request.body, startedAt);
        if (!parsed.ok) return parsed.response;

        const next = { ...this.mototaxiOrders[idx] };
        let changed = false;
        if ('estado' in parsed.data) {
          const est = parsed.data.estado;
          if (est !== 'pendiente' && est !== 'en_camino' && est !== 'completado') {
            return this.buildResponse(
              422,
              { error: 'estado debe ser "pendiente", "en_camino" o "completado"' },
              'Estado de viaje no válido (422).',
              'Los estados válidos son "pendiente", "en_camino" o "completado".',
              undefined,
              startedAt
            );
          }
          next.estado = est;
          changed = true;
        }
        if ('destino' in parsed.data && typeof parsed.data.destino === 'string' && parsed.data.destino.trim()) {
          next.destino = parsed.data.destino.trim();
          changed = true;
        }
        if (!changed) {
          return this.buildResponse(
            400,
            { error: 'Envía "estado" o "destino" para actualizar' },
            'No enviaste campos válidos para actualizar (400).',
            'Envía por ejemplo `{"estado": "en_camino"}`.',
            undefined,
            startedAt
          );
        }
        this.mototaxiOrders[idx] = next;
        return this.buildResponse(
          200,
          next,
          `Viaje #${id} actualizado con PATCH (200 OK).`,
          undefined,
          undefined,
          startedAt
        );
      }

      if (method === 'DELETE') {
        this.mototaxiOrders.splice(idx, 1);
        return this.buildResponse(
          204,
          null,
          `Viaje #${id} cancelado y eliminado (204 No Content).`,
          undefined,
          undefined,
          startedAt
        );
      }

      return this.buildResponse(
        405,
        { error: `Método ${method} no permitido en /api/mototaxi/pedidos/${id}` },
        `Método ${method} no permitido (405).`,
        'Usa GET, PATCH o DELETE sobre un viaje específico.',
        { allow: 'GET, PATCH, DELETE' },
        startedAt
      );
    }

    // 10. Unknown route -> 404
    return this.buildResponse(
      404,
      { error: `Ruta no encontrada: ${pathname}` },
      `La ruta "${pathname}" no existe en este servidor simulado (404 Not Found).`,
      `No existe la ruta "${pathname}". Rutas disponibles: /api/estado, /api/productos, /api/productos/:id, /api/pedidos, /api/mototaxi/pedidos, /api/admin/caja, /api/limite-demo, /api/lento, /api/timeout-demo y /api/error-demo.`,
      undefined,
      startedAt
    );
  }
}
