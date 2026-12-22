import type { Lesson } from '@/features/exercises/schema';

export const APIS_REST_UNIT2_PART2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 4 (U2): Códigos 2xx y 4xx básicos (200, 201, 204, 400, 404, 405)
  // =========================================================================
  {
    id: 'api-u2-l4',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 4,
    title: 'Códigos 2xx y 4xx básicos',
    subtitle: 'Distingue con el primer dígito si el pedido salió bien (2xx) o si falta corregirlo (4xx).',
    gancho:
      'El mesero vuelve de la cocina con un número de 3 dígitos. Con solo ver el primero ya sabes qué pasó.',
    paraQue:
      'Esto sirve para leer rápido si tu petición funcionó (`2xx`) o si debes corregir tu ruta o formato (`4xx`).',
    conceptAnalogy:
      'La familia `2xx` es luz verde: todo salió bien. La familia `4xx` es aviso del mesero: revisa tu pedido.',
    dondeDejaDeParecerse:
      'Ojo: un código `4xx` no significa que el servidor se rompió. Significa que la petición del cliente tiene algo que ajustar.',
    analogiaAlternativa:
      '`200` es plato entregado, `201` es ficha nueva creada, `400` es comanda ilegible y `404` es plato que no existe.',
    contextoLocal: 'Interpretar si falló la ruta (404), el formato (400) o el verbo (405) en la bodega',
    ejemploComentado: {
      title: 'Los 6 códigos básicos más comunes',
      language: 'http',
      lines: [
        {
          code: '200 OK | 201 Created | 204 No Content',
          explanation: 'Familia 2xx: lectura exitosa, creación o borrado limpio.',
        },
        {
          code: '400 Bad Request',
          explanation: 'Comanda mal escrita o faltan datos obligatorios.',
        },
        {
          code: '404 Not Found | 405 Method Not Allowed',
          explanation: 'Ruta inexistente (404) o verbo no permitido en esa ruta (405).',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Empieza en 2 -> el pedido se cumplió con éxito.',
        output: 'Luz verde (2xx)',
      },
      {
        lineIndex: 1,
        explanation: '400 pide revisar comillas dobles, llaves o campos faltantes.',
        output: 'Revisar formato (400)',
      },
      {
        lineIndex: 2,
        explanation: '404 pide revisar la ruta; 405 pide revisar el verbo HTTP.',
        output: 'Revisar ruta o verbo',
      },
    ],
    erroresComunes: [
      'Confundir `404` (ruta o ID no existe) con `405` (la ruta existe, pero el verbo está prohibido).',
      'Asumir que solo `200` significa éxito: `201` y `204` también son éxito.',
    ],
    terminosGlosario: [
      {
        term: 'código de estado',
        simpleDefinition:
          'Número de 3 dígitos que devuelve el servidor en cada respuesta HTTP para indicar el resultado.',
        example: '200 OK, 201 Created, 404 Not Found',
      },
    ],
    resumen: {
      learnedPoints: [
        'Todos los códigos `2xx` (`200`, `201`, `204`) indican éxito.',
        '`400` señala JSON roto o incompleto; `404` señala recurso o ruta inexistente.',
        '`405` avisa que la ruta existe, pero no acepta el verbo enviado.',
      ],
      nextLessonTeaser:
        'En la próxima lección diferenciarás identidad y permisos con `401` y `403`.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l4-e1',
        type: 'match_pairs',
        prompt: 'Une cada código `2xx` con su significado exacto:',
        pairs: [
          { id: 'p1', left: '200 OK', right: 'Consulta o edición exitosa con respuesta' },
          { id: 'p2', left: '201 Created', right: 'Se creó un recurso nuevo' },
          { id: 'p3', left: '204 No Content', right: 'Éxito sin cuerpo (típico de DELETE)' },
        ],
        hints: [
          '201 = creado; 204 = sin cuerpo.',
          '200 = lectura o actualización estándar.',
          'Relaciona los tres códigos.',
        ],
        feedbackCorrect: '¡Exacto! Dominas la familia 2xx.',
        feedbackWrong:
          '200 es consulta/edición, 201 es creación y 204 es éxito sin cuerpo.',
        xp: 15,
      },
      {
        id: 'api-u2-l4-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Comprueba un `404 Not Found` real enviando `GET /api/ruta-que-no-existe`.',
        initialMethod: 'GET',
        initialPath: '/api/ruta-que-no-existe',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/ruta-que-no-existe',
        expectedStatus: 404,
        hints: [
          'Deja GET y la ruta `/api/ruta-que-no-existe`.',
          'Pulsa Enviar para ver 404 Not Found.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Visto! La cocina avisa 404 cuando la ruta no está en el menú.',
        feedbackWrong:
          'Envía `GET /api/ruta-que-no-existe` para recibir `404 Not Found`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/ruta-que-no-existe',
        },
      },
      {
        id: 'api-u2-l4-e3',
        type: 'http_request',
        language: 'http',
        prompt: 'Comprueba un `405 Method Not Allowed`: envía `POST /api/estado` (esa ruta solo permite `GET`).',
        initialMethod: 'POST',
        initialPath: '/api/estado',
        initialHeaders: {},
        expectedMethod: 'POST',
        expectedPath: '/api/estado',
        expectedStatus: 405,
        hints: [
          'Verifica método POST y ruta `/api/estado`.',
          'Pulsa Enviar y observa 405 Method Not Allowed.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Exacto! `/api/estado` existe, pero rechaza POST con 405.',
        feedbackWrong:
          'Envía `POST /api/estado` para comprobar el código `405 Method Not Allowed`.',
        xp: 15,
        solutionRequest: {
          method: 'POST',
          path: '/api/estado',
        },
      },
      {
        id: 'api-u2-l4-e4',
        type: 'multiple_choice',
        prompt: '¿Qué diferencia existe entre `404` y `405`?',
        options: [
          {
            id: 'a',
            label: '404 significa que la ruta o ID no existe; 405 significa que la ruta existe pero no acepta ese verbo',
            explanation: 'Correcto: 404 es dirección ausente; 405 es verbo prohibido.',
          },
          { id: 'b', label: '405 significa éxito total', explanation: '405 es error del cliente.' },
          { id: 'c', label: '404 y 405 son exactamente lo mismo', explanation: 'Indican causas distintas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'En `/api/estado`, la ruta sí existe pero no acepta POST (405).',
          'En `/api/productos/99`, el ID no existe (404).',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya sabes distinguir 404 y 405.',
        feedbackWrong:
          '404 indica ruta o ID inexistente; 405 indica verbo no permitido en una ruta existente.',
        xp: 10,
      },
      {
        id: 'api-u2-l4-e5',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa el primer dígito de cada familia HTTP:',
        codeTemplate: 'Los códigos ___ indican éxito; los códigos ___ indican un problema en la petición del cliente.',
        options: ['2xx', '4xx', '9xx'],
        answer: ['2xx', '4xx'],
        hints: [
          '200, 201 y 204 empiezan con 2.',
          '400, 404 y 405 empiezan con 4.',
          'Primero `2xx`, luego `4xx`.',
        ],
        feedbackCorrect: '¡Muy bien! Regla rápida y segura.',
        feedbackWrong:
          '`2xx` indica éxito y `4xx` indica problema en la petición del cliente.',
        xp: 10,
      },
      {
        id: 'api-u2-l4-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que describe mal un código básico:',
        lines: [
          '1. 200 OK -> respuesta exitosa.',
          '2. 400 Bad Request -> JSON mal formado o incompleto.',
          '3. 204 No Content -> fallo grave del servidor.',
          '4. 404 Not Found -> recurso no encontrado.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. 204 No Content -> operación exitosa sin cuerpo de respuesta.',
        hints: [
          'Mira el primer dígito de 204.',
          'Revisa la línea 3.',
          '204 empieza por 2, así que es éxito.',
        ],
        feedbackCorrect: '¡Atrapado! 204 es éxito sin cuerpo.',
        feedbackWrong:
          'En la línea 3 se describe mal 204: es un código de éxito sin cuerpo.',
        xp: 15,
      },
      {
        id: 'api-u2-l4-e7',
        type: 'predict_output',
        language: 'http',
        prompt: 'Envías `POST /api/productos` con cuerpo vacío `""` y cabecera JSON. ¿Qué código devuelve el servidor?',
        code: 'POST /api/productos\nContent-Type: application/json\n(cuerpo vacío)',
        options: ['400 Bad Request', '201 Created', '204 No Content'],
        correctOutput: '400 Bad Request',
        hints: [
          'POST necesita un cuerpo JSON válido.',
          'Cuerpo vacío es una petición incompleta (400).',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Cuerpo vacío en POST devuelve 400.',
        feedbackWrong:
          'Al llegar sin cuerpo JSON en POST, el servidor responde `400 Bad Request`.',
        xp: 10,
      },
      {
        id: 'api-u2-l4-e8',
        type: 'multiple_choice',
        prompt: 'Si recibes `400 Bad Request` al enviar datos, ¿dónde debes mirar primero?',
        options: [
          { id: 'a', label: 'En tu propia petición: comillas dobles del JSON, llaves y campos obligatorios', explanation: 'Correcto: 4xx señala un ajuste necesario en la petición enviada.' },
          { id: 'b', label: 'En el cable de luz del edificio', explanation: '400 es un error de formato en tu petición.' },
          { id: 'c', label: 'En ningún lado porque 400 es éxito', explanation: '400 es un error del cliente.' },
        ],
        correctOptionId: 'a',
        hints: [
          '4xx significa que el mesero te pide corregir la comanda.',
          'Revisa tu JSON y campos obligatorios.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para identidad y permisos (401 vs 403).',
        feedbackWrong:
          'Ante `400 Bad Request`, revisa el formato JSON y los campos de tu propia petición.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U2): Cabeceras de identidad y permisos (401 vs 403)
  // =========================================================================
  {
    id: 'api-u2-l5',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 5,
    title: 'Cabeceras de identidad: 401 vs 403',
    subtitle: 'Usa Authorization en rutas protegidas y distingue falta de pase (401) de falta de permiso (403).',
    gancho:
      'En un local hay dos puertas: una pide tu credencial de cliente y otra es solo para administradores.',
    paraQue:
      'Esto sirve para enviar tokens en cabeceras y entender por qué una ruta responde `401` o `403`.',
    conceptAnalogy:
      'Las cabeceras son el sobre del pedido. `401` es "no trajiste pase"; `403` es "tu pase es real, pero esta zona es solo admin".',
    dondeDejaDeParecerse:
      'Ojo: `serpixes-demo-token` es un token falso local para practicar. En proyectos reales NUNCA pongas claves verdaderas en el código ni en ejemplos.',
    analogiaAlternativa:
      '`401` = identidad faltante o inválida. `403` = identidad válida, pero rol sin permiso.',
    contextoLocal: 'Entrar a tus pedidos con token demo (200) y ver por qué la caja admin responde 403',
    ejemploComentado: {
      title: 'Cabecera Authorization: 401, 200 y 403',
      language: 'http',
      lines: [
        {
          code: 'GET /api/pedidos (sin cabecera) -> 401 Unauthorized',
          explanation: 'Sin pase, el mesero no sabe quién eres.',
        },
        {
          code: 'Authorization: Bearer serpixes-demo-token -> 200 OK',
          explanation: 'Con token falso de práctica accedes a tus pedidos.',
        },
        {
          code: 'GET /api/admin/caja (con token normal) -> 403 Forbidden',
          explanation: 'Te reconoce, pero tu cuenta no es administradora.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Falta la cabecera `Authorization`.',
        output: '401 Unauthorized',
      },
      {
        lineIndex: 1,
        explanation: 'Envía `Bearer serpixes-demo-token` en la cabecera.',
        output: '200 OK (pedidos visibles)',
      },
      {
        lineIndex: 2,
        explanation: 'Intenta entrar a caja admin con pase normal.',
        output: '403 Forbidden (sin permiso)',
      },
    ],
    erroresComunes: [
      'Confundir `401` (sin identificar) con `403` (identificado pero sin permiso).',
      'Pegar claves o tokens reales en ejemplos o código cliente público.',
    ],
    terminosGlosario: [
      {
        term: 'cabecera HTTP',
        simpleDefinition:
          'Metadato que acompaña una petición o respuesta, como `Content-Type` o `Authorization`.',
        example: 'Authorization: Bearer serpixes-demo-token',
      },
    ],
    resumen: {
      learnedPoints: [
        '`Authorization: Bearer <token>` identifica al cliente en rutas protegidas.',
        '`401` significa falta de identificación; `403` significa falta de permiso.',
        '`serpixes-demo-token` es falso solo para practicar; nunca pongas claves reales en ejemplos.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás conflictos (`409`), reglas de negocio (`422`) y límites (`429`).',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l5-e1',
        type: 'http_request',
        language: 'http',
        prompt: 'Accede a tus pedidos enviando `GET /api/pedidos` con el botón `+ Token demo` (`Authorization: Bearer serpixes-demo-token`).',
        initialMethod: 'GET',
        initialPath: '/api/pedidos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/pedidos',
        requiredHeaders: { Authorization: 'Bearer serpixes-demo-token' },
        expectedStatus: 200,
        expectedJsonIncludes: ['Pan francés', 'confirmado'],
        hints: [
          'Si envías sin token recibirás `401 Unauthorized`.',
          'Pulsa `+ Token demo` para agregar la cabecera `Authorization`.',
          'Pulsa Enviar (verás 200 OK) y luego Comprobar.',
        ],
        feedbackCorrect: '¡Acceso concedido! Recuerda que ese token es falso solo para práctica.',
        feedbackWrong:
          'Agrega `+ Token demo` en Cabeceras y envía `GET /api/pedidos`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/pedidos',
          headers: { Authorization: 'Bearer serpixes-demo-token' },
        },
      },
      {
        id: 'api-u2-l5-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Ahora prueba `403 Forbidden`: envía `GET /api/admin/caja` con el token normal (`Bearer serpixes-demo-token`).',
        initialMethod: 'GET',
        initialPath: '/api/admin/caja',
        initialHeaders: { Authorization: 'Bearer serpixes-demo-token' },
        expectedMethod: 'GET',
        expectedPath: '/api/admin/caja',
        requiredHeaders: { Authorization: 'Bearer serpixes-demo-token' },
        expectedStatus: 403,
        hints: [
          'La ruta `/api/admin/caja` y el token normal ya están listos.',
          'Pulsa Enviar para ver 403 Forbidden (te reconoce, pero no eres admin).',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Visto en vivo! 403 significa identificado pero sin permiso.',
        feedbackWrong:
          'Envía `GET /api/admin/caja` con `Authorization: Bearer serpixes-demo-token` para recibir `403`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/admin/caja',
          headers: { Authorization: 'Bearer serpixes-demo-token' },
        },
      },
      {
        id: 'api-u2-l5-e3',
        type: 'multiple_choice',
        prompt: '¿Qué diferencia exacta hay entre `401 Unauthorized` y `403 Forbidden`?',
        options: [
          {
            id: 'a',
            label: '401 indica que falta identificarte (sin token válido); 403 indica que sí te identificaste pero no tienes permiso',
            explanation: 'Correcto: identidad ausente (401) vs permiso insuficiente (403).',
          },
          { id: 'b', label: '403 significa que el recurso se creó', explanation: '403 es rechazo por permisos.' },
          { id: 'c', label: 'Son exactamente el mismo error', explanation: 'Indican causas diferentes.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del pase de cliente vs puerta de administrador.',
          '401 = sin pase; 403 = pase sin permiso de admin.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Diferencia clave en cualquier API real.',
        feedbackWrong:
          '401 es falta de identificación; 403 es falta de permiso aun estando identificado.',
        xp: 10,
      },
      {
        id: 'api-u2-l5-e4',
        type: 'multiple_choice',
        prompt: '¿Por qué `serpixes-demo-token` aparece escrito en estas lecciones y qué regla rige en proyectos reales?',
        options: [
          {
            id: 'a',
            label: 'Es un token falso local para practicar; en proyectos reales nunca se ponen claves verdaderas en código ni ejemplos',
            explanation: 'Correcto: las claves reales se guardan fuera del código (variables de entorno).',
          },
          { id: 'b', label: 'Es una clave real de producción', explanation: 'Es un texto falso sin acceso externo.' },
          { id: 'c', label: 'En proyectos reales las claves se publican abiertas en internet', explanation: 'Jamás se publican claves privadas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Nunca pongas claves reales en ejemplos ni código público.',
          'La opción A es correcta.',
        ],
        feedbackCorrect: '¡Excelente criterio de seguridad!',
        feedbackWrong:
          '`serpixes-demo-token` es falso para practicar; nunca pongas claves reales en código ni ejemplos.',
        xp: 10,
      },
      {
        id: 'api-u2-l5-e5',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa la cabecera estándar para enviar un token de acceso:',
        codeTemplate: '___: ___ serpixes-demo-token',
        options: ['Authorization', 'Bearer', 'GET'],
        answer: ['Authorization', 'Bearer'],
        hints: [
          'El nombre de la cabecera es `Authorization`.',
          'El prefijo estándar de tokens es `Bearer`.',
          'Primero `Authorization`, luego `Bearer`.',
        ],
        feedbackCorrect: '¡Muy bien! `Authorization: Bearer ...`.',
        feedbackWrong:
          'La cabecera completa es `Authorization: Bearer serpixes-demo-token`.',
        xp: 10,
      },
      {
        id: 'api-u2-l5-e6',
        type: 'match_pairs',
        prompt: 'Une cada caso en `/api/admin/caja` con el código que devuelve:',
        pairs: [
          { id: 'p1', left: 'Sin cabecera Authorization', right: '401 Unauthorized' },
          { id: 'p2', left: 'Con token de cliente normal', right: '403 Forbidden' },
          { id: 'p3', left: 'Con token de administrador', right: '200 OK' },
        ],
        hints: [
          'Sin pase = 401; pase normal = 403; pase admin = 200.',
          'Relaciona los tres casos.',
          'Empareja cada situación.',
        ],
        feedbackCorrect: '¡Clarísimo! Los tres niveles de acceso dominados.',
        feedbackWrong:
          'Sin cabecera -> 401, token normal -> 403, token admin -> 200.',
        xp: 15,
      },
      {
        id: 'api-u2-l5-e7',
        type: 'find_bug',
        language: 'javascript',
        prompt: 'Toca la línea que comete un fallo grave de seguridad en un proyecto real:',
        lines: [
          '1. const ruta = "/api/pedidos";',
          '2. const tokenReal = "sk_live_CLAVE_SECRETA_REAL_999";',
          '3. const metodo = "GET";',
          '4. console.log(ruta, metodo);',
        ],
        bugLineIndex: 1,
        fixedLine: '2. // Leer la clave real desde variables de entorno seguras en el servidor',
        hints: [
          'Nunca escribas claves reales dentro del código.',
          'Revisa la línea 2.',
          '`sk_live_CLAVE_SECRETA_REAL_999` jamás va en el código.',
        ],
        feedbackCorrect: '¡Atrapado! Cero claves reales escritas en el código.',
        feedbackWrong:
          'La línea 2 escribe una clave secreta real directo en el código fuente.',
        xp: 15,
      },
      {
        id: 'api-u2-l5-e8',
        type: 'predict_output',
        language: 'http',
        prompt: 'Envías `GET /api/pedidos` sin ninguna cabecera `Authorization`. ¿Qué código devuelve el servidor?',
        code: 'GET /api/pedidos (sin cabeceras)',
        options: ['401 Unauthorized', '200 OK', '204 No Content'],
        correctOutput: '401 Unauthorized',
        hints: [
          '`/api/pedidos` es una ruta protegida.',
          'Sin token el mesero responde 401.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! 401 Unauthorized.',
        feedbackWrong:
          'Sin cabecera `Authorization`, `/api/pedidos` devuelve `401 Unauthorized`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (U2): Conflictos, reglas y límites (409, 422 y 429)
  // =========================================================================
  {
    id: 'api-u2-l6',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 6,
    title: 'Conflictos, reglas y límites: 409, 422 y 429',
    subtitle: 'Reconoce duplicados (409), datos de negocio inválidos (422) y exceso de peticiones (429).',
    gancho:
      'Tu comanda JSON está bien escrita. Pero pides un producto repetido, precio negativo o demasiados pedidos por segundo.',
    paraQue:
      'Esto sirve para responder bien cuando la API rechaza datos por reglas de negocio o exceso de ritmo.',
    conceptAnalogy:
      '`409` es "ese plato ya está en la carta". `422` es "no existe precio -5". `429` es "vas muy rápido, espera 5 segundos".',
    dondeDejaDeParecerse:
      'Ojo: ante un `429`, la cocina suele incluir la cabecera `Retry-After` indicando exactamente cuántos segundos esperar antes de reintentar.',
    analogiaAlternativa:
      '`400` = letra ilegible. `422` = letra clara pero dato imposible. `409` = duplicado. `429` = demasiado rápido.',
    contextoLocal: 'Detectar producto repetido, precio negativo y límite de velocidad en la bodega',
    ejemploComentado: {
      title: 'Tres códigos avanzados muy reales',
      language: 'http',
      lines: [
        {
          code: '409 Conflict -> "Pan francés" ya existe en el catálogo',
          explanation: 'Choca con un registro que ya estaba guardado.',
        },
        {
          code: '422 Unprocessable Entity -> precio: -5',
          explanation: 'JSON válido, pero rompe una regla de negocio.',
        },
        {
          code: '429 Too Many Requests + Retry-After: 5',
          explanation: 'Demasiadas peticiones seguidas: espera 5 segundos.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Detecta nombre repetido y bloquea el duplicado.',
        output: '409 Conflict',
      },
      {
        lineIndex: 1,
        explanation: 'Acepta el JSON pero rechaza el precio negativo.',
        output: '422 Unprocessable Entity',
      },
      {
        lineIndex: 2,
        explanation: 'Pide bajar el ritmo leyendo `Retry-After: 5`.',
        output: '429 + Retry-After: 5',
      },
    ],
    erroresComunes: [
      'Ignorar `Retry-After` en un `429` y seguir reintentando sin pausa.',
      'Confundir `400` (JSON mal escrito) con `422` (JSON bien escrito pero regla inválida).',
    ],
    terminosGlosario: [
      {
        term: 'Retry-After',
        simpleDefinition:
          'Cabecera HTTP que acompaña a un `429` indicando cuántos segundos debes esperar antes de volver a intentar.',
        example: 'Retry-After: 5',
      },
    ],
    resumen: {
      learnedPoints: [
        '`409 Conflict` avisa duplicados o choques con datos existentes.',
        '`422 Unprocessable Entity` avisa JSON bien escrito que incumple una regla de negocio.',
        '`429 Too Many Requests` indica demasiadas peticiones y trae `Retry-After`.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás los errores de la cocina (`500`) y los timeouts de red.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l6-e1',
        type: 'http_request',
        language: 'http',
        prompt: 'Provoca un `409 Conflict`: envía `POST /api/productos` con `{"nombre": "Pan francés", "precio": 0.5}` y cabecera JSON.',
        initialMethod: 'POST',
        initialPath: '/api/productos',
        initialHeaders: { 'Content-Type': 'application/json' },
        initialBody: '{\n  "nombre": "Pan francés",\n  "precio": 0.5\n}',
        expectedMethod: 'POST',
        expectedPath: '/api/productos',
        requiredHeaders: { 'Content-Type': 'application/json' },
        requiredBodyFields: ['nombre', 'precio'],
        expectedStatus: 409,
        hints: [
          'Pan francés ya existe en la bodega con id 1.',
          'Pulsa Enviar para recibir 409 Conflict.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Visto! 409 Conflict bloqueó el producto duplicado.',
        feedbackWrong:
          'Envía `POST /api/productos` con `"Pan francés"` y cabecera JSON para ver `409`.',
        xp: 15,
        solutionRequest: {
          method: 'POST',
          path: '/api/productos',
          headers: { 'Content-Type': 'application/json' },
          body: '{"nombre": "Pan francés", "precio": 0.5}',
        },
      },
      {
        id: 'api-u2-l6-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Provoca un `422 Unprocessable Entity`: envía `POST /api/productos` con `{"nombre": "Avena", "precio": -4}` y cabecera JSON.',
        initialMethod: 'POST',
        initialPath: '/api/productos',
        initialHeaders: { 'Content-Type': 'application/json' },
        initialBody: '{\n  "nombre": "Avena",\n  "precio": -4\n}',
        expectedMethod: 'POST',
        expectedPath: '/api/productos',
        requiredHeaders: { 'Content-Type': 'application/json' },
        requiredBodyFields: ['nombre', 'precio'],
        expectedStatus: 422,
        hints: [
          'El JSON es válido, pero el precio es negativo (-4).',
          'Pulsa Enviar para recibir 422 Unprocessable Entity.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Exacto! JSON correcto, pero regla de negocio rechazada (422).',
        feedbackWrong:
          'Envía `POST /api/productos` con `"precio": -4` para ver `422`.',
        xp: 15,
        solutionRequest: {
          method: 'POST',
          path: '/api/productos',
          headers: { 'Content-Type': 'application/json' },
          body: '{"nombre": "Avena", "precio": -4}',
        },
      },
      {
        id: 'api-u2-l6-e3',
        type: 'http_request',
        language: 'http',
        prompt: 'Prueba el límite de peticiones (`429`): envía `GET /api/limite-demo` y revisa la cabecera `Retry-After`.',
        initialMethod: 'GET',
        initialPath: '/api/limite-demo',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/limite-demo',
        expectedStatus: 429,
        hints: [
          'Deja GET y `/api/limite-demo`.',
          'Pulsa Enviar y observa 429 + aviso de esperar 5 segundos.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Perfecto! 429 + `Retry-After: 5` verificado.',
        feedbackWrong:
          'Envía `GET /api/limite-demo` para recibir `429 Too Many Requests`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/limite-demo',
        },
      },
      {
        id: 'api-u2-l6-e4',
        type: 'match_pairs',
        prompt: 'Une cada código con su causa exacta:',
        pairs: [
          { id: 'p1', left: '409 Conflict', right: 'Producto duplicado ya existente' },
          { id: 'p2', left: '422 Unprocessable Entity', right: 'JSON válido pero precio negativo' },
          { id: 'p3', left: '429 Too Many Requests', right: 'Demasiadas peticiones seguidas' },
        ],
        hints: [
          'Duplicado = 409; precio negativo = 422; ritmo excesivo = 429.',
          'Relaciona los tres.',
          'Empareja cada código.',
        ],
        feedbackCorrect: '¡Clarísimo! Los tres códigos sin confusión.',
        feedbackWrong:
          '409 = duplicado, 422 = regla inválida, 429 = demasiadas peticiones.',
        xp: 15,
      },
      {
        id: 'api-u2-l6-e5',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa cómo reaccionar ante un error de límite de peticiones:',
        codeTemplate: 'Ante un código ___, lee la cabecera ___ y espera esos segundos.',
        options: ['429', 'Retry-After', '201'],
        answer: ['429', 'Retry-After'],
        hints: [
          'Demasiadas peticiones = 429.',
          'Cabecera de espera = `Retry-After`.',
          'Primero `429`, luego `Retry-After`.',
        ],
        feedbackCorrect: '¡Muy bien! Así evitas saturar la cocina.',
        feedbackWrong:
          'Ante `429`, lee `Retry-After` y espera ese tiempo.',
        xp: 10,
      },
      {
        id: 'api-u2-l6-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que causará un error `422` por regla de negocio:',
        lines: [
          '1. {"nombre": "Miel", "precio": 18, "stock": 10}',
          '2. {"nombre": "Té", "precio": 4, "stock": 0}',
          '3. {"nombre": "Sal", "precio": 2, "stock": -5}',
          '4. {"nombre": "Arroz", "precio": 4.5, "stock": 20}',
        ],
        bugLineIndex: 2,
        fixedLine: '3. {"nombre": "Sal", "precio": 2, "stock": 15}',
        hints: [
          '¿Puede haber un stock negativo en tu bodega?',
          'Revisa la línea 3.',
          '`"stock": -5` viola la regla de negocio (422).',
        ],
        feedbackCorrect: '¡Atrapado! Stock negativo -> 422.',
        feedbackWrong:
          'En la línea 3, `"stock": -5` es inválido y genera `422`.',
        xp: 15,
      },
      {
        id: 'api-u2-l6-e7',
        type: 'predict_output',
        language: 'http',
        prompt: 'Recibes `429 Too Many Requests` con `Retry-After: 5`. ¿Qué corresponde hacer en tu aplicación?',
        code: '429 Too Many Requests\nRetry-After: 5',
        options: [
          'Esperar al menos 5 segundos antes de reintentar la petición',
          'Enviar 100 peticiones más en el mismo segundo',
          'Cambiar el método a DELETE',
        ],
        correctOutput: 'Esperar al menos 5 segundos antes de reintentar la petición',
        hints: [
          '`Retry-After: 5` significa esperar 5 segundos.',
          'Reintentar sin pausa empeora el bloqueo.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Esperar 5 segundos respeta al servidor.',
        feedbackWrong:
          '`Retry-After: 5` indica esperar al menos 5 segundos antes de reintentar.',
        xp: 10,
      },
      {
        id: 'api-u2-l6-e8',
        type: 'multiple_choice',
        prompt: '¿Qué código avisa que el JSON está bien escrito, pero el valor enviado incumple una regla (como `cantidad: 0`)?',
        options: [
          { id: 'a', label: '422 Unprocessable Entity', explanation: 'Correcto: forma correcta, regla de negocio incumplida.' },
          { id: 'b', label: '200 OK', explanation: 'No fue exitoso.' },
          { id: 'c', label: '404 Not Found', explanation: 'La ruta sí existe.' },
        ],
        correctOptionId: 'a',
        hints: [
          'No es error de llaves ni comillas (400), sino de regla de negocio.',
          'El código es 422.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para errores de servidor (500) y timeouts.',
        feedbackWrong:
          '`422 Unprocessable Entity` indica JSON válido con una regla de negocio incumplida.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 7 (U2): Errores de servidor (500) y timeouts
  // =========================================================================
  {
    id: 'api-u2-l7',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 7,
    title: 'Errores de servidor (500) y timeouts',
    subtitle: 'Reconoce cuándo falló la cocina (5xx) o cuándo la conexión tardó demasiado sin responder.',
    gancho:
      'Tu pedido estaba perfecto. Pero se fue la luz en la cocina o falló la señal.',
    paraQue:
      'Esto sirve para no culpar al usuario cuando falla el servidor y ofrecer un botón de reintentar.',
    conceptAnalogy:
      '`500` es fallo dentro de la cocina. Un `timeout` es esperar demasiado y cancelar para reintentar.',
    dondeDejaDeParecerse:
      'Ojo: un `timeout` no trae código HTTP del servidor (estado 0). La respuesta nunca llegó a tiempo.',
    analogiaAlternativa:
      'Ante un `500` o un `timeout`, no borres lo que escribió el usuario: muéstrale un aviso claro y permite reintentar.',
    contextoLocal: 'Manejar con calma un fallo del servidor o una caída de señal en el celular',
    ejemploComentado: {
      title: 'Fallo interno (500) vs tiempo agotado (timeout)',
      language: 'http',
      lines: [
        {
          code: 'GET /api/error-demo -> 500 Internal Server Error',
          explanation: 'El servidor respondió, pero avisó un fallo interno.',
        },
        {
          code: 'GET /api/timeout-demo -> TIMEOUT (sin código HTTP)',
          explanation: 'La conexión tardó demasiado y no llegó respuesta.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'La cocina falla por dentro y devuelve 500.',
        output: '500 Internal Server Error',
      },
      {
        lineIndex: 1,
        explanation: 'Se agota la espera y el cliente avisa timeout.',
        output: 'La conexión tardó demasiado',
      },
    ],
    erroresComunes: [
      'Creer que un `500` se arregla cambiando comillas en tu JSON: es un fallo interno del servidor.',
      'Dejar la pantalla cargando para siempre sin un límite de espera (timeout).',
    ],
    terminosGlosario: [
      {
        term: 'timeout',
        simpleDefinition:
          'Límite máximo de espera de una petición; si se agota sin respuesta, se cancela avisando que tardó demasiado.',
        example: 'La conexión tardó demasiado (timeout)',
      },
    ],
    resumen: {
      learnedPoints: [
        'La familia `5xx` (`500`) indica un fallo interno del servidor, no de tu petición.',
        'Un `timeout` ocurre cuando no llega respuesta dentro del tiempo máximo de espera.',
        'En ambos casos conviene informar en español simple y ofrecer reintentar.',
      ],
      nextLessonTeaser:
        'En la próxima lección dividirás resultados largos en páginas con `?page=` y `?limit=`.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l7-e1',
        type: 'http_request',
        language: 'http',
        prompt: 'Comprueba un fallo interno del servidor: envía `GET /api/error-demo` y observa el código `500`.',
        initialMethod: 'GET',
        initialPath: '/api/error-demo',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/error-demo',
        expectedStatus: 500,
        hints: [
          'Deja GET y `/api/error-demo`.',
          'Pulsa Enviar para recibir 500 Internal Server Error.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Visto! 500 avisa que el fallo ocurrió dentro de la cocina.',
        feedbackWrong:
          'Envía `GET /api/error-demo` para recibir `500 Internal Server Error`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/error-demo',
        },
      },
      {
        id: 'api-u2-l7-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Ahora comprueba un timeout simulado: envía `GET /api/timeout-demo` y lee el mensaje en español.',
        initialMethod: 'GET',
        initialPath: '/api/timeout-demo',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/timeout-demo',
        expectedStatus: 0,
        hints: [
          'Deja GET y `/api/timeout-demo`.',
          'Pulsa Enviar y observa el aviso "La conexión tardó demasiado.".',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Exacto! Timeout detectado sin congelar la app.',
        feedbackWrong:
          'Envía `GET /api/timeout-demo` para probar el fallo por tiempo agotado.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/timeout-demo',
        },
      },
      {
        id: 'api-u2-l7-e3',
        type: 'multiple_choice',
        prompt: '¿Qué indica un código de la familia `5xx` (como `500`)?',
        options: [
          { id: 'a', label: 'Que ocurrió un fallo interno en el servidor, no en la forma de tu petición', explanation: 'Correcto: 5xx es responsabilidad del servidor.' },
          { id: 'b', label: 'Que olvidaste una coma en el JSON', explanation: 'Eso sería 400 Bad Request.' },
          { id: 'c', label: 'Que el recurso fue borrado con éxito', explanation: 'Eso es 204 No Content.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda: 2xx éxito, 4xx cliente, 5xx servidor.',
          'La cocina tuvo un fallo interno.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! 5xx = fallo interno del servidor.',
        feedbackWrong:
          'Los códigos `5xx` señalan un fallo interno del servidor, no del cliente.',
        xp: 10,
      },
      {
        id: 'api-u2-l7-e4',
        type: 'match_pairs',
        prompt: 'Une cada situación con su causa:',
        pairs: [
          { id: 'p1', left: '400 Bad Request', right: 'Error de escritura en tu petición' },
          { id: 'p2', left: '500 Internal Server Error', right: 'Fallo interno dentro del servidor' },
          { id: 'p3', left: 'Timeout', right: 'Se agotó la espera sin llegar respuesta' },
        ],
        hints: [
          '400 = cliente; 500 = servidor; Timeout = no llegó respuesta.',
          'Relaciona los tres.',
          'Empareja cada caso.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya diagnosticas cualquier fallo de red o servidor.',
        feedbackWrong:
          '400 es error del cliente, 500 fallo del servidor y timeout falta de respuesta a tiempo.',
        xp: 15,
      },
      {
        id: 'api-u2-l7-e5',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa por qué sirve fijar un timeout en toda app:',
        codeTemplate: 'Un ___ evita que la app quede ___ para siempre si falla la señal.',
        options: ['timeout', 'cargando', 'JSON'],
        answer: ['timeout', 'cargando'],
        hints: [
          'Es el tiempo límite de espera.',
          'Evita un círculo girando infinito.',
          'Primero `timeout`, luego `cargando`.',
        ],
        feedbackCorrect: '¡Muy bien! Un timeout protege la experiencia del usuario.',
        feedbackWrong:
          'Un `timeout` evita que la pantalla quede `cargando` indefinidamente.',
        xp: 10,
      },
      {
        id: 'api-u2-l7-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la afirmación falsa sobre errores `500` y timeouts:',
        lines: [
          '1. Un 500 indica un fallo interno del servidor.',
          '2. Un timeout ocurre cuando no llega respuesta dentro del límite.',
          '3. Un timeout siempre devuelve el código HTTP 200 OK.',
          '4. Mostrar un botón "Reintentar" ayuda tras un fallo temporal.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Un timeout no trae código HTTP del servidor porque la respuesta nunca llegó.',
        hints: [
          '¿Un timeout es éxito 200?',
          'Revisa la línea 3.',
          'En un timeout nunca llegó respuesta del servidor.',
        ],
        feedbackCorrect: '¡Bien visto! Un timeout nunca es 200 OK.',
        feedbackWrong:
          'La línea 3 es falsa: en un timeout no llega respuesta HTTP del servidor.',
        xp: 15,
      },
      {
        id: 'api-u2-l7-e7',
        type: 'predict_output',
        language: 'http',
        prompt: 'Un usuario llena un formulario y al enviar ocurre un `timeout`. ¿Qué respuesta de tu app conserva sus datos y evita confundirlo?',
        code: 'POST /api/pedidos -> TIMEOUT',
        options: [
          'Mostrar "La conexión tardó demasiado", conservar sus datos y ofrecer "Reintentar"',
          'Borrar todo el formulario sin avisar nada',
          'Decirle que su pedido se entregó con éxito',
        ],
        correctOutput: 'Mostrar "La conexión tardó demasiado", conservar sus datos y ofrecer "Reintentar"',
        hints: [
          'Nunca mientas diciendo que tuvo éxito si hubo timeout.',
          'Tampoco le borres lo que ya escribió.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Aviso claro, datos intactos y botón Reintentar.',
        feedbackWrong:
          'Ante un timeout debes avisar claro, conservar lo escrito y permitir reintentar.',
        xp: 10,
      },
      {
        id: 'api-u2-l7-e8',
        type: 'multiple_choice',
        prompt: 'Recibes `200 OK` desde `/api/lento` tras 800 ms. ¿Es un error o una respuesta válida con demora?',
        options: [
          { id: 'a', label: 'Es una respuesta válida con demora: llegó dentro del tiempo límite con código 200', explanation: 'Correcto: mientras responda 200 antes del timeout, es exitosa.' },
          { id: 'b', label: 'Es un error 500 automático', explanation: 'El código es 200 OK.' },
          { id: 'c', label: 'Es un 404 Not Found', explanation: 'La ruta respondió 200.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Mira el código devuelto: 200 OK.',
          'Tardó 800 ms pero sí respondió.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para paginación.',
        feedbackWrong:
          '200 OK tras 800 ms es una respuesta exitosa que solo tuvo latencia.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 8 (U2): Paginación con ?page= y ?limit=
  // =========================================================================
  {
    id: 'api-u2-l8',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 8,
    title: 'Paginación: pedir datos por bloques',
    subtitle: 'Divide colecciones grandes en páginas pequeñas usando `?page=` y `?limit=`.',
    gancho:
      'Si una tienda tiene 5 000 productos y los pides todos juntos, el celular se congela. Mejor pídelos de 2 en 2.',
    paraQue:
      'Esto sirve para cargar rápido cualquier catálogo trayendo solo la página que el usuario está viendo.',
    conceptAnalogy:
      'Paginar es leer un libro página por página. `limit` es cuántas líneas caben por página y `page` es qué número de página abres.',
    dondeDejaDeParecerse:
      'Ojo: la respuesta paginada suele incluir `total` (cuántos existen en total) además de `items`, para saber cuántas páginas faltan.',
    analogiaAlternativa:
      'Con 4 productos y `limit=2`, la página 1 trae 1 y 2. La página 2 trae 3 y 4.',
    contextoLocal: 'Recorrer el catálogo de tu bodega de 2 en 2 productos sin saturar la pantalla',
    ejemploComentado: {
      title: 'Pedir página 1 y página 2',
      language: 'http',
      lines: [
        {
          code: 'GET /api/productos?page=1&limit=2',
          explanation: 'Pide la primera página con máximo 2 productos.',
        },
        {
          code: 'GET /api/productos?page=2&limit=2',
          explanation: 'Pide la segunda página (productos #3 y #4).',
        },
        {
          code: '{ "total": 4, "page": 2, "limit": 2, "items": [ ... ] }',
          explanation: 'Devuelve metadatos claros junto con los 2 ítems.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Trae los 2 primeros productos (Pan y Leche).',
        output: 'page: 1 -> 2 ítems',
      },
      {
        lineIndex: 1,
        explanation: 'Trae los 2 siguientes (Café y Jugo).',
        output: 'page: 2 -> 2 ítems',
      },
      {
        lineIndex: 2,
        explanation: '`total: 4` confirma que ya viste las 2 páginas completas.',
        output: 'total: 4, page: 2',
      },
    ],
    erroresComunes: [
      'Olvidar `&` entre `page` y `limit` (`?page=2?limit=2` es inválido).',
      'Pedir una página muy alta (ej. `page=9`): no da error, devuelve `items: []` vacío.',
    ],
    terminosGlosario: [
      {
        term: 'paginación',
        simpleDefinition:
          'Técnica de dividir resultados grandes en bloques pequeños usando `?page=` y `?limit=`.',
        example: 'GET /api/productos?page=2&limit=2',
      },
    ],
    resumen: {
      learnedPoints: [
        '`limit` controla cuántos elementos caben en cada página.',
        '`page` indica qué número de página quieres recibir.',
        'La respuesta incluye `total` para saber cuántas páginas existen.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cómo llamar estas mismas rutas desde JavaScript con `fetch`.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l8-e1',
        type: 'http_request',
        language: 'http',
        prompt: 'Pide la página 1 con 2 productos enviando `GET /api/productos?page=1&limit=2`.',
        initialMethod: 'GET',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos?page=1&limit=2',
        expectedStatus: 200,
        expectedJsonIncludes: ['"page": 1', 'Pan francés', 'Leche evaporada'],
        hints: [
          'Agrega `?page=1&limit=2` al final de `/api/productos`.',
          'Pulsa Enviar y revisa los 2 primeros productos.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Página 1 recibida! Pan francés y Leche evaporada.',
        feedbackWrong:
          'Envía `GET /api/productos?page=1&limit=2` para recibir la primera página.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos?page=1&limit=2',
        },
      },
      {
        id: 'api-u2-l8-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Ahora pide la página 2 de 2 en 2: `GET /api/productos?page=2&limit=2`.',
        initialMethod: 'GET',
        initialPath: '/api/productos?page=1&limit=2',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos?page=2&limit=2',
        expectedStatus: 200,
        expectedJsonIncludes: ['"page": 2', 'Café pasado', 'Jugo de papaya'],
        hints: [
          'Cambia `page=1` por `page=2`.',
          'Pulsa Enviar y verifica que llegan Café y Jugo.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Página 2 perfecta! Café pasado y Jugo de papaya.',
        feedbackWrong:
          'Envía `GET /api/productos?page=2&limit=2`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos?page=2&limit=2',
        },
      },
      {
        id: 'api-u2-l8-e3',
        type: 'multiple_choice',
        prompt: 'En `GET /api/productos?page=3&limit=10`, ¿qué controla `limit=10`?',
        options: [
          { id: 'a', label: 'El número máximo de elementos que devuelve cada página (10)', explanation: 'Correcto: fija el tamaño de la página.' },
          { id: 'b', label: 'El precio máximo de cada producto', explanation: 'No filtra por precio.' },
          { id: 'c', label: 'Borra 10 productos', explanation: 'GET nunca borra nada.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del libro: cuántas líneas caben por página.',
          '`limit=10` limita la cantidad de ítems devueltos.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! `limit` fija cuántos ítems trae la página.',
        feedbackWrong:
          '`limit=10` fija el máximo de elementos por página.',
        xp: 10,
      },
      {
        id: 'api-u2-l8-e4',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa los parámetros para pedir la página 2 de 5 en 5:',
        codeTemplate: '/api/productos?___=2&___=5',
        options: ['page', 'limit', 'delete'],
        answer: ['page', 'limit'],
        hints: [
          'El número de página es `page`.',
          'El tamaño de página es `limit`.',
          'Primero `page`, luego `limit`.',
        ],
        feedbackCorrect: '¡Muy bien! `?page=2&limit=5`.',
        feedbackWrong:
          'Usa `page=2` para la página y `limit=5` para el tamaño.',
        xp: 10,
      },
      {
        id: 'api-u2-l8-e5',
        type: 'predict_output',
        language: 'http',
        prompt: 'Hay 4 productos en la bodega y pides `GET /api/productos?page=5&limit=2`. ¿Qué devuelve `items`?',
        code: 'GET /api/productos?page=5&limit=2 (total: 4)',
        options: ['Un arreglo vacío [] con código 200 OK', 'Error 500', 'Vuelve a repetir el producto #1'],
        correctOutput: 'Un arreglo vacío [] con código 200 OK',
        hints: [
          'Recuerda los errores comunes de esta lección.',
          'No hay página 5, pero la consulta es válida.',
          'Devuelve `items: []` con 200 OK.',
        ],
        feedbackCorrect: '¡Exacto! Página sin datos devuelve `[]` y 200 OK.',
        feedbackWrong:
          'Pedir una página más allá del final devuelve `items: []` con código `200 OK`.',
        xp: 10,
      },
      {
        id: 'api-u2-l8-e6',
        type: 'match_pairs',
        prompt: 'Une cada campo de la respuesta paginada con su papel:',
        pairs: [
          { id: 'p1', left: 'total', right: 'Cantidad total de registros en el catálogo' },
          { id: 'p2', left: 'page', right: 'Número de página devuelta' },
          { id: 'p3', left: 'items', right: 'Arreglo con los productos de esta página' },
        ],
        hints: [
          '`total` sirve para saber cuántas páginas hay en total.',
          '`items` trae los productos actuales.',
          'Relaciona los tres.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya lees cualquier respuesta paginada.',
        feedbackWrong:
          '`total` es el total global, `page` la página actual e `items` los registros devueltos.',
        xp: 15,
      },
      {
        id: 'api-u2-l8-e7',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la URL paginada que tiene un error de escritura:',
        lines: [
          '1. GET /api/productos?page=1&limit=2',
          '2. GET /api/productos?page=2&limit=2',
          '3. GET /api/productos?page=2?limit=2',
          '4. GET /api/productos?categoria=bebidas&page=1&limit=1',
        ],
        bugLineIndex: 2,
        fixedLine: '3. GET /api/productos?page=2&limit=2',
        hints: [
          'Busca dos signos `?` en la misma URL.',
          'Revisa la línea 3.',
          'El segundo `?` debe ser `&`.',
        ],
        feedbackCorrect: '¡Atrapado! Siempre `&` a partir del segundo filtro.',
        feedbackWrong:
          'En la línea 3 sobra el segundo `?`; debe ir `&`.',
        xp: 15,
      },
      {
        id: 'api-u2-l8-e8',
        type: 'multiple_choice',
        prompt: '¿Para qué incluye la API el campo `total: 4` si esta página solo devolvió 2 productos?',
        options: [
          { id: 'a', label: 'Para que la app sepa cuántos productos hay en total y muestre el botón "Siguiente página"', explanation: 'Correcto: permite calcular cuántas páginas existen.' },
          { id: 'b', label: 'Porque hubo un error al contar', explanation: '`total` cuenta todo el catálogo, no solo la página actual.' },
          { id: 'c', label: 'Para cobrar el doble', explanation: 'No tiene relación con precios.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Si `total` es 4 y `limit` es 2, sabes que hay 2 páginas.',
          'Sirve para saber si hay más páginas por cargar.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para `fetch`.',
        feedbackWrong:
          '`total` permite saber cuántas páginas faltan para mostrar botones de navegación.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 9 (U2): Primer vistazo a fetch (con respuestas del mock)
  // =========================================================================
  {
    id: 'api-u2-l9',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 9,
    title: 'Primer vistazo a fetch en JavaScript',
    subtitle: 'Traduce las peticiones visuales que ya dominas a 3 líneas de código JavaScript con fetch.',
    gancho:
      'Ya sabes usar el cliente visual. Ahora verás cómo una app real le da esas mismas órdenes al mesero en JavaScript.',
    paraQue:
      'Esto sirve para leer y entender código `fetch` que consume APIs REST y lee sus respuestas JSON.',
    conceptAnalogy:
      '`fetch(ruta)` es la llamada al mesero en JavaScript. `res.ok` revisa si volvió con luz verde y `res.json()` abre la comanda.',
    dondeDejaDeParecerse:
      'Ojo: `fetch` no lanza error automático cuando el servidor responde `404` o `500`. Por eso siempre comprobamos `res.ok` primero.',
    analogiaAlternativa:
      'Tres pasos siempre iguales: llamar `fetch` -> comprobar `res.ok` -> leer `res.json()`.',
    contextoLocal: 'Leer en código el catálogo paginado que probaste en la lección anterior',
    ejemploComentado: {
      title: 'Tres líneas de fetch sobre el mock',
      language: 'javascript',
      lines: [
        {
          code: 'const res = await fetch("/api/productos?page=2&limit=2");',
          explanation: 'Envía GET a la ruta paginada y espera la respuesta.',
        },
        {
          code: 'if (!res.ok) console.log("Error:", res.status);',
          explanation: 'Comprueba si el código fue 2xx (`res.ok === true`).',
        },
        {
          code: 'const datos = await res.json();',
          explanation: 'Convierte el texto JSON de la respuesta en objeto JavaScript.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Llama al servidor simulado en `/api/productos?page=2&limit=2`.',
        output: 'Esperando respuesta...',
      },
      {
        lineIndex: 1,
        explanation: 'Verifica que `res.ok` sea verdadero (200 OK).',
        output: 'res.ok -> true',
      },
      {
        lineIndex: 2,
        explanation: 'Abre el JSON con `page: 2` y los 2 productos.',
        output: 'datos.items.length -> 2',
      },
    ],
    erroresComunes: [
      'Olvidar comprobar `res.ok` antes de leer `res.json()`.',
      'Olvidar `await` delante de `fetch(...)` o de `res.json()`.',
    ],
    terminosGlosario: [
      {
        term: 'fetch',
        simpleDefinition:
          'Herramienta integrada en JavaScript para enviar peticiones HTTP y recibir respuestas de una API.',
        example: 'const res = await fetch("/api/estado");',
      },
    ],
    resumen: {
      learnedPoints: [
        '`await fetch(ruta)` envía una petición GET por defecto.',
        '`res.ok` es `true` solo para códigos `2xx`; compruébalo siempre.',
        '`await res.json()` convierte la respuesta JSON en datos listos para usar.',
      ],
      nextLessonTeaser:
        'Llegaste al mini proyecto final: haz el ciclo CRUD completo de un pedido de mototaxi.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l9-e1',
        type: 'multiple_choice',
        prompt: '¿Qué verbo HTTP usa `fetch("/api/productos")` cuando no le indicas ningún método extra?',
        options: [
          { id: 'a', label: 'GET (solo lectura por defecto)', explanation: 'Correcto: sin opciones extra, fetch siempre hace GET.' },
          { id: 'b', label: 'DELETE', explanation: 'DELETE requiere indicarlo explícitamente.' },
          { id: 'c', label: 'PUT', explanation: 'PUT requiere indicarlo explícitamente.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Es el verbo más seguro y frecuente.',
          'Recuerda el resumen de esta lección.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! `fetch` usa GET por defecto.',
        feedbackWrong:
          'Sin opciones adicionales, `fetch` siempre envía una petición `GET`.',
        xp: 10,
      },
      {
        id: 'api-u2-l9-e2',
        type: 'tap_fill',
        language: 'javascript',
        prompt: 'Completa las dos llamadas para consultar `/api/estado` y leer su JSON:',
        codeTemplate: 'const res = await ___("/api/estado");\nconst datos = await res.___();',
        options: ['fetch', 'json', 'delete'],
        answer: ['fetch', 'json'],
        hints: [
          'Primero llamas a `fetch`.',
          'Luego lees el JSON con `res.json()`.',
          'Primero `fetch`, luego `json`.',
        ],
        feedbackCorrect: '¡Muy bien! Ya armas la base de cualquier llamada `fetch`.',
        feedbackWrong:
          'Usa `fetch("/api/estado")` y `res.json()`.',
        xp: 10,
      },
      {
        id: 'api-u2-l9-e3',
        type: 'predict_output',
        language: 'javascript',
        prompt: 'Con nuestra respuesta mock de `/api/productos?page=2&limit=2`, ¿qué imprime este código?',
        code: 'const res = await fetch("/api/productos?page=2&limit=2");\nconst datos = await res.json();\nconsole.log(datos.page, datos.items.length);',
        options: ['2 2', '1 4', '0 0'],
        correctOutput: '2 2',
        hints: [
          'La página pedida es la 2 con 2 ítems.',
          'Imprime `page` y luego la cantidad de ítems.',
          'Resultado: `2 2`.',
        ],
        feedbackCorrect: '¡Exacto! Página 2 con 2 elementos: `2 2`.',
        feedbackWrong:
          'La respuesta mock devuelve `page: 2` y 2 ítems, imprimiendo `2 2`.',
        xp: 10,
      },
      {
        id: 'api-u2-l9-e4',
        type: 'reorder',
        language: 'javascript',
        prompt: 'Ordena los 3 pasos al usar `fetch` de forma segura:',
        items: [
          '3. Leer el cuerpo con await res.json()',
          '1. Enviar la petición con await fetch("/api/productos")',
          '2. Comprobar if (!res.ok) antes de usar los datos',
        ],
        correctOrder: [
          '1. Enviar la petición con await fetch("/api/productos")',
          '2. Comprobar if (!res.ok) antes de usar los datos',
          '3. Leer el cuerpo con await res.json()',
        ],
        hints: [
          'Primero `fetch`, luego `res.ok`, al final `res.json()`.',
          'Ordena los 3 pasos.',
          '1 -> 2 -> 3.',
        ],
        feedbackCorrect: '¡Orden impecable! Siempre en esa secuencia.',
        feedbackWrong:
          'El orden es: `fetch` -> comprobar `res.ok` -> leer `res.json()`.',
        xp: 10,
      },
      {
        id: 'api-u2-l9-e5',
        type: 'match_pairs',
        prompt: 'Une cada expresión de `fetch` con su papel:',
        pairs: [
          { id: 'p1', left: 'fetch("/api/estado")', right: 'Envía la petición HTTP al servidor' },
          { id: 'p2', left: 'res.ok', right: 'Indica true si el código fue 2xx' },
          { id: 'p3', left: 'res.json()', right: 'Convierte el JSON recibido en objeto' },
        ],
        hints: [
          '`res.ok` comprueba si fue 2xx.',
          '`res.json()` lee la comanda JSON.',
          'Relaciona los tres.',
        ],
        feedbackCorrect: '¡Clarísimo! Dominas las 3 piezas de `fetch`.',
        feedbackWrong:
          '`fetch` envía, `res.ok` verifica 2xx y `res.json()` lee el cuerpo JSON.',
        xp: 15,
      },
      {
        id: 'api-u2-l9-e6',
        type: 'find_bug',
        language: 'javascript',
        prompt: 'Toca la línea que falta `await` al enviar la petición `fetch`:',
        lines: [
          'const res = fetch("/api/estado");',
          'if (res.ok) {',
          '  const datos = await res.json();',
          '  console.log(datos.estado);',
          '}',
        ],
        bugLineIndex: 0,
        fixedLine: 'const res = await fetch("/api/estado");',
        hints: [
          'Mira la línea 1 donde se llama a `fetch`.',
          'Sin `await`, `res` aún no contiene la respuesta del servidor.',
          'Falta `await` antes de `fetch`.',
        ],
        feedbackCorrect: '¡Bien detectado! Siempre espera con `await fetch(...)`.',
        feedbackWrong:
          'En la línea 1 falta `await` antes de `fetch("/api/estado")`.',
        xp: 15,
      },
      {
        id: 'api-u2-l9-e7',
        type: 'multiple_choice',
        prompt: '¿Qué valor tiene `res.ok` cuando `fetch("/api/productos/99")` recibe un `404 Not Found`?',
        options: [
          { id: 'a', label: 'false, porque 404 no pertenece a la familia 2xx', explanation: 'Correcto: por eso siempre revisamos `res.ok`.' },
          { id: 'b', label: 'true siempre que el servidor responda', explanation: 'Solo es `true` para códigos 200–299.' },
          { id: 'c', label: 'El número 404', explanation: '`res.status` tiene 404; `res.ok` es booleano.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda: `res.ok` solo es `true` para códigos 2xx.',
          '404 es un error del cliente.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! `res.ok` es `false` en 404 y 500.',
        feedbackWrong:
          '`res.ok` es `false` para cualquier código fuera de `200–299`, incluido `404`.',
        xp: 10,
      },
      {
        id: 'api-u2-l9-e8',
        type: 'predict_output',
        language: 'javascript',
        prompt: 'Con el mock de `/api/productos/1`, ¿qué imprime este código `fetch`?',
        code: 'const res = await fetch("/api/productos/1");\nconst pan = await res.json();\nconsole.log(pan.nombre);',
        options: ['Pan francés', 'Leche evaporada', 'undefined'],
        correctOutput: 'Pan francés',
        hints: [
          'El producto #1 en nuestra bodega es Pan francés.',
          '`pan.nombre` lee la propiedad `nombre` del JSON.',
          'Imprime `Pan francés`.',
        ],
        feedbackCorrect: '¡Listo para el mini proyecto final del curso!',
        feedbackWrong:
          'El producto #1 es `"Pan francés"`, que se imprime en consola.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 10 (MINI PROYECTO U2): CRUD completo de un pedido de mototaxi
  // =========================================================================
  {
    id: 'api-u2-l10',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 10,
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
      nextLessonTeaser:
        '¡Completaste APIs REST y HTTP! Tu próximo paso natural es NoSQL o Node y Express.',
    },
    estimatedMinutes: 6,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'api-u2-l10-e1',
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
        id: 'api-u2-l10-e2',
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
        id: 'api-u2-l10-e3',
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
        id: 'api-u2-l10-e4',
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
        id: 'api-u2-l10-e5',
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
        id: 'api-u2-l10-e6',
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
        id: 'api-u2-l10-e7',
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
        id: 'api-u2-l10-e8',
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
        feedbackCorrect: '¡Felicidades! Completaste las 16 lecciones de APIs REST y HTTP.',
        feedbackWrong:
          'La opción A resume REST: rutas en plural, verbo correcto, JSON válido, cabeceras y lectura de códigos.',
        xp: 15,
      },
    ],
  },
];
