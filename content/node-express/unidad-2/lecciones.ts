import type { Lesson } from '@/features/exercises/schema';

export const NODE_EXPRESS_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U2): Middlewares y next()
  // =========================================================================
  {
    id: 'exp-u2-l1',
    courseId: 'node-express',
    unitId: 'exp-u2',
    order: 1,
    title: 'Middlewares y next()',
    subtitle: 'Coloca puestos de control que corren antes de tus rutas y ceden el paso con `next()`.',
    gancho:
      'Quieres registrar cada visita en 20 rutas distintas. No copies el mismo código 20 veces.',
    paraQue:
      'Sirve para correr lógica común (registros, cabeceras, permisos) antes de tus rutas.',
    conceptAnalogy:
      'Un middleware es un puesto de control en la entrada. Revisa el pase, sella la ficha y llama a `next()`.',
    dondeDejaDeParecerse:
      'Ojo: si un middleware no responde ni llama a `next()`, el visitante queda detenido en la puerta.',
    analogiaAlternativa:
      'Es una cadena de recepción. Primero te registran, luego te dan pase y al final entras a tu oficina.',
    contextoLocal: 'Agregar cabecera de control y registrar el visitante en la bodega',
    ejemploComentado: {
      title: 'Middleware global con app.use y next()',
      language: 'express',
      lines: [
        {
          code: 'app.use((req, res, next) => {',
          explanation: 'Corre antes de todas las rutas registradas debajo.',
        },
        {
          code: "  res.set('X-Recepcion', 'Activa');",
          explanation: 'Pone un sello común en cada respuesta.',
        },
        {
          code: '  next();',
          explanation: 'Da paso a la siguiente ruta o middleware.',
        },
        {
          code: '});',
          explanation: 'Cierra el middleware.',
        },
        {
          code: "app.get('/api/hola', (req, res) => {",
          explanation: 'Esta ruta ya recibe la cabecera lista.',
        },
        {
          code: "  res.json({ ok: true });",
          explanation: 'Envía la respuesta final.',
        },
        {
          code: '});',
          explanation: 'Cierra la ruta.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar llamar a `next()` cuando el middleware no responde: la petición se queda colgada.',
      'Registrar `app.use(...)` debajo de las rutas: el orden importa, corre de arriba hacia abajo.',
    ],
    terminosGlosario: [
      {
        term: 'Middleware',
        simpleDefinition: 'Función `(req, res, next)` que se ejecuta en el camino entre la petición y la respuesta final.',
        example: 'app.use((req, res, next) => { next(); });',
      },
      {
        term: 'next()',
        simpleDefinition: 'Función que le dice a Express que continúe hacia el siguiente middleware o ruta.',
        example: 'next();',
      },
    ],
    resumen: {
      learnedPoints: [
        'Los middlewares se montan con `app.use((req, res, next) => ...)` arriba de las rutas.',
        'Siempre deben responder (`res.json`/`res.send`) o ceder el paso con `next()`.',
        'Pueden guardar datos en `req` para que la ruta siguiente los lea.',
      ],
      nextLessonTeaser: 'En la siguiente lección validarás datos entrantes antes de guardarlos.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'exp-u2-l1-ex1',
        type: 'multiple_choice',
        prompt: 'Según la analogía del edificio, ¿qué hace llamar a `next()` dentro de un middleware?',
        options: [
          {
            id: 'a',
            label: 'Deja pasar la petición al siguiente control o ruta registrada debajo',
            explanation: '¡Exacto! Sin `next()` la visita se queda detenida en la entrada.',
          },
          {
            id: 'b',
            label: 'Apaga el servidor inmediatamente',
            explanation: '`next()` nunca apaga el servidor; continúa la cadena.',
          },
          {
            id: 'c',
            label: 'Devuelve siempre código 404',
            explanation: '`next()` entrega el turno al siguiente paso, no fuerza 404.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el puesto de control en la entrada.',
          'Al terminar de revisar, el guardia deja pasar.',
          'Continúa hacia la siguiente ruta.',
        ],
        feedbackCorrect: '¡Correcto! `next()` abre el paso en la cadena de Express.',
        feedbackWrong: '`next()` cede el paso al siguiente middleware o ruta.',
        xp: 10,
      },
      {
        id: 'exp-u2-l1-ex2',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa el middleware que agrega un dato a `req` y cede el paso.',
        codeTemplate: "app.___((req, res, next) => {\n  req.sede = 'Lima';\n  ___();\n});",
        options: ['use', 'next', 'get', 'send'],
        answer: ['use', 'next'],
        hints: [
          'Los middlewares se montan con `app.use`.',
          'Para continuar se llama a `next()`.',
          'Completa con `use` y `next`.',
        ],
        feedbackCorrect: '¡Bien! Ahora cualquier ruta debajo puede leer `req.sede`.',
        feedbackWrong: 'Usa `app.use` para registrar el middleware y `next()` para continuar.',
        xp: 10,
      },
      {
        id: 'exp-u2-l1-ex3',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que impide que este middleware corra antes de `GET /api/hola`.',
        lines: [
          "app.get('/api/hola', (req, res) => {",
          '  res.json({ sede: req.sede });',
          '});',
          "app.use((req, res, next) => { req.sede = 'Surco'; next(); });",
        ],
        bugLineIndex: 3,
        fixedLine: "// Mover arriba de app.get: app.use((req, res, next) => { req.sede = 'Surco'; next(); });",
        hints: [
          'Express ejecuta las rutas y middlewares de arriba hacia abajo.',
          'El `app.use` quedó debajo de `app.get`.',
          'El problema está en la línea 4.',
        ],
        feedbackCorrect: '¡Atrapado! El orden en Express manda: `app.use` debe ir antes de las rutas.',
        feedbackWrong: 'En la línea 4, `app.use` está después de `app.get` y nunca corre antes de ella.',
        xp: 15,
      },
      {
        id: 'exp-u2-l1-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa el middleware para que agregue la cabecera `X-Recepcion: Activa` y llame a `next()`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.use((req, res, next) => {\n  res.set('X-Recepcion', 'Activa');\n  // Falta ceder el paso\n});\n\napp.get('/api/ping', (req, res) => {\n  res.json({ pong: true });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.use((req, res, next) => {\n  res.set('X-Recepcion', 'Activa');\n  next();\n});\n\napp.get('/api/ping', (req, res) => {\n  res.json({ pong: true });\n});`,
        requiredTokens: ['app.use', 'next()'],
        testCases: [
          {
            id: 'tc-ping',
            description: 'Responde 200 con pong: true y cabecera X-Recepcion: Activa',
            request: { method: 'GET', path: '/api/ping' },
            expectedStatus: 200,
            expectedJsonIncludes: ['"pong": true'],
            expectedHeaderIncludes: { 'x-recepcion': 'Activa' },
          },
        ],
        hints: [
          'Agrega `next();` dentro de `app.use`.',
          'Sin `next()`, la petición nunca llega a `/api/ping`.',
          'Solución: escribe `next();` antes de `});`.',
        ],
        feedbackCorrect: '¡Excelente! El control selló la cabecera y dejó pasar la petición.',
        feedbackWrong: 'Llama a `next();` dentro del middleware para que llegue a `/api/ping`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l1-ex5',
        type: 'express_handler',
        language: 'express',
        prompt: 'Crea un middleware que guarde `req.cliente = "Rosa"` y llame a `next()`, para que `GET /api/perfil` devuelva `{ cliente: req.cliente }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.use((req, res, next) => {\n  // Asigna req.cliente y llama a next()\n});\n\napp.get('/api/perfil', (req, res) => {\n  res.json({ cliente: req.cliente });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.use((req, res, next) => {\n  req.cliente = 'Rosa';\n  next();\n});\n\napp.get('/api/perfil', (req, res) => {\n  res.json({ cliente: req.cliente });\n});`,
        requiredTokens: ['req.cliente', 'next()'],
        testCases: [
          {
            id: 'tc-perfil',
            description: 'GET /api/perfil devuelve cliente: Rosa',
            request: { method: 'GET', path: '/api/perfil' },
            expectedStatus: 200,
            expectedJsonIncludes: ['Rosa'],
          },
        ],
        hints: [
          'Dentro de `app.use` escribe `req.cliente = "Rosa";`.',
          'En la línea siguiente llama a `next();`.',
          'Prueba con "Probar rutas".',
        ],
        feedbackCorrect: '¡Muy bien! Así comparten información los middlewares con las rutas.',
        feedbackWrong: 'Asigna `req.cliente = "Rosa";` y llama a `next();` en el middleware.',
        xp: 15,
      },
      {
        id: 'exp-u2-l1-ex6',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa el middleware de control: si falta `req.headers["x-pase"]`, responde `401` con `{ error: "Sin pase" }`; si existe, llama a `next()`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.use((req, res, next) => {\n  if (!req.headers['x-pase']) {\n    return res.status(401).json({ error: 'Sin pase' });\n  }\n  // Cede el paso si hay pase\n});\n\napp.get('/api/caja', (req, res) => {\n  res.json({ caja: 'abierta' });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.use((req, res, next) => {\n  if (!req.headers['x-pase']) {\n    return res.status(401).json({ error: 'Sin pase' });\n  }\n  next();\n});\n\napp.get('/api/caja', (req, res) => {\n  res.json({ caja: 'abierta' });\n});`,
        requiredTokens: ['next()', 'status(401)'],
        testCases: [
          {
            id: 'tc-bloqueado',
            description: 'Sin X-Pase responde 401',
            request: { method: 'GET', path: '/api/caja' },
            expectedStatus: 401,
            expectedJsonIncludes: ['Sin pase'],
          },
          {
            id: 'tc-permitido',
            description: 'Con X-Pase responde 200',
            request: {
              method: 'GET',
              path: '/api/caja',
              headers: { 'X-Pase': 'ok' },
            },
            expectedStatus: 200,
            expectedJsonIncludes: ['abierta'],
          },
        ],
        hints: [
          'Agrega `next();` después del bloque `if`.',
          'Cuando falta el pase, `return` detiene la cadena en 401.',
          'Solución: escribe `next();`.',
        ],
        feedbackCorrect: '¡Portero en marcha! Bloquea visitas sin pase y deja entrar las válidas.',
        feedbackWrong: 'Llama a `next();` cuando `req.headers["x-pase"]` sí esté presente.',
        xp: 15,
      },
      {
        id: 'exp-u2-l1-ex7',
        type: 'reorder',
        language: 'express',
        prompt: 'Ordena cómo fluye una petición por un middleware de registro hasta llegar a la ruta.',
        items: [
          'La ruta responde res.json(...)',
          'Llega la petición a la recepción',
          'El middleware corre y llama a next()',
        ],
        correctOrder: [
          'Llega la petición a la recepción',
          'El middleware corre y llama a next()',
          'La ruta responde res.json(...)',
        ],
        hints: [
          'Primero entra la petición.',
          'Luego pasa por el middleware.',
          'Finalmente responde la ruta.',
        ],
        feedbackCorrect: '¡Exacto! Ese es el recorrido completo de una petición en Express.',
        feedbackWrong: 'El orden es: petición → middleware con `next()` → respuesta de la ruta.',
        xp: 10,
      },
      {
        id: 'exp-u2-l1-ex8',
        type: 'multiple_choice',
        prompt: 'Si un middleware detiene una petición inválida con `return res.status(401).json(...)`, ¿debe llamar también a `next()`?',
        options: [
          {
            id: 'a',
            label: 'No, porque ya respondió y no debe seguir hacia la ruta protegida',
            explanation: '¡Exacto! Un middleware o responde o llama a `next()`, nunca las dos cosas.',
          },
          {
            id: 'b',
            label: 'Sí, siempre se llama a `next()` después de `res.json()`',
            explanation: 'Llamar a `next()` después de responder ejecutaría la ruta protegida por error.',
          },
          {
            id: 'c',
            label: 'Debe llamar a `app.listen()`',
            explanation: '`app.listen()` no se llama dentro de middlewares.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el guardia que rechaza una entrada.',
          'Si ya dijo "no pasas", no debe abrir la puerta.',
          'No llama a `next()`.',
        ],
        feedbackCorrect: '¡Correcto! O respondes y cortas, o llamas a `next()`.',
        feedbackWrong: 'Cuando un middleware ya respondió con error, no debe llamar a `next()`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U2): Validar entradas antes de guardar
  // =========================================================================
  {
    id: 'exp-u2-l2',
    courseId: 'node-express',
    unitId: 'exp-u2',
    order: 2,
    title: 'Validar entradas en Express',
    subtitle: 'Comprueba campos obligatorios y reglas de negocio antes de guardar datos.',
    gancho:
      'Un cliente envía un producto sin nombre o con precio negativo (-10 soles). La recepción debe rechazar esa ficha antes de archivarla.',
    paraQue:
      'Sirve para proteger tu servidor contra datos incompletos o imposibles devolviendo `400` o `422`.',
    conceptAnalogy:
      'Validar es revisar el formulario en mostrador. Si falta nombre devuelves `400`; si el precio es negativo, `422`.',
    dondeDejaDeParecerse:
      'Ojo: validar solo en el navegador (frontend) no alcanza, porque cualquiera puede enviar peticiones directas al servidor. Valida siempre en el backend.',
    analogiaAlternativa:
      'Un letrero en la puerta no basta: el recepcionista debe revisar los datos antes de sellar el pedido.',
    contextoLocal: 'Validar nombre y precio positivo al crear productos de bodega',
    ejemploComentado: {
      title: 'Validar campos obligatorios y rango numérico',
      language: 'express',
      lines: [
        {
          code: "app.post('/api/productos', (req, res) => {",
          explanation: 'Recibe un producto nuevo.',
        },
        {
          code: '  const { nombre, precio } = req.body || {};',
          explanation: 'Extrae nombre y precio protegiéndose si req.body viene vacío.',
        },
        {
          code: '  if (!nombre) {',
          explanation: 'Revisa si falta el campo obligatorio nombre.',
        },
        {
          code: "    return res.status(400).json({ error: 'Falta el nombre' });",
          explanation: 'Devuelve 400 (petición incompleta) y corta con return.',
        },
        {
          code: "  if (typeof precio !== 'number' || precio <= 0) {",
          explanation: 'Comprueba que el precio sea un número mayor que 0.',
        },
        {
          code: "    return res.status(422).json({ error: 'Precio debe ser mayor a 0' });",
          explanation: 'Devuelve 422 (formato correcto pero valor inválido).',
        },
        {
          code: '  res.status(201).json({ nombre, precio });',
          explanation: 'Solo si todo es válido, crea y responde 201.',
        },
        {
          code: '});',
          explanation: 'Cierra la ruta.',
        },
      ],
    },
    erroresComunes: [
      'Confiar solo en la validación del formulario web y omitir la validación en Express.',
      'Guardar el dato antes de validarlo: siempre valida primero y guarda después.',
    ],
    terminosGlosario: [
      {
        term: 'Validación en servidor',
        simpleDefinition: 'Revisión de campos obligatorios, tipos y rangos dentro del backend antes de guardar.',
        example: 'if (precio <= 0) return res.status(422).json(...);',
      },
    ],
    resumen: {
      learnedPoints: [
        'Valida siempre en el servidor antes de guardar o procesar datos.',
        'Usa `400` si faltan campos obligatorios y `422` si un valor rompe reglas (como precio negativo).',
        'Usa `req.body || {}` para no romper la app si llega un cuerpo vacío.',
      ],
      nextLessonTeaser: 'En la próxima lección centralizarás fallos inesperados con el middleware de errores de 4 argumentos.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'exp-u2-l2-ex1',
        type: 'multiple_choice',
        prompt: '¿Por qué es obligatorio validar los datos en Express aunque el formulario web ya los revise?',
        options: [
          {
            id: 'a',
            label: 'Porque cualquiera puede enviar peticiones HTTP directas al servidor sin pasar por el formulario',
            explanation: '¡Exacto! El servidor es la última línea de defensa de tus datos.',
          },
          {
            id: 'b',
            label: 'Porque el navegador no puede revisar si un campo está vacío',
            explanation: 'El navegador sí puede, pero esa revisión se puede saltar fácilmente.',
          },
          {
            id: 'c',
            label: 'Porque Express borra `req.body` si no hay un `if`',
            explanation: 'Express no borra `req.body` por falta de `if`.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el aviso "Ojo" de esta lección.',
          'Alguien puede llamar a tu API sin usar tu página web.',
          'Cualquiera puede enviar peticiones directas al servidor.',
        ],
        feedbackCorrect: '¡Correcto! La validación real de seguridad siempre vive en el servidor.',
        feedbackWrong: 'Valida siempre en Express porque cualquiera puede llamar a la API directo.',
        xp: 10,
      },
      {
        id: 'exp-u2-l2-ex2',
        type: 'match_pairs',
        prompt: 'Relaciona cada situación de entrada con su código HTTP correspondiente.',
        pairs: [
          { id: 'p1', left: 'Falta el campo obligatorio nombre', right: '400 Bad Request' },
          { id: 'p2', left: 'Precio llega como -5 soles', right: '422 Unprocessable Entity' },
          { id: 'p3', left: 'Nombre y precio válidos guardados', right: '201 Created' },
        ],
        hints: [
          'Faltan campos → `400`.',
          'Valor imposible (`-5`) → `422`.',
          'Todo válido y guardado → `201`.',
        ],
        feedbackCorrect: '¡Clarísimo! Tu API explica exactamente qué falló en cada caso.',
        feedbackWrong: 'Revisa: falta campo → 400, precio negativo → 422, creado → 201.',
        xp: 10,
      },
      {
        id: 'exp-u2-l2-ex3',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa la validación para rechazar un precio menor o igual a cero.',
        codeTemplate: "if (typeof precio !== 'number' || precio ___ 0) {\n  return res.status(___).json({ error: 'Precio inválido' });\n}",
        options: ['<=', '422', '201', '>'],
        answer: ['<=', '422'],
        hints: [
          'Rechazamos precios menores o iguales a 0 (`<=`).',
          'El código para valor de negocio inválido es `422`.',
          'Completa con `<=` y `422`.',
        ],
        feedbackCorrect: '¡Exacto! Ningún precio negativo o cero pasará a tu bodega.',
        feedbackWrong: 'Usa `<=` para rechazar 0 o negativos y código `422`.',
        xp: 10,
      },
      {
        id: 'exp-u2-l2-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa `POST /api/productos`: si falta `nombre`, devuelve `400` con `{ error: "Falta nombre" }`; si viene, devuelve `201`.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.post('/api/productos', (req, res) => {\n  const { nombre } = req.body || {};\n  // Si falta nombre responde 400\n  res.status(201).json({ nombre });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.post('/api/productos', (req, res) => {\n  const { nombre } = req.body || {};\n  if (!nombre) {\n    return res.status(400).json({ error: 'Falta nombre' });\n  }\n  res.status(201).json({ nombre });\n});`,
        requiredTokens: ['status(400)', 'if'],
        testCases: [
          {
            id: 'tc-sin-nombre',
            description: 'Sin nombre devuelve 400',
            request: { method: 'POST', path: '/api/productos', body: '{}' },
            expectedStatus: 400,
            expectedJsonIncludes: ['Falta nombre'],
          },
          {
            id: 'tc-con-nombre',
            description: 'Con nombre Pan devuelve 201',
            request: { method: 'POST', path: '/api/productos', body: '{"nombre":"Pan"}' },
            expectedStatus: 201,
            expectedJsonIncludes: ['Pan'],
          },
        ],
        hints: [
          'Agrega `if (!nombre) { return res.status(400).json({ error: "Falta nombre" }); }`.',
          'No olvides el `return`.',
          'Prueba ambos casos con "Probar rutas".',
        ],
        feedbackCorrect: '¡Bien validado! Sin nombre no pasa, con nombre se crea.',
        feedbackWrong: 'Valida `if (!nombre) return res.status(400).json({ error: "Falta nombre" });`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l2-ex5',
        type: 'express_handler',
        language: 'express',
        prompt: 'En `POST /api/precios`, rechaza con `422` y `{ error: "Precio inválido" }` si `precio <= 0`; si es positivo, devuelve `201`.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.post('/api/precios', (req, res) => {\n  const { precio } = req.body || {};\n  if (typeof precio !== 'number' || precio <= 0) {\n    return res.status(200).json({ error: 'Precio inválido' });\n  }\n  res.status(201).json({ precio });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.post('/api/precios', (req, res) => {\n  const { precio } = req.body || {};\n  if (typeof precio !== 'number' || precio <= 0) {\n    return res.status(422).json({ error: 'Precio inválido' });\n  }\n  res.status(201).json({ precio });\n});`,
        requiredTokens: ['status(422)'],
        testCases: [
          {
            id: 'tc-negativo',
            description: 'Precio -5 devuelve 422',
            request: { method: 'POST', path: '/api/precios', body: '{"precio":-5}' },
            expectedStatus: 422,
            expectedJsonIncludes: ['Precio inválido'],
          },
          {
            id: 'tc-positivo',
            description: 'Precio 12 devuelve 201',
            request: { method: 'POST', path: '/api/precios', body: '{"precio":12}' },
            expectedStatus: 201,
            expectedJsonIncludes: ['12'],
          },
        ],
        hints: [
          'Cambia `status(200)` por `status(422)`.',
          'Prueba ambos casos.',
          'Solución: `return res.status(422).json({ error: "Precio inválido" });`',
        ],
        feedbackCorrect: '¡Exacto! El código 422 avisa que el precio viola la regla de negocio.',
        feedbackWrong: 'Cambia el código de error a `422` cuando `precio <= 0`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l2-ex6',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que guarda el producto antes de comprobar si el precio es válido.',
        lines: [
          "app.post('/api/items', (req, res) => {",
          '  items.push(req.body);',
          "  if (req.body.precio <= 0) return res.status(422).json({ error: 'Inválido' });",
          '  res.status(201).json(req.body);',
          '});',
        ],
        bugLineIndex: 1,
        fixedLine: '  // Mover items.push(req.body) después de la validación',
        hints: [
          'Si guardas primero y validas después, el dato malo ya quedó en `items`.',
          'Mira la línea 2.',
          '`items.push` debe ir después del `if`.',
        ],
        feedbackCorrect: '¡Buen ojo! Siempre valida primero y guarda después.',
        feedbackWrong: 'La línea 2 guarda antes de validar; `items.push` debe ir debajo del `if`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l2-ex7',
        type: 'reorder',
        language: 'express',
        prompt: 'Ordena los pasos correctos dentro de `POST /api/productos`.',
        items: [
          'Guardar en el arreglo y responder 201',
          'Extraer campos de req.body || {}',
          'Validar que nombre exista y precio > 0',
        ],
        correctOrder: [
          'Extraer campos de req.body || {}',
          'Validar que nombre exista y precio > 0',
          'Guardar en el arreglo y responder 201',
        ],
        hints: [
          'Primero lees los datos.',
          'Luego los validas.',
          'Solo al final guardas y respondes 201.',
        ],
        feedbackCorrect: '¡Orden seguro! Leer → validar → guardar.',
        feedbackWrong: 'El orden siempre es: extraer → validar → guardar y responder 201.',
        xp: 10,
      },
      {
        id: 'exp-u2-l2-ex8',
        type: 'express_handler',
        language: 'express',
        prompt: 'Crea un middleware `validarCliente` que rechace con `400` si falta `req.body.cliente`, y úsalo en `POST /api/pedidos`.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\nfunction validarCliente(req, res, next) {\n  if (!req.body || !req.body.cliente) {\n    return res.status(400).json({ error: 'Falta cliente' });\n  }\n  next();\n}\n\napp.post('/api/pedidos', validarCliente, (req, res) => {\n  res.status(201).json({ cliente: req.body.cliente });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\nfunction validarCliente(req, res, next) {\n  if (!req.body || !req.body.cliente) {\n    return res.status(400).json({ error: 'Falta cliente' });\n  }\n  next();\n}\n\napp.post('/api/pedidos', validarCliente, (req, res) => {\n  res.status(201).json({ cliente: req.body.cliente });\n});`,
        requiredTokens: ['validarCliente', 'next()'],
        testCases: [
          {
            id: 'tc-sin-cliente',
            description: 'Sin cliente devuelve 400',
            request: { method: 'POST', path: '/api/pedidos', body: '{}' },
            expectedStatus: 400,
            expectedJsonIncludes: ['Falta cliente'],
          },
          {
            id: 'tc-con-cliente',
            description: 'Con cliente Camila devuelve 201',
            request: { method: 'POST', path: '/api/pedidos', body: '{"cliente":"Camila"}' },
            expectedStatus: 201,
            expectedJsonIncludes: ['Camila'],
          },
        ],
        hints: [
          'Observa cómo `validarCliente` se pasa como segundo argumento de `app.post`.',
          'Pulsa "Probar rutas" para ver los dos casos.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Genial! Separar la validación en su propio middleware deja tus rutas súper limpias.',
        feedbackWrong: 'Pasa `validarCliente` antes del manejador en `app.post("/api/pedidos", validarCliente, ...)`.',
        xp: 15,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U2): Manejo de errores (middleware de 4 argumentos)
  // =========================================================================
  {
    id: 'exp-u2-l3',
    courseId: 'node-express',
    unitId: 'exp-u2',
    order: 3,
    title: 'Manejo de errores en Express',
    subtitle: 'Atrapa fallos en un solo lugar usando `next(err)` y el middleware de 4 argumentos.',
    gancho:
      'Si ocurre un fallo dentro de una oficina, la recepción no debe quedarse muda. Tampoco debe mostrar código interno.',
    paraQue:
      'Sirve para centralizar errores y devolver un JSON limpio con código `500`.',
    conceptAnalogy:
      '`(err, req, res, next)` es la oficina de reclamos al final del pasillo. Al llamar `next(err)`, Express salta directo allí.',
    dondeDejaDeParecerse:
      'Ojo (Express 4 y 5): Express 5 atrapa errores `async` solo; Express 4 pedía `next(err)`. Usar `next(err)` funciona en ambos.',
    analogiaAlternativa:
      'Sin los 4 parámetros `(err, req, res, next)`, Express cree que es un middleware normal. No le enviará los errores.',
    contextoLocal: 'Responder un error JSON ordenado cuando falla un pedido en la bodega',
    ejemploComentado: {
      title: 'Enviar un error con next(err) y atraparlo al final',
      language: 'express',
      lines: [
        {
          code: "app.get('/api/fallo', (req, res, next) => {",
          explanation: 'Recibe next para poder avisar un error.',
        },
        {
          code: "  next(new Error('Sin stock en almacén'));",
          explanation: 'Al pasar un error a next(), salta a la oficina de errores.',
        },
        {
          code: '});',
          explanation: 'Cierra la ruta.',
        },
        {
          code: 'app.use((err, req, res, next) => {',
          explanation: 'DEBE tener 4 parámetros exactos e ir al final de tus rutas.',
        },
        {
          code: '  res.status(500).json({ error: err.message });',
          explanation: 'Devuelve un JSON limpio con el mensaje del error.',
        },
        {
          code: '});',
          explanation: 'Cierra el manejador de errores.',
        },
      ],
    },
    erroresComunes: [
      'Escribir solo 3 parámetros `(err, req, res)` en el manejador de errores: Express exige los 4 (`err, req, res, next`) para reconocerlo.',
      'Poner el middleware de errores arriba de las rutas: siempre debe ir al FINAL.',
    ],
    terminosGlosario: [
      {
        term: 'Middleware de error',
        simpleDefinition: 'Función con exactamente 4 parámetros `(err, req, res, next)` colocada al final para atrapar fallos.',
        example: 'app.use((err, req, res, next) => res.status(500).json({ error: err.message }));',
      },
    ],
    resumen: {
      learnedPoints: [
        'Llamar a `next(err)` salta directo al middleware de errores.',
        'Express solo reconoce un middleware de error si tiene 4 parámetros: `(err, req, res, next)`.',
        'Colócalo al final de tus rutas; usar `next(err)` es compatible con Express 4 y 5.',
      ],
      nextLessonTeaser: 'En la próxima lección practicarás actualizar (`PUT`/`PATCH`) y borrar (`DELETE`) en Express.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'exp-u2-l3-ex1',
        type: 'multiple_choice',
        prompt: '¿Cuántos parámetros debe declarar una función en `app.use(...)` para que Express la reconozca como middleware de errores?',
        options: [
          {
            id: 'a',
            label: 'Exactamente 4: `(err, req, res, next)`',
            explanation: '¡Exacto! Express revisa que tenga 4 parámetros.',
          },
          {
            id: 'b',
            label: 'Solo 2: `(req, res)`',
            explanation: 'Con 2 parámetros Express la trata como middleware normal, no de errores.',
          },
          {
            id: 'c',
            label: 'Ninguno: `()`',
            explanation: 'Sin los 4 parámetros no recibe `err`.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Fíjate en la línea 4 del ejemplo comentado.',
          'Empieza con `err` y termina con `next`.',
          'Son exactamente 4 parámetros.',
        ],
        feedbackCorrect: '¡Correcto! `(err, req, res, next)` es la firma oficial de errores en Express.',
        feedbackWrong: 'Express exige exactamente 4 parámetros: `(err, req, res, next)`.',
        xp: 10,
      },
      {
        id: 'exp-u2-l3-ex2',
        type: 'multiple_choice',
        prompt: '¿Qué diferencia existe entre Express 4 y Express 5 al lanzar un error dentro de una ruta `async`?',
        options: [
          {
            id: 'a',
            label: 'Express 5 atrapa el rechazo automáticamente y lo pasa al middleware de error; Express 4 requería `try/catch` y `next(err)`',
            explanation: '¡Exacto! Por eso usar `next(err)` funciona bien en ambas versiones.',
          },
          {
            id: 'b',
            label: 'Express 5 eliminó el middleware de errores de 4 argumentos',
            explanation: 'El middleware de 4 argumentos sigue igual en Express 5.',
          },
          {
            id: 'c',
            label: 'Express 5 no permite funciones `async`',
            explanation: 'Express 5 mejora el soporte de funciones `async`.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el aviso "Ojo (Express 4 frente a 5)".',
          'En Express 5 las promesas rechazadas llegan solas al manejador de errores.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Excelente! Conoces una de las mayores mejoras de Express 5.',
        feedbackWrong: 'Express 5 atrapa rechazos `async` automáticamente; Express 4 exigía `next(err)` manual.',
        xp: 10,
      },
      {
        id: 'exp-u2-l3-ex3',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa el middleware de errores para responder `500` con `err.message`.',
        codeTemplate: 'app.use((___, req, res, next) => {\n  res.status(___).json({ error: err.message });\n});',
        options: ['err', '500', '200', 'body'],
        answer: ['err', '500'],
        hints: [
          'El primer parámetro es `err`.',
          'El código para error interno del servidor es `500`.',
          'Completa con `err` y `500`.',
        ],
        feedbackCorrect: '¡Exacto! Ya tienes tu oficina de errores al final del pasillo.',
        feedbackWrong: 'Usa `err` como primer parámetro y `500` como código de estado.',
        xp: 10,
      },
      {
        id: 'exp-u2-l3-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa el middleware de errores de 4 argumentos para que atrape `next(new Error("Sin stock"))` y devuelva `500` con `{ aviso: err.message }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/fallo', (req, res, next) => {\n  next(new Error('Sin stock'));\n});\n\n// Agrega aquí app.use((err, req, res, next) => ...)\n`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/fallo', (req, res, next) => {\n  next(new Error('Sin stock'));\n});\n\napp.use((err, req, res, next) => {\n  res.status(500).json({ aviso: err.message });\n});`,
        requiredTokens: ['(err,req,res,next)', 'status(500)'],
        testCases: [
          {
            id: 'tc-err',
            description: 'Atrapa el error y responde 500 con aviso: Sin stock',
            request: { method: 'GET', path: '/api/fallo' },
            expectedStatus: 500,
            expectedJsonIncludes: ['Sin stock', 'aviso'],
          },
        ],
        hints: [
          'Declara `app.use((err, req, res, next) => { ... });` al final.',
          'Dentro responde `res.status(500).json({ aviso: err.message });`.',
          'Recuerda dejar los 4 parámetros exactos.',
        ],
        feedbackCorrect: '¡Atrapado con elegancia! La oficina de errores respondió un JSON limpio.',
        feedbackWrong: 'Agrega `app.use((err, req, res, next) => { res.status(500).json({ aviso: err.message }); });`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l3-ex5',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que impide que Express reconozca este manejador de errores.',
        lines: [
          "app.get('/api/boom', (req, res, next) => next(new Error('Fallo')));",
          'app.use((err, req, res) => {',
          '  res.status(500).json({ error: err.message });',
          '});',
        ],
        bugLineIndex: 1,
        fixedLine: 'app.use((err, req, res, next) => {',
        hints: [
          'Cuenta cuántos parámetros tiene la función de la línea 2.',
          'Solo tiene 3: falta `next`.',
          'El error está en la línea 2.',
        ],
        feedbackCorrect: '¡Buen ojo! Sin el cuarto parámetro `next`, Express lo ignora como manejador de errores.',
        feedbackWrong: 'En la línea 2 falta el cuarto parámetro `next`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l3-ex6',
        type: 'express_handler',
        language: 'express',
        prompt: 'En `GET /api/dividir/:n`, si `req.params.n === "0"`, llama a `next(new Error("No se divide entre cero"))`; si no, responde `{ ok: true }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/dividir/:n', (req, res, next) => {\n  if (req.params.n === '0') {\n    return next(new Error('No se divide entre cero'));\n  }\n  res.json({ ok: true });\n});\n\napp.use((err, req, res, next) => {\n  res.status(400).json({ error: err.message });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/dividir/:n', (req, res, next) => {\n  if (req.params.n === '0') {\n    return next(new Error('No se divide entre cero'));\n  }\n  res.json({ ok: true });\n});\n\napp.use((err, req, res, next) => {\n  res.status(400).json({ error: err.message });\n});`,
        requiredTokens: ['next(new Error'],
        testCases: [
          {
            id: 'tc-cero',
            description: 'Con /0 pasa al middleware de error y responde 400',
            request: { method: 'GET', path: '/api/dividir/0' },
            expectedStatus: 400,
            expectedJsonIncludes: ['No se divide entre cero'],
          },
          {
            id: 'tc-ok',
            description: 'Con /5 responde 200',
            request: { method: 'GET', path: '/api/dividir/5' },
            expectedStatus: 200,
            expectedJsonIncludes: ['"ok": true'],
          },
        ],
        hints: [
          'Pulsa "Probar rutas" para ver cómo `/0` salta al middleware de 4 argumentos.',
          'Verifica el 400 y el 200.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Excelente! Viste en vivo cómo `next(err)` salta directo al manejador final.',
        feedbackWrong: 'Usa `return next(new Error("No se divide entre cero"))` cuando `n === "0"`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l3-ex7',
        type: 'reorder',
        language: 'express',
        prompt: 'Ordena las secciones de un archivo Express bien estructurado.',
        items: [
          'Middleware de errores (err, req, res, next)',
          'Middlewares globales (express.json, registro)',
          'Rutas de la aplicación (app.get, app.post)',
        ],
        correctOrder: [
          'Middlewares globales (express.json, registro)',
          'Rutas de la aplicación (app.get, app.post)',
          'Middleware de errores (err, req, res, next)',
        ],
        hints: [
          'Primero van los controles globales.',
          'En el medio van las rutas.',
          'El middleware de errores siempre va al final.',
        ],
        feedbackCorrect: '¡Arquitectura limpia! Globales → rutas → errores al final.',
        feedbackWrong: 'El orden es: middlewares globales → rutas → middleware de errores al final.',
        xp: 10,
      },
      {
        id: 'exp-u2-l3-ex8',
        type: 'multiple_choice',
        prompt: '¿Dónde debe colocarse el middleware de errores `(err, req, res, next)`?',
        options: [
          {
            id: 'a',
            label: 'Al final, después de todas las rutas',
            explanation: '¡Exacto! Así atrapa los errores de cualquier ruta declarada arriba.',
          },
          {
            id: 'b',
            label: 'Antes de `const app = express()`',
            explanation: 'Antes de crear `app` ni siquiera existe `app.use`.',
          },
          {
            id: 'c',
            label: 'Al principio, antes de todas las rutas',
            explanation: 'Si va antes de las rutas, ningún error posterior lo alcanzará.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda que Express recorre el archivo de arriba hacia abajo.',
          'Un error en una ruta baja hacia lo que está debajo.',
          'Siempre va al final.',
        ],
        feedbackCorrect: '¡Correcto! Al final de todo, listo para atrapar cualquier fallo.',
        feedbackWrong: 'El middleware de errores siempre debe ir al final, debajo de todas las rutas.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U2): Actualizar y borrar (PUT, PATCH, DELETE)
  // =========================================================================
  {
    id: 'exp-u2-l4',
    courseId: 'node-express',
    unitId: 'exp-u2',
    order: 4,
    title: 'Actualizar y borrar: PUT, PATCH y DELETE',
    subtitle: 'Completa el ciclo CRUD modificando y retirando registros en Express.',
    gancho:
      'Un cliente cambia el estado de su pedido a `"entregado"` o cancela un ítem. Necesitas ventanillas para editar y borrar.',
    paraQue:
      'Sirve para ofrecer operaciones completas de edición parcial (`PATCH`), reemplazo (`PUT`) y borrado (`DELETE`).',
    conceptAnalogy:
      '`PATCH` corrige un solo renglón de la ficha, `PUT` cambia la ficha entera y `DELETE` la retira del archivero.',
    dondeDejaDeParecerse:
      'Ojo: al editar o borrar por `:id`, revisa primero si el elemento existe. Si falta, devuelve `404`.',
    analogiaAlternativa:
      'Es igual que en la oficina: antes de corregir o archivar un expediente, confirmas que ese número exista.',
    contextoLocal: 'Cambiar el precio de un producto o cancelar un pedido en Express',
    ejemploComentado: {
      title: 'PATCH para editar y DELETE para borrar por :id',
      language: 'express',
      lines: [
        {
          code: "app.patch('/api/productos/:id', (req, res) => {",
          explanation: 'Actualiza solo los campos enviados en req.body.',
        },
        {
          code: '  const item = productos.find((p) => p.id === req.params.id);',
          explanation: 'Busca el producto por :id.',
        },
        {
          code: "  if (!item) return res.status(404).json({ error: 'No existe' });",
          explanation: 'Si no existe, devuelve 404.',
        },
        {
          code: '  item.precio = req.body.precio;',
          explanation: 'Modifica solo el precio.',
        },
        {
          code: '  res.json(item);',
          explanation: 'Devuelve la ficha actualizada.',
        },
        {
          code: '});',
          explanation: 'Cierra PATCH.',
        },
      ],
    },
    erroresComunes: [
      'Usar `findIndex` sin revisar `idx === -1`: hacer `splice(-1, 1)` borraría el ÚLTIMO elemento por accidente.',
      'Confundir `app.delete` con `app.remove`: en Express el método es `app.delete`.',
    ],
    terminosGlosario: [
      {
        term: 'splice',
        simpleDefinition: 'Método de arreglos en JavaScript que quita elementos por su posición (`arr.splice(idx, 1)`).',
        example: 'pedidos.splice(idx, 1);',
      },
    ],
    resumen: {
      learnedPoints: [
        '`app.patch` actualiza campos puntuales y `app.put` reemplaza el recurso completo.',
        '`app.delete` elimina el elemento comprobando primero que exista (`idx === -1` → `404`).',
        'Nunca hagas `splice(-1, 1)` sin comprobar que `idx !== -1`.',
      ],
      nextLessonTeaser: 'En la próxima lección organizarás rutas grandes por secciones usando `express.Router()`.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'exp-u2-l4-ex1',
        type: 'match_pairs',
        prompt: 'Relaciona cada método de Express con la acción que representa.',
        pairs: [
          { id: 'p1', left: 'app.patch', right: 'Cambiar uno o pocos campos' },
          { id: 'p2', left: 'app.put', right: 'Reemplazar la ficha completa' },
          { id: 'p3', left: 'app.delete', right: 'Eliminar el recurso' },
        ],
        hints: [
          'PATCH es parche parcial.',
          'PUT reemplaza todo.',
          'DELETE elimina.',
        ],
        feedbackCorrect: '¡Exacto! Cada verbo comunica claramente la intención.',
        feedbackWrong: 'Recuerda: PATCH parcial, PUT reemplazo total, DELETE eliminar.',
        xp: 10,
      },
      {
        id: 'exp-u2-l4-ex2',
        type: 'multiple_choice',
        prompt: 'En `app.delete`, si `findIndex(...)` devuelve `-1` y ejecutas `productos.splice(-1, 1)` sin revisar, ¿qué ocurre?',
        options: [
          {
            id: 'a',
            label: 'Borra por accidente el último producto del arreglo',
            explanation: '¡Exacto! En JavaScript `-1` apunta al último elemento. Revisa siempre `if (idx === -1)`.',
          },
          {
            id: 'b',
            label: 'No hace nada y devuelve 404 solo',
            explanation: '`splice(-1, 1)` sí borra el último elemento.',
          },
          {
            id: 'c',
            label: 'Agrega un producto nuevo',
            explanation: '`splice` con `1` elimina un elemento.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el primer error común de esta lección.',
          'En JS, índice `-1` cuenta desde el final.',
          'Borra el último elemento por accidente.',
        ],
        feedbackCorrect: '¡Gran prevención! Comprueba siempre `if (idx === -1) return res.status(404)...`.',
        feedbackWrong: '`splice(-1, 1)` borra el último elemento por error; revisa `idx === -1` antes.',
        xp: 10,
      },
      {
        id: 'exp-u2-l4-ex3',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa la ruta para actualizar parcialmente un pedido y borrar otro.',
        codeTemplate: "app.___('/api/pedidos/:id', (req, res) => res.json({ ok: true }));\napp.___('/api/pedidos/:id', (req, res) => res.status(200).json({ borrado: true }));",
        options: ['patch', 'delete', 'remove', 'update'],
        answer: ['patch', 'delete'],
        hints: [
          'Edición parcial es `patch`.',
          'Eliminación es `delete`.',
          'Completa con `patch` y `delete`.',
        ],
        feedbackCorrect: '¡Bien! Esos son los nombres exactos en Express.',
        feedbackWrong: 'Express usa `app.patch` y `app.delete` (no `update` ni `remove`).',
        xp: 10,
      },
      {
        id: 'exp-u2-l4-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa `PATCH /api/productos/:id` para actualizar `item.precio = req.body.precio` y devolver el producto (o `404` si no existe).',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\nconst productos = [{ id: '1', nombre: 'Pan', precio: 0.4 }];\n\napp.patch('/api/productos/:id', (req, res) => {\n  const item = productos.find((p) => p.id === req.params.id);\n  if (!item) return res.status(404).json({ error: 'No existe' });\n  // Actualiza item.precio aquí\n  res.json(item);\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\nconst productos = [{ id: '1', nombre: 'Pan', precio: 0.4 }];\n\napp.patch('/api/productos/:id', (req, res) => {\n  const item = productos.find((p) => p.id === req.params.id);\n  if (!item) return res.status(404).json({ error: 'No existe' });\n  item.precio = req.body.precio;\n  res.json(item);\n});`,
        requiredTokens: ['app.patch', 'req.body.precio'],
        testCases: [
          {
            id: 'tc-patch-ok',
            description: 'Actualiza el precio del Pan a 0.5',
            request: {
              method: 'PATCH',
              path: '/api/productos/1',
              body: '{"precio":0.5}',
            },
            expectedStatus: 200,
            expectedJsonIncludes: ['0.5', 'Pan'],
          },
          {
            id: 'tc-patch-404',
            description: 'Id inexistente devuelve 404',
            request: {
              method: 'PATCH',
              path: '/api/productos/99',
              body: '{"precio":1}',
            },
            expectedStatus: 404,
          },
        ],
        hints: [
          'Escribe `item.precio = req.body.precio;` antes de `res.json(item)`.',
          'Prueba ambos casos.',
          'Solución: `item.precio = req.body.precio;`',
        ],
        feedbackCorrect: '¡Perfecto! El precio del pan subió limpiamente a 0.5.',
        feedbackWrong: 'Asigna `item.precio = req.body.precio;` antes de responder `res.json(item)`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l4-ex5',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa `DELETE /api/pedidos/:id` para borrar el pedido con `splice(idx, 1)` y devolver `{ eliminado: true }` (o `404` si `idx === -1`).',
        starterCode: `const express = require('express');\nconst app = express();\nconst pedidos = [{ id: '101', cliente: 'Rosa' }, { id: '102', cliente: 'Luis' }];\n\napp.delete('/api/pedidos/:id', (req, res) => {\n  const idx = pedidos.findIndex((p) => p.id === req.params.id);\n  if (idx === -1) return res.status(404).json({ error: 'No existe' });\n  // Quita el elemento con splice\n  res.json({ eliminado: true, restantes: pedidos.length });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\nconst pedidos = [{ id: '101', cliente: 'Rosa' }, { id: '102', cliente: 'Luis' }];\n\napp.delete('/api/pedidos/:id', (req, res) => {\n  const idx = pedidos.findIndex((p) => p.id === req.params.id);\n  if (idx === -1) return res.status(404).json({ error: 'No existe' });\n  pedidos.splice(idx, 1);\n  res.json({ eliminado: true, restantes: pedidos.length });\n});`,
        requiredTokens: ['app.delete', 'splice'],
        testCases: [
          {
            id: 'tc-del-ok',
            description: 'Borra el pedido 102 y deja 1 restante',
            request: { method: 'DELETE', path: '/api/pedidos/102' },
            expectedStatus: 200,
            expectedJsonIncludes: ['"eliminado": true', '"restantes": 1'],
          },
          {
            id: 'tc-del-404',
            description: 'Volver a borrar 102 devuelve 404',
            request: { method: 'DELETE', path: '/api/pedidos/102' },
            expectedStatus: 404,
          },
        ],
        hints: [
          'Agrega `pedidos.splice(idx, 1);` antes de `res.json(...)`.',
          'Observa cómo el segundo DELETE al mismo id ya devuelve 404.',
          'Solución: `pedidos.splice(idx, 1);`',
        ],
        feedbackCorrect: '¡Excelente! Borrado seguro y verificado con doble petición.',
        feedbackWrong: 'Llama a `pedidos.splice(idx, 1);` antes de responder.',
        xp: 15,
      },
      {
        id: 'exp-u2-l4-ex6',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que usa un método inexistente en Express para eliminar.',
        lines: [
          "app.remove('/api/productos/:id', (req, res) => {",
          '  res.json({ borrado: req.params.id });',
          '});',
        ],
        bugLineIndex: 0,
        fixedLine: "app.delete('/api/productos/:id', (req, res) => {",
        hints: [
          'Mira el verbo en la primera línea.',
          'Express usa el verbo HTTP exacto.',
          'Debe ser `app.delete`.',
        ],
        feedbackCorrect: '¡Atrapado! El método oficial es `app.delete`.',
        feedbackWrong: 'En la línea 1 cambia `app.remove` por `app.delete`.',
        xp: 10,
      },
      {
        id: 'exp-u2-l4-ex7',
        type: 'express_handler',
        language: 'express',
        prompt: 'Crea `PUT /api/productos/:id` que reemplace el objeto completo con `{ id: req.params.id, nombre: req.body.nombre, precio: req.body.precio }` y lo devuelva.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.put('/api/productos/:id', (req, res) => {\n  // Responde con el objeto reemplazado\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.put('/api/productos/:id', (req, res) => {\n  res.json({\n    id: req.params.id,\n    nombre: req.body.nombre,\n    precio: req.body.precio,\n  });\n});`,
        requiredTokens: ['app.put', 'req.params.id', 'req.body.nombre'],
        testCases: [
          {
            id: 'tc-put',
            description: 'PUT devuelve id 5, nombre Queso y precio 15',
            request: {
              method: 'PUT',
              path: '/api/productos/5',
              body: '{"nombre":"Queso","precio":15}',
            },
            expectedStatus: 200,
            expectedJsonIncludes: ['"5"', 'Queso', '15'],
          },
        ],
        hints: [
          'Usa `res.json({ id: req.params.id, nombre: req.body.nombre, precio: req.body.precio });`.',
          'Revisa los tres campos.',
          'Prueba con "Probar rutas".',
        ],
        feedbackCorrect: '¡Listo! Ya dominas GET, POST, PUT, PATCH y DELETE en Express.',
        feedbackWrong: 'Responde `{ id: req.params.id, nombre: req.body.nombre, precio: req.body.precio }`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l4-ex8',
        type: 'multiple_choice',
        prompt: 'Si solo quieres cambiar el campo `estado` de un pedido sin enviar de nuevo el cliente ni los ítems, ¿qué método corresponde?',
        options: [
          {
            id: 'a',
            label: '`app.patch`',
            explanation: '¡Exacto! `PATCH` es para modificaciones parciales.',
          },
          {
            id: 'b',
            label: '`app.get`',
            explanation: '`GET` solo lee datos, nunca modifica.',
          },
          {
            id: 'c',
            label: '`app.delete`',
            explanation: '`DELETE` elimina el pedido entero.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Es una modificación parcial de un solo campo.',
          'Recuerda la diferencia entre PUT y PATCH.',
          'Es `app.patch`.',
        ],
        feedbackCorrect: '¡Correcto! `PATCH` encaja perfecto para cambios parciales.',
        feedbackWrong: 'Para actualizar solo un campo se usa `app.patch`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U2): Ordenar rutas con express.Router()
  // =========================================================================
  {
    id: 'exp-u2-l5',
    courseId: 'node-express',
    unitId: 'exp-u2',
    order: 5,
    title: 'Ordenar rutas con express.Router()',
    subtitle: 'Agrupa rutas por sección y móntalas bajo un prefijo limpio con `app.use()`.',
    gancho:
      'Cuando tu API crece con 40 rutas distintas, meter todo en un solo archivo se vuelve un enredo.',
    paraQue:
      'Sirve para dividir tu API en secciones ordenadas sin repetir prefijos como `/api/pedidos`.',
    conceptAnalogy:
      '`express.Router()` es una mini recepción para un piso. Luego la conectas con `app.use("/api/pedidos", pedidosRouter)`.',
    dondeDejaDeParecerse:
      'Ojo: en proyectos reales cada `Router` vive en su propio archivo. Aquí los escribimos juntos para practicar.',
    analogiaAlternativa:
      'En vez de repetir `/api/pedidos` diez veces, lo pones una vez en el letrero. Adentro solo escribes `/` o `/:id`.',
    contextoLocal: 'Separar las rutas de productos y pedidos de la bodega',
    ejemploComentado: {
      title: 'Crear un Router y montarlo en /api/pedidos',
      language: 'express',
      lines: [
        {
          code: 'const pedidosRouter = express.Router();',
          explanation: 'Crea una mini recepción dedicada a pedidos.',
        },
        {
          code: "pedidosRouter.get('/', (req, res) => {",
          explanation: 'Esta ruta responderá en /api/pedidos.',
        },
        {
          code: "  res.json({ seccion: 'pedidos' });",
          explanation: 'Devuelve la respuesta de la sección.',
        },
        {
          code: '});',
          explanation: 'Cierra la ruta del router.',
        },
        {
          code: "app.use('/api/pedidos', pedidosRouter);",
          explanation: 'Conecta el router bajo el prefijo /api/pedidos.',
        },
      ],
    },
    erroresComunes: [
      'Repetir el prefijo dentro del router: si montas en `/api/pedidos` y pones `router.get("/api/pedidos")`, la ruta final queda `/api/pedidos/api/pedidos`.',
      'Crear el router y olvidar conectarlo con `app.use("/prefijo", router)`.',
    ],
    terminosGlosario: [
      {
        term: 'express.Router()',
        simpleDefinition: 'Mini contenedor de rutas y middlewares que luego se monta en `app` bajo un prefijo.',
        example: "const r = express.Router(); app.use('/api/pedidos', r);",
      },
    ],
    resumen: {
      learnedPoints: [
        '`express.Router()` agrupa rutas relacionadas en una mini recepción.',
        '`app.use("/prefijo", router)` suma el prefijo automáticamente a cada ruta interna.',
        'Evita repetir el prefijo dentro del router para no duplicar la URL.',
      ],
      nextLessonTeaser: 'Cierra el curso en el mini proyecto final armando una recepción completa de delivery.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'exp-u2-l5-ex1',
        type: 'predict_output',
        language: 'express',
        prompt: 'Si `r.get("/activos", ...)` se monta con `app.use("/api/pedidos", r)`, ¿qué URL completa atiende?',
        code: "const r = express.Router();\nr.get('/activos', (req, res) => res.json({ ok: true }));\napp.use('/api/pedidos', r);",
        options: ['/api/pedidos/activos', '/activos', '/api/pedidos/api/pedidos/activos'],
        correctOutput: '/api/pedidos/activos',
        hints: [
          'Express une el prefijo de `app.use` con la ruta interna del router.',
          '`/api/pedidos` + `/activos`.',
          'Queda `/api/pedidos/activos`.',
        ],
        feedbackCorrect: '¡Exacto! El prefijo se suma una sola vez al inicio.',
        feedbackWrong: 'Al montar en `/api/pedidos`, la ruta interna `/activos` queda en `/api/pedidos/activos`.',
        xp: 10,
      },
      {
        id: 'exp-u2-l5-ex2',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa la creación y el montaje del router de clientes.',
        codeTemplate: "const clientesRouter = express.___();\nclientesRouter.get('/', (req, res) => res.json([]));\napp.___('/api/clientes', clientesRouter);",
        options: ['Router', 'use', 'get', 'json'],
        answer: ['Router', 'use'],
        hints: [
          '`Router` va con R mayúscula.',
          'Se monta con `app.use`.',
          'Completa con `Router` y `use`.',
        ],
        feedbackCorrect: '¡Bien! Router creado y conectado al vestíbulo principal.',
        feedbackWrong: 'Usa `express.Router()` y luego `app.use("/api/clientes", clientesRouter)`.',
        xp: 10,
      },
      {
        id: 'exp-u2-l5-ex3',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que duplica el prefijo y hace que `/api/pedidos` devuelva 404.',
        lines: [
          'const pedidosRouter = express.Router();',
          "pedidosRouter.get('/api/pedidos', (req, res) => res.json([]));",
          "app.use('/api/pedidos', pedidosRouter);",
        ],
        bugLineIndex: 1,
        fixedLine: "pedidosRouter.get('/', (req, res) => res.json([]));",
        hints: [
          'El prefijo `/api/pedidos` ya está en `app.use`.',
          'Dentro del router debería ser solo `"/"`.',
          'El error está en la línea 2.',
        ],
        feedbackCorrect: '¡Atrapado! Dentro del router va `"/"` para no duplicar `/api/pedidos`.',
        feedbackWrong: 'En la línea 2 cambia `"/api/pedidos"` por `"/"`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l5-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa el montaje de `productosRouter` bajo `/api/productos` para que responda `GET /api/productos` y `GET /api/productos/ofertas`.',
        starterCode: `const express = require('express');\nconst app = express();\nconst productosRouter = express.Router();\n\nproductosRouter.get('/', (req, res) => {\n  res.json({ lista: 'completa' });\n});\nproductosRouter.get('/ofertas', (req, res) => {\n  res.json({ ofertas: true });\n});\n\n// Conecta productosRouter en /api/productos\n`,
        solutionCode: `const express = require('express');\nconst app = express();\nconst productosRouter = express.Router();\n\nproductosRouter.get('/', (req, res) => {\n  res.json({ lista: 'completa' });\n});\nproductosRouter.get('/ofertas', (req, res) => {\n  res.json({ ofertas: true });\n});\n\napp.use('/api/productos', productosRouter);`,
        requiredTokens: ['express.Router()', 'app.use', '/api/productos'],
        testCases: [
          {
            id: 'tc-root',
            description: 'GET /api/productos devuelve lista: completa',
            request: { method: 'GET', path: '/api/productos' },
            expectedStatus: 200,
            expectedJsonIncludes: ['completa'],
          },
          {
            id: 'tc-ofertas',
            description: 'GET /api/productos/ofertas devuelve ofertas: true',
            request: { method: 'GET', path: '/api/productos/ofertas' },
            expectedStatus: 200,
            expectedJsonIncludes: ['"ofertas": true'],
          },
        ],
        hints: [
          'Agrega `app.use("/api/productos", productosRouter);` al final.',
          'Prueba ambas rutas con "Probar rutas".',
          'Solución: `app.use("/api/productos", productosRouter);`',
        ],
        feedbackCorrect: '¡Genial! Dos rutas organizadas bajo un solo prefijo limpio.',
        feedbackWrong: 'Monta el router con `app.use("/api/productos", productosRouter);`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l5-ex5',
        type: 'express_handler',
        language: 'express',
        prompt: 'Crea un `pedidosRouter` con `GET /:id` que devuelva `{ pedidoId: req.params.id }` y móntalo en `/api/pedidos`.',
        starterCode: `const express = require('express');\nconst app = express();\nconst pedidosRouter = express.Router();\n\n// Agrega GET /:id en pedidosRouter\n\napp.use('/api/pedidos', pedidosRouter);`,
        solutionCode: `const express = require('express');\nconst app = express();\nconst pedidosRouter = express.Router();\n\npedidosRouter.get('/:id', (req, res) => {\n  res.json({ pedidoId: req.params.id });\n});\n\napp.use('/api/pedidos', pedidosRouter);`,
        requiredTokens: ['pedidosRouter.get', 'req.params.id'],
        testCases: [
          {
            id: 'tc-ped-id',
            description: 'GET /api/pedidos/105 devuelve pedidoId 105',
            request: { method: 'GET', path: '/api/pedidos/105' },
            expectedStatus: 200,
            expectedJsonIncludes: ['105'],
          },
        ],
        hints: [
          'Usa `pedidosRouter.get("/:id", (req, res) => { res.json({ pedidoId: req.params.id }); });`.',
          'No pongas `/api/pedidos` dentro de `pedidosRouter.get`.',
          'Prueba con "Probar rutas".',
        ],
        feedbackCorrect: '¡Perfecto! Los parámetros `:id` funcionan igual dentro de un `Router`.',
        feedbackWrong: 'Define `pedidosRouter.get("/:id", (req, res) => res.json({ pedidoId: req.params.id }))`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l5-ex6',
        type: 'multiple_choice',
        prompt: '¿Qué pasa si creas `const r = express.Router(); r.get("/", ...)` pero olvidas escribir `app.use("/api/x", r)`?',
        options: [
          {
            id: 'a',
            label: 'Las rutas del router nunca se conectan a `app` y devuelven `404`',
            explanation: '¡Exacto! El router solo cobra vida cuando se monta con `app.use(...)`.',
          },
          {
            id: 'b',
            label: 'Express las monta automáticamente en `/api/x`',
            explanation: 'Express no puede adivinar el prefijo si no llamas a `app.use`.',
          },
          {
            id: 'c',
            label: 'Se ejecutan solo con `DELETE`',
            explanation: 'Sin `app.use`, no responden a ningún verbo.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el segundo error común de esta lección.',
          'Un router suelto no está conectado al edificio.',
          'Devuelve `404`.',
        ],
        feedbackCorrect: '¡Correcto! Siempre conecta cada router con `app.use(...)`.',
        feedbackWrong: 'Sin `app.use`, las rutas del router no se conectan y devuelven `404`.',
        xp: 10,
      },
      {
        id: 'exp-u2-l5-ex7',
        type: 'reorder',
        language: 'express',
        prompt: 'Ordena los pasos para usar un `Router` en Express.',
        items: [
          "app.use('/api/envios', enviosRouter);",
          'const enviosRouter = express.Router();',
          "enviosRouter.get('/', (req, res) => res.json([]));",
        ],
        correctOrder: [
          'const enviosRouter = express.Router();',
          "enviosRouter.get('/', (req, res) => res.json([]));",
          "app.use('/api/envios', enviosRouter);",
        ],
        hints: [
          'Primero creas `express.Router()`.',
          'Luego registras sus rutas.',
          'Al final lo montas en `app.use`.',
        ],
        feedbackCorrect: '¡Orden impecable! Crear → definir rutas → montar.',
        feedbackWrong: 'Primero crea el router, luego agrega rutas y al final móntalo con `app.use`.',
        xp: 10,
      },
      {
        id: 'exp-u2-l5-ex8',
        type: 'express_handler',
        language: 'express',
        prompt: 'Monta dos routers distintos: `panRouter` en `/api/pan` (devuelve `{ tipo: "francés" }`) y `cafeRouter` en `/api/cafe` (devuelve `{ tipo: "pasado" }`).',
        starterCode: `const express = require('express');\nconst app = express();\n\nconst panRouter = express.Router();\npanRouter.get('/', (req, res) => res.json({ tipo: 'francés' }));\n\nconst cafeRouter = express.Router();\ncafeRouter.get('/', (req, res) => res.json({ tipo: 'pasado' }));\n\napp.use('/api/pan', panRouter);\n// Monta cafeRouter en /api/cafe\n`,
        solutionCode: `const express = require('express');\nconst app = express();\n\nconst panRouter = express.Router();\npanRouter.get('/', (req, res) => res.json({ tipo: 'francés' }));\n\nconst cafeRouter = express.Router();\ncafeRouter.get('/', (req, res) => res.json({ tipo: 'pasado' }));\n\napp.use('/api/pan', panRouter);\napp.use('/api/cafe', cafeRouter);`,
        requiredTokens: ['app.use', '/api/pan', '/api/cafe'],
        testCases: [
          {
            id: 'tc-pan-r',
            description: 'GET /api/pan devuelve francés',
            request: { method: 'GET', path: '/api/pan' },
            expectedStatus: 200,
            expectedJsonIncludes: ['francés'],
          },
          {
            id: 'tc-cafe-r',
            description: 'GET /api/cafe devuelve pasado',
            request: { method: 'GET', path: '/api/cafe' },
            expectedStatus: 200,
            expectedJsonIncludes: ['pasado'],
          },
        ],
        hints: [
          'Agrega `app.use("/api/cafe", cafeRouter);` al final.',
          'Prueba ambas rutas.',
          'Solución: `app.use("/api/cafe", cafeRouter);`',
        ],
        feedbackCorrect: '¡Excelente! Tu edificio ya tiene secciones ordenadas por router.',
        feedbackWrong: 'Monta `cafeRouter` con `app.use("/api/cafe", cafeRouter);`.',
        xp: 15,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (U2 - MINI PROYECTO): Recepción de delivery completa
  // =========================================================================
  {
    id: 'exp-u2-l6',
    courseId: 'node-express',
    unitId: 'exp-u2',
    order: 6,
    title: 'Mini proyecto: recepción de delivery',
    subtitle: 'Integra middleware, Router, validación, PATCH, DELETE y manejo de errores.',
    gancho:
      'Es hora de abrir el servidor completo de delivery de la bodega: cada sección ordenada, validada y protegida contra errores.',
    paraQue:
      'Sirve para demostrar que dominas la arquitectura completa de una API real en Express.',
    conceptAnalogy:
      'Tu edificio tiene control de entrada, piso con `Router`, validación y oficina de errores. Todo trabaja unido.',
    dondeDejaDeParecerse:
      'Ojo: para llevar esto a Node.js real solo agregarías `app.listen(3000)`. También conectarías una base de datos real.',
    analogiaAlternativa:
      'Cada reto prueba una pieza real de la recepción antes del gran lanzamiento.',
    contextoLocal: 'Backend completo en memoria para delivery de bodega en Lima',
    ejemploComentado: {
      title: 'Arquitectura completa de una app Express',
      language: 'express',
      lines: [
        {
          code: 'app.use(express.json());',
          explanation: '1. Lector JSON y middlewares globales arriba.',
        },
        {
          code: "app.use('/api/pedidos', pedidosRouter);",
          explanation: '2. Rutas organizadas en Router.',
        },
        {
          code: 'app.use((err, req, res, next) => res.status(500).json({ error: err.message }));',
          explanation: '3. Oficina de errores al final.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar `next()` en un middleware de cabecera o control.',
      'Dejar el middleware de errores de 4 argumentos antes del `Router`.',
    ],
    terminosGlosario: [
      {
        term: 'Arquitectura en capas',
        simpleDefinition: 'Organizar una app Express en middlewares globales, routers por recurso y manejador final de errores.',
        example: 'express.json() -> Router -> (err, req, res, next)',
      },
    ],
    resumen: {
      learnedPoints: [
        'Construiste una API Express con middlewares, validación, CRUD completo, Router y errores.',
        'Tu código es compatible con Express 4 y Express 5.',
        'Sabes qué cambia al ejecutarlo en Node.js real (`app.listen`, CORS, base de datos real).',
      ],
      nextLessonTeaser: '¡Felicitaciones! Completaste Node.js y Express. Sigue en la ruta Backend con Autenticación y seguridad.',
    },
    estimatedMinutes: 7,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'exp-u2-l6-ex1',
        type: 'express_handler',
        language: 'express',
        prompt: 'Estación 1 (Middleware): sella cada respuesta con `X-App: Delivery` y deja pasar a `GET /api/estado`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.use((req, res, next) => {\n  // Sella X-App: Delivery y llama a next()\n});\n\napp.get('/api/estado', (req, res) => {\n  res.json({ servicio: 'delivery' });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.use((req, res, next) => {\n  res.set('X-App', 'Delivery');\n  next();\n});\n\napp.get('/api/estado', (req, res) => {\n  res.json({ servicio: 'delivery' });\n});`,
        requiredTokens: ['res.set', 'next()'],
        testCases: [
          {
            id: 'tc-m1',
            description: 'Responde 200 con cabecera X-App: Delivery',
            request: { method: 'GET', path: '/api/estado' },
            expectedStatus: 200,
            expectedJsonIncludes: ['delivery'],
            expectedHeaderIncludes: { 'x-app': 'Delivery' },
          },
        ],
        hints: [
          'Usa `res.set("X-App", "Delivery");` y `next();`.',
          'Prueba con "Probar rutas".',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Estación 1 lista! Control de entrada activo.',
        feedbackWrong: 'Agrega `res.set("X-App", "Delivery");` y `next();` en `app.use`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l6-ex2',
        type: 'express_handler',
        language: 'express',
        prompt: 'Estación 2 (Validación): en `POST /api/pedidos`, devuelve `400` si falta `cliente`, `422` si `total <= 0`, o `201` si es válido.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.post('/api/pedidos', (req, res) => {\n  const { cliente, total } = req.body || {};\n  if (!cliente) return res.status(400).json({ error: 'Falta cliente' });\n  if (typeof total !== 'number' || total <= 0) {\n    return res.status(422).json({ error: 'Total inválido' });\n  }\n  res.status(201).json({ cliente, total });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.post('/api/pedidos', (req, res) => {\n  const { cliente, total } = req.body || {};\n  if (!cliente) return res.status(400).json({ error: 'Falta cliente' });\n  if (typeof total !== 'number' || total <= 0) {\n    return res.status(422).json({ error: 'Total inválido' });\n  }\n  res.status(201).json({ cliente, total });\n});`,
        requiredTokens: ['status(400)', 'status(422)', 'status(201)'],
        testCases: [
          {
            id: 'tc-v400',
            description: 'Sin cliente responde 400',
            request: { method: 'POST', path: '/api/pedidos', body: '{"total":10}' },
            expectedStatus: 400,
          },
          {
            id: 'tc-v422',
            description: 'Con total 0 responde 422',
            request: { method: 'POST', path: '/api/pedidos', body: '{"cliente":"Ana","total":0}' },
            expectedStatus: 422,
          },
          {
            id: 'tc-v201',
            description: 'Pedido válido responde 201',
            request: { method: 'POST', path: '/api/pedidos', body: '{"cliente":"Ana","total":15}' },
            expectedStatus: 201,
            expectedJsonIncludes: ['Ana', '15'],
          },
        ],
        hints: [
          'Pulsa "Probar rutas" para ver los 3 casos (400, 422 y 201).',
          'Comprueba cada respuesta.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Estación 2 lista! Tu mostrador filtra datos malos con 400 y 422.',
        feedbackWrong: 'Verifica que responda 400 sin cliente, 422 con total <= 0 y 201 si es válido.',
        xp: 15,
      },
      {
        id: 'exp-u2-l6-ex3',
        type: 'express_handler',
        language: 'express',
        prompt: 'Estación 3 (Router + PATCH): monta `pedidosRouter` en `/api/pedidos` y actualiza `estado` con `PATCH /:id`.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\nconst pedidos = [{ id: '1', cliente: 'Rosa', estado: 'pendiente' }];\nconst pedidosRouter = express.Router();\n\npedidosRouter.patch('/:id', (req, res) => {\n  const p = pedidos.find((item) => item.id === req.params.id);\n  if (!p) return res.status(404).json({ error: 'No existe' });\n  p.estado = req.body.estado;\n  res.json(p);\n});\n\n// Monta pedidosRouter en /api/pedidos\n`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\nconst pedidos = [{ id: '1', cliente: 'Rosa', estado: 'pendiente' }];\nconst pedidosRouter = express.Router();\n\npedidosRouter.patch('/:id', (req, res) => {\n  const p = pedidos.find((item) => item.id === req.params.id);\n  if (!p) return res.status(404).json({ error: 'No existe' });\n  p.estado = req.body.estado;\n  res.json(p);\n});\n\napp.use('/api/pedidos', pedidosRouter);`,
        requiredTokens: ['app.use', '/api/pedidos', 'pedidosRouter'],
        testCases: [
          {
            id: 'tc-p-ok',
            description: 'PATCH /api/pedidos/1 cambia estado a entregado',
            request: {
              method: 'PATCH',
              path: '/api/pedidos/1',
              body: '{"estado":"entregado"}',
            },
            expectedStatus: 200,
            expectedJsonIncludes: ['entregado'],
          },
          {
            id: 'tc-p-404',
            description: 'PATCH /api/pedidos/99 devuelve 404',
            request: {
              method: 'PATCH',
              path: '/api/pedidos/99',
              body: '{"estado":"entregado"}',
            },
            expectedStatus: 404,
          },
        ],
        hints: [
          'Agrega `app.use("/api/pedidos", pedidosRouter);` al final.',
          'Prueba ambos casos.',
          'Solución: `app.use("/api/pedidos", pedidosRouter);`',
        ],
        feedbackCorrect: '¡Estación 3 lista! El pedido de Rosa pasó a entregado.',
        feedbackWrong: 'Monta el router con `app.use("/api/pedidos", pedidosRouter);`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l6-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Estación 4 (DELETE): borra un pedido del router por `:id` y devuelve `404` si no existe.',
        starterCode: `const express = require('express');\nconst app = express();\nconst pedidos = [{ id: '1', cliente: 'Rosa' }];\nconst pedidosRouter = express.Router();\n\npedidosRouter.delete('/:id', (req, res) => {\n  const idx = pedidos.findIndex((p) => p.id === req.params.id);\n  if (idx === -1) return res.status(404).json({ error: 'No existe' });\n  pedidos.splice(idx, 1);\n  res.json({ borrado: true });\n});\n\napp.use('/api/pedidos', pedidosRouter);`,
        solutionCode: `const express = require('express');\nconst app = express();\nconst pedidos = [{ id: '1', cliente: 'Rosa' }];\nconst pedidosRouter = express.Router();\n\npedidosRouter.delete('/:id', (req, res) => {\n  const idx = pedidos.findIndex((p) => p.id === req.params.id);\n  if (idx === -1) return res.status(404).json({ error: 'No existe' });\n  pedidos.splice(idx, 1);\n  res.json({ borrado: true });\n});\n\napp.use('/api/pedidos', pedidosRouter);`,
        requiredTokens: ['pedidosRouter.delete', 'splice'],
        testCases: [
          {
            id: 'tc-d1',
            description: 'Borra pedido 1 con 200',
            request: { method: 'DELETE', path: '/api/pedidos/1' },
            expectedStatus: 200,
            expectedJsonIncludes: ['"borrado": true'],
          },
          {
            id: 'tc-d2',
            description: 'Segundo borrado responde 404',
            request: { method: 'DELETE', path: '/api/pedidos/1' },
            expectedStatus: 404,
          },
        ],
        hints: [
          'Pulsa "Probar rutas" para confirmar 200 y luego 404.',
          'Pulsa "Comprobar".',
          'Listo.',
        ],
        feedbackCorrect: '¡Estación 4 lista! Cancelación segura con protección 404.',
        feedbackWrong: 'Comprueba `idx === -1` antes de `pedidos.splice(idx, 1)`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l6-ex5',
        type: 'express_handler',
        language: 'express',
        prompt: 'Estación 5 (Errores): agrega el middleware de 4 argumentos al final para devolver `500` con `{ ok: false, error: err.message }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/fallo', (req, res, next) => {\n  next(new Error('Sin repartidores'));\n});\n\napp.use((err, req, res, next) => {\n  // Responde 500 con { ok: false, error: err.message }\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/fallo', (req, res, next) => {\n  next(new Error('Sin repartidores'));\n});\n\napp.use((err, req, res, next) => {\n  res.status(500).json({ ok: false, error: err.message });\n});`,
        requiredTokens: ['(err,req,res,next)', 'status(500)'],
        testCases: [
          {
            id: 'tc-e500',
            description: 'Responde 500 con ok: false y Sin repartidores',
            request: { method: 'GET', path: '/api/fallo' },
            expectedStatus: 500,
            expectedJsonIncludes: ['"ok": false', 'Sin repartidores'],
          },
        ],
        hints: [
          'Usa `app.use((err, req, res, next) => { res.status(500).json({ ok: false, error: err.message }); });`.',
          'Recuerda los 4 parámetros exactos.',
          'Prueba con "Probar rutas".',
        ],
        feedbackCorrect: '¡Estación 5 lista! Oficina de errores funcionando.',
        feedbackWrong: 'Agrega `app.use((err, req, res, next) => res.status(500).json({ ok: false, error: err.message }));`.',
        xp: 15,
      },
      {
        id: 'exp-u2-l6-ex6',
        type: 'match_pairs',
        prompt: 'Relaciona cada necesidad del backend con la pieza de Express correspondiente.',
        pairs: [
          { id: 'p1', left: 'Leer cuerpo JSON en POST', right: 'app.use(express.json())' },
          { id: 'p2', left: 'Agrupar rutas de un recurso', right: 'express.Router()' },
          { id: 'p3', left: 'Atrapar fallos enviados con next(err)', right: '(err, req, res, next)' },
          { id: 'p4', left: 'Abrir puerto en Node.js real', right: 'app.listen(3000)' },
        ],
        hints: [
          'Cuerpo JSON → `express.json()`.',
          'Agrupar rutas → `Router()`.',
          'Errores → 4 argumentos; puerto real → `app.listen(3000)`.',
        ],
        feedbackCorrect: '¡Mapa mental de Express 100 % dominado!',
        feedbackWrong: 'Revisa los cuatro pares clave de Express.',
        xp: 15,
      },
      {
        id: 'exp-u2-l6-ex7',
        type: 'multiple_choice',
        prompt: '¿Qué diferencia verificada existe entre Express 4 y Express 5 al trabajar con rutas y peticiones?',
        options: [
          {
            id: 'a',
            label: 'En Express 5 `req.body` es `undefined` sin parser, los errores `async` se atrapan solos y los comodines llevan nombre (`/*splat`)',
            explanation: '¡Exacto! Las tres diferencias clave que verificaste en este curso.',
          },
          {
            id: 'b',
            label: 'Express 5 ya no soporta `app.get` ni `express.Router()`',
            explanation: '`app.get` y `express.Router()` siguen siendo el núcleo de Express 5.',
          },
          {
            id: 'c',
            label: 'Express 5 corre dentro del navegador sin Node.js',
            explanation: 'Express 5 sigue corriendo en Node.js (versión 18 o superior).',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda los tres avisos "Ojo (Express 4 frente a 5)".',
          'Combina `req.body`, errores `async` y `/*splat`.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Exacto! Estás al día con Express 5 y compatible con Express 4.',
        feedbackWrong: 'En Express 5: `req.body` es `undefined` sin parser, errores `async` se atrapan solos y comodines van nombrados.',
        xp: 15,
      },
      {
        id: 'exp-u2-l6-ex8',
        type: 'express_handler',
        language: 'express',
        prompt: 'Reto final: arma en un solo bloque `express.json()`, un `Router` en `/api/delivery` con `POST /` (valida `cliente`, responde `201`) y middleware de error al final.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst router = express.Router();\nrouter.post('/', (req, res, next) => {\n  if (!req.body || !req.body.cliente) {\n    return next(new Error('Falta cliente'));\n  }\n  res.status(201).json({ recibido: true, cliente: req.body.cliente });\n});\n\n// 1. Monta router en /api/delivery\n\napp.use((err, req, res, next) => {\n  // 2. Responde 400 con { error: err.message }\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst router = express.Router();\nrouter.post('/', (req, res, next) => {\n  if (!req.body || !req.body.cliente) {\n    return next(new Error('Falta cliente'));\n  }\n  res.status(201).json({ recibido: true, cliente: req.body.cliente });\n});\n\napp.use('/api/delivery', router);\n\napp.use((err, req, res, next) => {\n  res.status(400).json({ error: err.message });\n});`,
        requiredTokens: ['express.json()', 'express.Router()', '(err,req,res,next)'],
        testCases: [
          {
            id: 'tc-fin-ok',
            description: 'POST /api/delivery válido responde 201',
            request: {
              method: 'POST',
              path: '/api/delivery',
              body: '{"cliente":"Rosa"}',
            },
            expectedStatus: 201,
            expectedJsonIncludes: ['"recibido": true', 'Rosa'],
          },
          {
            id: 'tc-fin-err',
            description: 'POST /api/delivery vacío pasa al middleware de error (400)',
            request: {
              method: 'POST',
              path: '/api/delivery',
              body: '{}',
            },
            expectedStatus: 400,
            expectedJsonIncludes: ['Falta cliente'],
          },
        ],
        hints: [
          'Pulsa "Probar rutas" para ver el flujo completo funcionando.',
          'Verifica el 201 y el 400.',
          'Pulsa "Comprobar" para completar el curso.',
        ],
        feedbackCorrect: '¡Curso Node.js y Express completado! Ya construyes backends claros y ordenados.',
        feedbackWrong: 'Combina `express.json()`, `router.post("/")`, `app.use("/api/delivery", router)` y el middleware de error.',
        xp: 20,
      },
    ],
  },
];
