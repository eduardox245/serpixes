import type { Lesson } from '@/features/exercises/schema';

export const APIS_REST_UNIT3_MINI_PROJECT: Lesson = {
  id: 'api-u3-l7',
  courseId: 'apis-rest',
  unitId: 'api-u3',
  order: 7,
  title: 'Mini proyecto: diagnóstico de respuestas',
  subtitle: 'Diagnostica 401, 403, 409, 422, 429, 500, timeout, paginación y fetch en casos reales.',
  gancho:
    'Tu app de bodega muestra varios avisos distintos en un día movido. Vas a diagnosticar cada respuesta sin adivinar.',
  paraQue:
    'Esto sirve para juntar toda la Unidad 3 y resolver cualquier código HTTP, cabecera o falla real.',
  conceptAnalogy:
    'Eres el jefe de salón. Escuchas al mesero (`2xx`, `4xx`, `5xx` o timeout) y decides el paso exacto.',
  dondeDejaDeParecerse:
    'Ojo: en producción cada código dispara una acción distinta en la pantalla (pedir pase, corregir datos o reintentar).',
  analogiaAlternativa:
    '401 pide identificación, 403 frena sin permiso, 429 pide esperar y 500/timeout ofrece reintentar.',
  contextoLocal: 'Resolver incidencias reales de un día de ventas en tu bodega online',
  ejemploComentado: {
    title: 'Tabla rápida de diagnóstico en producción',
    language: 'http',
    lines: [
      {
        code: '401 / 403 -> revisar cabecera Authorization y permisos',
        explanation: 'Diferencia falta de pase (401) de rol sin permiso (403).',
      },
      {
        code: '409 / 422 / 429 -> duplicado, regla inválida o Retry-After',
        explanation: 'Guía exactamente qué ajustar o cuánto esperar.',
      },
      {
        code: '500 / Timeout -> avisar al usuario y ofrecer Reintentar',
        explanation: 'Nunca culpes al usuario cuando falla la cocina o la señal.',
      },
    ],
  },
  camaraLenta: [
    {
      lineIndex: 0,
      explanation: 'Distingue si falta iniciar sesión (401) o falta rol admin (403).',
      output: 'Permisos claros ✓',
    },
    {
      lineIndex: 1,
      explanation: 'Atiende duplicados, reglas de negocio y límites de velocidad.',
      output: 'Errores 4xx controlados ✓',
    },
    {
      lineIndex: 2,
      explanation: 'Maneja fallos de servidor y timeouts sin perder datos del usuario.',
      output: 'Diagnóstico completo ✓',
    },
  ],
  erroresComunes: [
    'Mostrar "Error desconocido" para todo en vez de leer el código HTTP.',
    'Ignorar `res.ok` en `fetch` o `Retry-After` en `429`.',
  ],
  terminosGlosario: [
    {
      term: 'diagnóstico HTTP',
      simpleDefinition:
        'Proceso de identificar la causa exacta de una respuesta leyendo código de estado, cabeceras y cuerpo JSON.',
      example: '429 + Retry-After: 5 -> esperar 5 segundos',
    },
  ],
  resumen: {
    learnedPoints: [
      'Diagnosticaste `401`, `403`, `409`, `422`, `429`, `500` y `timeout` contra el servidor local.',
      'Combinaste paginación, cabeceras seguras (sin claves reales) y lectura de respuestas con `fetch`.',
      'Completaste las 3 unidades de APIs REST y HTTP con criterio profesional.',
    ],
    nextLessonTeaser:
      '¡Completaste APIs REST y HTTP! Ya puedes seguir con NoSQL o Node y Express.',
  },
  estimatedMinutes: 6,
  xpReward: 50,
  isMiniProject: true,
  exercises: [
    {
      id: 'api-u3-l7-e1',
      type: 'http_request',
      language: 'http',
      prompt: 'Caso 1: un cliente intenta ver sus pedidos en `GET /api/pedidos` y recibe `401`. Corrige la petición añadiendo `+ Token demo` para lograr `200 OK`.',
      initialMethod: 'GET',
      initialPath: '/api/pedidos',
      initialHeaders: {},
      expectedMethod: 'GET',
      expectedPath: '/api/pedidos',
      requiredHeaders: { Authorization: 'Bearer serpixes-demo-token' },
      expectedStatus: 200,
      expectedJsonIncludes: ['Pan francés'],
      hints: [
        'Falta la cabecera de identificación.',
        'Pulsa `+ Token demo` y luego `Enviar`.',
        'Al ver `200 OK`, pulsa `Comprobar`.',
      ],
      feedbackCorrect: '¡Caso 1 resuelto! `401` corregido con `Authorization`.',
      feedbackWrong:
        'Añade `+ Token demo` en Cabeceras y envía `GET /api/pedidos`.',
      xp: 15,
      solutionRequest: {
        method: 'GET',
        path: '/api/pedidos',
        headers: { Authorization: 'Bearer serpixes-demo-token' },
      },
    },
    {
      id: 'api-u3-l7-e2',
      type: 'http_request',
      language: 'http',
      prompt: 'Caso 2: comprueba el rechazo por permisos (`403`) enviando `GET /api/admin/caja` con el token de cliente normal.',
      initialMethod: 'GET',
      initialPath: '/api/admin/caja',
      initialHeaders: { Authorization: 'Bearer serpixes-demo-token' },
      expectedMethod: 'GET',
      expectedPath: '/api/admin/caja',
      requiredHeaders: { Authorization: 'Bearer serpixes-demo-token' },
      expectedStatus: 403,
      hints: [
        'La ruta `/api/admin/caja` y el token normal ya están listos.',
        'Pulsa `Enviar` para verificar `403 Forbidden`.',
        'Pulsa `Comprobar`.',
      ],
      feedbackCorrect: '¡Caso 2 resuelto! `403` confirmado para usuario sin rol admin.',
      feedbackWrong:
        'Envía `GET /api/admin/caja` con `Bearer serpixes-demo-token` para recibir `403`.',
      xp: 15,
      solutionRequest: {
        method: 'GET',
        path: '/api/admin/caja',
        headers: { Authorization: 'Bearer serpixes-demo-token' },
      },
    },
    {
      id: 'api-u3-l7-e3',
      type: 'http_request',
      language: 'http',
      prompt: 'Caso 3: la app consulta la segunda página del catálogo con 2 ítems por página. Envía `GET /api/productos?page=2&limit=2`.',
      initialMethod: 'GET',
      initialPath: '/api/productos',
      initialHeaders: {},
      expectedMethod: 'GET',
      expectedPath: '/api/productos?page=2&limit=2',
      expectedStatus: 200,
      expectedJsonIncludes: ['"page": 2', 'Café pasado'],
      hints: [
        'Agrega `?page=2&limit=2` al final de `/api/productos`.',
        'Pulsa `Enviar` y comprueba los 2 ítems.',
        'Pulsa `Comprobar`.',
      ],
      feedbackCorrect: '¡Caso 3 resuelto! Paginación verificada.',
      feedbackWrong:
        'Envía `GET /api/productos?page=2&limit=2`.',
      xp: 15,
      solutionRequest: {
        method: 'GET',
        path: '/api/productos?page=2&limit=2',
      },
    },
    {
      id: 'api-u3-l7-e4',
      type: 'http_request',
      language: 'http',
      prompt: 'Caso 4: el servidor está saturado. Envía `GET /api/limite-demo` para comprobar `429` y su cabecera `Retry-After`.',
      initialMethod: 'GET',
      initialPath: '/api/limite-demo',
      initialHeaders: {},
      expectedMethod: 'GET',
      expectedPath: '/api/limite-demo',
      expectedStatus: 429,
      hints: [
        'Deja GET y `/api/limite-demo`.',
        'Pulsa `Enviar` y lee `Retry-After: 5`.',
        'Pulsa `Comprobar`.',
      ],
      feedbackCorrect: '¡Caso 4 resuelto! `429` + `Retry-After` verificado.',
      feedbackWrong:
        'Envía `GET /api/limite-demo` para recibir `429 Too Many Requests`.',
      xp: 15,
      solutionRequest: {
        method: 'GET',
        path: '/api/limite-demo',
      },
    },
    {
      id: 'api-u3-l7-e5',
      type: 'match_pairs',
      prompt: 'Caso 5: une cada incidencia real con la acción adecuada en tu app:',
      pairs: [
        { id: 'p1', left: '409 Conflict', right: 'Avisar que el producto ya existe' },
        { id: 'p2', left: '422 Unprocessable Entity', right: 'Pedir corregir el valor (ej. precio > 0)' },
        { id: 'p3', left: '429 + Retry-After: 5', right: 'Esperar 5 segundos antes de reintentar' },
        { id: 'p4', left: '500 o Timeout', right: 'Conservar datos y mostrar botón Reintentar' },
      ],
      hints: [
        '409 = duplicado; 422 = regla inválida.',
        '429 = esperar Retry-After; 500/timeout = Reintentar.',
        'Relaciona los cuatro.',
      ],
      feedbackCorrect: '¡Diagnóstico de manual! Sabes reaccionar a cada código.',
      feedbackWrong:
        '409 -> duplicado, 422 -> corregir valor, 429 -> esperar, 500/timeout -> Reintentar.',
      xp: 15,
    },
    {
      id: 'api-u3-l7-e6',
      type: 'predict_output',
      language: 'javascript',
      prompt: 'Caso 6 (`fetch` con respuesta mock): ¿qué imprime este código al consultar `/api/productos/99`?',
      code: 'const res = await fetch("/api/productos/99");\nconsole.log(res.ok, res.status);',
      options: ['false 404', 'true 200', 'true 404'],
      correctOutput: 'false 404',
      hints: [
        'El producto #99 no existe -> código 404.',
        '`res.ok` solo es `true` para códigos `2xx`.',
        'Imprime `false 404`.',
      ],
      feedbackCorrect: '¡Exacto! `false 404`.',
      feedbackWrong:
        'Al devolver 404, `res.ok` es `false` y `res.status` es `404`.',
      xp: 10,
    },
    {
      id: 'api-u3-l7-e7',
      type: 'find_bug',
      language: 'javascript',
      prompt: 'Caso 7: toca la línea que falta proteger en un diagnóstico real con `fetch`:',
      lines: [
        '1. const res = await fetch("/api/productos/99");',
        '2. const datos = await res.json();',
        '3. // Nunca comprobó if (!res.ok) antes de usar datos.nombre',
        '4. console.log(datos.nombre);',
      ],
      bugLineIndex: 2,
      fixedLine: '3. if (!res.ok) { console.log("Error:", res.status); }',
      hints: [
        '¿Qué chequeo faltó hacer sobre `res` antes de leer `datos.nombre`?',
        'Mira la línea 3.',
        'Siempre comprueba `if (!res.ok)` antes de usar los datos.',
      ],
      feedbackCorrect: '¡Atrapado! Comprobar `res.ok` evita leer datos rotos.',
      feedbackWrong:
        'En la línea 3 falta comprobar `if (!res.ok)` antes de leer `datos.nombre`.',
      xp: 15,
    },
    {
      id: 'api-u3-l7-e8',
      type: 'multiple_choice',
      prompt: 'Cierre de APIs REST y HTTP: ¿qué debes revisar primero cuando una petición falla?',
      options: [
        {
          id: 'a',
          label: 'El código de estado (2xx/4xx/5xx o timeout), las cabeceras y el mensaje de respuesta del servidor',
          explanation: 'Correcto: te dice de inmediato si el ajuste es en el cliente o en el servidor.',
        },
        { id: 'b', label: 'Reiniciar la computadora sin mirar el código HTTP', explanation: 'Mirar el código HTTP da la causa en segundos.' },
        { id: 'c', label: 'Cambiar todas las rutas a DELETE', explanation: 'DELETE borra recursos y no diagnostica errores.' },
      ],
      correctOptionId: 'a',
      hints: [
        'Reúne lo practicado en toda la Unidad 3.',
        'El código HTTP y las cabeceras son tu brújula.',
        'La primera opción es correcta.',
      ],
      feedbackCorrect: '¡Felicidades! Completaste las 3 unidades de APIs REST y HTTP.',
      feedbackWrong:
        'Siempre revisa primero el código de estado, las cabeceras y el cuerpo de respuesta.',
      xp: 15,
    },
  ],
};
