# MockExpressRunner — Simulador de Express offline para Serpixes

El `MockExpressRunner` ([src/core/runners/mockExpress/](../src/core/runners/mockExpress/)) es un mini-adaptador educativo de Express (`createMockExpress()`) que ejecuta código de rutas y middlewares **100 % offline**, sin red ni sockets, dentro de un Web Worker ([workers/mockExpress.worker.ts](../src/core/runners/mockExpress/workers/mockExpress.worker.ts)) con límite de tiempo.

Incluye una **demo visual interactiva** ([ExpressPlayground.tsx](../src/features/exercises/components/ExpressPlayground.tsx)) disponible en **Práctica → Sandbox → Express (Mock)**, y alimenta el tipo de ejercicio **`express_handler`** dentro de las lecciones.

> **Importante:** este motor es un **simulador educativo en memoria**. En un proyecto real, Express corre sobre Node.js escuchando un puerto de red con `app.listen()`.

---

## 1. Qué soporta `createMockExpress()`

| Categoría | Elementos soportados | Ejemplo |
| :--- | :--- | :--- |
| **Instancia y Router** | `app` ya listo, `express()`, `const express = require('express')`, `express.Router()`, `app.use('/prefijo', router)` | `const r = express.Router(); r.get('/hola', ...); app.use('/api', r);` |
| **Verbos HTTP** | `app.get`, `app.post`, `app.put`, `app.patch`, `app.delete` | `app.post('/api/pedidos', (req, res) => ...)` |
| **Middlewares** | `app.use(fn)`, `app.use('/ruta', fn)`, `express.json()`, encadenamiento con `next()` | `app.use((req, res, next) => { req.ok = true; next(); })` |
| **Objeto `req`** | `req.params`, `req.query`, `req.body`, `req.headers`, `req.get(nombre)`, `req.method`, `req.path`, `req.url` | `const id = req.params.id; const filtro = req.query.categoria;` |
| **Objeto `res`** | `res.status(code)` encadenable, `res.json(data)`, `res.send(data)`, `res.set(k, v)`, `res.setHeader(k, v)`, `res.sendStatus(code)` | `res.status(201).set('X-App', 'Bodega').json({ ok: true })` |
| **Manejo de errores** | Middleware de 4 argumentos `(err, req, res, next)` activado por `next(err)` o `throw new Error(...)` | `app.use((err, req, res, next) => res.status(500).json({ error: err.message }))` |
| **404 por defecto** | Si ninguna ruta responde, devuelve HTTP `404` con `{ error: "Ruta no encontrada: ...", method, path }` | Automático |

---

## 2. Protección contra bucles y límites de ejecución

- **Límite de tiempo en Worker (`1.5 s`):** si el código contiene un bucle infinito (`while (true) {}`), el Worker se termina automáticamente y muestra: *"Tu código tardó demasiado y se detuvo por seguridad (posible bucle infinito). Revisa tus ciclos while o for."*
- **Límite de pasos de middleware (`64` pasos por petición):** evita ciclos infinitos de `next()`.
- **Ruta colgada:** si un manejador termina sin llamar a `res.json()`, `res.send()` ni `next()`, responde `500` explicando exactamente qué faltó.

---

## 3. Mensajes de error en español (sin culpar, con alternativa)

- **`app.listen(...)`:** *"Este simulador no abre puertos reales con `app.listen()`; quita esa línea y prueba tus rutas directamente con el botón de ejecutar peticiones."*
- **`require('fs')` o `fs.*`:** *"Este simulador no incluye el módulo 'fs' (archivos del disco); guarda tus datos en un arreglo en memoria como `const productos = [...]`."*
- **`require('otro-paquete')`:** *"Este simulador no incluye el módulo 'otro-paquete'; usa `express` (ya disponible) o declara tus datos y funciones directamente en este archivo."*
- **`process.*`:** *"Este simulador no incluye `process` (como `process.env`); usa constantes normales en tu código, por ejemplo `const PUERTO = 3000`."*

---

## 4. Límites: qué NO simula `MockExpressRunner`

- Puertos TCP reales, sockets, HTTPS ni llamadas de red externas (`fetch`, `http`, `net`).
- Acceso al sistema de archivos (`fs`), variables de entorno del sistema operativo (`process.env`) ni paquetes npm externos (`cors`, `helmet`, `morgan`, `mongoose`).
- Motores de plantillas (`res.render`), descarga de archivos (`res.sendFile`), streaming ni cookies firmadas reales.
- Persistencia entre ejecuciones: cada vez que pulsas *"Ejecutar petición"* o *"Probar rutas"*, la app Express arranca en limpio.
