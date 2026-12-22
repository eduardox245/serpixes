import type { Lesson } from '@/features/exercises/schema';

export const APIS_REST_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Qué es una API (el mesero y el menú)
  // =========================================================================
  {
    id: 'api-u1-l1',
    courseId: 'apis-rest',
    unitId: 'api-u1',
    order: 1,
    title: 'Qué es una API: el mesero y el menú',
    subtitle: 'Comprende cómo tu aplicación pide datos a un servidor sin entrar directo a la base de datos.',
    gancho:
      'Cuando miras el precio de un producto en tu celular, la app no guarda toda la tienda. Se la pide a un servidor.',
    paraQue:
      'Esto sirve para conectar cualquier aplicación con un servidor de forma ordenada y segura.',
    conceptAnalogy:
      'Una API es el mesero de un restaurante. Tú lees el menú, pides al mesero y él trae el plato desde la cocina.',
    dondeDejaDeParecerse:
      'Ojo: el mesero humano entiende gestos o pedidos vagos. Una API exige rutas y reglas exactas, o devuelve un error.',
    analogiaAlternativa:
      'Es como la ventanilla de una farmacia: entregas tu receta exacta y recibes el producto sin entrar al almacén.',
    contextoLocal: 'Consultar desde tu celular si la bodega del barrio está abierta hoy',
    ejemploComentado: {
      title: 'Tu primera petición al servidor',
      language: 'http',
      lines: [
        {
          code: 'GET /api/estado',
          explanation: 'El cliente pide al mesero consultar el estado de la cocina.',
        },
        {
          code: '200 OK',
          explanation: 'La cocina responde que todo funciona bien.',
        },
        {
          code: '{ "estado": "activo", "productos": 4 }',
          explanation: 'El mesero devuelve los datos listos en formato JSON.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Tu app envía una petición GET hacia la ruta /api/estado.',
        output: 'Mesero caminando a la cocina...',
      },
      {
        lineIndex: 1,
        explanation: 'El servidor confirma con código 200 OK que está activo.',
        output: 'Estado: 200 OK',
      },
      {
        lineIndex: 2,
        explanation: 'Recibes el plato con los datos actuales de la bodega.',
        output: '{"estado":"activo","productos":4}',
      },
    ],
    erroresComunes: [
      'Creer que tu app lee la base de datos directo: siempre pasa por el mesero (API).',
      'Escribir mal una letra de la ruta: si no está en el menú, la cocina responde 404.',
    ],
    terminosGlosario: [
      {
        term: 'API',
        simpleDefinition:
          'Interfaz que actúa como mesero entre tu aplicación y un servidor para pedir o enviar datos con reglas claras.',
        example: 'GET /api/estado',
      },
      {
        term: 'HTTP',
        simpleDefinition:
          'Idioma común de peticiones y respuestas que usan las apps y navegadores para hablar con servidores.',
        example: 'Petición GET /api/productos -> Respuesta 200 OK',
      },
    ],
    resumen: {
      learnedPoints: [
        'Una API conecta tu aplicación (cliente) con el servidor (cocina) sin exponer la base de datos.',
        'HTTP es el idioma común de peticiones y respuestas.',
        'Toda petición tiene un método (como GET), una ruta y devuelve un código de estado.',
      ],
      nextLessonTeaser:
        'En la próxima lección leerás y escribirás comandas limpias en formato JSON.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u1-l1-e1',
        type: 'multiple_choice',
        prompt: 'En la analogía del restaurante, ¿qué papel cumple la API?',
        options: [
          {
            id: 'a',
            label: 'Es el mesero que lleva tu pedido a la cocina y te trae la respuesta',
            explanation: 'Correcto: media entre el cliente y el servidor.',
          },
          { id: 'b', label: 'Es la mesa donde te sientas', explanation: 'La mesa no transporta pedidos ni respuestas.' },
          { id: 'c', label: 'Es el recibo de luz del local', explanation: 'No tiene relación con la comunicación cliente-servidor.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa quién recibe tu pedido y entra a la cocina por ti.',
          'Tú nunca entras directo al almacén.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! El mesero (API) conecta tu app con la cocina (servidor).',
        feedbackWrong:
          'La API actúa como el mesero: lleva peticiones del cliente al servidor y trae la respuesta.',
        xp: 10,
      },
      {
        id: 'api-u1-l1-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Envía tu primera petición real al servidor local: haz `GET` a `/api/estado` para comprobar que la cocina está activa.',
        initialMethod: 'GET',
        initialPath: '/api/estado',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/estado',
        expectedStatus: 200,
        expectedJsonIncludes: ['activo'],
        hints: [
          'El método ya está en GET y la ruta en /api/estado.',
          'Pulsa el botón "Enviar" para mandar al mesero a la cocina.',
          'Al ver 200 OK y "activo", pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Primera petición exitosa! La cocina respondió 200 OK.',
        feedbackWrong:
          'Asegúrate de usar GET en `/api/estado` y pulsar Enviar antes de Comprobar.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/estado',
        },
      },
      {
        id: 'api-u1-l1-e3',
        type: 'match_pairs',
        prompt: 'Une cada pieza de la analogía del restaurante con su equivalente técnico:',
        pairs: [
          { id: 'p1', left: 'Cliente (tu app)', right: 'Quien hace el pedido desde la mesa' },
          { id: 'p2', left: 'API', right: 'El mesero que lleva y trae el pedido' },
          { id: 'p3', left: 'Servidor', right: 'La cocina que prepara la respuesta' },
        ],
        hints: [
          'La cocina es el servidor.',
          'El mesero es la API.',
          'Relaciona los tres roles.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya tienes el mapa mental completo.',
        feedbackWrong:
          'Cliente = quien pide, API = mesero, Servidor = cocina.',
        xp: 15,
      },
      {
        id: 'api-u1-l1-e4',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa cómo funciona el idioma HTTP:',
        codeTemplate: 'El cliente envía una ___ HTTP y el servidor devuelve una ___ con código de estado.',
        options: ['petición', 'respuesta', 'contraseña'],
        answer: ['petición', 'respuesta'],
        hints: [
          'Primero pides algo al mesero.',
          'Luego recibes lo que trae la cocina.',
          'Primero petición, luego respuesta.',
        ],
        feedbackCorrect: '¡Muy bien! Todo en HTTP es petición y respuesta.',
        feedbackWrong:
          'El cliente envía una petición y el servidor devuelve una respuesta.',
        xp: 10,
      },
      {
        id: 'api-u1-l1-e5',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que describe un malentendido sobre cómo funciona una API:',
        lines: [
          '1. El cliente envía peticiones HTTP con un método y una ruta.',
          '2. La API valida el pedido antes de consultar los datos.',
          '3. La app móvil entra directo a la base de datos sin pasar por el servidor.',
          '4. El servidor responde con un código de estado como 200 OK.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. La app móvil habla siempre con la API, nunca directo con la base de datos.',
        hints: [
          '¿El cliente entra directo a la cocina o habla con el mesero?',
          'Revisa la línea 3.',
          'Nunca se expone la base de datos directo a la app.',
        ],
        feedbackCorrect: '¡Bien visto! La API protege la cocina.',
        feedbackWrong:
          'La línea 3 es falsa: la app siempre pasa por la API y nunca entra directo a la base de datos.',
        xp: 15,
      },
      {
        id: 'api-u1-l1-e6',
        type: 'predict_output',
        language: 'http',
        prompt: 'Envías `GET /api/estaado` (con una letra "a" repetida) a la API. ¿Qué responde la cocina?',
        code: 'GET /api/estaado',
        options: [
          '404 Not Found porque esa ruta no existe en el menú',
          '200 OK adivinando lo que quisiste decir',
          'Borra todos los productos',
        ],
        correctOutput: '404 Not Found porque esa ruta no existe en el menú',
        hints: [
          'Recuerda el recuadro "Ojo": el mesero digital no adivina rutas mal escritas.',
          'Una ruta inexistente devuelve 404.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Ruta mal escrita = 404 Not Found.',
        feedbackWrong:
          'Como la API exige rutas exactas, `/api/estaado` devuelve 404 Not Found.',
        xp: 10,
      },
      {
        id: 'api-u1-l1-e7',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena los 3 pasos de una conversación HTTP:',
        items: [
          '3. El servidor responde 200 OK con los datos en JSON',
          '1. El cliente envía GET /api/estado',
          '2. La API recibe la petición y consulta el estado interno',
        ],
        correctOrder: [
          '1. El cliente envía GET /api/estado',
          '2. La API recibe la petición y consulta el estado interno',
          '3. El servidor responde 200 OK con los datos en JSON',
        ],
        hints: [
          'Primero sale la petición del cliente.',
          'Luego el servidor la procesa.',
          'Al final regresa la respuesta.',
        ],
        feedbackCorrect: '¡Orden exacto! Petición -> Proceso -> Respuesta.',
        feedbackWrong:
          'El orden es: cliente envía petición, API procesa y servidor devuelve respuesta.',
        xp: 10,
      },
      {
        id: 'api-u1-l1-e8',
        type: 'multiple_choice',
        prompt: '¿En qué se diferencia una API de un mesero humano cuando haces un pedido con un error de escritura?',
        options: [
          {
            id: 'a',
            label: 'La API no adivina tu intención: exige rutas y formatos exactos o devuelve error',
            explanation: 'Correcto: por eso verificamos cada ruta y clave.',
          },
          { id: 'b', label: 'La API siempre te llama por teléfono para preguntar', explanation: 'Las APIs responden con códigos HTTP.' },
          { id: 'c', label: 'La API cambia el menú sola para aceptar cualquier palabra', explanation: 'Solo responde a las rutas definidas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'El software exige precisión exacta.',
          'La opción A es correcta.',
        ],
        feedbackCorrect: '¡Primera lección completada! Ya conoces al mesero.',
        feedbackWrong:
          'A diferencia de una persona, una API exige rutas y formatos exactos.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2: JSON: la comanda ordenada
  // =========================================================================
  {
    id: 'api-u1-l2',
    courseId: 'apis-rest',
    unitId: 'api-u1',
    order: 2,
    title: 'JSON: la comanda ordenada',
    subtitle: 'Lee y escribe datos estructurados con llaves, claves entre comillas dobles y valores.',
    gancho:
      'Si el mesero anotara pedidos en papelitos sin orden, la cocina confundiría el precio con la cantidad.',
    paraQue:
      'Esto sirve para enviar y recibir datos ordenados que cualquier app o lenguaje entiende sin ambigüedad.',
    conceptAnalogy:
      'JSON es la comanda impresa del restaurante. Cada línea tiene una etiqueta fija y su valor: `"precio": 5.5`.',
    dondeDejaDeParecerse:
      'Ojo: JSON es más estricto que JavaScript. Todas las claves y textos llevan comillas dobles `""`, nunca comillas simples ni coma al final.',
    analogiaAlternativa:
      'Un objeto JSON `{ }` es una ficha; un arreglo JSON `[ ]` es una fila con varias fichas juntas.',
    contextoLocal: 'Leer la ficha JSON de un producto de tu bodega con nombre, precio y stock',
    ejemploComentado: {
      title: 'Ficha de producto en JSON válido',
      language: 'http',
      lines: [
        {
          code: '{',
          explanation: 'Abre una comanda (objeto JSON).',
        },
        {
          code: '  "id": 1,',
          explanation: 'Clave entre comillas dobles y número sin comillas.',
        },
        {
          code: '  "nombre": "Pan francés",',
          explanation: 'Texto siempre entre comillas dobles, separado con coma.',
        },
        {
          code: '  "precio": 0.4',
          explanation: 'Último campo: SIN coma al final.',
        },
        {
          code: '}',
          explanation: 'Cierra la comanda JSON.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 1,
        explanation: 'Guarda el identificador numérico 1.',
        output: 'id -> 1 (número)',
      },
      {
        lineIndex: 2,
        explanation: 'Guarda el texto "Pan francés" con comillas dobles.',
        output: 'nombre -> "Pan francés"',
      },
      {
        lineIndex: 3,
        explanation: 'Cierra sin coma sobrante para que JSON sea válido.',
        output: 'Comanda JSON válida ✓',
      },
    ],
    erroresComunes: [
      'Usar comillas simples `\'nombre\'` o dejar la clave sin comillas: la cocina responderá `400 Bad Request`.',
      'Dejar una coma sobrante después de la última propiedad antes de `}`.',
    ],
    terminosGlosario: [
      {
        term: 'JSON',
        simpleDefinition:
          'Formato de texto estructurado con pares "clave": valor entre llaves { } usado por la mayoría de APIs.',
        example: '{"nombre": "Pan francés", "precio": 0.4}',
      },
    ],
    resumen: {
      learnedPoints: [
        'JSON usa llaves `{ }` para fichas y corchetes `[ ]` para colecciones.',
        'Todas las claves y textos van con comillas dobles `" "`.',
        'Nunca pongas una coma sobrante después del último campo.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cómo se nombran las rutas y recursos en una API REST.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u1-l2-e1',
        type: 'multiple_choice',
        prompt: '¿Cuál de estos fragmentos es JSON 100 % válido?',
        options: [
          { id: 'a', label: '{"nombre": "Café", "precio": 8}', explanation: 'Correcto: comillas dobles en claves y texto, sin coma final.' },
          { id: 'b', label: "{nombre: 'Café', precio: 8}", explanation: 'Faltan comillas dobles en las claves y usa comillas simples.' },
          { id: 'c', label: '{"nombre": "Café", "precio": 8,}', explanation: 'Tiene una coma sobrante antes de la llave de cierre.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda las dos reglas de oro de JSON: comillas dobles y sin coma final.',
          'Descarta la opción con comillas simples y la que termina en `,}`.',
          'La opción A es válida.',
        ],
        feedbackCorrect: '¡Exacto! Claves con comillas dobles y sin coma sobrante.',
        feedbackWrong:
          'Solo `{"nombre": "Café", "precio": 8}` cumple todas las reglas estrictas de JSON.',
        xp: 10,
      },
      {
        id: 'api-u1-l2-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Pide la ficha JSON del producto #1 haciendo `GET` a `/api/productos/1` y revisa sus claves en la respuesta.',
        initialMethod: 'GET',
        initialPath: '/api/estado',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos/1',
        expectedStatus: 200,
        expectedJsonIncludes: ['Pan francés', 'precio'],
        hints: [
          'Deja el método en GET.',
          'Cambia la ruta de `/api/estado` a `/api/productos/1`.',
          'Pulsa Enviar y luego Comprobar.',
        ],
        feedbackCorrect: '¡Bien! Recibiste la comanda JSON de Pan francés.',
        feedbackWrong:
          'Cambia la ruta a `/api/productos/1` con método GET y pulsa Enviar.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos/1',
        },
      },
      {
        id: 'api-u1-l2-e3',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que rompe el formato JSON en esta comanda:',
        lines: [
          '{',
          '  "nombre": "Leche evaporada",',
          '  "precio": 5.5,',
          '  "stock": 24,',
          '}',
        ],
        bugLineIndex: 3,
        fixedLine: '  "stock": 24',
        hints: [
          'Mira el final de la penúltima línea antes de `}`.',
          'JSON no permite coma después del último campo.',
          'El error está en la línea 4 (`"stock": 24,`).',
        ],
        feedbackCorrect: '¡Buen ojo! Quitar esa coma final deja el JSON impecable.',
        feedbackWrong:
          'En la línea 4 sobra la coma después de `24`, porque es el último campo del objeto.',
        xp: 15,
      },
      {
        id: 'api-u1-l2-e4',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa las comillas y el número en esta ficha JSON:',
        codeTemplate: '{ "___": "Jugo", "precio": ___ }',
        options: ['nombre', '6.5', "'nombre'"],
        answer: ['nombre', '6.5'],
        hints: [
          'La clave se llama `nombre` (ya tiene comillas dobles afuera).',
          'El precio numérico va sin comillas.',
          'Primero `nombre`, luego `6.5`.',
        ],
        feedbackCorrect: '¡Perfecto! Comanda JSON lista para la cocina.',
        feedbackWrong:
          'La clave es `nombre` y el número es `6.5` sin comillas.',
        xp: 10,
      },
      {
        id: 'api-u1-l2-e5',
        type: 'match_pairs',
        prompt: 'Une cada símbolo JSON con su significado:',
        pairs: [
          { id: 'p1', left: '{ ... }', right: 'Objeto (una ficha con claves y valores)' },
          { id: 'p2', left: '[ ... ]', right: 'Arreglo (varios elementos en orden)' },
          { id: 'p3', left: '"texto"', right: 'Texto con comillas dobles obligatorias' },
        ],
        hints: [
          'Llaves = ficha individual; corchetes = varios elementos.',
          'Comillas dobles = texto.',
          'Relaciona los tres.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya lees cualquier respuesta JSON.',
        feedbackWrong:
          '`{}` es objeto, `[]` es arreglo y `""` encierra textos.',
        xp: 15,
      },
      {
        id: 'api-u1-l2-e6',
        type: 'predict_output',
        language: 'http',
        prompt: 'Envías un cuerpo JSON con comillas simples `{\'nombre\': \'Té\'}` a la API. ¿Qué responde el servidor?',
        code: "POST /api/productos\n{'nombre': 'Té'}",
        options: [
          '400 Bad Request porque el JSON está mal formado',
          '201 Created convirtiendo las comillas solo',
          '200 OK devolviendo una imagen',
        ],
        correctOutput: '400 Bad Request porque el JSON está mal formado',
        hints: [
          'JSON solo acepta comillas dobles `""`.',
          'Un JSON roto genera error 400.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! 400 Bad Request por JSON inválido.',
        feedbackWrong:
          'Las comillas simples rompen JSON y el servidor responde `400 Bad Request`.',
        xp: 10,
      },
      {
        id: 'api-u1-l2-e7',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena las líneas para armar un objeto JSON válido:',
        items: [
          '  "precio": 8',
          '{',
          '}',
          '  "nombre": "Café",',
        ],
        correctOrder: [
          '{',
          '  "nombre": "Café",',
          '  "precio": 8',
          '}',
        ],
        hints: [
          'Abre con `{` y cierra con `}`.',
          'La línea con coma va primero y la línea sin coma va al final.',
          'Ordena las 4 líneas.',
        ],
        feedbackCorrect: '¡Orden impecable! La coma queda donde corresponde.',
        feedbackWrong:
          'Abre `{`, pon `"nombre": "Café",` (con coma), luego `"precio": 8` (sin coma) y cierra `}`.',
        xp: 10,
      },
      {
        id: 'api-u1-l2-e8',
        type: 'multiple_choice',
        prompt: 'En JSON, ¿cuál es la diferencia entre `"precio": 5` y `"precio": "5"`?',
        options: [
          { id: 'a', label: '`5` es un número para sumar; `"5"` es texto y puede fallar si la API exige número', explanation: 'Correcto: las comillas convierten el dato en texto.' },
          { id: 'b', label: 'Son exactamente iguales para todos los servidores', explanation: 'Una API estricta rechaza texto donde espera número.' },
          { id: 'c', label: '`"5"` vale el doble que `5`', explanation: 'No cambia el valor, cambia el tipo de dato.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda: comillas = texto; sin comillas = número.',
          'Nuestra API exige `precio` como número.',
          'La opción A es correcta.',
        ],
        feedbackCorrect: '¡Dominado! JSON sin misterios.',
        feedbackWrong:
          'Sin comillas es número; con comillas es texto y la API puede rechazarlo.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3: Rutas (endpoints) y recursos en plural
  // =========================================================================
  {
    id: 'api-u1-l3',
    courseId: 'apis-rest',
    unitId: 'api-u1',
    order: 3,
    title: 'Rutas y recursos en plural',
    subtitle: 'Aprende cómo se organizan las direcciones de una API REST como secciones claras de un menú.',
    gancho:
      'Un menú ordenado dice "Bebidas" y "Bebida #3". No dice "traerTodasLasBebidasAhora".',
    paraQue:
      'Esto sirve para leer y diseñar direcciones (endpoints) limpias y predecibles en cualquier API REST.',
    conceptAnalogy:
      'Cada ruta es una sección del menú: `/api/productos` es la sección entera y `/api/productos/3` es el plato #3.',
    dondeDejaDeParecerse:
      'Ojo: el verbo (GET, POST, DELETE) ya dice la acción. Por eso en REST la ruta nombra el recurso en plural, no el verbo.',
    analogiaAlternativa:
      'Colección = `/api/productos`. Recurso individual = `/api/productos/3` (colección + identificador).',
    contextoLocal: 'Pedir el plato #3 (Café pasado) usando su dirección exacta en la bodega',
    ejemploComentado: {
      title: 'Rutas limpias en estilo REST',
      language: 'http',
      lines: [
        {
          code: 'GET /api/productos',
          explanation: 'Pide toda la colección de productos (siempre en plural).',
        },
        {
          code: 'GET /api/productos/3',
          explanation: 'Pide solo el producto con id 3 (recurso individual).',
        },
        {
          code: 'GET /api/productos/999 -> 404 Not Found',
          explanation: 'Si el id 999 no existe, la cocina avisa 404.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Apunta a la colección completa de productos.',
        output: 'Devuelve los 4 productos',
      },
      {
        lineIndex: 1,
        explanation: 'Apunta al recurso individual #3.',
        output: 'Devuelve Café pasado',
      },
      {
        lineIndex: 2,
        explanation: 'El id 999 no existe en la cocina.',
        output: '404 Not Found',
      },
    ],
    erroresComunes: [
      'Poner verbos dentro de la ruta como `/api/obtenerProductos`: el verbo ya va en `GET`.',
      'Pedir un id inexistente sin esperar un `404 Not Found`.',
    ],
    terminosGlosario: [
      {
        term: 'endpoint',
        simpleDefinition:
          'Ruta o dirección exacta de una API donde el cliente envía una petición (por ejemplo `/api/productos`).',
        example: '/api/productos/3',
      },
      {
        term: 'recurso',
        simpleDefinition:
          'Elemento o colección de datos que expone una API, nombrado como sustantivo en plural (`/productos`, `/pedidos`).',
        example: '/api/productos',
      },
    ],
    resumen: {
      learnedPoints: [
        'En REST las rutas nombran recursos en plural: `/api/productos`, `/api/pedidos`.',
        'Para un elemento específico se agrega su id: `/api/productos/3`.',
        'El verbo HTTP dice la acción; la ruta solo dice sobre qué recurso.',
      ],
      nextLessonTeaser:
        'En la próxima lección practicarás el verbo GET a fondo.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u1-l3-e1',
        type: 'multiple_choice',
        prompt: '¿Cuál ruta sigue la convención REST para consultar el producto con id 3?',
        options: [
          { id: 'a', label: 'GET /api/productos/3', explanation: 'Correcto: verbo GET + recurso en plural + id.' },
          { id: 'b', label: 'GET /api/traerUnProductoNumero3', explanation: 'Mezcla verbos dentro de la ruta.' },
          { id: 'c', label: 'GET /api/borrar-3', explanation: 'Un verbo destructivo no va en la ruta de consulta.' },
        ],
        correctOptionId: 'a',
        hints: [
          'En REST la ruta lleva el sustantivo en plural seguido del id.',
          'El verbo va afuera (GET).',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Limpia, corta y predecible.',
        feedbackWrong:
          'La convención REST usa verbo afuera y recurso en plural + id: `GET /api/productos/3`.',
        xp: 10,
      },
      {
        id: 'api-u1-l3-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Consulta el recurso individual #3 enviando `GET` a `/api/productos/3`.',
        initialMethod: 'GET',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos/3',
        expectedStatus: 200,
        expectedJsonIncludes: ['Café pasado'],
        hints: [
          'Deja el método en GET.',
          'Agrega `/3` al final de `/api/productos`.',
          'Pulsa Enviar, verifica que llega "Café pasado" y pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Perfecto! El mesero trajo justo el plato #3 (Café pasado).',
        feedbackWrong:
          'Envía GET a `/api/productos/3` para obtener el Café pasado.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos/3',
        },
      },
      {
        id: 'api-u1-l3-e3',
        type: 'http_request',
        language: 'http',
        prompt: 'Comprueba qué responde la cocina cuando pides un recurso que NO existe: envía `GET` a `/api/productos/99`.',
        initialMethod: 'GET',
        initialPath: '/api/productos/1',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos/99',
        expectedStatus: 404,
        hints: [
          'Cambia el `1` por `99` en la ruta.',
          'Pulsa Enviar y observa el código 404 Not Found.',
          'Luego pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Visto en vivo! 404 Not Found cuando el id no existe.',
        feedbackWrong:
          'Envía `GET /api/productos/99` para recibir la respuesta `404 Not Found`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos/99',
        },
      },
      {
        id: 'api-u1-l3-e4',
        type: 'match_pairs',
        prompt: 'Une cada ruta REST con lo que representa:',
        pairs: [
          { id: 'p1', left: '/api/productos', right: 'Colección completa de productos' },
          { id: 'p2', left: '/api/productos/2', right: 'Solo el producto con id 2' },
          { id: 'p3', left: '/api/mototaxi/pedidos', right: 'Colección de viajes de mototaxi' },
        ],
        hints: [
          'Con número al final = recurso individual.',
          'Sin número = colección completa.',
          'Relaciona las tres rutas.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya lees cualquier estructura REST.',
        feedbackWrong:
          'Sin id es la colección completa; con `/2` es el recurso individual.',
        xp: 15,
      },
      {
        id: 'api-u1-l3-e5',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa la regla de nombres de recursos en REST:',
        codeTemplate: 'En REST la ruta nombra el recurso en ___ y la acción va en el ___ HTTP.',
        options: ['plural', 'verbo', 'precio'],
        answer: ['plural', 'verbo'],
        hints: [
          'Se escribe `/productos`, no `/producto`.',
          'GET, POST o DELETE son verbos HTTP.',
          'Primero `plural`, luego `verbo`.',
        ],
        feedbackCorrect: '¡Muy bien! Regla de oro del diseño REST.',
        feedbackWrong:
          'El recurso va en plural (`/productos`) y la acción en el verbo HTTP (`GET`).',
        xp: 10,
      },
      {
        id: 'api-u1-l3-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la ruta que rompe la convención REST por meter una acción dentro de la dirección:',
        lines: [
          '1. GET /api/productos',
          '2. GET /api/productos/4',
          '3. GET /api/obtenerTodosLosClientesAhora',
          '4. GET /api/pedidos',
        ],
        bugLineIndex: 2,
        fixedLine: '3. GET /api/clientes',
        hints: [
          'Busca una ruta que contiene un verbo largo.',
          'Mira la línea 3.',
          'Debería ser simplemente `/api/clientes`.',
        ],
        feedbackCorrect: '¡Bien detectado! Limpio: `GET /api/clientes`.',
        feedbackWrong:
          'En la línea 3 sobra "obtenerTodosLos...": en REST basta `GET /api/clientes`.',
        xp: 15,
      },
      {
        id: 'api-u1-l3-e7',
        type: 'predict_output',
        language: 'http',
        prompt: 'Envías `GET /api/productos/abc` (texto en vez de número entero). ¿Qué código responde nuestro servidor?',
        code: 'GET /api/productos/abc',
        options: [
          '400 Bad Request porque el id debe ser un número entero',
          '200 OK devolviendo el primer producto',
          '201 Created creando un producto llamado abc',
        ],
        correctOutput: '400 Bad Request porque el id debe ser un número entero',
        hints: [
          '`abc` no es un número entero válido para un id.',
          'Una petición mal formada recibe 400.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Id inválido = 400 Bad Request.',
        feedbackWrong:
          'Al enviar `"abc"` donde se espera un id numérico, la API responde `400 Bad Request`.',
        xp: 10,
      },
      {
        id: 'api-u1-l3-e8',
        type: 'multiple_choice',
        prompt: '¿Qué significa el término "endpoint" al hablar de una API?',
        options: [
          { id: 'a', label: 'Una dirección concreta de la API a la que envías peticiones, como /api/productos', explanation: 'Correcto: es el punto de entrada del recurso.' },
          { id: 'b', label: 'El cable de red del router', explanation: 'No es un cable físico.' },
          { id: 'c', label: 'El botón de apagar la computadora', explanation: 'Es una ruta de la API.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el glosario de esta lección.',
          'Ejemplo: `/api/productos/3`.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Rutas y endpoints claros.',
        feedbackWrong:
          'Un endpoint es una ruta concreta de la API donde envías peticiones.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4: GET: pedir información sin cambiar nada
  // =========================================================================
  {
    id: 'api-u1-l4',
    courseId: 'apis-rest',
    unitId: 'api-u1',
    order: 4,
    title: 'GET: pedir datos sin cambiar nada',
    subtitle: 'Usa el verbo GET para consultar colecciones y fichas de forma segura y repetible.',
    gancho:
      'Puedes mirar la carta del restaurante diez veces seguidas y la cocina no prepara diez platos nuevos.',
    paraQue:
      'Esto sirve para leer datos del servidor con la seguridad de que no estás creando ni borrando nada.',
    conceptAnalogy:
      '`GET` es pedir la carta al mesero para leerla. Mirar nunca altera lo que hay guardado en la cocina.',
    dondeDejaDeParecerse:
      'Ojo: `GET` no lleva cuerpo JSON (`body`). Si necesitas afinar una búsqueda en `GET`, usas la ruta o filtros en la URL.',
    analogiaAlternativa:
      'Repetir `GET /api/productos` cinco veces devuelve siempre los mismos datos sin modificar el almacén.',
    contextoLocal: 'Consultar todo el inventario de la bodega antes de hacer un pedido',
    ejemploComentado: {
      title: 'Consultar colección completa con GET',
      language: 'http',
      lines: [
        {
          code: 'GET /api/productos',
          explanation: 'Solicita el catálogo completo sin enviar cuerpo JSON.',
        },
        {
          code: '200 OK',
          explanation: 'Confirma que la lectura fue exitosa.',
        },
        {
          code: '{ "total": 4, "items": [ ... ] }',
          explanation: 'Devuelve el conteo total y el arreglo de productos.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'El mesero pide ver todos los productos disponibles.',
        output: 'Solo lectura (sin cambios)',
      },
      {
        lineIndex: 1,
        explanation: 'La cocina responde 200 OK.',
        output: 'Estado: 200 OK',
      },
      {
        lineIndex: 2,
        explanation: 'Recibes 4 fichas dentro del arreglo `items`.',
        output: 'total: 4',
      },
    ],
    erroresComunes: [
      'Intentar enviar un cuerpo JSON con `GET`: para crear datos se usa `POST`, no `GET`.',
      'Usar `GET` para borrar datos: cualquier lectura debe dejar el servidor intacto.',
    ],
    terminosGlosario: [
      {
        term: 'GET',
        simpleDefinition:
          'Verbo HTTP de solo lectura usado para consultar datos sin modificar nada en el servidor.',
        example: 'GET /api/productos',
      },
    ],
    resumen: {
      learnedPoints: [
        '`GET` sirve únicamente para leer datos sin alterar el servidor.',
        'Puedes repetir una petición `GET` varias veces con seguridad.',
        '`GET` no lleva cuerpo JSON; la información de consulta va en la URL.',
      ],
      nextLessonTeaser:
        'En la próxima lección filtrarás resultados de `GET` usando parámetros de consulta (`?`).',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u1-l4-e1',
        type: 'multiple_choice',
        prompt: '¿Qué garantiza el verbo `GET` en una API REST bien diseñada?',
        options: [
          { id: 'a', label: 'Que solo consulta datos y no crea, modifica ni borra nada en el servidor', explanation: 'Correcto: GET es de solo lectura.' },
          { id: 'b', label: 'Que borra la tabla después de leerla', explanation: 'GET nunca debe borrar datos.' },
          { id: 'c', label: 'Que exige siempre un cuerpo JSON gigante', explanation: 'GET no lleva cuerpo JSON.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de leer la carta del restaurante.',
          'Leer no cambia lo que hay en la cocina.',
          'La opción A es correcta.',
        ],
        feedbackCorrect: '¡Exacto! GET es lectura segura y repetible.',
        feedbackWrong:
          'GET es un verbo de solo lectura: nunca crea, edita ni borra datos.',
        xp: 10,
      },
      {
        id: 'api-u1-l4-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Usa el cliente visual para listar todos los productos de la bodega con `GET /api/productos`.',
        initialMethod: 'POST',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos',
        expectedStatus: 200,
        expectedJsonIncludes: ['Pan francés', 'Leche evaporada'],
        hints: [
          'Cambia el método de POST a GET.',
          'Mantén la ruta `/api/productos`.',
          'Pulsa Enviar y luego Comprobar.',
        ],
        feedbackCorrect: '¡Perfecto! Recibiste los 4 productos con 200 OK.',
        feedbackWrong:
          'Cambia el método a GET en `/api/productos` y pulsa Enviar.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos',
        },
      },
      {
        id: 'api-u1-l4-e3',
        type: 'http_request',
        language: 'http',
        prompt: 'Ahora consulta únicamente el producto #4 (Jugo de papaya) usando `GET /api/productos/4`.',
        initialMethod: 'GET',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos/4',
        expectedStatus: 200,
        expectedJsonIncludes: ['Jugo de papaya'],
        hints: [
          'Deja el método en GET.',
          'Añade `/4` al final de `/api/productos`.',
          'Pulsa Enviar y luego Comprobar.',
        ],
        feedbackCorrect: '¡Exacto! La cocina devolvió solo el Jugo de papaya.',
        feedbackWrong:
          'Envía GET a `/api/productos/4` para consultar el producto #4.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos/4',
        },
      },
      {
        id: 'api-u1-l4-e4',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa las dos reglas clave del verbo GET:',
        codeTemplate: 'GET sirve solo para ___ datos y no lleva ___ JSON.',
        options: ['leer', 'cuerpo', 'borrar'],
        answer: ['leer', 'cuerpo'],
        hints: [
          'Es solo lectura.',
          'No envía `body` (cuerpo).',
          'Primero `leer`, luego `cuerpo`.',
        ],
        feedbackCorrect: '¡Muy bien! Dos reglas claras y memorables.',
        feedbackWrong:
          'GET sirve para leer datos y no lleva cuerpo JSON.',
        xp: 10,
      },
      {
        id: 'api-u1-l4-e5',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que muestra un mal uso del verbo GET:',
        lines: [
          '1. GET /api/estado -> consultar si el servidor está activo.',
          '2. GET /api/productos -> listar el catálogo actual.',
          '3. GET /api/productos/2 -> borrar el producto #2 de la base de datos.',
          '4. GET /api/productos/3 -> leer el precio del Café pasado.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. DELETE /api/productos/2 -> borrar el producto #2 de la base de datos.',
        hints: [
          '¿Qué línea pretende borrar algo usando GET?',
          'Revisa la línea 3.',
          'Para borrar existe el verbo DELETE, jamás GET.',
        ],
        feedbackCorrect: '¡Atrapado! Nunca borres datos con GET.',
        feedbackWrong:
          'En la línea 3 se usa GET para borrar; borrar siempre corresponde a DELETE.',
        xp: 15,
      },
      {
        id: 'api-u1-l4-e6',
        type: 'match_pairs',
        prompt: 'Une cada petición GET con el resultado esperado en nuestra bodega:',
        pairs: [
          { id: 'p1', left: 'GET /api/estado', right: 'Estado del servidor y contadores' },
          { id: 'p2', left: 'GET /api/productos', right: 'Objeto con total: 4 e items' },
          { id: 'p3', left: 'GET /api/productos/2', right: 'Ficha de Leche evaporada' },
        ],
        hints: [
          '`/api/estado` devuelve el estado general.',
          '`/api/productos/2` devuelve solo el #2.',
          'Relaciona las tres peticiones.',
        ],
        feedbackCorrect: '¡Excelente! Conoces cada respuesta de GET.',
        feedbackWrong:
          'Estado -> contadores, /productos -> 4 ítems, /productos/2 -> Leche evaporada.',
        xp: 15,
      },
      {
        id: 'api-u1-l4-e7',
        type: 'predict_output',
        language: 'http',
        prompt: 'Envías `GET /api/productos` tres veces seguidas sin hacer nada más. ¿Cuántos productos habrá en la bodega al final?',
        code: 'GET /api/productos (x3)',
        options: ['4 productos (igual que al inicio)', '12 productos (se triplican)', '0 productos (se vacían)'],
        correctOutput: '4 productos (igual que al inicio)',
        hints: [
          'GET solo lee, nunca duplica ni borra.',
          'Al inicio había 4 productos.',
          'Siguen siendo 4.',
        ],
        feedbackCorrect: '¡Exacto! Leer cien veces no cambia el almacén.',
        feedbackWrong:
          'Como GET es de solo lectura, siguen existiendo los mismos 4 productos.',
        xp: 10,
      },
      {
        id: 'api-u1-l4-e8',
        type: 'multiple_choice',
        prompt: 'Envías `POST /api/estado` a una ruta que solo acepta `GET`. ¿Qué código HTTP devuelve el servidor?',
        options: [
          { id: 'a', label: '405 Method Not Allowed (método no permitido en esa ruta)', explanation: 'Correcto: indica que la ruta existe, pero no acepta ese verbo.' },
          { id: 'b', label: '201 Created', explanation: '/api/estado no crea recursos.' },
          { id: 'c', label: '204 No Content', explanation: 'No se eliminó nada.' },
        ],
        correctOptionId: 'a',
        hints: [
          'La ruta existe, el problema es el verbo usado.',
          'El código para método no permitido es 405.',
          'La opción A es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para filtros con `?`.',
        feedbackWrong:
          'Cuando una ruta existe pero no acepta ese verbo, responde `405 Method Not Allowed`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5: Parámetros de ruta y filtros (?categoria=bebidas)
  // =========================================================================
  {
    id: 'api-u1-l5',
    courseId: 'apis-rest',
    unitId: 'api-u1',
    order: 5,
    title: 'Parámetros de ruta y filtros (?clave=valor)',
    subtitle: 'Afina tus consultas GET usando filtros en la URL para traer solo lo que necesitas.',
    gancho:
      'Si tu tienda tiene 500 productos y solo quieres ver las bebidas, no bajas los 500 al celular. Le pides al mesero solo bebidas.',
    paraQue:
      'Esto sirve para filtrar, buscar y reducir datos descargados agregando parámetros de consulta tras `?`.',
    conceptAnalogy:
      'El signo `?` es una nota extra para el mesero: "Tráeme la sección productos, pero SOLO de categoría bebidas".',
    dondeDejaDeParecerse:
      'Ojo: el primer filtro empieza con `?`. Si agregas un segundo filtro, sepáralo con `&` (nunca dos `?`).',
    analogiaAlternativa:
      'Ruta `/api/productos/2` elige un plato exacto por ID. Filtro `?categoria=bebidas` recorta el menú por criterio.',
    contextoLocal: 'Filtrar solo las bebidas o buscar "pan" en la bodega',
    ejemploComentado: {
      title: 'Filtrar con ? y combinar con &',
      language: 'http',
      lines: [
        {
          code: 'GET /api/productos?categoria=bebidas',
          explanation: 'El signo `?` abre el filtro: devuelve solo Café y Jugo (2 ítems).',
        },
        {
          code: 'GET /api/productos?q=pan',
          explanation: 'Busca productos cuyo nombre contenga "pan".',
        },
        {
          code: 'GET /api/productos?categoria=bebidas&q=cafe',
          explanation: 'Combina dos filtros usando `&` entre ellos.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Filtra por categoría bebidas y reduce de 4 productos a 2.',
        output: 'total: 2 (Café, Jugo)',
      },
      {
        lineIndex: 1,
        explanation: 'Busca texto "pan" en los nombres.',
        output: 'total: 1 (Pan francés)',
      },
      {
        lineIndex: 2,
        explanation: 'Aplica ambos filtros unidos por `&`.',
        output: 'Filtros combinados ✓',
      },
    ],
    erroresComunes: [
      'Escribir dos signos `?` seguidos (`/api/productos?categoria=bebidas?q=jugo`) en vez de `&`.',
      'Confundir parámetro de ruta (`/productos/1`) con filtro de consulta (`/productos?categoria=bebidas`).',
    ],
    terminosGlosario: [
      {
        term: 'parámetro',
        simpleDefinition:
          'Dato variable que envías en la ruta (`/productos/2`) o tras `?` (`?categoria=bebidas`) para precisar una petición.',
        example: '/api/productos/2 o ?categoria=bebidas',
      },
      {
        term: 'query params',
        simpleDefinition:
          'Pares clave=valor al final de una URL después de `?` para filtrar, buscar o paginar resultados.',
        example: '/api/productos?categoria=bebidas&q=jugo',
      },
    ],
    resumen: {
      learnedPoints: [
        'Los filtros (`query params`) comienzan después de `?` como `clave=valor`.',
        'Si combinas varios filtros, sepáralos con `&` (solo hay un `?` en la URL).',
        'Filtrar en el servidor evita descargar datos innecesarios al celular.',
      ],
      nextLessonTeaser:
        'Llegó el mini proyecto de la Unidad 1: consulta y filtra el catálogo real de la bodega.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'api-u1-l5-e1',
        type: 'multiple_choice',
        prompt: '¿Qué símbolo inicia los filtros (`query params`) al final de una ruta HTTP?',
        options: [
          { id: 'a', label: 'El signo de interrogación `?`', explanation: 'Correcto: `/api/productos?categoria=bebidas`.' },
          { id: 'b', label: 'El signo de exclamación `!`', explanation: '`!` no inicia filtros en URLs.' },
          { id: 'c', label: 'La coma `,`', explanation: 'Las comas no separan la ruta de los filtros.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Mira el ejemplo `/api/productos?categoria=bebidas`.',
          'Es el signo que abre una pregunta.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! `?` abre los filtros en cualquier URL.',
        feedbackWrong:
          'Los filtros en la URL siempre empiezan después del signo `?`.',
        xp: 10,
      },
      {
        id: 'api-u1-l5-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Filtra solo las bebidas de la bodega enviando `GET /api/productos?categoria=bebidas`.',
        initialMethod: 'GET',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos?categoria=bebidas',
        expectedStatus: 200,
        expectedJsonIncludes: ['Café pasado', 'Jugo de papaya'],
        hints: [
          'Deja el método en GET.',
          'Agrega `?categoria=bebidas` al final de `/api/productos`.',
          'Pulsa Enviar, comprueba que llegan 2 bebidas y pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Genial! Solo bajaron las 2 bebidas.',
        feedbackWrong:
          'Envía `GET /api/productos?categoria=bebidas` para filtrar las bebidas.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos?categoria=bebidas',
        },
      },
      {
        id: 'api-u1-l5-e3',
        type: 'http_request',
        language: 'http',
        prompt: 'Busca productos que contengan `"pan"` usando el filtro `q`: envía `GET /api/productos?q=pan`.',
        initialMethod: 'GET',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos?q=pan',
        expectedStatus: 200,
        expectedJsonIncludes: ['Pan francés'],
        hints: [
          'Usa el filtro `?q=pan` al final de `/api/productos`.',
          'Pulsa Enviar para ver que `total` es 1.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Búsqueda precisa! Solo devolvió Pan francés.',
        feedbackWrong:
          'Escribe `/api/productos?q=pan` con método GET y pulsa Enviar.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos?q=pan',
        },
      },
      {
        id: 'api-u1-l5-e4',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa los dos símbolos para combinar categoría y búsqueda en una sola URL:',
        codeTemplate: '/api/productos___categoria=bebidas___q=jugo',
        options: ['?', '&', '/'],
        answer: ['?', '&'],
        hints: [
          'El primer filtro siempre lleva `?`.',
          'El segundo filtro se une con `&`.',
          'Primero `?`, luego `&`.',
        ],
        feedbackCorrect: '¡Impecable! Un solo `?` y `&` para unir filtros.',
        feedbackWrong:
          'Usa `?` antes del primer filtro y `&` antes del segundo.',
        xp: 10,
      },
      {
        id: 'api-u1-l5-e5',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la URL que tiene un error de formato al combinar dos filtros:',
        lines: [
          '1. GET /api/productos?categoria=bebidas',
          '2. GET /api/productos?q=leche',
          '3. GET /api/productos?categoria=bebidas?q=jugo',
          '4. GET /api/productos?categoria=lacteos&q=leche',
        ],
        bugLineIndex: 2,
        fixedLine: '3. GET /api/productos?categoria=bebidas&q=jugo',
        hints: [
          'Cuenta cuántos signos `?` tiene cada línea.',
          'Revisa la línea 3.',
          'El segundo `?` debe ser `&`.',
        ],
        feedbackCorrect: '¡Atrapado! Solo puede haber un `?` en la URL.',
        feedbackWrong:
          'En la línea 3 hay dos `?`; el segundo filtro debe unirse con `&`.',
        xp: 15,
      },
      {
        id: 'api-u1-l5-e6',
        type: 'match_pairs',
        prompt: 'Une cada tipo de dato en la URL con su ejemplo:',
        pairs: [
          { id: 'p1', left: 'Parámetro de ruta (ID único)', right: '/api/productos/2' },
          { id: 'p2', left: 'Un filtro de consulta', right: '/api/productos?categoria=bebidas' },
          { id: 'p3', left: 'Dos filtros combinados', right: '/api/productos?categoria=bebidas&q=jugo' },
        ],
        hints: [
          'El ID único va después de `/`.',
          'Dos filtros llevan `?` y `&`.',
          'Relaciona los tres.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya distingues ruta y filtros sin dudar.',
        feedbackWrong:
          '`/2` es parámetro de ruta, `?categoria=...` es un filtro y `?a=1&b=2` son dos filtros.',
        xp: 15,
      },
      {
        id: 'api-u1-l5-e7',
        type: 'predict_output',
        language: 'http',
        prompt: 'Envías `GET /api/productos?categoria=bebidas&q=jugo`. ¿Cuántos ítems devuelve nuestra bodega?',
        code: 'GET /api/productos?categoria=bebidas&q=jugo',
        options: ['1 (solo Jugo de papaya)', '4 (todo el catálogo)', 'Error 404'],
        correctOutput: '1 (solo Jugo de papaya)',
        hints: [
          'Entre las bebidas están Café pasado y Jugo de papaya.',
          'Solo Jugo de papaya contiene "jugo".',
          'Devuelve 1 ítem.',
        ],
        feedbackCorrect: '¡Exacto! Un solo ítem: Jugo de papaya.',
        feedbackWrong:
          'Al filtrar por bebidas y buscar "jugo", coincide únicamente Jugo de papaya (1 ítem).',
        xp: 10,
      },
      {
        id: 'api-u1-l5-e8',
        type: 'multiple_choice',
        prompt: '¿Qué ventaja concreta tiene filtrar con `?categoria=bebidas` en el servidor en vez de pedir todos los productos?',
        options: [
          { id: 'a', label: 'El servidor envía solo los datos necesarios y ahorra megas y tiempo en el celular', explanation: 'Correcto: menos tráfico y respuesta más rápida.' },
          { id: 'b', label: 'Borra los productos de otras categorías', explanation: 'GET nunca borra nada.' },
          { id: 'c', label: 'Cambia el precio de las bebidas', explanation: 'Filtrar no modifica precios.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en descargar 2 productos vs 500 productos con datos móviles.',
          'Filtrar en la cocina ahorra trabajo y megas.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Listo para el mini proyecto de la Unidad 1!',
        feedbackWrong:
          'Filtrar en el servidor envía solo lo necesario, ahorrando datos y tiempo.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U1): Consulta el catálogo de tu bodega
  // =========================================================================
  {
    id: 'api-u1-l6',
    courseId: 'apis-rest',
    unitId: 'api-u1',
    order: 6,
    title: 'Mini proyecto: consulta tu bodega por API',
    subtitle: 'Integra estado, rutas en plural, IDs y filtros GET contra el servidor local de la bodega.',
    gancho:
      'Un vecino te pregunta desde su celular si hay lácteos y cuánto cuesta la leche. Vas a consultarlo todo por API.',
    paraQue:
      'Esto sirve para practicar el flujo completo de consulta REST antes de aprender a crear y editar datos.',
    conceptAnalogy:
      'En cuatro pedidos al mesero ves si la cocina abrió. Luego miras el menú, filtras lácteos y lees la ficha.',
    dondeDejaDeParecerse:
      'Ojo: todas las peticiones de esta unidad son `GET` (solo lectura). Todavía no modificamos ningún dato en la cocina.',
    analogiaAlternativa:
      'Estado -> Catálogo -> Filtro -> Ficha por ID: el recorrido diario de cualquier app de tienda.',
    contextoLocal: 'Responder una consulta de precios de la bodega usando peticiones GET reales',
    ejemploComentado: {
      title: 'Secuencia completa de consulta GET',
      language: 'http',
      lines: [
        {
          code: 'GET /api/estado',
          explanation: 'Paso 1: verifica que la API esté activa (200 OK).',
        },
        {
          code: 'GET /api/productos?categoria=lacteos',
          explanation: 'Paso 2: filtra solo la categoría lácteos.',
        },
        {
          code: 'GET /api/productos/2',
          explanation: 'Paso 3: abre la ficha individual de Leche evaporada.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Confirma disponibilidad del servicio.',
        output: 'estado: activo (200 OK)',
      },
      {
        lineIndex: 1,
        explanation: 'Filtra solo lácteos.',
        output: 'total: 1 (Leche evaporada)',
      },
      {
        lineIndex: 2,
        explanation: 'Lee el precio exacto del producto #2.',
        output: 'precio: 5.5 soles',
      },
    ],
    erroresComunes: [
      'Olvidar que los filtros llevan `?` y no `/` (`/api/productos?categoria=lacteos`).',
      'Confundir el código `200 OK` (encontrado) con `404 Not Found` (no existe).',
    ],
    terminosGlosario: [
      {
        term: 'solo lectura',
        simpleDefinition:
          'Operaciones como GET que consultan información sin alterar los registros guardados.',
        example: 'GET /api/productos?categoria=lacteos',
      },
    ],
    resumen: {
      learnedPoints: [
        'Verificaste salud del servidor, filtraste por categoría y consultaste fichas por ID.',
        'Leíste respuestas JSON reales y códigos `200` y `404` desde el servidor local.',
        'Ya dominas la lectura REST y estás listo para crear, editar y borrar en la Unidad 2.',
      ],
      nextLessonTeaser:
        '¡Unidad 1 lista! En la Unidad 2 enviarás datos nuevos con POST, PUT, PATCH y DELETE.',
    },
    estimatedMinutes: 6,
    xpReward: 45,
    isMiniProject: true,
    exercises: [
      {
        id: 'api-u1-l6-e1',
        type: 'http_request',
        language: 'http',
        prompt: 'Paso 1: comprueba que el servidor de la bodega está activo enviando `GET /api/estado`.',
        initialMethod: 'GET',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/estado',
        expectedStatus: 200,
        expectedJsonIncludes: ['activo'],
        hints: [
          'Cambia la ruta a `/api/estado`.',
          'Mantén el método en GET.',
          'Pulsa Enviar y luego Comprobar.',
        ],
        feedbackCorrect: '¡Paso 1 listo! La cocina está abierta y activa.',
        feedbackWrong:
          'Envía `GET /api/estado` para comprobar que el servidor está activo.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/estado',
        },
      },
      {
        id: 'api-u1-l6-e2',
        type: 'http_request',
        language: 'http',
        prompt: 'Paso 2: filtra solo la categoría `lacteos` enviando `GET /api/productos?categoria=lacteos`.',
        initialMethod: 'GET',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos?categoria=lacteos',
        expectedStatus: 200,
        expectedJsonIncludes: ['Leche evaporada'],
        hints: [
          'Agrega `?categoria=lacteos` al final de `/api/productos`.',
          'Pulsa Enviar y observa el resultado.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Paso 2 listo! Encontraste Leche evaporada (id 2).',
        feedbackWrong:
          'Envía `GET /api/productos?categoria=lacteos` para filtrar los lácteos.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos?categoria=lacteos',
        },
      },
      {
        id: 'api-u1-l6-e3',
        type: 'http_request',
        language: 'http',
        prompt: 'Paso 3: consulta la ficha directa del producto #2 enviando `GET /api/productos/2`.',
        initialMethod: 'GET',
        initialPath: '/api/productos',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos/2',
        expectedStatus: 200,
        expectedJsonIncludes: ['Leche evaporada', '5.5'],
        hints: [
          'Escribe `/api/productos/2` en la ruta.',
          'Mantén GET y pulsa Enviar.',
          'Pulsa Comprobar.',
        ],
        feedbackCorrect: '¡Paso 3 listo! Precio confirmado: S/ 5.50.',
        feedbackWrong:
          'Envía `GET /api/productos/2` para leer la ficha de Leche evaporada.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos/2',
        },
      },
      {
        id: 'api-u1-l6-e4',
        type: 'http_request',
        language: 'http',
        prompt: 'Paso 4: combina dos filtros para buscar `"jugo"` dentro de `bebidas`: `GET /api/productos?categoria=bebidas&q=jugo`.',
        initialMethod: 'GET',
        initialPath: '/api/productos?categoria=bebidas',
        initialHeaders: {},
        expectedMethod: 'GET',
        expectedPath: '/api/productos?categoria=bebidas&q=jugo',
        expectedStatus: 200,
        expectedJsonIncludes: ['Jugo de papaya'],
        hints: [
          'Recuerda unir el segundo filtro con `&`, nunca con otro `?`.',
          'Agrega `&q=jugo` al final de la ruta.',
          'Pulsa Enviar y luego Comprobar.',
        ],
        feedbackCorrect: '¡Paso 4 listo! Filtros combinados a la perfección.',
        feedbackWrong:
          'Envía `GET /api/productos?categoria=bebidas&q=jugo`.',
        xp: 15,
        solutionRequest: {
          method: 'GET',
          path: '/api/productos?categoria=bebidas&q=jugo',
        },
      },
      {
        id: 'api-u1-l6-e5',
        type: 'match_pairs',
        prompt: 'Paso 5: une cada pieza de la Unidad 1 con su papel real:',
        pairs: [
          { id: 'p1', left: 'GET', right: 'Verbo de solo lectura' },
          { id: 'p2', left: 'JSON', right: 'Comanda ordenada en clave y valor' },
          { id: 'p3', left: '?categoria=lacteos', right: 'Filtro de consulta en la URL' },
          { id: 'p4', left: '404 Not Found', right: 'El recurso pedido no existe' },
        ],
        hints: [
          'JSON = comanda; `?` = filtro.',
          '404 = no existe.',
          'Relaciona los cuatro.',
        ],
        feedbackCorrect: '¡Mapa completo de la Unidad 1!',
        feedbackWrong:
          'GET = solo lectura, JSON = comanda, ?categoria = filtro, 404 = no existe.',
        xp: 15,
      },
      {
        id: 'api-u1-l6-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Paso 6: toca la petición de consulta que fallará por error de formato en la URL:',
        lines: [
          '1. GET /api/estado',
          '2. GET /api/productos/1',
          '3. GET /api/productos?categoria=bebidas?q=cafe',
          '4. GET /api/productos?q=pan',
        ],
        bugLineIndex: 2,
        fixedLine: '3. GET /api/productos?categoria=bebidas&q=cafe',
        hints: [
          'Mira los signos `?` repetidos.',
          'Revisa la línea 3.',
          'El segundo `?` debe ser `&`.',
        ],
        feedbackCorrect: '¡Atrapado! Un solo `?` y `&` para combinar.',
        feedbackWrong:
          'En la línea 3 se repitió `?`; debe separarse con `&`.',
        xp: 15,
      },
      {
        id: 'api-u1-l6-e7',
        type: 'reorder',
        language: 'http',
        prompt: 'Paso 7: ordena el flujo lógico de consulta de un cliente de bodega:',
        items: [
          '3. Leer la ficha individual con GET /api/productos/2',
          '1. Verificar servicio activo con GET /api/estado',
          '2. Filtrar lácteos con GET /api/productos?categoria=lacteos',
        ],
        correctOrder: [
          '1. Verificar servicio activo con GET /api/estado',
          '2. Filtrar lácteos con GET /api/productos?categoria=lacteos',
          '3. Leer la ficha individual con GET /api/productos/2',
        ],
        hints: [
          'Primero verificas estado.',
          'Luego filtras la categoría.',
          'Al final lees la ficha por ID.',
        ],
        feedbackCorrect: '¡Flujo ordenado y profesional!',
        feedbackWrong:
          'El orden es: estado -> filtrar categoría -> leer ficha individual.',
        xp: 10,
      },
      {
        id: 'api-u1-l6-e8',
        type: 'multiple_choice',
        prompt: 'Cierre de proyecto: tras hacer las 4 consultas `GET` de este proyecto, ¿cambió algún dato guardado en la bodega?',
        options: [
          { id: 'a', label: 'No, porque GET es de solo lectura y deja intactos los 4 productos', explanation: 'Correcto: GET nunca altera el estado del servidor.' },
          { id: 'b', label: 'Sí, se borraron los productos que no eran lácteos', explanation: 'Filtrar con GET no borra nada.' },
          { id: 'c', label: 'Sí, se duplicó Leche evaporada', explanation: 'Consultar por ID no duplica registros.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el principio de solo lectura de GET.',
          'Los 4 productos siguen intactos.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Unidad 1 completada! Dominas consultas REST con GET.',
        feedbackWrong:
          'GET es de solo lectura: los 4 productos siguen exactamente iguales en la cocina.',
        xp: 15,
      },
    ],
  },
];
