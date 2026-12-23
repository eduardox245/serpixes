import type { Lesson } from '@/features/exercises/schema';

export const NODE_EXPRESS_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U1): Qué es Node.js y Express
  // =========================================================================
  {
    id: 'exp-u1-l1',
    courseId: 'node-express',
    unitId: 'exp-u1',
    order: 1,
    title: 'Qué es Node.js y Express',
    subtitle: 'Cómo JavaScript corre en un servidor y cómo Express organiza la recepción.',
    gancho:
      'Tu página web pide precios a un servidor. Alguien debe atender esa puerta todo el día y responder con orden.',
    paraQue:
      'Sirve para entender qué papel cumple Node.js y por qué Express facilita crear APIs.',
    conceptAnalogy:
      'Node.js es el edificio que funciona con JavaScript. Express es la recepción que atiende cada visita y la envía a la oficina correcta.',
    dondeDejaDeParecerse:
      'Ojo: Express 5 es la versión estable actual y en un servidor real arranca con `app.listen(3000)`. Aquí usamos un simulador offline sin puertos.',
    analogiaAlternativa:
      'Sin Express tendrías que abrir cada sobre a mano. Express clasifica cada pedido por verbo y dirección.',
    contextoLocal: 'Montar la recepción digital de una bodega de barrio',
    ejemploComentado: {
      title: 'Arrancar una app Express (forma clásica y moderna)',
      language: 'express',
      lines: [
        {
          code: "const express = require('express');",
          explanation: 'Importa Express (en proyectos ESM también se escribe: import express from "express").',
        },
        {
          code: 'const app = express();',
          explanation: 'Crea la recepción vacía lista para registrar rutas.',
        },
        {
          code: "app.get('/api/estado', (req, res) => {",
          explanation: 'Define una puerta GET para comprobar si el local está abierto.',
        },
        {
          code: "  res.json({ abierto: true });",
          explanation: 'Devuelve una respuesta en formato JSON.',
        },
        {
          code: '});',
          explanation: 'Cierra la definición de la ruta.',
        },
        {
          code: '// En Node real: app.listen(3000);',
          explanation: 'En un servidor real abre el puerto 3000; aquí el simulador envía las pruebas directo.',
        },
      ],
    },
    erroresComunes: [
      'Escribir `app.listen(3000)` dentro de este simulador: aquí no se abren puertos reales, el simulador prueba tu `app` directo.',
      'Intentar importar `fs` o leer `process.env` aquí: este simulador trabaja en memoria y sin acceso al disco.',
    ],
    terminosGlosario: [
      {
        term: 'Node.js',
        simpleDefinition: 'Entorno que ejecuta JavaScript fuera del navegador, en tu computadora o en un servidor.',
        example: 'node servidor.js',
      },
      {
        term: 'Express',
        simpleDefinition: 'Herramienta para Node.js que organiza rutas, peticiones y respuestas HTTP.',
        example: "const express = require('express'); const app = express();",
      },
      {
        term: 'función',
        simpleDefinition: 'Bloque de código reutilizable que recibe datos y ejecuta una tarea.',
        example: '(req, res) => { res.json({ ok: true }); }',
      },
    ],
    resumen: {
      learnedPoints: [
        'Node.js ejecuta JavaScript en el servidor; Express organiza la recepción de rutas.',
        'Puedes importar Express con `require("express")` o con `import express from "express"`.',
        'En Node real `app.listen(3000)` abre el puerto; aquí el simulador envía peticiones directas.',
      ],
      nextLessonTeaser: 'En la siguiente lección crearás tus primeras rutas con `app.get` y `res.json`.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'exp-u1-l1-ex1',
        type: 'multiple_choice',
        prompt: 'Según la analogía de la lección, ¿qué representa Express?',
        options: [
          {
            id: 'a',
            label: 'La recepción del edificio que dirige cada petición a su ruta',
            explanation: '¡Exacto! Express recibe cada pedido y lo entrega al manejador correcto.',
          },
          {
            id: 'b',
            label: 'Una base de datos de tablas fijas',
            explanation: 'Express no es una base de datos; atiende peticiones HTTP.',
          },
          {
            id: 'c',
            label: 'Un navegador web para ver páginas HTML',
            explanation: 'Express corre en el servidor con Node.js, no dentro del navegador.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del edificio y la recepción.',
          'Express organiza a qué oficina va cada visitante.',
          'Elige la opción de la recepción del edificio.',
        ],
        feedbackCorrect: '¡Correcto! Express es la recepción que ordena las peticiones.',
        feedbackWrong: 'Recuerda: Node.js es el edificio y Express es la recepción que dirige cada petición.',
        xp: 10,
      },
      {
        id: 'exp-u1-l1-ex2',
        type: 'multiple_choice',
        prompt: 'En un servidor real de Node.js, ¿para qué sirve la línea `app.listen(3000)`?',
        options: [
          {
            id: 'a',
            label: 'Abre la recepción para escuchar peticiones reales en el puerto 3000',
            explanation: '¡Exacto! En este simulador offline se omite porque las pruebas entran directo.',
          },
          {
            id: 'b',
            label: 'Borra todas las rutas registradas antes',
            explanation: '`app.listen` no borra rutas; pone al servidor a escuchar.',
          },
          {
            id: 'c',
            label: 'Espera exactamente 3000 segundos antes de responder',
            explanation: '3000 es el número de puerto, no un tiempo de espera.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el comentario de la última línea del ejemplo.',
          '3000 es el número de puerta o puerto de red.',
          'Abre la recepción en el puerto 3000.',
        ],
        feedbackCorrect: '¡Muy bien! Así sabes qué hace `app.listen(3000)` en proyectos reales.',
        feedbackWrong: '`app.listen(3000)` pone al servidor real a escuchar en el puerto 3000.',
        xp: 10,
      },
      {
        id: 'exp-u1-l1-ex3',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa las dos líneas iniciales para crear una app Express con `require`.',
        codeTemplate: "const express = ___('express');\nconst app = ___();",
        options: ['require', 'express', 'listen', 'app'],
        answer: ['require', 'express'],
        hints: [
          'En CommonJS se importa con `require`.',
          'Luego llamas a `express()` para crear `app`.',
          'El orden es `require` y `express`.',
        ],
        feedbackCorrect: '¡Exacto! Con esas dos líneas ya tienes tu recepción lista.',
        feedbackWrong: 'Usa `require("express")` primero y luego `express()` para crear `app`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l1-ex4',
        type: 'match_pairs',
        prompt: 'Relaciona cada pieza con su papel en un servidor Express.',
        pairs: [
          { id: 'p1', left: 'Node.js', right: 'Ejecuta JavaScript en el servidor' },
          { id: 'p2', left: 'req', right: 'Datos de la petición que llega' },
          { id: 'p3', left: 'res', right: 'Objeto para enviar la respuesta' },
        ],
        hints: [
          '`req` viene de request (petición).',
          '`res` viene de response (respuesta).',
          'Node.js ejecuta JavaScript fuera del navegador.',
        ],
        feedbackCorrect: '¡Clarísimo! `req` entra y `res` sale en cada ruta.',
        feedbackWrong: 'Revisa: Node.js ejecuta JS en servidor, `req` es la petición y `res` la respuesta.',
        xp: 15,
      },
      {
        id: 'exp-u1-l1-ex5',
        type: 'multiple_choice',
        prompt: 'Si tu proyecto Node usa módulos modernos (ESM), ¿cómo se importa Express?',
        options: [
          {
            id: 'a',
            label: "`import express from 'express';`",
            explanation: '¡Exacto! Funciona igual que `require("express")` en proyectos ESM.',
          },
          {
            id: 'b',
            label: "`select express from 'express';`",
            explanation: '`select` es SQL, no JavaScript.',
          },
          {
            id: 'c',
            label: "`open express('3000');`",
            explanation: 'JavaScript usa `import ... from` o `require(...)`.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa la explicación de la primera línea del ejemplo.',
          'Los módulos modernos de JavaScript usan `import ... from`.',
          'Es `import express from "express";`.',
        ],
        feedbackCorrect: '¡Correcto! Reconocerás ambos estilos en proyectos reales.',
        feedbackWrong: 'En módulos modernos ESM se escribe `import express from "express";`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l1-ex6',
        type: 'reorder',
        language: 'express',
        prompt: 'Ordena los pasos para configurar una ruta básica en Express.',
        items: [
          "app.get('/api/estado', (req, res) => res.json({ abierto: true }));",
          "const express = require('express');",
          'const app = express();',
        ],
        correctOrder: [
          "const express = require('express');",
          'const app = express();',
          "app.get('/api/estado', (req, res) => res.json({ abierto: true }));",
        ],
        hints: [
          'Primero importas `express`.',
          'Luego creas `app = express()`.',
          'Por último registras la ruta con `app.get(...)`.',
        ],
        feedbackCorrect: '¡Orden perfecto! Importar → crear `app` → registrar rutas.',
        feedbackWrong: 'Primero importa `express`, luego crea `app` y al final define `app.get`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l1-ex7',
        type: 'express_handler',
        language: 'express',
        prompt: 'Prueba tu primera recepción: registra `GET /api/estado` devolviendo `{ abierto: true }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/estado', (req, res) => {\n  res.json({ abierto: true });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/estado', (req, res) => {\n  res.json({ abierto: true });\n});`,
        requiredTokens: ['app.get', '/api/estado', 'res.json'],
        testCases: [
          {
            id: 'tc-estado',
            description: 'Responde 200 con { abierto: true }',
            request: { method: 'GET', path: '/api/estado' },
            expectedStatus: 200,
            expectedJsonIncludes: ['"abierto": true'],
          },
        ],
        hints: [
          'El código inicial ya está completo para que pruebes el simulador.',
          'Pulsa "Probar rutas" y revisa la respuesta HTTP 200.',
          'Luego pulsa "Comprobar" abajo.',
        ],
        feedbackCorrect: '¡Tu primera recepción en Express respondió HTTP 200 al instante!',
        feedbackWrong: 'Asegúrate de responder `{ abierto: true }` en `GET /api/estado`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l1-ex8',
        type: 'multiple_choice',
        prompt: '¿Qué ocurre si escribes `app.listen(3000)` o `require("fs")` dentro de este simulador?',
        options: [
          {
            id: 'a',
            label: 'El simulador avisa sin culparte que no incluye puertos reales ni disco y te sugiere qué usar',
            explanation: '¡Exacto! En un proyecto Node real sí existen; aquí todo corre en memoria.',
          },
          {
            id: 'b',
            label: 'Abre un servidor público en internet automáticamente',
            explanation: 'El simulador corre 100 % offline y sin red.',
          },
          {
            id: 'c',
            label: 'Esas funciones no existen en el Node.js real',
            explanation: 'Sí existen en Node.js real; solo están fuera del simulador educativo.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda los límites del simulador offline.',
          'En Node real sí existen, aquí no.',
          'El simulador te avisa qué usar en su lugar.',
        ],
        feedbackCorrect: '¡Muy bien! Tienes claro qué hace el simulador y qué hace Node real.',
        feedbackWrong: 'El simulador avisa sin culparte y te sugiere trabajar en memoria sin `app.listen`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U1): Tu primera ruta con app.get
  // =========================================================================
  {
    id: 'exp-u1-l2',
    courseId: 'node-express',
    unitId: 'exp-u1',
    order: 2,
    title: 'Tu primera ruta con app.get',
    subtitle: 'Atiende peticiones de lectura y responde con texto (`res.send`) o JSON (`res.json`).',
    gancho:
      'Un cliente pregunta por el horario de la bodega. La recepción debe escuchar exactamente `/api/horario` y responder.',
    paraQue:
      'Sirve para crear rutas de lectura (`GET`) que entreguen datos a tu aplicación o navegador.',
    conceptAnalogy:
      '`app.get(ruta, funcion)` coloca un cartel en la recepción: "si alguien llega buscando esta dirección con GET, atiéndelo aquí".',
    dondeDejaDeParecerse:
      'Ojo: si nadie registró la ruta pedida, Express responde `404` automáticamente. Y si tu ruta olvida llamar a `res.json` o `res.send`, la visita queda colgada.',
    analogiaAlternativa:
      'Es como atender el mostrador: si no respondes nada al cliente, se queda esperando frente a la ventanilla.',
    contextoLocal: 'Consultar el horario y el saludo de la bodega desde una app',
    ejemploComentado: {
      title: 'Dos rutas GET: texto plano y JSON',
      language: 'express',
      lines: [
        {
          code: "const express = require('express');",
          explanation: 'Carga Express.',
        },
        {
          code: 'const app = express();',
          explanation: 'Crea la recepción.',
        },
        {
          code: "app.get('/hola', (req, res) => {",
          explanation: 'Escucha peticiones GET en /hola.',
        },
        {
          code: "  res.send('Bienvenido a la bodega');",
          explanation: 'Envía texto simple.',
        },
        {
          code: '});',
          explanation: 'Cierra la primera ruta.',
        },
        {
          code: "app.get('/api/horario', (req, res) => {",
          explanation: 'Escucha GET en /api/horario.',
        },
        {
          code: "  res.json({ abre: '07:00', cierra: '22:00' });",
          explanation: 'Envía un objeto JSON estructurado.',
        },
        {
          code: '});',
          explanation: 'Cierra la segunda ruta.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar la barra inicial `/` en la ruta: escribe `"/api/horario"`, no `"api/horario"`.',
      'Dejar la ruta sin `res.json(...)` ni `res.send(...)`: la petición queda sin respuesta.',
    ],
    terminosGlosario: [
      {
        term: 'Ruta (endpoint)',
        simpleDefinition: 'Combinación de verbo HTTP (`GET`, `POST`) y dirección (`/api/horario`) que atiende Express.',
        example: "app.get('/api/horario', (req, res) => ...)",
      },
    ],
    resumen: {
      learnedPoints: [
        '`app.get(ruta, (req, res) => ...)` atiende peticiones de lectura.',
        '`res.json(...)` responde con JSON; `res.send(...)` responde con texto.',
        'Si una ruta no existe, Express devuelve HTTP `404` por defecto.',
      ],
      nextLessonTeaser: 'En la próxima lección leerás valores dinámicos de la URL con `req.params` y `req.query`.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'exp-u1-l2-ex1',
        type: 'multiple_choice',
        prompt: '¿Qué método de `res` se usa para responder un objeto estructurado en formato JSON?',
        options: [
          {
            id: 'a',
            label: '`res.json({ ... })`',
            explanation: '¡Exacto! Convierte el objeto a JSON y envía la cabecera `application/json`.',
          },
          {
            id: 'b',
            label: '`req.json({ ... })`',
            explanation: '`req` es la petición que entra; para responder se usa `res`.',
          },
          {
            id: 'c',
            label: '`app.json({ ... })`',
            explanation: 'Para responder dentro de una ruta siempre se usa `res`.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda que `res` es la respuesta.',
          'El método lleva el nombre del formato.',
          'Es `res.json({ ... })`.',
        ],
        feedbackCorrect: '¡Correcto! `res.json()` es el pan de cada día en APIs con Express.',
        feedbackWrong: 'Para responder JSON dentro de una ruta usa `res.json({ ... })`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l2-ex2',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa la ruta para que `GET /api/bodega` responda JSON.',
        codeTemplate: "app.___('/api/bodega', (req, res) => {\n  ___.json({ nombre: 'Doña Carmen' });\n});",
        options: ['get', 'res', 'req', 'post'],
        answer: ['get', 'res'],
        hints: [
          'Para lectura usa `get`.',
          'Para responder usa `res`.',
          'Completa con `get` y `res`.',
        ],
        feedbackCorrect: '¡Bien! La recepción ya atiende `GET /api/bodega`.',
        feedbackWrong: 'Usa `app.get` para leer y `res.json` para responder.',
        xp: 10,
      },
      {
        id: 'exp-u1-l2-ex3',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que deja colgada la petición sin enviar respuesta.',
        lines: [
          "app.get('/api/saludo', (req, res) => {",
          "  const texto = 'Hola vecino';",
          '  return texto;',
          '});',
        ],
        bugLineIndex: 2,
        fixedLine: '  res.send(texto);',
        hints: [
          'En Express no basta con hacer `return texto;`.',
          'Debes llamar a `res.send(...)` o `res.json(...)`.',
          'El problema está en la línea 3.',
        ],
        feedbackCorrect: '¡Atrapado! Hacer `return` no envía nada: debes llamar a `res.send` o `res.json`.',
        feedbackWrong: 'En la línea 3, cambia `return texto;` por `res.send(texto);`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l2-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Crea una ruta `GET /api/horario` que devuelva `{ abre: "07:00", cierra: "22:00" }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\n// Escribe aquí tu ruta GET /api/horario\napp.get('/api/horario', (req, res) => {\n  res.json({});\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/horario', (req, res) => {\n  res.json({ abre: '07:00', cierra: '22:00' });\n});`,
        requiredTokens: ['app.get', '/api/horario', 'res.json'],
        testCases: [
          {
            id: 'tc-horario',
            description: 'GET /api/horario devuelve abre y cierra',
            request: { method: 'GET', path: '/api/horario' },
            expectedStatus: 200,
            expectedJsonIncludes: ['07:00', '22:00'],
          },
          {
            id: 'tc-404',
            description: 'Otra ruta devuelve 404 por defecto',
            request: { method: 'GET', path: '/api/otra' },
            expectedStatus: 404,
          },
        ],
        hints: [
          'Rellena el objeto dentro de `res.json(...)`.',
          'Incluye `abre: "07:00"` y `cierra: "22:00"`.',
          'Solución: `res.json({ abre: "07:00", cierra: "22:00" });`',
        ],
        feedbackCorrect: '¡Perfecto! Tu recepción responde el horario y devuelve 404 para rutas desconocidas.',
        feedbackWrong: 'Devuelve `{ abre: "07:00", cierra: "22:00" }` con `res.json(...)`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l2-ex5',
        type: 'predict_output',
        language: 'express',
        prompt: 'Si tu app solo registra `GET /api/horario`, ¿qué código HTTP devuelve Express ante `GET /api/precios`?',
        code: "app.get('/api/horario', (req, res) => res.json({ ok: true }));",
        options: ['404', '200', '201'],
        correctOutput: '404',
        hints: [
          '`/api/precios` no está registrada en la recepción.',
          'Express responde automáticamente cuando una ruta no existe.',
          'Devuelve `404`.',
        ],
        feedbackCorrect: '¡Exacto! Express entrega `404` cuando ninguna ruta coincide.',
        feedbackWrong: 'Ante una ruta no registrada, Express responde `404`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l2-ex6',
        type: 'express_handler',
        language: 'express',
        prompt: 'Crea `GET /hola` que responda el texto `"Hola desde la bodega"` usando `res.send()`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/hola', (req, res) => {\n  // Responde texto con res.send()\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/hola', (req, res) => {\n  res.send('Hola desde la bodega');\n});`,
        requiredTokens: ['app.get', '/hola', 'res.send'],
        testCases: [
          {
            id: 'tc-hola',
            description: 'GET /hola responde texto',
            request: { method: 'GET', path: '/hola' },
            expectedStatus: 200,
            expectedJsonIncludes: ['Hola desde la bodega'],
          },
        ],
        hints: [
          'Usa `res.send("...")` dentro del manejador.',
          'El texto exacto es `"Hola desde la bodega"`.',
          'Escribe: `res.send("Hola desde la bodega");`',
        ],
        feedbackCorrect: '¡Genial! Ya manejas tanto `res.json()` como `res.send()`.',
        feedbackWrong: 'Llama a `res.send("Hola desde la bodega")` dentro de `app.get("/hola", ...)`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l2-ex7',
        type: 'multiple_choice',
        prompt: '¿Qué ocurre si registras `app.get("/api/pan", ...)` y un cliente envía `POST /api/pan`?',
        options: [
          {
            id: 'a',
            label: 'No coincide porque el verbo es distinto (`POST` frente a `GET`) y devuelve `404`',
            explanation: '¡Exacto! Express compara tanto el verbo HTTP como la ruta.',
          },
          {
            id: 'b',
            label: 'Ejecuta `app.get` igual porque la dirección es la misma',
            explanation: 'Express nunca mezcla `GET` con `POST`.',
          },
          {
            id: 'c',
            label: 'Convierte el `POST` en `GET` automáticamente',
            explanation: 'El verbo HTTP nunca se cambia solo.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Una ruta se define por verbo + dirección.',
          '`app.get` solo escucha peticiones `GET`.',
          'No coincide y devuelve `404`.',
        ],
        feedbackCorrect: '¡Correcto! Verbo y ruta deben coincidir los dos.',
        feedbackWrong: '`app.get` solo atiende `GET`; un `POST` a la misma URL no coincide.',
        xp: 10,
      },
      {
        id: 'exp-u1-l2-ex8',
        type: 'express_handler',
        language: 'express',
        prompt: 'Registra dos rutas: `GET /api/pan` que devuelva `{ precio: 0.4 }` y `GET /api/cafe` que devuelva `{ precio: 8 }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/pan', (req, res) => {\n  res.json({ precio: 0.4 });\n});\n\n// Agrega aquí GET /api/cafe\n`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/pan', (req, res) => {\n  res.json({ precio: 0.4 });\n});\n\napp.get('/api/cafe', (req, res) => {\n  res.json({ precio: 8 });\n});`,
        requiredTokens: ['/api/pan', '/api/cafe'],
        testCases: [
          {
            id: 'tc-pan',
            description: 'GET /api/pan devuelve precio 0.4',
            request: { method: 'GET', path: '/api/pan' },
            expectedStatus: 200,
            expectedJsonIncludes: ['0.4'],
          },
          {
            id: 'tc-cafe',
            description: 'GET /api/cafe devuelve precio 8',
            request: { method: 'GET', path: '/api/cafe' },
            expectedStatus: 200,
            expectedJsonIncludes: ['8'],
          },
        ],
        hints: [
          'Copia el patrón de `/api/pan` para `/api/cafe`.',
          'Devuelve `{ precio: 8 }` con `res.json`.',
          'Agrega `app.get("/api/cafe", (req, res) => { res.json({ precio: 8 }); });`.',
        ],
        feedbackCorrect: '¡Excelente! Tu recepción ya atiende varias ventanillas a la vez.',
        feedbackWrong: 'Agrega la ruta `app.get("/api/cafe", (req, res) => res.json({ precio: 8 }))`.',
        xp: 15,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U1): req.params y req.query
  // =========================================================================
  {
    id: 'exp-u1-l3',
    courseId: 'node-express',
    unitId: 'exp-u1',
    order: 3,
    title: 'Parámetros: req.params y req.query',
    subtitle: 'Lee valores variables de la dirección (`:id`) y filtros opcionales (`?categoria=`).',
    gancho:
      'Si tu bodega tiene 500 productos, no vas a escribir 500 rutas distintas. Creas una sola puerta con un hueco `:id`.',
    paraQue:
      'Sirve para atender cualquier producto por su código (`req.params`) y filtrar listas (`req.query`).',
    conceptAnalogy:
      '`:id` en `/api/productos/:id` es el número de oficina en la puerta (`req.params.id`). `?categoria=bebidas` es una nota pegada al pedido (`req.query.categoria`).',
    dondeDejaDeParecerse:
      'Ojo (Express 4 frente a 5): en Express 5 los comodines requieren nombre (`/*splat`, no `*` suelto). Usar `:id` funciona igual en ambas versiones.',
    analogiaAlternativa:
      '`req.params` dice A QUÉ oficina vas; `req.query` dice CÓMO quieres filtrar lo que pides.',
    contextoLocal: 'Buscar un producto por código y filtrar por categoría en la bodega',
    ejemploComentado: {
      title: 'Leer :id con req.params y ?categoria con req.query',
      language: 'express',
      lines: [
        {
          code: "app.get('/api/productos/:id', (req, res) => {",
          explanation: 'El prefijo :id captura cualquier texto en esa posición.',
        },
        {
          code: '  const id = req.params.id;',
          explanation: 'Si piden /api/productos/5, id vale "5" (siempre texto).',
        },
        {
          code: '  res.json({ codigo: id });',
          explanation: 'Devuelve el código recibido.',
        },
        {
          code: '});',
          explanation: 'Cierra la ruta.',
        },
        {
          code: "app.get('/api/buscar', (req, res) => {",
          explanation: 'Lee ?categoria=bebidas con req.query.categoria.',
        },
        {
          code: "  res.json({ filtro: req.query.categoria || 'todos' });",
          explanation: 'Si no viene filtro, usa "todos" por defecto.',
        },
        {
          code: '});',
          explanation: 'Cierra la búsqueda.',
        },
      ],
    },
    erroresComunes: [
      'Creer que `req.params.id` llega como número: siempre llega como texto (`"5"`), conviértelo con `Number(...)` si vas a comparar números.',
      'Confundir `req.params` (parte de la ruta `:id`) con `req.query` (después del signo `?`).',
    ],
    terminosGlosario: [
      {
        term: 'parámetro',
        simpleDefinition: 'Dato variable que entra a una ruta o función, como `:id` en `/api/productos/:id`.',
        example: 'req.params.id',
      },
      {
        term: 'req.query',
        simpleDefinition: 'Objeto con los pares clave-valor que van después del `?` en la URL.',
        example: '/api/buscar?categoria=bebidas -> req.query.categoria',
      },
    ],
    resumen: {
      learnedPoints: [
        '`:id` define un parámetro dinámico accesible en `req.params.id` (como texto).',
        'Los filtros tras `?` llegan en `req.query` (ej. `req.query.categoria`).',
        'Usar `:nombre` en rutas es válido tanto en Express 4 como en Express 5.',
      ],
      nextLessonTeaser: 'En la siguiente lección controlarás códigos HTTP (`201`, `404`) y verás qué es CORS.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'exp-u1-l3-ex1',
        type: 'match_pairs',
        prompt: 'Relaciona cada URL de ejemplo con el objeto de Express donde llega el dato.',
        pairs: [
          { id: 'p1', left: '/api/productos/7 (ruta :id)', right: 'req.params.id' },
          { id: 'p2', left: '/api/productos?categoria=lacteos', right: 'req.query.categoria' },
          { id: 'p3', left: 'Cabecera X-Cliente: Rosa', right: "req.headers['x-cliente']" },
        ],
        hints: [
          'Lo que reemplaza a `:id` entra en `req.params`.',
          'Lo que va tras `?` entra en `req.query`.',
          'Las cabeceras entran en `req.headers`.',
        ],
        feedbackCorrect: '¡Exacto! Ya sabes dónde buscar cada dato que llega a la recepción.',
        feedbackWrong: 'Recuerda: `:id` → `req.params`, `?clave=valor` → `req.query`, cabecera → `req.headers`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l3-ex2',
        type: 'multiple_choice',
        prompt: 'Si un cliente pide `GET /api/productos/15` a la ruta `/api/productos/:id`, ¿qué tipo de dato es `req.params.id`?',
        options: [
          {
            id: 'a',
            label: 'Texto (`"15"`), no número',
            explanation: '¡Exacto! Los segmentos de una URL siempre llegan como texto.',
          },
          {
            id: 'b',
            label: 'Número entero (`15`)',
            explanation: 'Express entrega los parámetros de URL como texto; usa `Number(req.params.id)` si necesitas número.',
          },
          {
            id: 'c',
            label: 'Un arreglo `[15]`',
            explanation: '`:id` entrega un solo texto, no un arreglo.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el primer error común de esta lección.',
          'Toda URL es texto plano.',
          'Llega como texto `"15"`.',
        ],
        feedbackCorrect: '¡Muy bien! Recordar esto evita errores al comparar `===` con números.',
        feedbackWrong: '`req.params.id` siempre llega como texto (`"15"`).',
        xp: 10,
      },
      {
        id: 'exp-u1-l3-ex3',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa la ruta para leer el parámetro `:distrito` de la URL.',
        codeTemplate: "app.get('/api/envios/:___', (req, res) => {\n  res.json({ zona: req.___.distrito });\n});",
        options: ['distrito', 'params', 'query', 'body'],
        answer: ['distrito', 'params'],
        hints: [
          'El nombre tras los dos puntos es `distrito`.',
          'Los parámetros de ruta se leen en `req.params`.',
          'Completa con `distrito` y `params`.',
        ],
        feedbackCorrect: '¡Exacto! Así lees `/api/envios/Miraflores` o `/api/envios/Surco`.',
        feedbackWrong: 'Define `:distrito` en la ruta y léelo con `req.params.distrito`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l3-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa `GET /api/saludo/:nombre` para responder `{ mensaje: "Hola " + req.params.nombre }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/saludo/:nombre', (req, res) => {\n  res.json({ mensaje: '' });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/saludo/:nombre', (req, res) => {\n  res.json({ mensaje: 'Hola ' + req.params.nombre });\n});`,
        requiredTokens: ['req.params.nombre'],
        testCases: [
          {
            id: 'tc-rosa',
            description: 'Saluda a Rosa',
            request: { method: 'GET', path: '/api/saludo/Rosa' },
            expectedStatus: 200,
            expectedJsonIncludes: ['Hola Rosa'],
          },
          {
            id: 'tc-luis',
            description: 'Saluda a Luis',
            request: { method: 'GET', path: '/api/saludo/Luis' },
            expectedStatus: 200,
            expectedJsonIncludes: ['Hola Luis'],
          },
        ],
        hints: [
          'Lee el nombre desde `req.params.nombre`.',
          'Concatena `"Hola " + req.params.nombre`.',
          'Solución: `res.json({ mensaje: "Hola " + req.params.nombre });`',
        ],
        feedbackCorrect: '¡Perfecto! Una sola ruta saluda a cualquier cliente.',
        feedbackWrong: 'Usa `req.params.nombre` para armar `"Hola " + req.params.nombre`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l3-ex5',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa `GET /api/productos` para leer `?categoria=` con `req.query.categoria` (si no llega, devuelve `"todas"`).',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/productos', (req, res) => {\n  const categoria = 'todas';\n  res.json({ categoria });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/productos', (req, res) => {\n  const categoria = req.query.categoria || 'todas';\n  res.json({ categoria });\n});`,
        requiredTokens: ['req.query.categoria'],
        testCases: [
          {
            id: 'tc-con-query',
            description: 'Lee ?categoria=bebidas',
            request: { method: 'GET', path: '/api/productos?categoria=bebidas' },
            expectedStatus: 200,
            expectedJsonIncludes: ['bebidas'],
          },
          {
            id: 'tc-sin-query',
            description: 'Sin query devuelve todas',
            request: { method: 'GET', path: '/api/productos' },
            expectedStatus: 200,
            expectedJsonIncludes: ['todas'],
          },
        ],
        hints: [
          'Cambia la línea de `categoria` para leer `req.query.categoria`.',
          'Usa `|| "todas"` como valor por defecto.',
          'Escribe: `const categoria = req.query.categoria || "todas";`',
        ],
        feedbackCorrect: '¡Excelente! Ya filtras con `req.query` y proteges el caso vacío.',
        feedbackWrong: 'Usa `req.query.categoria || "todas"`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l3-ex6',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que usa el objeto equivocado para leer `?limite=5`.',
        lines: [
          "app.get('/api/pedidos', (req, res) => {",
          '  const limite = req.params.limite;',
          '  res.json({ limite });',
          '});',
        ],
        bugLineIndex: 1,
        fixedLine: '  const limite = req.query.limite;',
        hints: [
          'La ruta `/api/pedidos` no tiene `:limite`.',
          'Lo que viene después de `?` llega en `req.query`.',
          'El error está en la línea 2.',
        ],
        feedbackCorrect: '¡Atrapado! `?limite=5` llega en `req.query.limite`, no en `req.params`.',
        feedbackWrong: 'En la línea 2 debe decir `req.query.limite`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l3-ex7',
        type: 'multiple_choice',
        prompt: 'En Express 5, ¿qué cambio importante ocurrió con los comodines `*` en las rutas?',
        options: [
          {
            id: 'a',
            label: 'Los comodines deben llevar un nombre (como `/*splat`) en vez de `*` suelto',
            explanation: '¡Exacto! Un `*` sin nombre lanza error al arrancar en Express 5.',
          },
          {
            id: 'b',
            label: 'Ya no se permiten parámetros con `:id`',
            explanation: 'Los parámetros `:id` siguen funcionando igual en Express 4 y 5.',
          },
          {
            id: 'c',
            label: 'Express 5 eliminó `req.query`',
            explanation: '`req.query` sigue funcionando normalmente.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el aviso "Ojo" de esta lección.',
          'Express 5 pide nombrar los comodines.',
          'Se escriben como `/*splat`.',
        ],
        feedbackCorrect: '¡Bien retenido! Así tu código será compatible con Express 5.',
        feedbackWrong: 'En Express 5 los comodines deben llevar nombre, como `/*splat`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l3-ex8',
        type: 'express_handler',
        language: 'express',
        prompt: 'Crea `GET /api/menu/:id` que busque en `menu` y devuelva `{ nombre }` si existe o `404` si no existe.',
        starterCode: `const express = require('express');\nconst app = express();\nconst menu = { '1': 'Pan francés', '2': 'Café pasado' };\n\napp.get('/api/menu/:id', (req, res) => {\n  const nombre = menu[req.params.id];\n  if (!nombre) return res.status(404).json({ error: 'No encontrado' });\n  res.json({ nombre });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\nconst menu = { '1': 'Pan francés', '2': 'Café pasado' };\n\napp.get('/api/menu/:id', (req, res) => {\n  const nombre = menu[req.params.id];\n  if (!nombre) return res.status(404).json({ error: 'No encontrado' });\n  res.json({ nombre });\n});`,
        requiredTokens: ['req.params.id', 'status(404)'],
        testCases: [
          {
            id: 'tc-existe',
            description: 'Devuelve Café pasado para id 2',
            request: { method: 'GET', path: '/api/menu/2' },
            expectedStatus: 200,
            expectedJsonIncludes: ['Café pasado'],
          },
          {
            id: 'tc-no-existe',
            description: 'Devuelve 404 para id 99',
            request: { method: 'GET', path: '/api/menu/99' },
            expectedStatus: 404,
            expectedJsonIncludes: ['No encontrado'],
          },
        ],
        hints: [
          'Prueba el patrón con `if (!nombre) return res.status(404)...`.',
          'Pulsa "Probar rutas" y comprueba el 200 y el 404.',
          'Luego pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Excelente! Así se busca un recurso por `:id` con manejo limpio de 404.',
        feedbackWrong: 'Devuelve `res.status(404).json(...)` si `!nombre` y `res.json({ nombre })` si existe.',
        xp: 15,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U1): JSON, cabeceras y códigos de estado (y Ojo sobre CORS)
  // =========================================================================
  {
    id: 'exp-u1-l4',
    courseId: 'node-express',
    unitId: 'exp-u1',
    order: 4,
    title: 'Códigos de estado, cabeceras y CORS',
    subtitle: 'Envía el código HTTP correcto con `res.status()` y agrega cabeceras con `res.set()`.',
    gancho:
      'Si alguien pide un producto que no existe y la recepción responde `200 OK` con un texto de error, la app del cliente se confunde.',
    paraQue:
      'Sirve para que el cliente sepa al instante si el pedido salió bien (`200`/`201`) o falló (`400`/`404`).',
    conceptAnalogy:
      '`res.status(404)` es el sello de color en el sobre; `res.set(...)` son etiquetas extra en la esquina superior del sobre.',
    dondeDejaDeParecerse:
      'Ojo (CORS): en navegadores reales, si tu web (`miapp.com`) llama a tu API en otro dominio, el navegador puede bloquearla salvo que el servidor envíe cabeceras CORS permitiendo ese origen.',
    analogiaAlternativa:
      'CORS es el portero del navegador: solo deja que una página lea respuestas de otro edificio si ese edificio puso permiso explícito en sus cabeceras.',
    contextoLocal: 'Responder 404 real y cabeceras personalizadas desde la bodega',
    ejemploComentado: {
      title: 'Encadenar res.status(), res.set() y res.json()',
      language: 'express',
      lines: [
        {
          code: "app.get('/api/version', (req, res) => {",
          explanation: 'Define una ruta de información.',
        },
        {
          code: "  res.set('X-Bodega', 'Serpixes');",
          explanation: 'Agrega una cabecera personalizada a la respuesta.',
        },
        {
          code: "  res.status(200).json({ version: '1.0' });",
          explanation: 'Fija el código 200 y envía el JSON.',
        },
        {
          code: '});',
          explanation: 'Cierra la ruta.',
        },
      ],
    },
    erroresComunes: [
      'Llamar a `res.status(404)` sin `.json()` ni `.send()`: `res.status()` solo cambia el número, no envía la respuesta.',
      'Pensar que CORS es un error de tu código JavaScript: es una regla de seguridad del navegador que se configura con cabeceras en el servidor.',
    ],
    terminosGlosario: [
      {
        term: 'CORS',
        simpleDefinition: 'Regla del navegador que bloquea lecturas entre distintos orígenes salvo que el servidor envíe permiso en sus cabeceras.',
        example: 'Access-Control-Allow-Origin',
      },
    ],
    resumen: {
      learnedPoints: [
        '`res.status(code).json(...)` fija el código HTTP antes de responder.',
        '`res.set(clave, valor)` agrega cabeceras personalizadas a la respuesta.',
        'CORS es una protección del navegador que se habilita desde las cabeceras del servidor.',
      ],
      nextLessonTeaser: 'En la próxima lección recibirás datos con `POST`, `express.json()` y `req.body`.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'exp-u1-l4-ex1',
        type: 'multiple_choice',
        prompt: '¿Qué ocurre si escribes solo `res.status(404);` sin llamar a `.json()` ni `.send()`?',
        options: [
          {
            id: 'a',
            label: 'La petición queda colgada porque `res.status()` solo fija el código sin enviar respuesta',
            explanation: '¡Exacto! Siempre encadena `.json(...)`, `.send(...)` o usa `res.sendStatus(404)`.',
          },
          {
            id: 'b',
            label: 'Envía automáticamente un JSON con el catálogo completo',
            explanation: '`res.status()` nunca envía cuerpo por sí solo.',
          },
          {
            id: 'c',
            label: 'Cambia el código a 200',
            explanation: 'Fija 404, pero nunca termina de responder.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el primer error común de esta lección.',
          '`res.status()` prepara el sello, pero no entrega el sobre.',
          'La petición queda sin enviarse.',
        ],
        feedbackCorrect: '¡Correcto! Encadena siempre `res.status(404).json(...)`.',
        feedbackWrong: '`res.status()` solo fija el número; debes encadenar `.json()` o `.send()`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l4-ex2',
        type: 'multiple_choice',
        prompt: '¿Por qué un navegador real puede bloquear una petición de tu web hacia una API en otro dominio (error CORS)?',
        options: [
          {
            id: 'a',
            label: 'Porque el navegador exige que el servidor API envíe cabeceras autorizando ese origen',
            explanation: '¡Exacto! Es una barrera de seguridad del navegador controlada por cabeceras del servidor.',
          },
          {
            id: 'b',
            label: 'Porque Express no soporta respuestas JSON',
            explanation: 'Express soporta JSON de forma nativa.',
          },
          {
            id: 'c',
            label: 'Porque solo se permite usar el verbo DELETE',
            explanation: 'CORS aplica a cualquier verbo desde el navegador.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el aviso "Ojo (CORS)".',
          'Es una regla del navegador que revisa cabeceras del servidor.',
          'El servidor debe autorizar el origen en sus cabeceras.',
        ],
        feedbackCorrect: '¡Muy bien! Cuando veas un error CORS en un proyecto real ya sabrás dónde arreglarlo.',
        feedbackWrong: 'El navegador bloquea lecturas de otro origen si el servidor API no envía cabeceras CORS.',
        xp: 10,
      },
      {
        id: 'exp-u1-l4-ex3',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa la respuesta para agregar una cabecera y devolver código `201`.',
        codeTemplate: "res.___('X-Origen', 'Bodega');\nres.___(201).json({ creado: true });",
        options: ['set', 'status', 'get', 'send'],
        answer: ['set', 'status'],
        hints: [
          'Para agregar una cabecera usa `res.set`.',
          'Para fijar 201 usa `res.status`.',
          'Completa con `set` y `status`.',
        ],
        feedbackCorrect: '¡Exacto! Cabecera fijada y estado 201 enviado.',
        feedbackWrong: 'Usa `res.set` para cabeceras y `res.status(201)` para el código.',
        xp: 10,
      },
      {
        id: 'exp-u1-l4-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Crea `GET /api/info` que agregue la cabecera `X-Local: Miraflores` y responda `200` con `{ ok: true }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/info', (req, res) => {\n  // Agrega res.set y responde JSON\n  res.status(200).json({ ok: true });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/info', (req, res) => {\n  res.set('X-Local', 'Miraflores');\n  res.status(200).json({ ok: true });\n});`,
        requiredTokens: ['res.set', 'X-Local'],
        testCases: [
          {
            id: 'tc-info',
            description: 'Devuelve cabecera X-Local: Miraflores y 200',
            request: { method: 'GET', path: '/api/info' },
            expectedStatus: 200,
            expectedJsonIncludes: ['"ok": true'],
            expectedHeaderIncludes: { 'x-local': 'Miraflores' },
          },
        ],
        hints: [
          'Llama a `res.set("X-Local", "Miraflores")` antes de `res.status(200).json(...)`.',
          'Recuerda pulsar "Probar rutas".',
          'Solución: `res.set("X-Local", "Miraflores");`',
        ],
        feedbackCorrect: '¡Genial! Tu sobre lleva la etiqueta `X-Local: Miraflores`.',
        feedbackWrong: 'Agrega `res.set("X-Local", "Miraflores")` antes de enviar el JSON.',
        xp: 15,
      },
      {
        id: 'exp-u1-l4-ex5',
        type: 'express_handler',
        language: 'express',
        prompt: 'En `GET /api/privado`, si falta la cabecera `x-clave` o no es `"bodega"`, responde `401` con `{ error: "Sin acceso" }`; si coincide, responde `200` con `{ acceso: true }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/privado', (req, res) => {\n  if (req.headers['x-clave'] !== 'bodega') {\n    return res.status(200).json({ error: 'Sin acceso' });\n  }\n  res.status(200).json({ acceso: true });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/privado', (req, res) => {\n  if (req.headers['x-clave'] !== 'bodega') {\n    return res.status(401).json({ error: 'Sin acceso' });\n  }\n  res.status(200).json({ acceso: true });\n});`,
        requiredTokens: ['status(401)'],
        testCases: [
          {
            id: 'tc-sin-clave',
            description: 'Sin cabecera responde 401',
            request: { method: 'GET', path: '/api/privado' },
            expectedStatus: 401,
            expectedJsonIncludes: ['Sin acceso'],
          },
          {
            id: 'tc-con-clave',
            description: 'Con x-clave: bodega responde 200',
            request: {
              method: 'GET',
              path: '/api/privado',
              headers: { 'X-Clave': 'bodega' },
            },
            expectedStatus: 200,
            expectedJsonIncludes: ['"acceso": true'],
          },
        ],
        hints: [
          'Cambia `status(200)` por `status(401)` dentro del `if`.',
          'No quites el `return` para evitar enviar dos respuestas.',
          'Escribe: `return res.status(401).json({ error: "Sin acceso" });`',
        ],
        feedbackCorrect: '¡Perfecto! Ahora la recepción exige pase de entrada con `401`.',
        feedbackWrong: 'Cambia el código del error a `401` dentro del `if`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l4-ex6',
        type: 'match_pairs',
        prompt: 'Une cada código de estado con el momento en que la recepción debe enviarlo.',
        pairs: [
          { id: 'p1', left: '200', right: 'Consulta exitosa' },
          { id: 'p2', left: '201', right: 'Recurso nuevo creado' },
          { id: 'p3', left: '404', right: 'Ruta o elemento no encontrado' },
          { id: 'p4', left: '401', right: 'Falta identificación válida' },
        ],
        hints: [
          '`200` es lectura exitosa y `201` es creación.',
          '`404` es no encontrado y `401` falta identificación.',
          'Empareja cada código con su significado.',
        ],
        feedbackCorrect: '¡Códigos claros y sin confusiones!',
        feedbackWrong: 'Recuerda: 200 OK, 201 creado, 404 no encontrado, 401 sin identificación.',
        xp: 10,
      },
      {
        id: 'exp-u1-l4-ex7',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que intenta enviar una segunda respuesta porque olvidó `return`.',
        lines: [
          "app.get('/api/item/:id', (req, res) => {",
          '  if (!req.params.id) {',
          "    res.status(400).json({ error: 'Falta id' });",
          '  }',
          '  res.json({ id: req.params.id });',
          '});',
        ],
        bugLineIndex: 2,
        fixedLine: "    return res.status(400).json({ error: 'Falta id' });",
        hints: [
          'Sin `return`, el código sigue bajando a la línea 5.',
          'Debes salir de la función apenas envías el error 400.',
          'El ajuste va en la línea 3.',
        ],
        feedbackCorrect: '¡Buen ojo! Poner `return` al enviar un error evita ejecutar el resto de la ruta.',
        feedbackWrong: 'En la línea 3 agrega `return` delante de `res.status(400)...`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l4-ex8',
        type: 'express_handler',
        language: 'express',
        prompt: 'Crea `GET /api/cupon/:codigo`: si es `"SOL10"` devuelve `200` con `{ descuento: 10 }`, si no devuelve `404` con `{ error: "Cupón inválido" }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/cupon/:codigo', (req, res) => {\n  if (req.params.codigo === 'SOL10') {\n    return res.status(200).json({ descuento: 10 });\n  }\n  // Devuelve 404 aquí\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/cupon/:codigo', (req, res) => {\n  if (req.params.codigo === 'SOL10') {\n    return res.status(200).json({ descuento: 10 });\n  }\n  res.status(404).json({ error: 'Cupón inválido' });\n});`,
        requiredTokens: ['status(404)'],
        testCases: [
          {
            id: 'tc-valido',
            description: 'Cupón SOL10 devuelve 200 y descuento 10',
            request: { method: 'GET', path: '/api/cupon/SOL10' },
            expectedStatus: 200,
            expectedJsonIncludes: ['10'],
          },
          {
            id: 'tc-invalido',
            description: 'Otro cupón devuelve 404',
            request: { method: 'GET', path: '/api/cupon/OTRO' },
            expectedStatus: 404,
            expectedJsonIncludes: ['Cupón inválido'],
          },
        ],
        hints: [
          'Agrega `res.status(404).json({ error: "Cupón inválido" });` después del `if`.',
          'Prueba ambas rutas con "Probar rutas".',
          'Solución: `res.status(404).json({ error: "Cupón inválido" });`',
        ],
        feedbackCorrect: '¡Listo! Ya controlas respuestas `200` y `404` con precisión.',
        feedbackWrong: 'Devuelve `res.status(404).json({ error: "Cupón inválido" })` cuando el cupón no sea `SOL10`.',
        xp: 15,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U1): POST, express.json() y req.body
  // =========================================================================
  {
    id: 'exp-u1-l5',
    courseId: 'node-express',
    unitId: 'exp-u1',
    order: 5,
    title: 'POST, express.json() y req.body',
    subtitle: 'Recibe paquetes JSON enviados por el cliente y guárdalos en memoria.',
    gancho:
      'Ahora no solo consultas el menú: quieres registrar un producto nuevo enviando su nombre y precio en un sobre JSON.',
    paraQue:
      'Sirve para crear recursos nuevos con `app.post()` y leer sus campos en `req.body`.',
    conceptAnalogy:
      '`app.use(express.json())` es el abrecartas de la recepción: abre los sobres JSON que llegan y deja su contenido listo en `req.body`.',
    dondeDejaDeParecerse:
      'Ojo (Express 4 frente a 5): en Express 5, si olvidas `app.use(express.json())`, `req.body` vale `undefined` (en Express 4 podía ser `{}`). Actívalo siempre arriba.',
    analogiaAlternativa:
      'Sin el abrecartas `express.json()`, la recepción recibe el sobre cerrado y no puede leer qué hay adentro.',
    contextoLocal: 'Registrar un producto nuevo en la bodega con POST',
    ejemploComentado: {
      title: 'Activar express.json() y recibir POST',
      language: 'express',
      lines: [
        {
          code: "const express = require('express');",
          explanation: 'Importa Express.',
        },
        {
          code: 'const app = express();',
          explanation: 'Crea la recepción.',
        },
        {
          code: 'app.use(express.json());',
          explanation: 'Enciende el lector de cuerpos JSON antes de las rutas.',
        },
        {
          code: "app.post('/api/productos', (req, res) => {",
          explanation: 'Atiende peticiones POST para crear productos.',
        },
        {
          code: '  const nuevo = { nombre: req.body.nombre, precio: req.body.precio };',
          explanation: 'Lee los campos enviados en req.body.',
        },
        {
          code: '  res.status(201).json(nuevo);',
          explanation: 'Responde 201 (creado) con la ficha nueva.',
        },
        {
          code: '});',
          explanation: 'Cierra la ruta.',
        },
      ],
    },
    erroresComunes: [
      'Poner `app.use(express.json())` debajo de las rutas: debe ir ANTES para abrir los sobres a tiempo.',
      'Devolver `200` al crear un recurso nuevo: lo estándar en REST es `201`.',
    ],
    terminosGlosario: [
      {
        term: 'express.json()',
        simpleDefinition: 'Middleware integrado de Express que lee el cuerpo JSON entrante y lo coloca en `req.body`.',
        example: 'app.use(express.json());',
      },
      {
        term: 'req.body',
        simpleDefinition: 'Objeto con los datos enviados en el cuerpo de una petición `POST`, `PUT` o `PATCH`.',
        example: 'req.body.nombre',
      },
    ],
    resumen: {
      learnedPoints: [
        '`app.use(express.json())` debe ir antes de tus rutas para leer JSON.',
        '`app.post(ruta, ...)` recibe datos nuevos en `req.body` y responde `201`.',
        'En Express 5, `req.body` es `undefined` si no montas `express.json()`.',
      ],
      nextLessonTeaser: 'Cierra la Unidad 1 armando la recepción completa de la bodega en el mini proyecto.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'exp-u1-l5-ex1',
        type: 'multiple_choice',
        prompt: 'En Express 5, ¿qué valor tiene `req.body` si NO activaste `app.use(express.json())`?',
        options: [
          {
            id: 'a',
            label: '`undefined`',
            explanation: '¡Exacto! Por eso siempre activamos `app.use(express.json())` al principio.',
          },
          {
            id: 'b',
            label: 'Un arreglo con todos los productos',
            explanation: 'Sin parser de cuerpo, Express 5 deja `req.body` en `undefined`.',
          },
          {
            id: 'c',
            label: 'Siempre el texto `"ok"`',
            explanation: 'No asigna ningún texto automático.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el aviso "Ojo" de esta lección.',
          'Sin abrecartas, no hay objeto en `req.body`.',
          'Vale `undefined`.',
        ],
        feedbackCorrect: '¡Correcto! Activar `express.json()` arriba evita ese tropiezo.',
        feedbackWrong: 'En Express 5, sin `express.json()`, `req.body` vale `undefined`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l5-ex2',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa el registro del abrecartas JSON y la ruta `POST`.',
        codeTemplate: "app.use(express.___());\napp.___('/api/productos', (req, res) => {\n  res.status(201).json(req.___);\n});",
        options: ['json', 'post', 'body', 'params'],
        answer: ['json', 'post', 'body'],
        hints: [
          'El middleware es `express.json()`.',
          'Para crear se usa `app.post`.',
          'Los datos llegan en `req.body`.',
        ],
        feedbackCorrect: '¡Bien! Ya abres sobres JSON y respondes `201`.',
        feedbackWrong: 'El orden es `json`, `post` y `body`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l5-ex3',
        type: 'reorder',
        language: 'express',
        prompt: 'Ordena las líneas para que `express.json()` corra antes de la ruta `POST`.',
        items: [
          "app.post('/api/pedidos', (req, res) => res.status(201).json(req.body));",
          'app.use(express.json());',
          'const app = express();',
        ],
        correctOrder: [
          'const app = express();',
          'app.use(express.json());',
          "app.post('/api/pedidos', (req, res) => res.status(201).json(req.body));",
        ],
        hints: [
          'Primero se crea `app`.',
          'Luego se activa `app.use(express.json())`.',
          'Al final se registra `app.post(...)`.',
        ],
        feedbackCorrect: '¡Orden exacto! El abrecartas siempre va antes de las ventanillas.',
        feedbackWrong: 'Crea `app`, activa `express.json()` y después define `app.post`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l5-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa `POST /api/productos` para guardar el producto recibido en `productos` y devolver `201` con el objeto creado.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst productos = [];\n\napp.post('/api/productos', (req, res) => {\n  const nuevo = { nombre: req.body.nombre, precio: req.body.precio };\n  productos.push(nuevo);\n  res.status(200).json(nuevo);\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst productos = [];\n\napp.post('/api/productos', (req, res) => {\n  const nuevo = { nombre: req.body.nombre, precio: req.body.precio };\n  productos.push(nuevo);\n  res.status(201).json(nuevo);\n});`,
        requiredTokens: ['express.json()', 'app.post', 'req.body', 'status(201)'],
        testCases: [
          {
            id: 'tc-crear',
            description: 'POST /api/productos devuelve 201 con Miel y 18',
            request: {
              method: 'POST',
              path: '/api/productos',
              body: '{"nombre":"Miel","precio":18}',
            },
            expectedStatus: 201,
            expectedJsonIncludes: ['Miel', '18'],
          },
        ],
        hints: [
          'Cambia `status(200)` por `status(201)`.',
          'Prueba con "Probar rutas".',
          'Solución: `res.status(201).json(nuevo);`',
        ],
        feedbackCorrect: '¡Excelente! Guardaste la miel en memoria y devolviste `201`.',
        feedbackWrong: 'Cambia el código a `201` al crear el producto nuevo.',
        xp: 15,
      },
      {
        id: 'exp-u1-l5-ex5',
        type: 'express_handler',
        language: 'express',
        prompt: 'Agrega una ruta `POST /api/clientes` que reciba `{ nombre }` y responda `201` con `{ registrado: true, nombre: req.body.nombre }`.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\n// Crea aquí POST /api/clientes\n`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.post('/api/clientes', (req, res) => {\n  res.status(201).json({ registrado: true, nombre: req.body.nombre });\n});`,
        requiredTokens: ['app.post', '/api/clientes', 'req.body.nombre'],
        testCases: [
          {
            id: 'tc-cliente',
            description: 'Registra a Mateo con código 201',
            request: {
              method: 'POST',
              path: '/api/clientes',
              body: '{"nombre":"Mateo"}',
            },
            expectedStatus: 201,
            expectedJsonIncludes: ['"registrado": true', 'Mateo'],
          },
        ],
        hints: [
          'Usa `app.post("/api/clientes", (req, res) => { ... });`.',
          'Responde `res.status(201).json({ registrado: true, nombre: req.body.nombre });`.',
          'Comprueba que `registrado` sea `true`.',
        ],
        feedbackCorrect: '¡Perfecto! Mateo quedó registrado en tu recepción.',
        feedbackWrong: 'Crea `POST /api/clientes` devolviendo `201` y `{ registrado: true, nombre: req.body.nombre }`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l5-ex6',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que usa `req.query` en lugar de `req.body` para leer el JSON de un `POST`.',
        lines: [
          'app.use(express.json());',
          "app.post('/api/notas', (req, res) => {",
          '  const texto = req.query.texto;',
          '  res.status(201).json({ texto });',
          '});',
        ],
        bugLineIndex: 2,
        fixedLine: '  const texto = req.body.texto;',
        hints: [
          'El JSON de un `POST` viaja en el cuerpo, no en la URL.',
          'Cambia `req.query.texto` por `req.body.texto`.',
          'El error está en la línea 3.',
        ],
        feedbackCorrect: '¡Atrapado! El cuerpo JSON de un `POST` se lee en `req.body`.',
        feedbackWrong: 'En la línea 3 debe decir `req.body.texto`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l5-ex7',
        type: 'multiple_choice',
        prompt: '¿Qué código HTTP es la convención estándar cuando `app.post` crea un recurso nuevo con éxito?',
        options: [
          {
            id: 'a',
            label: '`201` (Created)',
            explanation: '¡Exacto! `201` indica que nació un recurso nuevo.',
          },
          {
            id: 'b',
            label: '`404` (Not Found)',
            explanation: '`404` indica que algo no existe.',
          },
          {
            id: 'c',
            label: '`500` (Internal Server Error)',
            explanation: '`500` indica un fallo del servidor.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Los códigos de éxito empiezan con `2`.',
          'El específico para creación es `201`.',
          'Elige `201`.',
        ],
        feedbackCorrect: '¡Correcto! `201` es la señal clara de recurso creado.',
        feedbackWrong: 'Al crear un recurso con `POST`, el código estándar es `201`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l5-ex8',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa el servidor: `POST /api/items` agrega `{ nombre }` al arreglo `items` y devuelve `201`; luego `GET /api/items` devuelve `{ total: items.length }`.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst items = [{ nombre: 'Pan' }];\n\napp.post('/api/items', (req, res) => {\n  items.push({ nombre: req.body.nombre });\n  res.status(201).json({ total: items.length });\n});\n\napp.get('/api/items', (req, res) => {\n  res.json({ total: 0 });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst items = [{ nombre: 'Pan' }];\n\napp.post('/api/items', (req, res) => {\n  items.push({ nombre: req.body.nombre });\n  res.status(201).json({ total: items.length });\n});\n\napp.get('/api/items', (req, res) => {\n  res.json({ total: items.length });\n});`,
        requiredTokens: ['items.push', 'items.length'],
        testCases: [
          {
            id: 'tc-post',
            description: 'POST agrega Leche y suma 2',
            request: {
              method: 'POST',
              path: '/api/items',
              body: '{"nombre":"Leche"}',
            },
            expectedStatus: 201,
            expectedJsonIncludes: ['"total": 2'],
          },
          {
            id: 'tc-get',
            description: 'GET devuelve total 2 después del POST',
            request: { method: 'GET', path: '/api/items' },
            expectedStatus: 200,
            expectedJsonIncludes: ['"total": 2'],
          },
        ],
        hints: [
          'En `app.get("/api/items", ...)` cambia `total: 0` por `total: items.length`.',
          'Las peticiones de prueba corren en orden sobre la misma `app`.',
          'Solución en GET: `res.json({ total: items.length });`',
        ],
        feedbackCorrect: '¡Genial! Tu recepción guarda datos con POST y los lee con GET.',
        feedbackWrong: 'En `GET /api/items` devuelve `{ total: items.length }`.',
        xp: 15,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (U1 - MINI PROYECTO): Recepción de la bodega
  // =========================================================================
  {
    id: 'exp-u1-l6',
    courseId: 'node-express',
    unitId: 'exp-u1',
    order: 6,
    title: 'Mini proyecto: recepción de la bodega',
    subtitle: 'Integra GET, req.params, req.query, códigos de estado y POST en una sola app.',
    gancho:
      'La bodega de Doña Carmen ya quiere su primera API real en memoria: listar productos, consultar uno por `:id` y crear nuevos.',
    paraQue:
      'Sirve para unir todas las piezas de la Unidad 1 en una recepción completa y funcional.',
    conceptAnalogy:
      'Tu recepción ahora tiene tres ventanillas: catálogo con filtro, ficha individual con 404 y ventanilla de nuevos ingresos.',
    dondeDejaDeParecerse:
      'Ojo: aquí los datos viven en un arreglo en memoria. En un proyecto real los conectarías con SQL o MongoDB.',
    analogiaAlternativa:
      'Es como probar el mostrador completo antes de abrir al público: cada ventanilla responde con su código exacto.',
    contextoLocal: 'API de catálogo de bodega con consulta, filtro y alta',
    ejemploComentado: {
      title: 'Tres ventanillas juntas en Express',
      language: 'express',
      lines: [
        {
          code: 'app.use(express.json());',
          explanation: '1. Enciende el lector JSON.',
        },
        {
          code: "app.get('/api/productos', (req, res) => ...);",
          explanation: '2. Lista todo o filtra por req.query.categoria.',
        },
        {
          code: "app.get('/api/productos/:id', (req, res) => ...);",
          explanation: '3. Busca por req.params.id o devuelve 404.',
        },
        {
          code: "app.post('/api/productos', (req, res) => ...);",
          explanation: '4. Agrega un producto nuevo y responde 201.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar `return` antes de `res.status(404).json(...)` dentro de `GET :id`.',
      'Dejar `app.use(express.json())` debajo de `app.post`.',
    ],
    terminosGlosario: [
      {
        term: 'API en memoria',
        simpleDefinition: 'Servidor de práctica que guarda datos en arreglos de JavaScript mientras corre.',
        example: 'const productos = [{ id: "1", nombre: "Pan" }];',
      },
    ],
    resumen: {
      learnedPoints: [
        'Construiste una app Express con GET, filtro por query, búsqueda por `:id` y alta con POST.',
        'Usaste `express.json()`, códigos `200`, `201` y `404` y cabeceras con `res.set()`.',
        'El código funciona igual en Express 4 y Express 5.',
      ],
      nextLessonTeaser: 'En la Unidad 2 aprenderás middlewares con `next()`, validación, errores y `Router`.',
    },
    estimatedMinutes: 6,
    xpReward: 40,
    isMiniProject: true,
    exercises: [
      {
        id: 'exp-u1-l6-ex1',
        type: 'express_handler',
        language: 'express',
        prompt: 'Paso 1: crea `GET /api/salud` que agregue la cabecera `X-Servicio: Bodega` y responda `{ estado: "activo" }`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/salud', (req, res) => {\n  // Cabecera X-Servicio y JSON\n  res.json({ estado: 'activo' });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/salud', (req, res) => {\n  res.set('X-Servicio', 'Bodega');\n  res.json({ estado: 'activo' });\n});`,
        requiredTokens: ['res.set', 'X-Servicio'],
        testCases: [
          {
            id: 'tc-salud',
            description: 'Responde 200 con cabecera X-Servicio: Bodega',
            request: { method: 'GET', path: '/api/salud' },
            expectedStatus: 200,
            expectedJsonIncludes: ['activo'],
            expectedHeaderIncludes: { 'x-servicio': 'Bodega' },
          },
        ],
        hints: [
          'Agrega `res.set("X-Servicio", "Bodega");` antes de `res.json`.',
          'Pulsa "Probar rutas" para ver el resultado.',
          'Solución: `res.set("X-Servicio", "Bodega");`',
        ],
        feedbackCorrect: '¡Paso 1 listo! La recepción anuncia que está activa.',
        feedbackWrong: 'Incluye `res.set("X-Servicio", "Bodega")` en `GET /api/salud`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l6-ex2',
        type: 'express_handler',
        language: 'express',
        prompt: 'Paso 2: en `GET /api/productos`, si llega `?categoria=`, filtra el arreglo; si no, devuelve todos.',
        starterCode: `const express = require('express');\nconst app = express();\nconst productos = [\n  { id: '1', nombre: 'Pan', categoria: 'panaderia' },\n  { id: '2', nombre: 'Café', categoria: 'bebidas' }\n];\n\napp.get('/api/productos', (req, res) => {\n  if (req.query.categoria) {\n    const filtrados = productos.filter((p) => p.categoria === req.query.categoria);\n    return res.json(filtrados);\n  }\n  res.json([]);\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\nconst productos = [\n  { id: '1', nombre: 'Pan', categoria: 'panaderia' },\n  { id: '2', nombre: 'Café', categoria: 'bebidas' }\n];\n\napp.get('/api/productos', (req, res) => {\n  if (req.query.categoria) {\n    const filtrados = productos.filter((p) => p.categoria === req.query.categoria);\n    return res.json(filtrados);\n  }\n  res.json(productos);\n});`,
        requiredTokens: ['req.query.categoria'],
        testCases: [
          {
            id: 'tc-todos',
            description: 'Sin query devuelve Pan y Café',
            request: { method: 'GET', path: '/api/productos' },
            expectedStatus: 200,
            expectedJsonIncludes: ['Pan', 'Café'],
          },
          {
            id: 'tc-filtro',
            description: 'Con ?categoria=bebidas devuelve Café',
            request: { method: 'GET', path: '/api/productos?categoria=bebidas' },
            expectedStatus: 200,
            expectedJsonIncludes: ['Café'],
          },
        ],
        hints: [
          'En la última línea de la ruta, devuelve `productos` en lugar de `[]`.',
          'El filtro con `req.query.categoria` ya está listo.',
          'Cambia `res.json([]);` por `res.json(productos);`.',
        ],
        feedbackCorrect: '¡Paso 2 listo! Ya listas y filtras el catálogo de la bodega.',
        feedbackWrong: 'Devuelve `res.json(productos)` cuando no haya `req.query.categoria`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l6-ex3',
        type: 'express_handler',
        language: 'express',
        prompt: 'Paso 3: crea `GET /api/productos/:id` que devuelva el producto si existe o `404` con `{ error: "No existe" }`.',
        starterCode: `const express = require('express');\nconst app = express();\nconst productos = [{ id: '1', nombre: 'Pan' }, { id: '2', nombre: 'Café' }];\n\napp.get('/api/productos/:id', (req, res) => {\n  const item = productos.find((p) => p.id === req.params.id);\n  if (!item) return res.status(404).json({ error: 'No existe' });\n  res.json({});\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\nconst productos = [{ id: '1', nombre: 'Pan' }, { id: '2', nombre: 'Café' }];\n\napp.get('/api/productos/:id', (req, res) => {\n  const item = productos.find((p) => p.id === req.params.id);\n  if (!item) return res.status(404).json({ error: 'No existe' });\n  res.json(item);\n});`,
        requiredTokens: ['req.params.id', 'status(404)'],
        testCases: [
          {
            id: 'tc-uno',
            description: 'GET /api/productos/2 devuelve Café',
            request: { method: 'GET', path: '/api/productos/2' },
            expectedStatus: 200,
            expectedJsonIncludes: ['Café'],
          },
          {
            id: 'tc-falta',
            description: 'GET /api/productos/99 devuelve 404',
            request: { method: 'GET', path: '/api/productos/99' },
            expectedStatus: 404,
            expectedJsonIncludes: ['No existe'],
          },
        ],
        hints: [
          'Cambia `res.json({})` por `res.json(item)`.',
          'Comprueba ambos casos en el panel de resultados.',
          'Solución: `res.json(item);`',
        ],
        feedbackCorrect: '¡Paso 3 listo! Tu búsqueda individual responde 200 o 404 según el caso.',
        feedbackWrong: 'Responde `res.json(item)` cuando el producto exista.',
        xp: 15,
      },
      {
        id: 'exp-u1-l6-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Paso 4: crea `POST /api/productos` que agregue `{ id: "3", nombre: req.body.nombre }` al arreglo y devuelva `201`.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\nconst productos = [{ id: '1', nombre: 'Pan' }];\n\napp.post('/api/productos', (req, res) => {\n  const nuevo = { id: '3', nombre: req.body.nombre };\n  productos.push(nuevo);\n  res.status(201).json(nuevo);\n});\n\napp.get('/api/productos', (req, res) => {\n  res.json(productos);\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\nconst productos = [{ id: '1', nombre: 'Pan' }];\n\napp.post('/api/productos', (req, res) => {\n  const nuevo = { id: '3', nombre: req.body.nombre };\n  productos.push(nuevo);\n  res.status(201).json(nuevo);\n});\n\napp.get('/api/productos', (req, res) => {\n  res.json(productos);\n});`,
        requiredTokens: ['express.json()', 'app.post', 'status(201)'],
        testCases: [
          {
            id: 'tc-alta',
            description: 'POST crea Queso con 201',
            request: {
              method: 'POST',
              path: '/api/productos',
              body: '{"nombre":"Queso"}',
            },
            expectedStatus: 201,
            expectedJsonIncludes: ['Queso'],
          },
          {
            id: 'tc-lista',
            description: 'GET devuelve Pan y Queso',
            request: { method: 'GET', path: '/api/productos' },
            expectedStatus: 200,
            expectedJsonIncludes: ['Pan', 'Queso'],
          },
        ],
        hints: [
          'Pulsa "Probar rutas" para ver cómo POST agrega Queso y GET lo devuelve.',
          'Verifica el 201 y el 200.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Paso 4 listo! El alta con POST y la lectura posterior funcionan juntos.',
        feedbackWrong: 'Asegúrate de hacer `productos.push(nuevo)` y responder `201`.',
        xp: 15,
      },
      {
        id: 'exp-u1-l6-ex5',
        type: 'multiple_choice',
        prompt: 'Si tu frontend en `http://localhost:5173` llama a tu API Express en `http://localhost:3000` y el navegador bloquea la respuesta, ¿qué mecanismo actuó?',
        options: [
          {
            id: 'a',
            label: 'CORS (el navegador pide cabeceras de permiso en el servidor)',
            explanation: '¡Exacto! Distintos puertos cuentan como distintos orígenes en el navegador.',
          },
          {
            id: 'b',
            label: 'Un error de `req.params`',
            explanation: '`req.params` lee la ruta en el servidor, no bloquea el navegador.',
          },
          {
            id: 'c',
            label: 'Falta de `res.send()`',
            explanation: 'Sin `res.send()` se cuelga la petición, no aparece un bloqueo CORS.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el portero del navegador cuando cambian puerto o dominio.',
          'Son 4 letras en mayúscula.',
          'Es CORS.',
        ],
        feedbackCorrect: '¡Exacto! Puertos distintos (5173 y 3000) activan la revisión CORS del navegador.',
        feedbackWrong: 'Distintos puertos en el navegador activan la regla de seguridad CORS.',
        xp: 10,
      },
      {
        id: 'exp-u1-l6-ex6',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa el arranque clásico de un servidor Express con lector JSON.',
        codeTemplate: "const express = ___('express');\nconst app = express();\napp.___(express.___());",
        options: ['require', 'use', 'json', 'get'],
        answer: ['require', 'use', 'json'],
        hints: [
          'Se importa con `require`.',
          'Los middlewares globales se montan con `app.use(...)`.',
          'El lector de JSON es `express.json()`.',
        ],
        feedbackCorrect: '¡Memoria muscular lista para cualquier servidor Express!',
        feedbackWrong: 'El orden es `require`, `use` y `json`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l6-ex7',
        type: 'reorder',
        language: 'express',
        prompt: 'Ordena las acciones de una ruta `GET /api/productos/:id`.',
        items: [
          'res.json(item);',
          'const item = productos.find((p) => p.id === req.params.id);',
          "if (!item) return res.status(404).json({ error: 'No existe' });",
        ],
        correctOrder: [
          'const item = productos.find((p) => p.id === req.params.id);',
          "if (!item) return res.status(404).json({ error: 'No existe' });",
          'res.json(item);',
        ],
        hints: [
          'Primero buscas el elemento.',
          'Luego verificas si no existe y devuelves 404 con `return`.',
          'Al final devuelves el elemento encontrado.',
        ],
        feedbackCorrect: '¡Flujo impecable! Buscar → comprobar 404 → responder.',
        feedbackWrong: 'El orden es: buscar → validar `!item` con 404 → `res.json(item)`.',
        xp: 10,
      },
      {
        id: 'exp-u1-l6-ex8',
        type: 'express_handler',
        language: 'express',
        prompt: 'Reto final U1: crea `POST /api/pedidos` que reciba `{ cliente, total }` y responda `201` con `{ id: 101, cliente: req.body.cliente, total: req.body.total }`.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.post('/api/pedidos', (req, res) => {\n  // Responde 201 con id: 101, cliente y total\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.post('/api/pedidos', (req, res) => {\n  res.status(201).json({\n    id: 101,\n    cliente: req.body.cliente,\n    total: req.body.total,\n  });\n});`,
        requiredTokens: ['app.post', 'status(201)', 'req.body.cliente', 'req.body.total'],
        testCases: [
          {
            id: 'tc-pedido',
            description: 'Crea el pedido 101 de Rosa por 15 soles',
            request: {
              method: 'POST',
              path: '/api/pedidos',
              body: '{"cliente":"Rosa","total":15}',
            },
            expectedStatus: 201,
            expectedJsonIncludes: ['101', 'Rosa', '15'],
          },
        ],
        hints: [
          'Usa `res.status(201).json({ id: 101, cliente: req.body.cliente, total: req.body.total });`.',
          'Revisa que `id` sea `101`.',
          'Prueba y luego pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Unidad 1 completada! Tu recepción de Express ya recibe, filtra y crea datos.',
        feedbackWrong: 'Devuelve `201` con `{ id: 101, cliente: req.body.cliente, total: req.body.total }`.',
        xp: 20,
      },
    ],
  },
];
