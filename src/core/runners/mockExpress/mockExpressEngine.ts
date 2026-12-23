import type {
  ExpressHttpMethod,
  MockExpressRequest,
  MockExpressResponse,
  MockExpressRunResult,
} from './mockExpressTypes';

const MAX_LAYER_STEPS = 64;

export interface ExpressReq {
  method: ExpressHttpMethod;
  path: string;
  url: string;
  originalUrl: string;
  params: Record<string, string>;
  query: Record<string, string>;
  headers: Record<string, string>;
  body: unknown;
  get: (headerName: string) => string | undefined;
  [key: string]: unknown;
}

export interface ExpressRes {
  statusCode: number;
  headersSent: boolean;
  status: (code: number) => ExpressRes;
  set: (field: string | Record<string, string>, value?: string) => ExpressRes;
  setHeader: (name: string, value: string) => ExpressRes;
  json: (payload: unknown) => ExpressRes;
  send: (payload: unknown) => ExpressRes;
  sendStatus: (code: number) => ExpressRes;
}

export type ExpressNext = (err?: unknown) => void;
export type ExpressHandler = (
  req: ExpressReq,
  res: ExpressRes,
  next: ExpressNext
) => unknown;
export type ExpressErrorHandler = (
  err: unknown,
  req: ExpressReq,
  res: ExpressRes,
  next: ExpressNext
) => unknown;

interface RouteLayer {
  kind: 'route' | 'middleware' | 'router';
  method?: ExpressHttpMethod;
  path: string;
  handler?: ExpressHandler | ExpressErrorHandler;
  router?: MockExpressRouter;
  isErrorHandler?: boolean;
}

function normalizePath(raw: string): string {
  const clean = raw.trim();
  if (!clean || clean === '/') return '/';
  const withSlash = clean.startsWith('/') ? clean : `/${clean}`;
  return withSlash.length > 1 && withSlash.endsWith('/')
    ? withSlash.slice(0, -1)
    : withSlash;
}

function parseUrlParts(rawUrl: string): {
  path: string;
  query: Record<string, string>;
} {
  const trimmed = (rawUrl || '/').trim();
  const qIdx = trimmed.indexOf('?');
  const rawPath = qIdx === -1 ? trimmed : trimmed.slice(0, qIdx);
  const rawQuery = qIdx === -1 ? '' : trimmed.slice(qIdx + 1);
  const query: Record<string, string> = {};
  if (rawQuery) {
    for (const pair of rawQuery.split('&')) {
      if (!pair) continue;
      const eqIdx = pair.indexOf('=');
      if (eqIdx === -1) {
        query[decodeURIComponent(pair)] = '';
      } else {
        const k = decodeURIComponent(pair.slice(0, eqIdx));
        const v = decodeURIComponent(pair.slice(eqIdx + 1));
        query[k] = v;
      }
    }
  }
  return { path: normalizePath(rawPath), query };
}

function matchRoutePattern(
  pattern: string,
  actualPath: string
): { matched: boolean; params: Record<string, string> } {
  const normPattern = normalizePath(pattern);
  const normActual = normalizePath(actualPath);

  if (normPattern === '*' || normPattern === '/*') {
    return { matched: true, params: {} };
  }

  const pParts = normPattern === '/' ? [] : normPattern.slice(1).split('/');
  const aParts = normActual === '/' ? [] : normActual.slice(1).split('/');
  if (pParts.length !== aParts.length) {
    return { matched: false, params: {} };
  }

  const params: Record<string, string> = {};
  for (let i = 0; i < pParts.length; i++) {
    const pSeg = pParts[i];
    const aSeg = aParts[i];
    if (pSeg.startsWith(':')) {
      params[pSeg.slice(1)] = decodeURIComponent(aSeg);
    } else if (pSeg !== aSeg) {
      return { matched: false, params: {} };
    }
  }

  return { matched: true, params };
}

function matchPrefix(
  prefix: string,
  actualPath: string
): { matched: boolean; restPath: string } {
  const normPrefix = normalizePath(prefix);
  const normActual = normalizePath(actualPath);
  if (normPrefix === '/') {
    return { matched: true, restPath: normActual };
  }
  if (normActual === normPrefix) {
    return { matched: true, restPath: '/' };
  }
  if (normActual.startsWith(`${normPrefix}/`)) {
    return { matched: true, restPath: normActual.slice(normPrefix.length) };
  }
  return { matched: false, restPath: normActual };
}

export class MockExpressRouter {
  readonly __isMockExpressRouter = true;
  readonly layers: RouteLayer[] = [];

  private addRoute(
    method: ExpressHttpMethod,
    path: string,
    handlers: Array<ExpressHandler | ExpressErrorHandler>
  ): this {
    for (const h of handlers) {
      if (typeof h !== 'function') {
        throw new Error(
          `app.${method.toLowerCase()}("${path}", ...) necesita una función manejadora (req, res) => { ... }.`
        );
      }
      this.layers.push({
        kind: 'route',
        method,
        path: normalizePath(path),
        handler: h,
        isErrorHandler: h.length === 4,
      });
    }
    return this;
  }

  get(path: string, ...handlers: ExpressHandler[]): this {
    return this.addRoute('GET', path, handlers);
  }

  post(path: string, ...handlers: ExpressHandler[]): this {
    return this.addRoute('POST', path, handlers);
  }

  put(path: string, ...handlers: ExpressHandler[]): this {
    return this.addRoute('PUT', path, handlers);
  }

  patch(path: string, ...handlers: ExpressHandler[]): this {
    return this.addRoute('PATCH', path, handlers);
  }

  delete(path: string, ...handlers: ExpressHandler[]): this {
    return this.addRoute('DELETE', path, handlers);
  }

  use(
    pathOrHandler: string | ExpressHandler | ExpressErrorHandler | MockExpressRouter,
    ...rest: Array<ExpressHandler | ExpressErrorHandler | MockExpressRouter>
  ): this {
    let mountPath = '/';
    let items: Array<ExpressHandler | ExpressErrorHandler | MockExpressRouter> = [];

    if (typeof pathOrHandler === 'string') {
      mountPath = normalizePath(pathOrHandler);
      items = rest;
    } else {
      items = [pathOrHandler, ...rest];
    }

    for (const item of items) {
      if (item && typeof item === 'object' && '__isMockExpressRouter' in item) {
        this.layers.push({
          kind: 'router',
          path: mountPath,
          router: item,
        });
      } else if (typeof item === 'function') {
        this.layers.push({
          kind: 'middleware',
          path: mountPath,
          handler: item,
          isErrorHandler: item.length === 4,
        });
      } else {
        throw new Error(
          'app.use() espera una función middleware (req, res, next) o un Router creado con express.Router().'
        );
      }
    }
    return this;
  }

  listen(): never {
    throw new Error(
      'Este simulador no abre puertos reales con app.listen(); quita esa línea y prueba tus rutas directamente con el botón de ejecutar peticiones.'
    );
  }
}

interface FlatLayer {
  kind: 'route' | 'middleware';
  method?: ExpressHttpMethod;
  path: string;
  handler: ExpressHandler | ExpressErrorHandler;
  isErrorHandler: boolean;
}

function joinPaths(prefix: string, child: string): string {
  const p = normalizePath(prefix);
  const c = normalizePath(child);
  if (p === '/') return c;
  if (c === '/') return p;
  return `${p}${c}`;
}

function flattenLayers(router: MockExpressRouter, basePrefix = '/'): FlatLayer[] {
  const out: FlatLayer[] = [];
  for (const layer of router.layers) {
    const fullPath = joinPaths(basePrefix, layer.path);
    if (layer.kind === 'router' && layer.router) {
      out.push(...flattenLayers(layer.router, fullPath));
    } else if (layer.handler) {
      out.push({
        kind: layer.kind === 'route' ? 'route' : 'middleware',
        method: layer.method,
        path: fullPath,
        handler: layer.handler,
        isErrorHandler: Boolean(layer.isErrorHandler),
      });
    }
  }
  return out;
}

export interface MockExpressFactory {
  (): MockExpressRouter;
  Router: () => MockExpressRouter;
  json: () => ExpressHandler;
}

export function createMockExpress(): MockExpressFactory {
  const factory = (() => new MockExpressRouter()) as MockExpressFactory;
  factory.Router = () => new MockExpressRouter();
  factory.json = () => (_req: ExpressReq, _res: ExpressRes, next: ExpressNext) => {
    if (typeof _req.body === 'string' && _req.body.trim().length > 0) {
      try {
        _req.body = JSON.parse(_req.body);
      } catch {
        const err = new SyntaxError('JSON inválido en el cuerpo de la petición.');
        next(err);
        return;
      }
    }
    next();
  };
  return factory;
}

export async function dispatchMockExpressRequest(
  app: MockExpressRouter,
  request: MockExpressRequest
): Promise<MockExpressResponse> {
  const started = performance.now();
  const method = (request.method || 'GET').toUpperCase() as ExpressHttpMethod;
  const { path, query } = parseUrlParts(request.path || '/');

  const normalizedHeaders: Record<string, string> = {};
  for (const [k, v] of Object.entries(request.headers ?? {})) {
    normalizedHeaders[k.toLowerCase()] = String(v);
  }

  let parsedBody: unknown = request.body;
  if (typeof request.body === 'string' && request.body.trim().length > 0) {
    try {
      parsedBody = JSON.parse(request.body);
    } catch {
      parsedBody = request.body;
    }
  }

  const req: ExpressReq = {
    method,
    path,
    url: request.path || '/',
    originalUrl: request.path || '/',
    params: {},
    query,
    headers: normalizedHeaders,
    body: parsedBody,
    get(headerName: string) {
      return normalizedHeaders[headerName.toLowerCase()];
    },
  };

  let statusCode = 200;
  const resHeaders: Record<string, string> = {};
  let responseBody: unknown = null;
  let rawBody = '';
  let sent = false;

  const res: ExpressRes = {
    get statusCode() {
      return statusCode;
    },
    set statusCode(code: number) {
      statusCode = code;
    },
    get headersSent() {
      return sent;
    },
    status(code: number) {
      statusCode = code;
      return res;
    },
    set(field: string | Record<string, string>, value?: string) {
      if (typeof field === 'string') {
        resHeaders[field.toLowerCase()] = String(value ?? '');
      } else if (field && typeof field === 'object') {
        for (const [k, v] of Object.entries(field)) {
          resHeaders[k.toLowerCase()] = String(v);
        }
      }
      return res;
    },
    setHeader(name: string, value: string) {
      resHeaders[name.toLowerCase()] = String(value);
      return res;
    },
    json(payload: unknown) {
      if (sent) return res;
      sent = true;
      if (!resHeaders['content-type']) {
        resHeaders['content-type'] = 'application/json';
      }
      responseBody = payload;
      rawBody = JSON.stringify(payload, null, 2);
      return res;
    },
    send(payload: unknown) {
      if (sent) return res;
      sent = true;
      if (typeof payload === 'object' && payload !== null) {
        if (!resHeaders['content-type']) {
          resHeaders['content-type'] = 'application/json';
        }
        responseBody = payload;
        rawBody = JSON.stringify(payload, null, 2);
      } else {
        if (!resHeaders['content-type']) {
          resHeaders['content-type'] = 'text/plain; charset=utf-8';
        }
        responseBody = payload ?? '';
        rawBody = String(payload ?? '');
      }
      return res;
    },
    sendStatus(code: number) {
      statusCode = code;
      return res.send(String(code));
    },
  };

  const layers = flattenLayers(app);
  let idx = 0;
  let steps = 0;
  let currentError: unknown = undefined;

  while (idx < layers.length && !sent) {
    steps++;
    if (steps > MAX_LAYER_STEPS) {
      return {
        status: 500,
        headers: { 'content-type': 'application/json' },
        body: {
          error:
            'Demasiados pasos de middleware en una sola petición (posible bucle con next()).',
        },
        rawBody: JSON.stringify(
          {
            error:
              'Demasiados pasos de middleware en una sola petición (posible bucle con next()).',
          },
          null,
          2
        ),
        durationMs: Math.max(1, Math.round(performance.now() - started)),
        error: 'Se superó el límite de pasos de middleware.',
      };
    }

    const layer = layers[idx++];

    if (currentError !== undefined) {
      if (!layer.isErrorHandler) continue;
      if (layer.kind === 'middleware') {
        const pref = matchPrefix(layer.path, path);
        if (!pref.matched) continue;
      }
    } else {
      if (layer.isErrorHandler) continue;
      if (layer.kind === 'route') {
        if (layer.method !== method) continue;
        const m = matchRoutePattern(layer.path, path);
        if (!m.matched) continue;
        req.params = m.params;
      } else {
        const pref = matchPrefix(layer.path, path);
        if (!pref.matched) continue;
      }
    }

    let nextCalled = false;
    let nextErr: unknown = undefined;
    const next: ExpressNext = (err?: unknown) => {
      nextCalled = true;
      if (err !== undefined) {
        nextErr = err;
      }
    };

    try {
      const result =
        currentError !== undefined
          ? (layer.handler as ExpressErrorHandler)(currentError, req, res, next)
          : (layer.handler as ExpressHandler)(req, res, next);

      if (result && typeof (result as Promise<unknown>).then === 'function') {
        await (result as Promise<unknown>);
      }

      if (nextErr !== undefined) {
        currentError = nextErr;
      } else if (nextCalled) {
        currentError = undefined;
      } else if (!sent) {
        // Handler finished without calling res.send/res.json nor next()
        return {
          status: 500,
          headers: { 'content-type': 'application/json' },
          body: {
            error:
              'Tu ruta o middleware terminó sin enviar respuesta (res.json / res.send) ni llamar a next().',
          },
          rawBody: JSON.stringify(
            {
              error:
                'Tu ruta o middleware terminó sin enviar respuesta (res.json / res.send) ni llamar a next().',
            },
            null,
            2
          ),
          durationMs: Math.max(1, Math.round(performance.now() - started)),
          error: 'La ruta no llamó a res.json(), res.send() ni next().',
        };
      }
    } catch (thrown) {
      currentError = thrown;
    }
  }

  if (!sent && currentError !== undefined) {
    const errMsg =
      currentError instanceof Error ? currentError.message : String(currentError);
    res.status(500).json({ error: errMsg || 'Error interno en el servidor simulado' });
  }

  if (!sent) {
    res.status(404).json({
      error: `Ruta no encontrada: ${method} ${path}`,
      method,
      path,
    });
  }

  return {
    status: statusCode,
    headers: resHeaders,
    body: responseBody,
    rawBody,
    durationMs: Math.max(1, Math.round(performance.now() - started)),
  };
}

function createBlockedProxy(label: string, suggestion: string): unknown {
  return new Proxy(
    {},
    {
      get(_target, prop) {
        throw new Error(
          `Este simulador no incluye ${label} (como ${label}.${String(prop)}); ${suggestion}`
        );
      },
    }
  );
}

/**
 * Evaluates student Express code inside a restricted scope and dispatches all simulated requests.
 */
export async function runMockExpressCode(
  code: string,
  requests: MockExpressRequest[]
): Promise<MockExpressRunResult> {
  const started = performance.now();
  const trimmed = (code ?? '').trim();

  if (!trimmed) {
    return {
      ok: false,
      responses: [],
      logs: [],
      durationMs: 1,
      friendlyMessage: 'Escribe tus rutas Express antes de ejecutar.',
      friendlyError:
        'El editor está vacío. Prueba con: app.get("/api/hola", (req, res) => res.json({ mensaje: "Hola" }));',
    };
  }

  const logs: string[] = [];
  const express = createMockExpress();
  const app = express();

  const mockConsole = {
    log: (...args: unknown[]) => {
      logs.push(
        args
          .map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a)))
          .join(' ')
      );
    },
    warn: (...args: unknown[]) => {
      logs.push(args.map(String).join(' '));
    },
    error: (...args: unknown[]) => {
      logs.push(args.map(String).join(' '));
    },
  };

  const mockRequire = (moduleName: string) => {
    const clean = String(moduleName).trim();
    if (clean === 'express') {
      return express;
    }
    if (clean === 'fs' || clean === 'node:fs' || clean === 'fs/promises') {
      throw new Error(
        'Este simulador no incluye el módulo "fs" (archivos del disco); guarda tus datos en un arreglo en memoria como `const productos = [...]`.'
      );
    }
    throw new Error(
      `Este simulador no incluye el módulo "${clean}"; usa \`express\` (ya disponible) o declara tus datos y funciones directamente en este archivo.`
    );
  };

  const blockedFs = createBlockedProxy(
    'fs',
    'guarda tus datos en un arreglo en memoria como `const productos = [...]`.'
  );
  const blockedProcess = createBlockedProxy(
    'process',
    'usa constantes normales en tu código, por ejemplo `const PUERTO = 3000`.'
  );

  // Track if student created their own `const app = express()`
  let activeApp: MockExpressRouter = app;
  const trackedExpress = (() => {
    const created = new MockExpressRouter();
    activeApp = created;
    return created;
  }) as MockExpressFactory;
  trackedExpress.Router = express.Router;
  trackedExpress.json = express.json;

  try {
    const fn = new Function(
      'express',
      'app',
      'Router',
      'require',
      'console',
      'fs',
      'process',
      'fetch',
      'XMLHttpRequest',
      'importScripts',
      'WebSocket',
      'window',
      'document',
      'self',
      'globalThis',
      `"use strict";\n{\n${trimmed}\n}`
    );

    fn(
      trackedExpress,
      app,
      trackedExpress.Router,
      (mod: string) => (mod.trim() === 'express' ? trackedExpress : mockRequire(mod)),
      mockConsole,
      blockedFs,
      blockedProcess,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined
    );
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    const friendlyError =
      err instanceof SyntaxError
        ? `Error de escritura en tu código Express: ${raw}. Revisa llaves { }, paréntesis ( ) y comillas.`
        : raw;

    return {
      ok: false,
      responses: [],
      logs,
      durationMs: Math.max(1, Math.round(performance.now() - started)),
      friendlyMessage: 'No se pudo cargar tu servidor simulado de Express.',
      friendlyError,
    };
  }

  const responses: MockExpressResponse[] = [];
  for (const reqSpec of requests) {
    const res = await dispatchMockExpressRequest(activeApp, reqSpec);
    responses.push(res);
  }

  return {
    ok: true,
    responses,
    logs,
    durationMs: Math.max(1, Math.round(performance.now() - started)),
    friendlyMessage: `Se probaron ${responses.length} petición(es) contra tu app Express simulada.`,
  };
}
