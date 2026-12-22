# MockHttpRunner — Servidor HTTP simulado offline para Serpixes

El `MockHttpRunner` ([src/core/runners/mockHttp/](../src/core/runners/mockHttp/)) es un servidor REST local 100 % offline que corre dentro de un Web Worker ([workers/mockHttp.worker.ts](../src/core/runners/mockHttp/workers/mockHttp.worker.ts)) con estado reiniciable en memoria. Permite practicar APIs REST y peticiones HTTP reales sin internet, sin puertos abiertos y sin servidores externos.

Incluye la herramienta visual interactiva [HttpRequestPlayground.tsx](../src/features/exercises/components/HttpRequestPlayground.tsx) (disponible en **Práctica → Sandbox → API REST (Mock)** y en modo compacto dentro de los ejercicios `http_request`).

---

## 1. Verbos HTTP soportados

`GET`, `POST`, `PUT`, `PATCH` y `DELETE`.
Cualquier otro verbo (o vacío) devuelve `405 Method Not Allowed` con la cabecera `allow` indicando los métodos válidos.

---

## 2. Rutas soportadas ("Bodega y Mototaxi Serpixes API")

El servidor arranca con **4 productos** (`id: 1..4`), **1 pedido de bodega** (`id: 101`) y **1 viaje de mototaxi** (`id: 1`). Las mutaciones persisten en memoria durante la sesión y se restauran con `reset()` o el botón *"Reiniciar datos del servidor"*.

| Método | Ruta | Cabeceras requeridas | Qué hace | Códigos posibles |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/estado` | Ninguna | Devuelve estado y contadores actuales | `200`, `405` |
| `GET` | `/api/productos` | Ninguna | Lista productos. Soporta `?categoria=bebidas`, `?q=pan`, y paginación `?page=1&limit=2` | `200` |
| `POST` | `/api/productos` | `Content-Type: application/json` | Crea producto (`nombre` texto, `precio` número > 0; `categoria` y `stock >= 0` opcionales). Rechaza duplicados (`409`) y valores de negocio inválidos (`422`) | `201`, `400`, `409`, `415`, `422` |
| `GET` | `/api/productos/:id` | Ninguna | Obtiene un producto por `id` entero positivo | `200`, `400`, `404` |
| `PUT` | `/api/productos/:id` | `Content-Type: application/json` | Reemplaza el producto completo (`nombre`, `categoria`, `precio`, `stock`) | `200`, `400`, `404`, `415`, `422` |
| `PATCH` | `/api/productos/:id` | `Content-Type: application/json` | Actualiza parcialmente 1 o más campos válidos | `200`, `400`, `404`, `415`, `422` |
| `DELETE` | `/api/productos/:id` | Ninguna | Elimina el producto indicado | `204`, `400`, `404` |
| `GET` / `POST` | `/api/pedidos` | `Authorization: Bearer serpixes-demo-token` (+ `Content-Type` en `POST`) | Lista o crea pedidos de bodega (`productoId`, `cantidad > 0`) | `200`, `201`, `400`, `401`, `404`, `415`, `422` |
| `GET` / `POST` | `/api/mototaxi/pedidos` | `Content-Type: application/json` en `POST` | Lista o crea viajes de mototaxi (`pasajero`, `origen`, `destino`, `tarifa > 0`) | `200`, `201`, `400`, `415`, `422` |
| `GET` / `PATCH` / `DELETE` | `/api/mototaxi/pedidos/:id` | `Content-Type: application/json` en `PATCH` | Consulta, actualiza `estado` (`"pendiente"`, `"en_camino"`, `"completado"`) o `destino`, o cancela un viaje | `200`, `204`, `400`, `404`, `415`, `422` |
| `GET` | `/api/admin/caja` | `Authorization: Bearer serpixes-admin-token` | Demuestra la diferencia entre `401` (sin token) y `403` (token normal sin permiso de admin) | `200`, `401`, `403` |
| `GET` | `/api/limite-demo` | Ninguna (o cabecera `X-Simular-Limite: 1` en cualquier ruta) | Simula límite de peticiones con `Retry-After: 5` | `429` |
| `GET` | `/api/lento` | Ninguna | Simula una espera larga (por defecto `800 ms`, configurable con `delayMs`) | `200` |
| `GET` | `/api/timeout-demo` | Ninguna (o opción `simulateTimeout: true`) | Simula fallo de red por tiempo agotado (`status: 0`, `timedOut: true`) | `0 (Timeout)` |
| `GET` | `/api/error-demo` | Ninguna | Simula un fallo interno del servidor | `500` |

> **Nota importante de seguridad:** `serpixes-demo-token` y `serpixes-admin-token` son **tokens falsos locales** creados solo para practicar sin internet. En proyectos reales jamás se escriben claves ni tokens verdaderos dentro del código o ejemplos.

---

## 3. Simulación de latencia y fallo de red (timeout)

- **Espera larga (`delayMs`):** puede activarse pasando `delayMs` en `MockHttpRequest` (hasta 3 000 ms), llamando a `/api/lento`, o activando el interruptor **Simular demora (800 ms)** en `HttpRequestPlayground`.
- **Timeout (`simulateTimeout`):** puede activarse pasando `simulateTimeout: true`, llamando a `/api/timeout-demo`, o activando el interruptor **Simular timeout** en `HttpRequestPlayground`. Devuelve `status: 0`, `timedOut: true` y el mensaje claro: *"La conexión tardó demasiado."*

---

## 4. Códigos de estado y mensajes de error en español

| Código | Significado | Mensaje en español al alumno |
| :--- | :--- | :--- |
| `200` / `201` / `204` | Éxito / Creado / Sin contenido | Explica el resultado (cuántos ítems, id asignado o recurso eliminado). |
| `400` | Petición mal formada | *"No se pudo leer tu comanda JSON. Revisa que todas las claves y textos usen comillas dobles (" ") y no falten comas ni llaves."* o indica el campo faltante. |
| `401` | Sin identificación | *"Esta ruta está protegida. Agrega la cabecera "Authorization: Bearer serpixes-demo-token" (token falso de demostración) para identificarte."* |
| `403` | Sin permiso | *"El mesero reconoció tu pase (401 superado), pero esta zona es solo para administradores (403)."* |
| `404` | No encontrado | *"No se encontró el producto #X. Haz GET /api/productos para ver qué ids existen actualmente."* |
| `405` | Método no permitido | Indica exactamente qué verbos acepta esa ruta (cabecera `allow`). |
| `409` | Conflicto (duplicado) | *"No se puede crear un producto duplicado (409 Conflict). Cambia el nombre o actualiza el existente con PATCH."* |
| `415` | Tipo de contenido no soportado | *"Falta la cabecera "Content-Type: application/json"."* |
| `422` | Regla de negocio inválida | *"Tu JSON está bien escrito, pero un producto no puede costar 0 ni un precio negativo (422)."* |
| `429` | Demasiadas peticiones | *"La cocina está saturada por tantos pedidos seguidos. Lee la cabecera "Retry-After: 5" y espera 5 segundos."* |
| `500` | Error interno del servidor | *"Un código 500 indica un fallo dentro de la cocina (servidor), no en tu pedido."* |
| `0 (Timeout)` | Tiempo agotado | *"La conexión tardó demasiado y el mesero volvió sin respuesta de la cocina (timeout)."* |

---

## 5. Límites: qué NO simula `MockHttpRunner`

- Conexiones reales de red, DNS, TCP ni certificados TLS/HTTPS.
- Política CORS ni peticiones `OPTIONS` preflight.
- Cookies (`Set-Cookie`), sesiones de servidor ni flujos OAuth reales.
- Subida de archivos binarios (`multipart/form-data`), streaming (`SSE`) ni `WebSockets`.
- Caché HTTP (`ETag` / `304 Not Modified`) ni compresión HTTP (`gzip`/`br`).
- Persistencia entre reinicios de la app: al cerrar o pulsar *"Reiniciar datos"*, los datos vuelven al estado inicial.
