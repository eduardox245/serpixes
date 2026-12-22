import { APIS_REST_UNIT2_PART2_LESSONS } from './lecciones-parte2';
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

  ...APIS_REST_UNIT2_PART2_LESSONS,
];
