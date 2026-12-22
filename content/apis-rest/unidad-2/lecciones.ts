import type { Lesson } from '@/features/exercises/schema';

export const APIS_REST_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U2): POST: crear un recurso nuevo en el cuerpo
  // =========================================================================
  {
    id: 'api-u2-l1',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 1,
    title: 'POST: crear un recurso nuevo',
    subtitle: 'Envía datos en el cuerpo JSON con Content-Type y recibe 201 Created, 409 o 422.',
    gancho:
      'Llega un queso nuevo a tu bodega. Ya no basta leer el menú: debes entregar una ficha nueva a la cocina.',
    paraQue:
      'Esto sirve para registrar productos, usuarios o pedidos nuevos en un servidor.',
    conceptAnalogy:
      '`POST` es entregar una comanda nueva al mesero para que la cocina cree un plato nuevo y le asigne número.',
    dondeDejaDeParecerse:
      'Ojo: `POST` necesita la cabecera `Content-Type: application/json` para avisar que el cuerpo va en JSON. Sin ella, responde `415`.',
    analogiaAlternativa:
      'Si el nombre ya existe, la cocina avisa `409 Conflict`. Si el precio es negativo, responde `422` (regla inválida).',
    contextoLocal: 'Registrar un producto nuevo en el catálogo de tu bodega',
    ejemploComentado: {
      title: 'Crear un producto con POST',
      language: 'http',
      lines: [
        {
          code: 'POST /api/productos',
          explanation: 'Verbo POST apuntando a la colección en plural.',
        },
        {
          code: 'Content-Type: application/json',
          explanation: 'Cabecera obligatoria que anuncia el formato JSON.',
        },
        {
          code: '{ "nombre": "Queso fresco", "precio": 9.5 }',
          explanation: 'Cuerpo JSON con los campos obligatorios del nuevo recurso.',
        },
        {
          code: '201 Created -> { "id": 5, ... }',
          explanation: 'La cocina crea el producto y le asigna el id 5.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'El mesero lleva una petición POST hacia `/api/productos`.',
        output: 'Verbo: POST',
      },
      {
        lineIndex: 1,
        explanation: 'La cocina lee la cabecera y prepara el lector JSON.',
        output: 'Formato JSON aceptado',
      },
      {
        lineIndex: 3,
        explanation: 'Guarda el producto y responde 201 Created con su nuevo id.',
        output: '201 Created (id: 5)',
      },
    ],
    erroresComunes: [
      'Olvidar la cabecera `Content-Type: application/json` (dispara `415 Unsupported Media Type`).',
      'Intentar crear un producto con nombre repetido (`409`) o precio negativo (`422`).',
    ],
    terminosGlosario: [
      {
        term: 'POST',
        simpleDefinition:
          'Verbo HTTP usado para crear un recurso nuevo enviando sus datos en el cuerpo de la petición.',
        example: 'POST /api/productos con {"nombre": "Queso", "precio": 9}',
      },
      {
        term: 'body',
        simpleDefinition:
          'Cuerpo de la petición donde viajan los datos JSON en operaciones como POST, PUT o PATCH.',
        example: '{"nombre": "Queso", "precio": 9}',
      },
    ],
    resumen: {
      learnedPoints: [
        '`POST` crea un recurso nuevo y suele devolver `201 Created` con su nuevo `id`.',
        'Siempre incluye `Content-Type: application/json` cuando envíes cuerpo JSON.',
        'Un duplicado devuelve `409 Conflict`; un valor inválido como precio negativo devuelve `422`.',
      ],
      nextLessonTeaser:
        'En la próxima lección actualizarás recursos existentes usando PUT y PATCH.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l1-e1',
        type: 'multiple_choice',
        prompt: '¿Qué código HTTP devuelve normalmente el servidor cuando `POST` crea un recurso nuevo con éxito?',
        options: [
          { id: 'a', label: '201 Created', explanation: 'Correcto: 201 indica que se creó un recurso nuevo.' },
          { id: 'b', label: '404 Not Found', explanation: '404 significa que algo no se encontró.' },
          { id: 'c', label: '500 Internal Server Error', explanation: '500 es un fallo interno del servidor.' },
        ],
        correctOptionId: 'a',
        hints: [
          'La familia 2xx significa éxito; 201 significa creado.',
          'Recuerda el ejemplo comentado de esta lección.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! 201 Created confirma la creación.',
        feedbackWrong:
          'Al crear un recurso con POST, el código estándar de éxito es `201 Created`.',
        xp: 10,
      },
      {
        id: 'api-u2-l1-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Crea un producto nuevo: envía `POST /api/productos` con cabecera `Content-Type: application/json` y cuerpo `{"nombre": "Queso fresco", "precio": 9.5}`.',
        initialMethod: 'POST',
        initialPath: '/api/productos',
        initialHeaders: { 'Content-Type': 'application/json' },
        initialBody: '{\n  "nombre": "Queso fresco",\n  "precio": 9.5\n}',
        expectedMethod: 'POST',
        expectedPath: '/api/productos',
        requiredHeaders: { 'Content-Type': 'application/json' },
        requiredBodyFields: ['nombre', 'precio'],
        expectedStatus: 201,
        expectedJsonIncludes: ['Queso fresco', '"id": 5'],
        hints: [
          'Verifica que el método sea POST y la cabecera JSON esté activa.',
          'El cuerpo ya tiene nombre y precio válidos.',
          'Pulsa Enviar, observa 201 Created y pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Creado! La cocina registró Queso fresco con id 5.',
        feedbackWrong:
          'Envía `POST /api/productos` con `Content-Type: application/json` y nombre + precio válidos.',
        xp: 15,
        solutionRequest: {
          method: 'POST',
          path: '/api/productos',
          headers: { 'Content-Type': 'application/json' },
          body: '{"nombre": "Queso fresco", "precio": 9.5}',
        },
      },
      {
        id: 'api-u2-l1-e3',
        type: 'http_request',
        language: 'http',
        prompt: 'Comprueba cómo responde la cocina ante un duplicado: envía `POST /api/productos` con `{"nombre": "Pan francés", "precio": 0.5}` y cabecera JSON para ver `409 Conflict`.',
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
          'Pulsa Enviar para comprobar que el servidor responde 409 Conflict.',
          'Luego pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Exacto! 409 Conflict evita duplicados en el catálogo.',
        feedbackWrong:
          'Envía `POST /api/productos` con `"Pan francés"` para recibir `409 Conflict`.',
        xp: 15,
        solutionRequest: {
          method: 'POST',
          path: '/api/productos',
          headers: { 'Content-Type': 'application/json' },
          body: '{"nombre": "Pan francés", "precio": 0.5}',
        },
      },
      {
        id: 'api-u2-l1-e4',
        type: 'match_pairs',
        prompt: 'Une cada error al enviar `POST /api/productos` con su código exacto:',
        pairs: [
          { id: 'p1', left: 'Falta Content-Type: application/json', right: '415 Unsupported Media Type' },
          { id: 'p2', left: 'JSON válido pero precio es -5', right: '422 Unprocessable Entity' },
          { id: 'p3', left: 'El nombre ya existe en la bodega', right: '409 Conflict' },
        ],
        hints: [
          'Duplicado = 409; precio negativo = 422.',
          'Sin Content-Type = 415.',
          'Relaciona los tres códigos.',
        ],
        feedbackCorrect: '¡Clarísimo! Distingues 415, 422 y 409 al vuelo.',
        feedbackWrong:
          'Sin Content-Type -> 415, precio negativo -> 422, duplicado -> 409.',
        xp: 15,
      },
      {
        id: 'api-u2-l1-e5',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa la cabecera obligatoria para avisar que el cuerpo va en JSON:',
        codeTemplate: '___: application/___',
        options: ['Content-Type', 'json', 'GET'],
        answer: ['Content-Type', 'json'],
        hints: [
          'Indica el tipo de contenido.',
          'El formato es `application/json`.',
          'Primero `Content-Type`, luego `json`.',
        ],
        feedbackCorrect: '¡Muy bien! `Content-Type: application/json`.',
        feedbackWrong:
          'La cabecera exacta es `Content-Type: application/json`.',
        xp: 10,
      },
      {
        id: 'api-u2-l1-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que causará un error `422` por regla de negocio inválida:',
        lines: [
          'POST /api/productos',
          'Content-Type: application/json',
          '{ "nombre": "Mantequilla",',
          '  "precio": -4 }',
        ],
        bugLineIndex: 3,
        fixedLine: '  "precio": 6.5 }',
        hints: [
          'El JSON está bien escrito, pero revisa el valor numérico.',
          '¿Puede un producto costar -4 soles?',
          'El fallo está en la línea 4.',
        ],
        feedbackCorrect: '¡Atrapado! Precio negativo dispara 422.',
        feedbackWrong:
          'En la línea 4, `"precio": -4` viola la regla de negocio y devuelve 422.',
        xp: 15,
      },
      {
        id: 'api-u2-l1-e7',
        type: 'predict_output',
        language: 'http',
        prompt: 'Envías `POST /api/productos` con JSON válido, pero olvidas la cabecera `Content-Type: application/json`. ¿Qué responde nuestro servidor?',
        code: 'POST /api/productos (sin Content-Type)\n{"nombre": "Miel", "precio": 15}',
        options: [
          '415 Unsupported Media Type avisando que falta Content-Type',
          '201 Created sin problema',
          '204 No Content',
        ],
        correctOutput: '415 Unsupported Media Type avisando que falta Content-Type',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Sin Content-Type el servidor rechaza el formato con 415.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! 415 cuando falta Content-Type JSON.',
        feedbackWrong:
          'Sin `Content-Type: application/json`, el servidor responde `415 Unsupported Media Type`.',
        xp: 10,
      },
      {
        id: 'api-u2-l1-e8',
        type: 'multiple_choice',
        prompt: '¿En qué se diferencia `400 Bad Request` de `422 Unprocessable Entity`?',
        options: [
          {
            id: 'a',
            label: '400 es JSON mal escrito o campos faltantes; 422 es JSON bien escrito pero con valores inválidos (ej. precio negativo)',
            explanation: 'Correcto: 400 es forma rota; 422 es regla de negocio incumplida.',
          },
          { id: 'b', label: '422 significa éxito total', explanation: '422 es un error del cliente (familia 4xx).' },
          { id: 'c', label: '400 solo ocurre con GET', explanation: '400 ocurre en cualquier verbo con formato incorrecto.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en una comanda con letra ilegible (400) vs comanda clara pero pidiendo "-3 panes" (422).',
          'La opción A explica esa diferencia exacta.',
          'Marca la opción A.',
        ],
        feedbackCorrect: '¡Dominado! Listo para PUT y PATCH.',
        feedbackWrong:
          '400 indica JSON roto o incompleto; 422 indica JSON válido que incumple una regla de negocio.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U2): PUT y PATCH: cambiar todo o corregir un dato
  // =========================================================================
  {
    id: 'api-u2-l2',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 2,
    title: 'PUT y PATCH: editar todo o un campo',
    subtitle: 'Distingue cuándo reemplazar una ficha completa (PUT) y cuándo corregir solo un campo (PATCH).',
    gancho:
      'Subió el precio del pan de S/ 0.40 a S/ 0.50. No hace falta reescribir toda la ficha del producto si solo cambia el precio.',
    paraQue:
      'Esto sirve para actualizar registros existentes eligiendo el verbo correcto según cuánto vas a cambiar.',
    conceptAnalogy:
      '`PUT` es botar la ficha vieja y entregar una ficha nueva completa. `PATCH` es corregir solo el precio con corrector.',
    dondeDejaDeParecerse:
      'Ojo: tanto `PUT` como `PATCH` necesitan el ID en la ruta (`/api/productos/1`) y la cabecera `Content-Type: application/json`.',
    analogiaAlternativa:
      'PUT = reemplazo total (todos los campos). PATCH = ajuste parcial (solo lo que cambió).',
    contextoLocal: 'Actualizar solo el precio del pan francés en tu bodega',
    ejemploComentado: {
      title: 'PATCH parcial vs PUT completo',
      language: 'http',
      lines: [
        {
          code: 'PATCH /api/productos/1',
          explanation: 'Apunta al producto #1 para corregir solo un campo.',
        },
        {
          code: '{ "precio": 0.5 }',
          explanation: 'En PATCH basta enviar el campo que cambia; los demás se conservan.',
        },
        {
          code: 'PUT /api/productos/1',
          explanation: 'Con PUT debes enviar nombre, categoria, precio y stock completos.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'El mesero lleva un ajuste parcial para el producto #1.',
        output: 'Verbo: PATCH',
      },
      {
        lineIndex: 1,
        explanation: 'La cocina cambia solo `precio` a 0.5 y mantiene nombre y stock.',
        output: '200 OK (precio: 0.5)',
      },
      {
        lineIndex: 2,
        explanation: 'Si usas PUT sin todos los campos, la cocina responde 400.',
        output: 'PUT exige ficha completa',
      },
    ],
    erroresComunes: [
      'Enviar `PATCH /api/productos` sin el ID al final (dispara `405 Method Not Allowed`).',
      'Usar `PUT` enviando solo `{"precio": 0.5}`: faltan los demás campos obligatorios (`400`).',
    ],
    terminosGlosario: [
      {
        term: 'PATCH',
        simpleDefinition:
          'Verbo HTTP para actualizar parcialmente uno o pocos campos de un recurso existente.',
        example: 'PATCH /api/productos/1 con {"precio": 0.5}',
      },
      {
        term: 'PUT',
        simpleDefinition:
          'Verbo HTTP para reemplazar por completo un recurso enviando todos sus campos.',
        example: 'PUT /api/productos/1 con nombre, categoria, precio y stock',
      },
    ],
    resumen: {
      learnedPoints: [
        '`PATCH` modifica solo los campos que envías; conserva el resto intacto.',
        '`PUT` reemplaza toda la ficha y exige enviar todos los campos.',
        'Ambos apuntan al recurso con ID (`/api/productos/1`) y usan `Content-Type: application/json`.',
      ],
      nextLessonTeaser:
        'En la próxima lección eliminarás recursos de forma controlada con DELETE.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l2-e1',
        type: 'multiple_choice',
        prompt: 'Solo quieres cambiar el `precio` del producto #1 sin tocar su nombre ni su stock. ¿Qué verbo corresponde?',
        options: [
          { id: 'a', label: 'PATCH /api/productos/1', explanation: 'Correcto: PATCH actualiza solo los campos enviados.' },
          { id: 'b', label: 'GET /api/productos/1', explanation: 'GET solo lee y nunca actualiza.' },
          { id: 'c', label: 'DELETE /api/productos/1', explanation: 'DELETE elimina el producto.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda: corregir un solo dato = PATCH.',
          'GET lee y DELETE borra.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! PATCH para cambios parciales.',
        feedbackWrong:
          'Para modificar un solo campo corresponde `PATCH /api/productos/1`.',
        xp: 10,
      },
      {
        id: 'api-u2-l2-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Actualiza solo el precio del producto #1 a `0.5` usando `PATCH /api/productos/1` con cabecera JSON.',
        initialMethod: 'PATCH',
        initialPath: '/api/productos/1',
        initialHeaders: { 'Content-Type': 'application/json' },
        initialBody: '{\n  "precio": 0.5\n}',
        expectedMethod: 'PATCH',
        expectedPath: '/api/productos/1',
        requiredHeaders: { 'Content-Type': 'application/json' },
        requiredBodyFields: ['precio'],
        expectedStatus: 200,
        expectedJsonIncludes: ['Pan francés', '0.5'],
        hints: [
          'Verifica método PATCH y ruta `/api/productos/1`.',
          'Mantén `Content-Type: application/json` y `{"precio": 0.5}`.',
          'Pulsa Enviar y luego Comprobar.',
        ],
        feedbackCorrect: '¡Actualizado! Pan francés conserva su nombre y ahora cuesta 0.5.',
        feedbackWrong:
          'Envía `PATCH /api/productos/1` con `{"precio": 0.5}` y cabecera JSON.',
        xp: 15,
        solutionRequest: {
          method: 'PATCH',
          path: '/api/productos/1',
          headers: { 'Content-Type': 'application/json' },
          body: '{"precio": 0.5}',
        },
      },
      {
        id: 'api-u2-l2-e3',
        type: 'http_request',
        language: 'http',
        prompt: 'Ahora reemplaza por completo el producto #2 usando `PUT /api/productos/2` con los 4 campos (`nombre`, `categoria`, `precio`, `stock`).',
        initialMethod: 'PUT',
        initialPath: '/api/productos/2',
        initialHeaders: { 'Content-Type': 'application/json' },
        initialBody: '{\n  "nombre": "Leche fresca",\n  "categoria": "lacteos",\n  "precio": 6,\n  "stock": 20\n}',
        expectedMethod: 'PUT',
        expectedPath: '/api/productos/2',
        requiredHeaders: { 'Content-Type': 'application/json' },
        requiredBodyFields: ['nombre', 'categoria', 'precio', 'stock'],
        expectedStatus: 200,
        expectedJsonIncludes: ['Leche fresca'],
        hints: [
          'PUT exige los 4 campos completos.',
          'Verifica que la ruta sea `/api/productos/2` y la cabecera JSON esté activa.',
          'Pulsa Enviar y luego Comprobar.',
        ],
        feedbackCorrect: '¡Reemplazo total exitoso con PUT (200 OK)!',
        feedbackWrong:
          'Envía `PUT /api/productos/2` con los 4 campos y cabecera JSON.',
        xp: 15,
        solutionRequest: {
          method: 'PUT',
          path: '/api/productos/2',
          headers: { 'Content-Type': 'application/json' },
          body: '{"nombre": "Leche fresca", "categoria": "lacteos", "precio": 6, "stock": 20}',
        },
      },
      {
        id: 'api-u2-l2-e4',
        type: 'match_pairs',
        prompt: 'Une cada verbo de escritura con su efecto:',
        pairs: [
          { id: 'p1', left: 'POST /api/productos', right: 'Crea un recurso nuevo (201)' },
          { id: 'p2', left: 'PATCH /api/productos/1', right: 'Actualiza solo los campos enviados' },
          { id: 'p3', left: 'PUT /api/productos/1', right: 'Reemplaza la ficha completa' },
        ],
        hints: [
          'POST crea; PATCH corrige parcialmente; PUT reemplaza todo.',
          'Relaciona los tres verbos.',
          'Empareja cada verbo con su efecto.',
        ],
        feedbackCorrect: '¡Clarísimo! Dominas los tres verbos de escritura.',
        feedbackWrong:
          'POST crea, PATCH actualiza parcialmente y PUT reemplaza la ficha completa.',
        xp: 15,
      },
      {
        id: 'api-u2-l2-e5',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que fallará porque falta el identificador del recurso a editar:',
        lines: [
          '1. PATCH /api/productos/1 -> {"precio": 0.6}',
          '2. PUT /api/productos/2 -> ficha completa',
          '3. PATCH /api/productos -> {"precio": 0.6}',
          '4. PATCH /api/productos/3 -> {"stock": 30}',
        ],
        bugLineIndex: 2,
        fixedLine: '3. PATCH /api/productos/1 -> {"precio": 0.6}',
        hints: [
          'Para editar un producto, la cocina necesita saber cuál ID cambiar.',
          'Mira la línea 3.',
          'Falta `/1` al final de `/api/productos`.',
        ],
        feedbackCorrect: '¡Atrapado! Sin ID la cocina responde 405.',
        feedbackWrong:
          'En la línea 3 falta el ID del producto en la ruta (`/api/productos/1`).',
        xp: 15,
      },
      {
        id: 'api-u2-l2-e6',
        type: 'predict_output',
        language: 'http',
        prompt: 'Envías `PUT /api/productos/1` con solo `{"precio": 0.5}` (sin nombre, categoria ni stock). ¿Qué responde nuestro servidor?',
        code: 'PUT /api/productos/1\n{"precio": 0.5}',
        options: [
          '400 Bad Request porque PUT exige enviar la ficha completa',
          '200 OK y borra el nombre',
          '201 Created creando un nuevo pan',
        ],
        correctOutput: '400 Bad Request porque PUT exige enviar la ficha completa',
        hints: [
          'PUT reemplaza todo el objeto.',
          'Si faltan campos obligatorios en PUT, devuelve 400.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Por eso para un solo campo usamos PATCH.',
        feedbackWrong:
          'PUT exige la ficha completa; enviar solo un campo devuelve `400 Bad Request`.',
        xp: 10,
      },
      {
        id: 'api-u2-l2-e7',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa la diferencia entre ambos verbos:',
        codeTemplate: '___ reemplaza la ficha completa; ___ actualiza solo un campo.',
        options: ['PUT', 'PATCH', 'GET'],
        answer: ['PUT', 'PATCH'],
        hints: [
          'Reemplazo completo = PUT.',
          'Ajuste parcial = PATCH.',
          'Primero `PUT`, luego `PATCH`.',
        ],
        feedbackCorrect: '¡Muy bien! Regla grabada.',
        feedbackWrong:
          '`PUT` reemplaza todo y `PATCH` actualiza solo un campo.',
        xp: 10,
      },
      {
        id: 'api-u2-l2-e8',
        type: 'multiple_choice',
        prompt: 'Envías `PATCH /api/productos/99` con `{"precio": 5}` para un ID que no existe. ¿Qué código devuelve el servidor?',
        options: [
          { id: 'a', label: '404 Not Found', explanation: 'Correcto: no se puede editar un recurso que no existe.' },
          { id: 'b', label: '200 OK', explanation: 'El producto #99 no existe.' },
          { id: 'c', label: '204 No Content', explanation: 'No se eliminó nada.' },
        ],
        correctOptionId: 'a',
        hints: [
          '¿Existe el producto #99 en nuestra bodega?',
          'Recurso inexistente siempre es 404.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para DELETE.',
        feedbackWrong:
          'Intentar editar un ID inexistente devuelve `404 Not Found`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U2): DELETE: eliminar un recurso con cuidado
  // =========================================================================
  {
    id: 'api-u2-l3',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 3,
    title: 'DELETE: dar de baja un recurso',
    subtitle: 'Elimina registros por ID usando DELETE y comprende la respuesta vacía 204 No Content.',
    gancho:
      'Dejas de vender un artículo en tu bodega y quieres quitarlo del menú para que nadie lo pida por error.',
    paraQue:
      'Esto sirve para borrar un recurso específico de forma limpia y explícita.',
    conceptAnalogy:
      '`DELETE` es pedir al mesero que tache el plato #2 del menú. Cuando termina, solo asiente en silencio (`204 No Content`).',
    dondeDejaDeParecerse:
      'Ojo: `DELETE` casi siempre lleva el ID exacto (`/api/productos/2`). Si vuelves a borrar el mismo ID, la segunda vez responderá `404`.',
    analogiaAlternativa:
      '`204 No Content` significa "listo, ya lo borré, y no hace falta devolverte ningún cuerpo JSON".',
    contextoLocal: 'Quitar un producto agotado del catálogo de tu bodega',
    ejemploComentado: {
      title: 'Eliminar por ID y leer 204',
      language: 'http',
      lines: [
        {
          code: 'DELETE /api/productos/2',
          explanation: 'Indica el verbo DELETE y el ID exacto del recurso.',
        },
        {
          code: '204 No Content',
          explanation: 'Éxito sin cuerpo de respuesta: el recurso ya no existe.',
        },
        {
          code: 'GET /api/productos/2 -> 404 Not Found',
          explanation: 'Comprobar después confirma que ya fue dado de baja.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'El mesero solicita retirar el producto #2 del catálogo.',
        output: 'Verbo: DELETE',
      },
      {
        lineIndex: 1,
        explanation: 'La cocina lo elimina y responde 204 sin cuerpo JSON.',
        output: '204 No Content',
      },
      {
        lineIndex: 2,
        explanation: 'Si alguien lo busca después, recibe 404.',
        output: '404 Not Found',
      },
    ],
    erroresComunes: [
      'Intentar hacer `DELETE /api/productos` sin ID: la API lo bloquea con `405` por seguridad.',
      'Asustarse al ver el cuerpo vacío en `204 No Content`: en DELETE eso es señal de éxito.',
    ],
    terminosGlosario: [
      {
        term: 'DELETE',
        simpleDefinition:
          'Verbo HTTP usado para eliminar un recurso concreto identificado por su ruta e ID.',
        example: 'DELETE /api/productos/2 -> 204 No Content',
      },
    ],
    resumen: {
      learnedPoints: [
        '`DELETE` elimina un recurso específico indicando su ID (`/api/productos/2`).',
        '`204 No Content` significa éxito sin cuerpo JSON en la respuesta.',
        'Llamar `DELETE` sobre la colección completa sin ID suele estar prohibido (`405`).',
      ],
      nextLessonTeaser:
        'En la próxima lección dominarás todas las familias de códigos de estado HTTP.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l3-e1',
        type: 'multiple_choice',
        prompt: '¿Qué significa recibir `204 No Content` después de enviar `DELETE /api/productos/2`?',
        options: [
          { id: 'a', label: 'El producto se eliminó con éxito y el servidor no necesita devolver cuerpo JSON', explanation: 'Correcto: 204 es un código de éxito (familia 2xx).' },
          { id: 'b', label: 'Ocurrió un error grave en el servidor', explanation: 'Los errores del servidor son 5xx, no 2xx.' },
          { id: 'c', label: 'Faltó la contraseña', explanation: 'Falta de autorización es 401.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Todo código que empieza por `2` (200, 201, 204) indica éxito.',
          'No Content = sin cuerpo.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! 204 es éxito limpio sin cuerpo.',
        feedbackWrong:
          '`204 No Content` indica que la eliminación tuvo éxito y no hay cuerpo que devolver.',
        xp: 10,
      },
      {
        id: 'api-u2-l3-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Elimina el producto #2 de la bodega enviando `DELETE /api/productos/2`.',
        initialMethod: 'GET',
        initialPath: '/api/productos/2',
        initialHeaders: {},
        expectedMethod: 'DELETE',
        expectedPath: '/api/productos/2',
        expectedStatus: 204,
        hints: [
          'Cambia el método de GET a DELETE.',
          'Mantén la ruta `/api/productos/2`.',
          'Pulsa Enviar, verás 204 No Content y luego pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Listo! La cocina retiró el #2 y respondió 204 No Content.',
        feedbackWrong:
          'Cambia el método a DELETE en `/api/productos/2` y pulsa Enviar.',
        xp: 15,
        solutionRequest: {
          method: 'DELETE',
          path: '/api/productos/2',
        },
      },
      {
        id: 'api-u2-l3-e3',
        type: 'http_request',
        language: 'http',
        prompt: 'Comprueba la protección de la colección: envía `DELETE /api/productos` (sin ID) para verificar que responde `405 Method Not Allowed`.',
        initialMethod: 'DELETE',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'DELETE',
        expectedPath: '/api/productos',
        expectedStatus: 405,
        hints: [
          'Ya tienes DELETE y `/api/productos` sin ID.',
          'Pulsa Enviar para comprobar el bloqueo 405.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Bien visto! La API protege la colección entera con 405.',
        feedbackWrong:
          'Envía `DELETE /api/productos` (sin ID) para ver el código `405 Method Not Allowed`.',
        xp: 15,
        solutionRequest: {
          method: 'DELETE',
          path: '/api/productos',
        },
      },
      {
        id: 'api-u2-l3-e4',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa cómo funciona DELETE en REST:',
        codeTemplate: 'Para eliminar un recurso envías ___ con su ID y recibes ___ No Content.',
        options: ['DELETE', '204', '404'],
        answer: ['DELETE', '204'],
        hints: [
          'El verbo de eliminación es DELETE.',
          'El código de éxito sin cuerpo es 204.',
          'Primero `DELETE`, luego `204`.',
        ],
        feedbackCorrect: '¡Muy bien! Claro y directo.',
        feedbackWrong:
          'Se envía `DELETE` con el ID y el servidor responde `204 No Content`.',
        xp: 10,
      },
      {
        id: 'api-u2-l3-e5',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que el servidor bloqueará con `405` por intentar borrar toda la colección sin ID:',
        lines: [
          '1. DELETE /api/productos/1',
          '2. DELETE /api/productos/2',
          '3. DELETE /api/productos',
          '4. DELETE /api/mototaxi/pedidos/1',
        ],
        bugLineIndex: 2,
        fixedLine: '3. DELETE /api/productos/3',
        hints: [
          'Busca la ruta que no indica ningún número de ID.',
          'Revisa la línea 3.',
          'Borrar `/api/productos` entero sin ID está bloqueado.',
        ],
        feedbackCorrect: '¡Atrapado! Siempre indica el ID exacto al borrar.',
        feedbackWrong:
          'En la línea 3 falta el ID; borrar toda la colección devuelve `405`.',
        xp: 15,
      },
      {
        id: 'api-u2-l3-e6',
        type: 'predict_output',
        language: 'http',
        prompt: 'Eliminaste el producto #2 (`204`). Luego envías `DELETE /api/productos/2` una segunda vez. ¿Qué responde la cocina?',
        code: '1ª vez: DELETE /api/productos/2 -> 204\n2ª vez: DELETE /api/productos/2 -> ???',
        options: ['404 Not Found porque el #2 ya no existe', '201 Created', '200 OK devolviendo Leche'],
        correctOutput: '404 Not Found porque el #2 ya no existe',
        hints: [
          'En la segunda llamada el #2 ya fue tachado del menú.',
          'Algo que no existe devuelve 404.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! La segunda vez ya no existe y responde 404.',
        feedbackWrong:
          'Al haberse borrado ya el #2, la segunda petición devuelve `404 Not Found`.',
        xp: 10,
      },
      {
        id: 'api-u2-l3-e7',
        type: 'match_pairs',
        prompt: 'Une los 4 verbos básicos CRUD con su acción:',
        pairs: [
          { id: 'p1', left: 'POST', right: 'Crear (Create)' },
          { id: 'p2', left: 'GET', right: 'Leer (Read)' },
          { id: 'p3', left: 'PATCH / PUT', right: 'Actualizar (Update)' },
          { id: 'p4', left: 'DELETE', right: 'Eliminar (Delete)' },
        ],
        hints: [
          'CRUD = Create, Read, Update, Delete.',
          'Relaciona cada verbo HTTP con su letra.',
          'Empareja los cuatro.',
        ],
        feedbackCorrect: '¡Dominas el ciclo completo CRUD en HTTP!',
        feedbackWrong:
          'POST = Crear, GET = Leer, PATCH/PUT = Actualizar, DELETE = Eliminar.',
        xp: 15,
      },
      {
        id: 'api-u2-l3-e8',
        type: 'multiple_choice',
        prompt: '¿Necesita `DELETE /api/productos/2` un cuerpo JSON para funcionar?',
        options: [
          { id: 'a', label: 'No, porque el ID en la ruta ya identifica exactamente qué eliminar', explanation: 'Correcto: igual que GET, DELETE normalmente no lleva cuerpo.' },
          { id: 'b', label: 'Sí, exige volver a escribir los 4 campos', explanation: 'Eso solo ocurre en PUT.' },
          { id: 'c', label: 'Sí, exige una foto del producto', explanation: 'No requiere archivos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'El número `/2` ya le dice al mesero qué tachar.',
          'No hace falta enviar cuerpo JSON.',
          'La opción A es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para todos los códigos de estado.',
        feedbackWrong:
          'El ID en la ruta ya identifica qué borrar, así que DELETE no necesita cuerpo JSON.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U2): Códigos de estado (2xx, 401/403/404/409/422/429 y 500)
  // =========================================================================
  {
    id: 'api-u2-l4',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 4,
    title: 'Códigos de estado: leer a la cocina',
    subtitle: 'Interpreta con rapidez las familias 2xx, 4xx (401, 403, 409, 422, 429) y 5xx.',
    gancho:
      'El mesero vuelve sin plato. Necesitas saber rápido si falló tu pedido o si falló la cocina.',
    paraQue:
      'Esto sirve para diagnosticar cualquier fallo mirando el primer dígito del código HTTP.',
    conceptAnalogy:
      'El primer dígito marca el origen. `2xx` es éxito, `4xx` revisa tu pedido, `5xx` falló la cocina.',
    dondeDejaDeParecerse:
      'Ojo: `401` y `403` son distintos. `401` es sin pase; `403` es pase válido pero sin permiso.',
    analogiaAlternativa:
      '`429` es "vas muy rápido, espera unos segundos" y trae la cabecera `Retry-After` diciendo cuánto esperar.',
    contextoLocal: 'Distinguir falta de permiso (403), exceso de pedidos (429) y fallo interno (500)',
    ejemploComentado: {
      title: 'Mapa rápido de códigos HTTP',
      language: 'http',
      lines: [
        {
          code: '200 OK / 201 Created / 204 No Content',
          explanation: 'Familia 2xx: la petición salió bien.',
        },
        {
          code: '401 Sin pase | 403 Sin permiso | 404 No existe',
          explanation: 'Familia 4xx: falta identificación, permiso o ruta.',
        },
        {
          code: '409 Duplicado | 422 Regla inválida | 429 Límite (Retry-After)',
          explanation: 'Errores específicos del cliente muy usados en APIs reales.',
        },
        {
          code: '500 Internal Server Error',
          explanation: 'Familia 5xx: falló el servidor, no tu petición.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Empieza en 2 -> éxito confirmado.',
        output: 'Verde (2xx)',
      },
      {
        lineIndex: 1,
        explanation: 'Empieza en 4 -> revisa tu petición, pase o datos.',
        output: 'Ámbar (4xx)',
      },
      {
        lineIndex: 3,
        explanation: 'Empieza en 5 -> problema interno en la cocina.',
        output: 'Rojo (5xx)',
      },
    ],
    erroresComunes: [
      'Confundir `401` (sin identificar) con `403` (identificado pero sin permiso de administrador).',
      'Ignorar `Retry-After` en un `429` y seguir bombardeando el servidor.',
    ],
    terminosGlosario: [
      {
        term: 'código de estado',
        simpleDefinition:
          'Número de 3 dígitos que devuelve el servidor en cada respuesta HTTP para resumir el resultado.',
        example: '200 OK, 403 Forbidden, 429 Too Many Requests, 500',
      },
    ],
    resumen: {
      learnedPoints: [
        '`2xx` = éxito, `4xx` = revisa tu petición/permisos, `5xx` = fallo del servidor.',
        '`401` falta pase; `403` pase válido pero sin permiso; `409` duplicado; `422` regla inválida.',
        '`429` avisa demasiadas peticiones e indica cuánto esperar en `Retry-After`.',
      ],
      nextLessonTeaser:
        'En la próxima lección usarás cabeceras, paginación y verás cómo se llama una API con `fetch`.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l4-e1',
        type: 'match_pairs',
        prompt: 'Une cada familia de códigos HTTP con su significado:',
        pairs: [
          { id: 'p1', left: '2xx (200, 201, 204)', right: 'Éxito en la petición' },
          { id: 'p2', left: '4xx (400, 401, 403, 404, 429)', right: 'Problema en la petición o permisos del cliente' },
          { id: 'p3', left: '5xx (500)', right: 'Fallo interno del servidor (la cocina)' },
        ],
        hints: [
          '2 = bien, 4 = cliente, 5 = servidor.',
          'Relaciona las tres familias.',
          'Empareja cada código.',
        ],
        feedbackCorrect: '¡Exacto! Con el primer dígito ya sabes dónde mirar.',
        feedbackWrong:
          '2xx es éxito, 4xx es problema del cliente y 5xx es fallo del servidor.',
        xp: 15,
      },
      {
        id: 'api-u2-l4-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Prueba el código `403 Forbidden`: envía `GET /api/admin/caja` usando el token normal (`+ Token demo`). El mesero te reconoce, pero no eres admin.',
        initialMethod: 'GET',
        initialPath: '/api/admin/caja',
        initialHeaders: { Authorization: 'Bearer serpixes-demo-token' },
        expectedMethod: 'GET',
        expectedPath: '/api/admin/caja',
        requiredHeaders: { Authorization: 'Bearer serpixes-demo-token' },
        expectedStatus: 403,
        hints: [
          'La ruta `/api/admin/caja` y el token normal ya están listos.',
          'Pulsa Enviar para comprobar que responde 403 Forbidden (y no 401).',
          'Luego pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Visto en vivo! 403 significa identificado pero sin permiso.',
        feedbackWrong:
          'Envía `GET /api/admin/caja` con `Authorization: Bearer serpixes-demo-token` para ver `403`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/admin/caja',
          headers: { Authorization: 'Bearer serpixes-demo-token' },
        },
      },
      {
        id: 'api-u2-l4-e3',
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
          'Deja el método en GET y la ruta en `/api/limite-demo`.',
          'Pulsa Enviar y observa el código 429 y el aviso de esperar 5 segundos.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Excelente! 429 avisa que debes esperar `Retry-After` segundos.',
        feedbackWrong:
          'Envía `GET /api/limite-demo` para recibir `429 Too Many Requests`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/limite-demo',
        },
      },
      {
        id: 'api-u2-l4-e4',
        type: 'http_request',
        language: 'http',
        prompt: 'Prueba un error de la cocina (`500`): envía `GET /api/error-demo`.',
        initialMethod: 'GET',
        initialPath: '/api/error-demo',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/error-demo',
        expectedStatus: 500,
        hints: [
          'Deja GET y `/api/error-demo`.',
          'Pulsa Enviar y observa el código 500.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Listo! Ya sabes reconocer un 500 del servidor.',
        feedbackWrong:
          'Envía `GET /api/error-demo` para comprobar la respuesta `500 Internal Server Error`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/error-demo',
        },
      },
      {
        id: 'api-u2-l4-e5',
        type: 'multiple_choice',
        prompt: '¿Qué diferencia exacta hay entre `401 Unauthorized` y `403 Forbidden`?',
        options: [
          {
            id: 'a',
            label: '401 indica que falta identificarte (sin token válido); 403 indica que sí te identificaste pero no tienes permiso',
            explanation: 'Correcto: identidad faltante (401) vs permiso insuficiente (403).',
          },
          { id: 'b', label: '403 significa que el producto se creó bien', explanation: '403 es rechazo de permiso.' },
          { id: 'c', label: 'No existe ninguna diferencia entre ambos', explanation: 'Representan causas distintas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          '401 = sin pase; 403 = pase sin permiso de admin.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Esa diferencia es clave en cualquier API real.',
        feedbackWrong:
          '401 significa falta de identificación; 403 significa falta de permisos para esa acción.',
        xp: 10,
      },
      {
        id: 'api-u2-l4-e6',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa qué indica la cabecera que acompaña a un error `429`:',
        codeTemplate: 'Ante un código ___, la cabecera ___ indica cuántos segundos esperar.',
        options: ['429', 'Retry-After', '200'],
        answer: ['429', 'Retry-After'],
        hints: [
          'Demasiadas peticiones = 429.',
          'Reintentar después = `Retry-After`.',
          'Primero `429`, luego `Retry-After`.',
        ],
        feedbackCorrect: '¡Muy bien! Respetar `Retry-After` evita bloqueos.',
        feedbackWrong:
          'Ante `429`, la cabecera `Retry-After` indica cuántos segundos esperar.',
        xp: 10,
      },
      {
        id: 'api-u2-l4-e7',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que asigna un significado incorrecto a un código HTTP:',
        lines: [
          '1. 201 Created -> recurso creado correctamente.',
          '2. 409 Conflict -> intento de crear un registro duplicado.',
          '3. 500 Internal Server Error -> el cliente olvidó poner comillas dobles.',
          '4. 429 Too Many Requests -> demasiadas peticiones seguidas.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. 500 Internal Server Error -> fallo interno dentro del servidor.',
        hints: [
          '¿Un error de comillas del cliente es 400 o 500?',
          'Revisa la línea 3.',
          '500 es fallo interno del servidor, no error de escritura del cliente.',
        ],
        feedbackCorrect: '¡Bien detectado! Error de comillas es 400; 500 es fallo de la cocina.',
        feedbackWrong:
          'En la línea 3 está mal descrito 500: olvidar comillas es 400; 500 es un fallo interno del servidor.',
        xp: 15,
      },
      {
        id: 'api-u2-l4-e8',
        type: 'multiple_choice',
        prompt: 'Tu petición a un servidor real queda colgada varios segundos y devuelve timeout ("La conexión tardó demasiado"). ¿Qué pasó?',
        options: [
          { id: 'a', label: 'El cliente agotó su tiempo de espera sin recibir respuesta de la red o la cocina', explanation: 'Correcto: conviene avisar al usuario y permitir reintentar.' },
          { id: 'b', label: 'El recurso se creó con código 201', explanation: 'No se recibió confirmación.' },
          { id: 'c', label: 'El JSON tenía comillas dobles correctas', explanation: 'Un timeout es un problema de demora o señal.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el mesero tardando demasiado sin volver.',
          'No hubo respuesta dentro del tiempo límite.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Ya interpretas cada código y hasta timeouts.',
        feedbackWrong:
          'Un timeout ocurre cuando se agota el tiempo de espera sin recibir respuesta del servidor.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U2): Cabeceras, paginación y primer vistazo a fetch
  // =========================================================================
  {
    id: 'api-u2-l5',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 5,
    title: 'Cabeceras, paginación y fetch',
    subtitle: 'Usa cabeceras de autorización, pide resultados por páginas y lee cómo luce fetch en código.',
    gancho:
      'Para ver tus pedidos privados el mesero pide tu pase (`Authorization`). Y si hay 1 000 productos, los pides por páginas.',
    paraQue:
      'Esto sirve para proteger rutas privadas, cargar resultados por páginas y leer `fetch` en JavaScript.',
    conceptAnalogy:
      'Las cabeceras son el sobre del pedido. Indican formato (`Content-Type`) y quién eres (`Authorization`).',
    dondeDejaDeParecerse:
      'Ojo: `serpixes-demo-token` es falso y local para practicar. En proyectos reales NUNCA pongas claves verdaderas en ejemplos.',
    analogiaAlternativa:
      'Paginar con `?page=2&limit=2` es leer un libro de 2 en 2 páginas en vez de cargar la biblioteca entera.',
    contextoLocal: 'Consultar tus pedidos de bodega con token demo y ver la página 2 del catálogo',
    ejemploComentado: {
      title: 'Llamar a la API con fetch (ejemplo sobre respuesta mock)',
      language: 'javascript',
      lines: [
        {
          code: 'const res = await fetch("/api/productos?page=2&limit=2");',
          explanation: 'En JavaScript, `fetch` envía la petición GET al servidor.',
        },
        {
          code: 'if (!res.ok) console.log("Error:", res.status);',
          explanation: 'Comprueba si el código fue 2xx (`res.ok`) antes de leer.',
        },
        {
          code: 'const datos = await res.json();',
          explanation: 'Convierte la respuesta JSON del servidor en un objeto listo.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Envía `GET /api/productos?page=2&limit=2`.',
        output: 'Pidiendo página 2 (2 ítems)...',
      },
      {
        lineIndex: 1,
        explanation: 'Confirma `res.ok === true` (código 200).',
        output: 'Estado 200 OK ✓',
      },
      {
        lineIndex: 2,
        explanation: 'Lee el JSON con Café pasado y Jugo de papaya.',
        output: 'page: 2, items: [id 3, id 4]',
      },
    ],
    erroresComunes: [
      'Escribir una clave o token real dentro del código o subirlo a internet: usa siempre variables de entorno.',
      'Olvidar comprobar `res.ok` en `fetch`: un `404` o `500` no siempre lanza error automático.',
    ],
    terminosGlosario: [
      {
        term: 'cabecera HTTP',
        simpleDefinition:
          'Metadato que acompaña una petición o respuesta, como `Content-Type` o `Authorization`.',
        example: 'Authorization: Bearer serpixes-demo-token',
      },
      {
        term: 'paginación',
        simpleDefinition:
          'Dividir muchos resultados en bloques pequeños usando filtros como `?page=2&limit=2`.',
        example: 'GET /api/productos?page=2&limit=2',
      },
    ],
    resumen: {
      learnedPoints: [
        '`Authorization: Bearer <token>` identifica al cliente en rutas privadas (`401` si falta).',
        'El token `serpixes-demo-token` es falso solo para práctica; nunca pongas claves reales en ejemplos.',
        'Paginar (`?page=2&limit=2`) y leer `fetch` con `res.ok` + `res.json()` te prepara para apps reales.',
      ],
      nextLessonTeaser:
        'Llegaste al mini proyecto final: haz el ciclo CRUD completo de un pedido de mototaxi.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u2-l5-e1',
        type: 'http_request',
        language: 'http',
        prompt: 'Pide la página 2 del catálogo de 2 en 2: envía `GET /api/productos?page=2&limit=2`.',
        initialMethod: 'GET',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos?page=2&limit=2',
        expectedStatus: 200,
        expectedJsonIncludes: ['"page": 2', 'Café pasado', 'Jugo de papaya'],
        hints: [
          'Agrega `?page=2&limit=2` al final de `/api/productos`.',
          'Pulsa Enviar y comprueba que llegan los ítems 3 y 4.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Paginación perfecta! Página 2 con 2 productos.',
        feedbackWrong:
          'Envía `GET /api/productos?page=2&limit=2` para recibir la segunda página.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos?page=2&limit=2',
        },
      },
      {
        id: 'api-u2-l5-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Consulta la ruta protegida `GET /api/pedidos` añadiendo el token falso de demostración (`+ Token demo`).',
        initialMethod: 'GET',
        initialPath: '/api/pedidos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/pedidos',
        requiredHeaders: { Authorization: 'Bearer serpixes-demo-token' },
        expectedStatus: 200,
        expectedJsonIncludes: ['Pan francés', 'confirmado'],
        hints: [
          'Si envías sin token verás `401 Unauthorized`.',
          'Pulsa el botón `+ Token demo` para agregar `Authorization: Bearer serpixes-demo-token`.',
          'Pulsa Enviar, verás `200 OK` y luego pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Acceso concedido con 200 OK! Recuerda que ese token es falso solo para práctica.',
        feedbackWrong:
          'Agrega el token demo (`Authorization: Bearer serpixes-demo-token`) en Cabeceras y envía `GET /api/pedidos`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/pedidos',
          headers: { Authorization: 'Bearer serpixes-demo-token' },
        },
      },
      {
        id: 'api-u2-l5-e3',
        type: 'multiple_choice',
        prompt: '¿Por qué `serpixes-demo-token` aparece escrito en este curso y qué regla debes seguir en un proyecto real?',
        options: [
          {
            id: 'a',
            label: 'Es un token falso solo para practicar offline; en proyectos reales nunca se ponen claves verdaderas en el código ni en ejemplos',
            explanation: 'Correcto: las claves reales van en configuración segura (variables de entorno).',
          },
          { id: 'b', label: 'Es la contraseña real de todos los bancos', explanation: 'Es un texto falso local sin conexión real.' },
          { id: 'c', label: 'En proyectos reales se publican las claves privadas en redes sociales', explanation: 'Nunca se comparten claves privadas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Claves reales jamás van en el código público.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Gran hábito de seguridad desde el primer día!',
        feedbackWrong:
          '`serpixes-demo-token` es falso para practicar; en proyectos reales nunca se ponen claves reales en el código.',
        xp: 10,
      },
      {
        id: 'api-u2-l5-e4',
        type: 'tap_fill',
        language: 'javascript',
        prompt: 'Completa las dos piezas para pedir `/api/estado` con `fetch` y leer su JSON:',
        codeTemplate: 'const res = await ___("/api/estado");\nconst datos = await res.___();',
        options: ['fetch', 'json', 'delete'],
        answer: ['fetch', 'json'],
        hints: [
          'La llamada HTTP en JavaScript usa `fetch`.',
          'Para leer el cuerpo JSON se llama `res.json()`.',
          'Primero `fetch`, luego `json`.',
        ],
        feedbackCorrect: '¡Muy bien! Ya sabes leer una llamada `fetch`.',
        feedbackWrong:
          'Usa `fetch("/api/estado")` y luego `res.json()`.',
        xp: 10,
      },
      {
        id: 'api-u2-l5-e5',
        type: 'predict_output',
        language: 'javascript',
        prompt: 'Con nuestra respuesta mock de `/api/productos?page=2&limit=2`, ¿qué imprime este fragmento `fetch`?',
        code: 'const res = await fetch("/api/productos?page=2&limit=2");\nconst datos = await res.json();\nconsole.log(datos.page, datos.items.length);',
        options: ['2 2', '1 4', '0 0'],
        correctOutput: '2 2',
        hints: [
          'Pediste la página 2 con límite de 2 ítems.',
          'De los 4 productos, la página 2 trae los 2 últimos.',
          'Imprime `2 2`.',
        ],
        feedbackCorrect: '¡Exacto! Página 2 con 2 elementos: `2 2`.',
        feedbackWrong:
          'La respuesta mock devuelve `page: 2` y 2 ítems, así que imprime `2 2`.',
        xp: 10,
      },
      {
        id: 'api-u2-l5-e6',
        type: 'find_bug',
        language: 'javascript',
        prompt: 'Toca la línea que expone un grave problema de seguridad en un proyecto real:',
        lines: [
          '1. const url = "/api/pedidos";',
          '2. const apiKeyReal = "sk_live_MI_CLAVE_SECRETA_REAL_999";',
          '3. const res = await fetch(url);',
          '4. if (!res.ok) console.log(res.status);',
        ],
        bugLineIndex: 1,
        fixedLine: '2. // Leer la clave real desde variables de entorno seguras en el servidor',
        hints: [
          'Nunca escribas claves secretas reales dentro del código cliente.',
          'Mira la línea 2.',
          '`sk_live_MI_CLAVE_SECRETA_REAL_999` jamás va escrita en el código.',
        ],
        feedbackCorrect: '¡Atrapado! Cero claves reales en el código.',
        feedbackWrong:
          'La línea 2 escribe una clave secreta real directo en el código, lo que permite robarla.',
        xp: 15,
      },
      {
        id: 'api-u2-l5-e7',
        type: 'match_pairs',
        prompt: 'Une cada cabecera o parámetro con su propósito:',
        pairs: [
          { id: 'p1', left: 'Authorization: Bearer ...', right: 'Identifica al cliente en rutas protegidas' },
          { id: 'p2', left: 'Content-Type: application/json', right: 'Indica que el cuerpo enviado es JSON' },
          { id: 'p3', left: '?page=1&limit=2', right: 'Divide resultados en páginas pequeñas' },
        ],
        hints: [
          'Authorization = identidad; Content-Type = formato JSON.',
          'page/limit = paginación.',
          'Relaciona los tres.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya distingues Authorization, Content-Type y paginación.',
        feedbackWrong:
          'Authorization identifica, Content-Type indica JSON y page/limit pagina.',
        xp: 15,
      },
      {
        id: 'api-u2-l5-e8',
        type: 'reorder',
        language: 'javascript',
        prompt: 'Ordena los 3 pasos al consumir una API con `fetch`:',
        items: [
          '3. Leer el cuerpo con await res.json()',
          '1. Enviar la petición con await fetch("/api/productos")',
          '2. Revisar si res.ok es verdadero antes de usar los datos',
        ],
        correctOrder: [
          '1. Enviar la petición con await fetch("/api/productos")',
          '2. Revisar si res.ok es verdadero antes de usar los datos',
          '3. Leer el cuerpo con await res.json()',
        ],
        hints: [
          'Primero llamas `fetch`.',
          'Luego revisas `res.ok`.',
          'Al final conviertes con `res.json()`.',
        ],
        feedbackCorrect: '¡Listo para el mini proyecto final del curso!',
        feedbackWrong:
          'El orden es: `fetch` -> comprobar `res.ok` -> leer `res.json()`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U2): CRUD completo de un pedido de mototaxi
  // =========================================================================
  {
    id: 'api-u2-l6',
    courseId: 'apis-rest',
    unitId: 'api-u2',
    order: 6,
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
        'Ya tienes la base sólida para pasar a Node.js, Seguridad o consumir APIs de IA.',
      ],
      nextLessonTeaser:
        '¡Completaste APIs REST y HTTP! Tu próximo paso natural es NoSQL o Node y Express.',
    },
    estimatedMinutes: 6,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'api-u2-l6-e1',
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
        id: 'api-u2-l6-e2',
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
        id: 'api-u2-l6-e3',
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
        id: 'api-u2-l6-e4',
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
        id: 'api-u2-l6-e5',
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
        id: 'api-u2-l6-e6',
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
        id: 'api-u2-l6-e7',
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
        id: 'api-u2-l6-e8',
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
        feedbackCorrect: '¡Felicidades! Completaste APIs REST y HTTP.',
        feedbackWrong:
          'La opción A resume REST: rutas en plural, verbo correcto, JSON válido, cabeceras y lectura de códigos.',
        xp: 15,
      },
    ],
  },
];
