import type { Lesson } from '@/features/exercises/schema';

export const APIS_REST_UNIT2_MINI_PROJECT: Lesson[] = [
  // =========================================================================
  // LECCIÓN 10 (MINI PROYECTO U2): CRUD completo de un pedido de mototaxi
  // =========================================================================
  {
    id: 'api-u2-l4',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 4,
    title: 'Mini proyecto: pedido de mototaxi CRUD',
    subtitle: 'Ejecuta el ciclo completo Crear, Leer, Actualizar y Cancelar sobre /api/mototaxi/pedidos.',
    gancho:
      'Pides una mototaxi en tu barrio. Creas el viaje, pasa a "en_camino" y luego puedes cancelarlo.',
    paraQue:
      'Esto sirve para dominar el ciclo CRUD completo de una app con API REST.',
    conceptAnalogy:
      'Cuatro pedidos al mesero. `POST` pide mototaxi, `GET` consulta, `PATCH` actualiza estado y `DELETE` cancela.',
    dondeDejaDeParecerse:
      'Ojo: cada ejercicio reinicia el servidor local con el viaje #1 de Rosa. Así siempre partes limpio.',
    analogiaAlternativa:
      'Crear (201) -> Leer (200) -> Actualizar (200) -> Cancelar (204): los cuatro pilares de toda API REST.',
    contextoLocal: 'Gestionar viajes de mototaxi en tu barrio usando CRUD HTTP real',
    ejemploComentado: {
      title: 'Ciclo CRUD de un viaje de mototaxi',
      language: 'http',
      lines: [
        {
          code: 'POST /api/mototaxi/pedidos -> 201 Created',
          explanation: 'Crea un viaje nuevo con pasajero, origen, destino y tarifa.',
        },
        {
          code: 'GET /api/mototaxi/pedidos/1 -> 200 OK',
          explanation: 'Consulta los detalles del viaje #1.',
        },
        {
          code: 'PATCH /api/mototaxi/pedidos/1 -> { "estado": "en_camino" }',
          explanation: 'Actualiza solo el estado del viaje sin reescribir todo.',
        },
        {
          code: 'DELETE /api/mototaxi/pedidos/1 -> 204 No Content',
          explanation: 'Cancela y da de baja el viaje #1.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'POST registra el viaje con tarifa válida y devuelve 201.',
        output: '201 Created (id: 2)',
      },
      {
        lineIndex: 2,
        explanation: 'PATCH actualiza solo `estado` a `"en_camino"`.',
        output: '200 OK (estado: en_camino)',
      },
      {
        lineIndex: 3,
        explanation: 'DELETE cancela el viaje con 204 sin cuerpo.',
        output: '204 No Content',
      },
    ],
    erroresComunes: [
      'Enviar un estado fuera de `"pendiente"`, `"en_camino"` o `"completado"` (dispara `422`).',
      'Olvidar `Content-Type: application/json` en `POST` o `PATCH` (dispara `415`).',
    ],
    terminosGlosario: [
      {
        term: 'CRUD',
        simpleDefinition:
          'Sigla en inglés de las cuatro operaciones básicas sobre datos: Crear (POST), Leer (GET), Actualizar (PUT/PATCH) y Borrar (DELETE).',
        example: 'POST, GET, PATCH y DELETE sobre /api/mototaxi/pedidos',
      },
    ],
    resumen: {
      learnedPoints: [
        'Completaste el ciclo CRUD entero (POST, GET, PATCH, DELETE) contra un servidor REST real offline.',
        'Validaste códigos `200`, `201`, `204`, `401`, `403`, `404`, `409`, `415`, `422`, `429` y `500`.',
        'Ya tienes la base sólida para pasar a NoSQL, Node y Express o Seguridad.',
      ],
      nextLessonTeaser: '¡Unidad 2 lista! En la Unidad 3 leerás códigos HTTP, cabeceras, paginación y fetch.',
    },
    estimatedMinutes: 6,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'api-u2-l4-e1',
        type: 'http_request',
        language: 'http',
        prompt: 'Paso 1 (Leer): consulta los viajes de mototaxi activos enviando `GET /api/mototaxi/pedidos`.',
        initialMethod: 'GET',
        initialPath: '/api/mototaxi/pedidos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/mototaxi/pedidos',
        expectedStatus: 200,
        expectedJsonIncludes: ['Rosa', 'Mercado Central'],
        hints: [
          'El método GET y la ruta `/api/mototaxi/pedidos` ya están puestos.',
          'Pulsa Enviar y revisa el viaje #1 de Rosa.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Paso 1 listo! Viaje #1 de Rosa consultado.',
        feedbackWrong:
          'Envía `GET /api/mototaxi/pedidos` para listar los viajes activos.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/mototaxi/pedidos',
        },
      },
      {
        id: 'api-u2-l4-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Paso 2 (Crear): pide una mototaxi nueva enviando `POST /api/mototaxi/pedidos` con cabecera JSON y cuerpo `{"pasajero": "Luis", "origen": "Bodega", "destino": "Estación", "tarifa": 5}`.',
        initialMethod: 'POST',
        initialPath: '/api/mototaxi/pedidos',
        initialHeaders: { 'Content-Type': 'application/json' },
        initialBody: '{\n  "pasajero": "Luis",\n  "origen": "Bodega",\n  "destino": "Estación",\n  "tarifa": 5\n}',
        expectedMethod: 'POST',
        expectedPath: '/api/mototaxi/pedidos',
        requiredHeaders: { 'Content-Type': 'application/json' },
        requiredBodyFields: ['pasajero', 'origen', 'destino', 'tarifa'],
        expectedStatus: 201,
        expectedJsonIncludes: ['Luis', 'pendiente'],
        hints: [
          'Verifica método POST, cabecera JSON y los 4 campos.',
          'Pulsa Enviar para recibir `201 Created` con id 2.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Paso 2 listo! Viaje #2 creado en estado pendiente (201).',
        feedbackWrong:
          'Envía `POST /api/mototaxi/pedidos` con cabecera JSON y los 4 campos del viaje.',
        xp: 15,
        solutionRequest: {
          method: 'POST',
          path: '/api/mototaxi/pedidos',
          headers: { 'Content-Type': 'application/json' },
          body: '{"pasajero": "Luis", "origen": "Bodega", "destino": "Estación", "tarifa": 5}',
        },
      },
      {
        id: 'api-u2-l4-e3',
        type: 'http_request',
        language: 'http',
        prompt: 'Paso 3 (Actualizar): cambia el estado del viaje #1 a `"en_camino"` usando `PATCH /api/mototaxi/pedidos/1` con cabecera JSON.',
        initialMethod: 'PATCH',
        initialPath: '/api/mototaxi/pedidos/1',
        initialHeaders: { 'Content-Type': 'application/json' },
        initialBody: '{\n  "estado": "en_camino"\n}',
        expectedMethod: 'PATCH',
        expectedPath: '/api/mototaxi/pedidos/1',
        requiredHeaders: { 'Content-Type': 'application/json' },
        requiredBodyFields: ['estado'],
        expectedStatus: 200,
        expectedJsonIncludes: ['en_camino'],
        hints: [
          'Verifica método PATCH y ruta `/api/mototaxi/pedidos/1`.',
          'Mantén `{"estado": "en_camino"}` y cabecera JSON.',
          'Pulsa Enviar y luego Comprobar.',
        ],
        feedbackCorrect: '¡Paso 3 listo! La mototaxi #1 ya está en camino (200 OK).',
        feedbackWrong:
          'Envía `PATCH /api/mototaxi/pedidos/1` con `{"estado": "en_camino"}` y cabecera JSON.',
        xp: 15,
        solutionRequest: {
          method: 'PATCH',
          path: '/api/mototaxi/pedidos/1',
          headers: { 'Content-Type': 'application/json' },
          body: '{"estado": "en_camino"}',
        },
      },
      {
        id: 'api-u2-l4-e4',
        type: 'http_request',
        language: 'http',
        prompt: 'Paso 4 (Cancelar): elimina el viaje #1 enviando `DELETE /api/mototaxi/pedidos/1`.',
        initialMethod: 'GET',
        initialPath: '/api/mototaxi/pedidos/1',
        initialHeaders: {},
        expectedMethod: 'DELETE',
        expectedPath: '/api/mototaxi/pedidos/1',
        expectedStatus: 204,
        hints: [
          'Cambia el método a DELETE.',
          'Mantén la ruta `/api/mototaxi/pedidos/1`.',
          'Pulsa Enviar (verás 204 No Content) y luego Comprobar.',
        ],
        feedbackCorrect: '¡Paso 4 listo! Ciclo CRUD completo ejecutado.',
        feedbackWrong:
          'Cambia el método a DELETE en `/api/mototaxi/pedidos/1` y pulsa Enviar.',
        xp: 15,
        solutionRequest: {
          method: 'DELETE',
          path: '/api/mototaxi/pedidos/1',
        },
      },
      {
        id: 'api-u2-l4-e5',
        type: 'predict_output',
        language: 'javascript',
        prompt: 'Paso 5 (`fetch` con respuesta mock): ¿qué imprime este código al consultar el viaje #1?',
        code: 'const res = await fetch("/api/mototaxi/pedidos/1");\nconst viaje = await res.json();\nconsole.log(viaje.pasajero, viaje.tarifa);',
        options: ['Rosa 6', 'Luis 5', 'Error 404'],
        correctOutput: 'Rosa 6',
        hints: [
          'El viaje #1 inicial pertenece a Rosa con tarifa de 6 soles.',
          'Imprime pasajero y tarifa separados por espacio.',
          'Resultado: `Rosa 6`.',
        ],
        feedbackCorrect: '¡Exacto! `Rosa 6`.',
        feedbackWrong:
          'El viaje #1 tiene `pasajero: "Rosa"` y `tarifa: 6`, así que imprime `Rosa 6`.',
        xp: 10,
      },
      {
        id: 'api-u2-l4-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Paso 6: toca la petición de mototaxi que devolverá `422` por tarifa inválida:',
        lines: [
          '1. POST /api/mototaxi/pedidos -> {"pasajero":"Ana","origen":"A","destino":"B","tarifa":6}',
          '2. PATCH /api/mototaxi/pedidos/1 -> {"estado":"en_camino"}',
          '3. POST /api/mototaxi/pedidos -> {"pasajero":"Ana","origen":"A","destino":"B","tarifa":-3}',
          '4. DELETE /api/mototaxi/pedidos/1',
        ],
        bugLineIndex: 2,
        fixedLine: '3. POST /api/mototaxi/pedidos -> {"pasajero":"Ana","origen":"A","destino":"B","tarifa":5}',
        hints: [
          'Revisa las tarifas numéricas.',
          'Mira la línea 3.',
          'Una tarifa de `-3` soles viola la regla de negocio (422).',
        ],
        feedbackCorrect: '¡Bien visto! Tarifa negativa -> 422.',
        feedbackWrong:
          'En la línea 3, `"tarifa": -3` es inválida y provoca `422 Unprocessable Entity`.',
        xp: 15,
      },
      {
        id: 'api-u2-l4-e7',
        type: 'reorder',
        language: 'http',
        prompt: 'Paso 7: ordena el ciclo CRUD de un pedido de mototaxi de inicio a fin:',
        items: [
          '4. DELETE /api/mototaxi/pedidos/2 (cancelar)',
          '2. GET /api/mototaxi/pedidos/2 (consultar)',
          '1. POST /api/mototaxi/pedidos (crear)',
          '3. PATCH /api/mototaxi/pedidos/2 (cambiar estado)',
        ],
        correctOrder: [
          '1. POST /api/mototaxi/pedidos (crear)',
          '2. GET /api/mototaxi/pedidos/2 (consultar)',
          '3. PATCH /api/mototaxi/pedidos/2 (cambiar estado)',
          '4. DELETE /api/mototaxi/pedidos/2 (cancelar)',
        ],
        hints: [
          'Primero creas (POST), luego lees (GET).',
          'Después actualizas (PATCH) y al final cancelas (DELETE).',
          'Orden: 1, 2, 3, 4.',
        ],
        feedbackCorrect: '¡Orden CRUD impecable!',
        feedbackWrong:
          'El ciclo es: POST (crear) -> GET (leer) -> PATCH (actualizar) -> DELETE (cancelar).',
        xp: 10,
      },
      {
        id: 'api-u2-l4-e8',
        type: 'multiple_choice',
        prompt: 'Cierre del curso: ¿qué combinación resume el uso correcto de una API REST?',
        options: [
          {
            id: 'a',
            label: 'Rutas en plural, verbo HTTP adecuado, JSON válido, cabeceras necesarias y lectura del código de estado',
            explanation: 'Correcto: reúne todo lo practicado en ambas unidades.',
          },
          { id: 'b', label: 'Usar siempre GET para todo y poner claves reales en el código', explanation: 'Incumple REST y seguridad básica.' },
          { id: 'c', label: 'Ignorar códigos 4xx y 5xx sin revisarlos', explanation: 'Los códigos explican exactamente qué corregir.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Reúne los pilares de todo el curso.',
          'Descarta usar GET para todo o ignorar códigos.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Unidad 2 completada! Dominas POST, PUT, PATCH y DELETE.',
        feedbackWrong:
          'La opción A resume REST: rutas en plural, verbo correcto, JSON válido, cabeceras y lectura de códigos.',
        xp: 15,
      },
    ],
  },
];
