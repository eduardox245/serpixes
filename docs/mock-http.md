# MockHttpRunner — Servidor HTTP simulado offline para Serpixes

El `MockHttpRunner` ([src/core/runners/mockHttp/](../src/core/runners/mockHttp/)) es un servidor REST local 100 % offline que corre dentro de un Web Worker ([workers/mockHttp.worker.ts](../src/core/runners/mockHttp/workers/mockHttp.worker.ts)) con estado reiniciable en memoria. Permite practicar APIs REST y peticiones HTTP reales sin internet, sin puertos abiertos y sin servidores externos.

También incluye una **herramienta visual interactiva de peticiones** ([HttpRequestPlayground.tsx](../src/features/exercises/components/HttpRequestPlayground.tsx)), disponible desde hoy para pruebas en **Práctica → Sandbox → API REST (Mock)**, y reutilizable en las lecciones del curso `apis-rest`.

---

## 1. Verbos HTTP soportados

`GET`, `POST`, `PUT`, `PATCH` y `DELETE`.
Cualquier otro verbo (o vacío) devuelve `405 Method Not Allowed` con la cabecera `allow` indicando los métodos válidos.

---

## 2. Rutas soportadas ("Bodega Serpixes API")

El servidor arranca con un catálogo inicial de **4 productos** (`id: 1..4`) y **1 pedido** (`id: 101`). Los cambios de `POST`, `PUT`, `PATCH` y `DELETE` persisten durante la sesión y se restauran en cualquier momento con `reset()` (o el botón *"Reiniciar datos del servidor"*).

| Método | Ruta | Cabeceras requeridas | Qué hace | Códigos posibles |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/estado` | Ninguna | Devuelve estado del servidor y contadores actuales | `200`, `405` |
| `GET` | `/api/productos` | Ninguna | Lista productos. Soporta filtros por query: `?categoria=bebidas` y/o `?q=pan` | `200` |
| `POST` | `/api/productos` | `Content-Type: application/json` | Crea un producto nuevo (`nombre` texto obligatorio, `precio` número > 0 obligatorio; `categoria` y `stock` opcionales) | `201`, `400`, `415` |
| `GET` | `/api/productos/:id` | Ninguna | Obtiene un producto por `id` entero positivo | `200`, `400`, `404` |
| `PUT` | `/api/productos/:id` | `Content-Type: application/json` | Reemplaza el producto completo (exige `nombre`, `categoria`, `precio` y `stock`) | `200`, `400`, `404`, `415` |
| `PATCH` | `/api/productos/:id` | `Content-Type: application/json` | Actualiza parcialmente 1 o más campos válidos (`nombre`, `precio`, `categoria`, `stock`) | `200`, `400`, `404`, `415` |
| `DELETE` | `/api/productos/:id` | Ninguna | Elimina el producto indicado | `204`, `400`, `404` |
| `GET` | `/api/pedidos` | `Authorization: Bearer serpixes-demo-token` | Lista pedidos registrados (ruta protegida) | `200`, `401` |
| `POST` | `/api/pedidos` | `Authorization: Bearer serpixes-demo-token` + `Content-Type: application/json` | Crea un pedido (`productoId` entero existente y `cantidad` entero > 0) y calcula el `total` | `201`, `400`, `401`, `404`, `415` |
| `GET` | `/api/error-demo` | Ninguna | Simula un fallo interno del servidor para practicar errores `5xx` | `500` |
| Cualquiera | Cualquier otra ruta | — | Ruta inexistente | `404` |

---

## 3. Cabeceras y cuerpos

- **Cabeceras de entrada:** insensibles a mayúsculas/minúsculas (`Content-Type` y `content-type` funcionan igual).
  - `Content-Type: application/json`: obligatoria en `POST`, `PUT` y `PATCH`. Si falta, responde `415 Unsupported Media Type`.
  - `Authorization: Bearer serpixes-demo-token`: obligatoria en `/api/pedidos`. Si falta o es distinta, responde `401 Unauthorized` con `www-authenticate`.
- **Cabeceras de respuesta:** siempre incluye `x-powered-by: Serpixes-MockHTTP`, `x-request-id: mock-0001` y `content-type: application/json; charset=utf-8` (excepto en `204 No Content`). En `201 Created` añade `location: /api/.../:id`; en `405` añade `allow`.
- **Cuerpos:** se envían como texto JSON en `POST`, `PUT` y `PATCH`. El servidor valida JSON bien formado, que sea un objeto `{ ... }` y que cada campo tenga el tipo correcto.

---

## 4. Cómo se escribe cada respuesta (`MockHttpResponse`)

Cada llamada a `runner.send(request)` devuelve un objeto estructurado:

```ts
{
  status: 201,
  statusText: "Created",
  ok: true,
  headers: {
    "x-powered-by": "Serpixes-MockHTTP",
    "x-request-id": "mock-0003",
    "content-type": "application/json; charset=utf-8",
    "location": "/api/productos/5"
  },
  body: { id: 5, nombre: "Queso fresco", categoria: "lacteos", precio: 9.5, stock: 12 },
  rawBody: "{\n  \"id\": 5,\n  ...\n}",
  durationMs: 1,
  friendlyMessage: "Recurso creado con éxito: \"Queso fresco\" recibió id 5 (201 Created).",
  friendlyError: undefined
}
```

---

## 5. Códigos de estado y mensajes de error en español

Todos los errores `4xx` y `5xx` devuelven un `friendlyError` claro que explica **por qué falló** y **cómo corregirlo**:

| Código | Causa | Mensaje en español al alumno |
| :--- | :--- | :--- |
| `400` | Cuerpo vacío o JSON mal formado | *"No se pudo leer tu JSON. Revisa que todas las claves y textos usen comillas dobles (" ") y no falten comas ni llaves."* |
| `400` | Falta campo o tipo incorrecto (`nombre`, `precio`, `PUT` incompleto, `id` no entero) | Explica exactamente qué campo falta o qué tipo se espera (y recuerda usar `PATCH` si solo quiere cambiar un campo). |
| `401` | Falta o es incorrecto `Authorization` en `/api/pedidos` | *"Esta ruta está protegida. Agrega la cabecera "Authorization: Bearer serpixes-demo-token" para identificarte."* |
| `404` | Ruta o `id` no existe | *"No se encontró el producto #X. Haz GET /api/productos para ver qué ids existen actualmente."* |
| `405` | Verbo no permitido en esa ruta | Indica qué verbos sí acepta esa ruta (por ejemplo `GET, POST` en `/api/productos`). |
| `415` | Falta `Content-Type: application/json` | *"Falta la cabecera "Content-Type: application/json". Agrégala en Cabeceras para avisar al servidor que envías JSON."* |
| `500` | Ruta `/api/error-demo` | *"Un código 500 indica un fallo dentro del servidor, no en tu petición."* |

---

## 6. Límites: qué NO simula `MockHttpRunner`

Para mantenerlo ligero, seguro y 100 % offline, **NO simula**:
- Conexiones de red reales, DNS, TCP ni certificados TLS/HTTPS.
- Política CORS ni peticiones `OPTIONS` preflight.
- Cookies (`Set-Cookie`), sesiones de servidor ni OAuth real.
- Subida de archivos binarios (`multipart/form-data`), imágenes o streaming (`SSE` / `WebSockets`).
- Latencia de red artificial variable, timeouts de red, caché HTTP (`ETag`/`304`) ni límites de tasa (`429`).
- Persistencia entre recargas de la app: al reiniciar la app o pulsar *"Reiniciar datos"*, los datos vuelven al catálogo inicial.
