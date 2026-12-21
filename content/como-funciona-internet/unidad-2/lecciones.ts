import type { Lesson } from '@/features/exercises/schema';

export const INTERNET_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U2): Qué es una URL y sus partes
  // =========================================================================
  {
    id: 'net-u2-l1',
    courseId: 'como-funciona-internet',
    unitId: 'net-u2',
    order: 1,
    title: 'Leer una URL sin confundirse',
    subtitle: 'Aprende a reconocer el protocolo, el dominio y la ruta dentro de un enlace.',
    gancho:
      'Te mandan un enlace largo por WhatsApp. Antes de tocarlo, quieres saber a qué sitio real te lleva.',
    paraQue:
      'Esto sirve para leer cualquier dirección web con seguridad y detectar enlaces falsos a simple vista.',
    conceptAnalogy:
      'Una URL es la dirección completa de un edificio. Indica cómo llegar, el nombre del edificio y el número de oficina.',
    dondeDejaDeParecerse:
      'Ojo: en un enlace largo, las palabras engañosas suelen ir al final. El dueño real del sitio siempre está justo antes de la primera barra.',
    analogiaAlternativa:
      'Es como una etiqueta de encomienda: indica el tipo de envío, la ciudad y la puerta exacta.',
    contextoLocal: 'Revisar un enlace que llega por WhatsApp antes de abrirlo',
    ejemploComentado: {
      title: 'Las 3 partes clave de una URL',
      language: 'http',
      lines: [
        {
          code: 'https://',
          explanation: 'Protocolo: indica que la conexión viajará protegida con candado.',
        },
        {
          code: 'bodega-don-pepe.pe',
          explanation: 'Dominio: el nombre del dueño real del sitio.',
        },
        {
          code: '/ofertas/panes',
          explanation: 'Ruta: la sección exacta dentro de ese sitio web.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Primero miras "https://" para confirmar que la conexión es segura.',
        output: 'Protocolo seguro',
      },
      {
        lineIndex: 1,
        explanation: 'Luego lees el dominio antes de la primera barra "/": es el sitio real.',
        output: 'Sitio: bodega-don-pepe.pe',
      },
      {
        lineIndex: 2,
        explanation: 'Al final ves la ruta: te lleva directo al pasillo de ofertas de panes.',
        output: 'Sección: /ofertas/panes',
      },
    ],
    erroresComunes: [
      'Confiar en el final de la URL: en "sitio-falso.com/banco", el dueño real es "sitio-falso.com", no el banco.',
      'Confundir las barras: las URLs siempre usan barra normal "/" y nunca espacios.',
    ],
    terminosGlosario: [
      {
        term: 'URL',
        simpleDefinition:
          'Dirección completa de una página o archivo específico dentro de internet.',
        example: 'https://bodega-don-pepe.pe/ofertas/panes',
      },
    ],
    resumen: {
      learnedPoints: [
        'Una URL tiene protocolo (https://), dominio y ruta (/sección).',
        'El dominio real siempre aparece justo antes de la primera barra simple.',
        'Leer bien la URL te protege de enlaces falsos en mensajes.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás el idioma con el que tu navegador pide y envía datos: HTTP.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'net-u2-l1-e1',
        type: 'multiple_choice',
        prompt: 'En "https://bodega-don-pepe.pe/ofertas/panes", ¿cuál es el dominio (el sitio real)?',
        options: [
          { id: 'a', label: 'bodega-don-pepe.pe', explanation: 'Correcto: va justo después de https:// y antes de la barra /.' },
          { id: 'b', label: '/ofertas/panes', explanation: 'Esa es la ruta interna, no el nombre del sitio.' },
          { id: 'c', label: 'https://', explanation: 'Eso indica el protocolo seguro, no el sitio.' },
        ],
        correctOptionId: 'a',
        hints: [
          'El dominio es el nombre del edificio.',
          'Está justo después de https:// y antes de /ofertas.',
          'La respuesta es bodega-don-pepe.pe.',
        ],
        feedbackCorrect: '¡Exacto! Siempre mira esa parte primero para saber dónde entras.',
        feedbackWrong:
          'El dominio siempre está entre "https://" y la primera barra "/": bodega-don-pepe.pe.',
        xp: 10,
      },
      {
        id: 'net-u2-l1-e2',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Arma una URL válida para entrar a la sección "/precios" de la bodega:',
        codeTemplate: '___bodega-don-pepe.pe___',
        options: ['https://', '/precios', 'precio '],
        answer: ['https://', '/precios'],
        hints: [
          'Primero va el protocolo seguro con dos barras.',
          'Al final va la ruta empezando con "/".',
          'Primero https:// y luego /precios.',
        ],
        feedbackCorrect: '¡Muy bien! Quedó https://bodega-don-pepe.pe/precios.',
        feedbackWrong:
          'Una URL empieza por https://, sigue con el dominio y termina en la ruta /precios.',
        xp: 10,
      },
      {
        id: 'net-u2-l1-e3',
        type: 'match_pairs',
        prompt: 'Une cada trozo de la URL con su nombre:',
        pairs: [
          { id: 'p1', left: 'https://', right: 'Protocolo seguro' },
          { id: 'p2', left: 'recetas-casa.org', right: 'Dominio del sitio' },
          { id: 'p3', left: '/sopas/aguadito', right: 'Ruta o sección interna' },
        ],
        hints: [
          'https:// indica cómo viaja la conexión.',
          '/sopas/aguadito es la oficina dentro del edificio.',
          'https:// = protocolo, recetas-casa.org = dominio, /sopas/aguadito = ruta.',
        ],
        feedbackCorrect: '¡Perfecto! Ya desarmas cualquier URL en segundos.',
        feedbackWrong:
          'Recuerda: https:// es protocolo, recetas-casa.org es dominio y /sopas/aguadito es la ruta.',
        xp: 15,
      },
      {
        id: 'net-u2-l1-e4',
        type: 'multiple_choice',
        prompt: 'Te llega este enlace por WhatsApp: "https://premio-falso.xyz/mi-banco/entrar". ¿A qué sitio real te lleva?',
        options: [
          { id: 'a', label: 'A premio-falso.xyz', explanation: 'Correcto: lo que está antes de la primera barra es el dueño real.' },
          { id: 'b', label: 'A mi-banco', explanation: 'Cuidado: "/mi-banco" está después de la barra, es solo una carpeta inventada.' },
          { id: 'c', label: 'A entrar', explanation: 'Esa es la última parte de la ruta, no el sitio.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda "Dónde deja de parecerse": las palabras engañosas van después de la barra.',
          'Busca qué hay justo entre https:// y la primera barra "/".',
          'El dueño real es premio-falso.xyz.',
        ],
        feedbackCorrect: '¡Excelente reflejo! Ese truco te salva de caer en enlaces engañosos.',
        feedbackWrong:
          'No te dejes engañar por "/mi-banco": el dominio real siempre está antes de la barra (premio-falso.xyz).',
        xp: 15,
      },
      {
        id: 'net-u2-l1-e5',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena las partes para formar una URL correcta:',
        items: ['/bebidas', 'bodega-don-pepe.pe', 'https://'],
        correctOrder: ['https://', 'bodega-don-pepe.pe', '/bebidas'],
        hints: [
          'Toda URL comienza con el protocolo.',
          'En medio va el dominio.',
          'Al final va la ruta con "/".',
        ],
        feedbackCorrect: '¡Genial! https://bodega-don-pepe.pe/bebidas.',
        feedbackWrong:
          'El orden fijo siempre es: protocolo (https://), dominio y ruta (/bebidas).',
        xp: 10,
      },
      {
        id: 'net-u2-l1-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que tiene una URL mal escrita:',
        lines: [
          '1. https://bodega-don-pepe.pe/panes',
          '2. https://buses-lima.pe/rutas/norte',
          '3. https://recetas-casa.org/mis recetas',
          '4. https://farmacia-barrio.pe/horarios',
        ],
        bugLineIndex: 2,
        fixedLine: '3. https://recetas-casa.org/mis-recetas',
        hints: [
          'Recuerda los errores comunes: las URLs no llevan espacios.',
          'Mira con atención la ruta de la línea 3.',
          '"/mis recetas" tiene un espacio en blanco.',
        ],
        feedbackCorrect: '¡Buen ojo! En las URLs se usa guion "-" en vez de espacio.',
        feedbackWrong:
          'La línea 3 tiene un espacio en "/mis recetas". Las URLs usan guiones como "/mis-recetas".',
        xp: 15,
      },
      {
        id: 'net-u2-l1-e7',
        type: 'predict_output',
        language: 'http',
        prompt: 'Cambias "/panes" por "/lacteos" al final de "https://bodega-don-pepe.pe/panes". ¿Qué pasa?',
        code: 'https://bodega-don-pepe.pe/lacteos',
        options: [
          'Sigues en la misma tienda, pero entras a la sección de lácteos',
          'Te cambia a otro sitio web de otro país',
          'Se desconecta tu Wi-Fi',
        ],
        correctOutput: 'Sigues en la misma tienda, pero entras a la sección de lácteos',
        hints: [
          'El dominio no cambió: sigue siendo bodega-don-pepe.pe.',
          'Solo cambiaste la oficina o pasillo dentro del mismo edificio.',
          'Entras a la sección de lácteos de la misma tienda.',
        ],
        feedbackCorrect: '¡Exacto! Cambiar la ruta solo te mueve dentro del mismo sitio.',
        feedbackWrong:
          'Como el dominio es el mismo, sigues en la misma bodega pero en la sección de lácteos.',
        xp: 10,
      },
      {
        id: 'net-u2-l1-e8',
        type: 'multiple_choice',
        prompt: '¿Qué parte de la URL "https://salud.pe/citas/pediatria" indica la sección exacta?',
        options: [
          { id: 'a', label: '/citas/pediatria', explanation: 'Correcto: es la ruta dentro del sitio salud.pe.' },
          { id: 'b', label: 'https://', explanation: 'Eso es el protocolo.' },
          { id: 'c', label: 'salud.pe', explanation: 'Eso es el dominio del sitio.' },
        ],
        correctOptionId: 'a',
        hints: [
          'La sección exacta va después del dominio.',
          'Empieza con una barra "/".',
          'Es /citas/pediatria.',
        ],
        feedbackCorrect: '¡Dominado! Leer URLs ya es pan comido para ti.',
        feedbackWrong:
          'La ruta o sección interna siempre aparece después del dominio: /citas/pediatria.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U2): HTTP (el idioma común de pedidos y respuestas)
  // =========================================================================
  {
    id: 'net-u2-l2',
    courseId: 'como-funciona-internet',
    unitId: 'net-u2',
    order: 2,
    title: 'HTTP: el idioma de la web',
    subtitle: 'Entiende cómo tu navegador pide ver una página o enviar un formulario.',
    gancho:
      'En un restaurante, todos usan palabras claras: "Quiero ver la carta" o "Anote este pedido".',
    paraQue:
      'Esto sirve para entender las reglas con las que tu navegador y un servidor se ponen de acuerdo.',
    conceptAnalogy:
      'HTTP es el idioma común entre cliente y servidor. Usa verbos simples: GET para pedir ver algo y POST para enviar datos nuevos.',
    dondeDejaDeParecerse:
      'Ojo: HTTP no recuerda conversaciones anteriores por sí solo. Cada pedido debe llevar toda la información necesaria.',
    analogiaAlternativa:
      'Es como las ventanillas de una oficina: una ventanilla es para consultar (GET) y otra para entregar un formulario (POST).',
    contextoLocal: 'Consultar la carta de un menú (GET) o enviar un pedido de delivery (POST)',
    ejemploComentado: {
      title: 'Dos pedidos HTTP reales',
      language: 'http',
      lines: [
        {
          code: 'GET /menu',
          explanation: 'El navegador solo pide ver el menú. No cambia nada en el servidor.',
        },
        {
          code: 'POST /pedidos  {"producto": "pan", "cantidad": 3}',
          explanation: 'El navegador envía datos nuevos para registrar un pedido.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Con GET, tu navegador solo solicita leer la lista del menú.',
        output: 'Servidor devuelve: Pan, Leche, Café',
      },
      {
        lineIndex: 1,
        explanation: 'Con POST, tu navegador envía un formulario con tu pedido nuevo.',
        output: 'Servidor guarda pedido #104',
      },
    ],
    erroresComunes: [
      'Confundir GET con POST: GET es para leer; POST es para enviar información nueva.',
      'Creer que HTTP es el nombre de un sitio web: HTTP es el idioma del intercambio.',
    ],
    terminosGlosario: [
      {
        term: 'HTTP',
        simpleDefinition:
          'Idioma o conjunto de reglas que usan los navegadores y servidores para pedirse páginas y datos.',
        example: 'GET /menu',
      },
    ],
    resumen: {
      learnedPoints: [
        'HTTP es el idioma común entre tu navegador y el servidor.',
        'GET sirve para pedir y leer información sin modificar nada.',
        'POST sirve para enviar datos nuevos, como un formulario o pedido.',
      ],
      nextLessonTeaser:
        '¿Y cómo te avisa el servidor si todo salió bien o falló? Lo verás con los códigos 200 y 404.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'net-u2-l2-e1',
        type: 'multiple_choice',
        prompt: 'Solo quieres ver el catálogo de precios de la bodega sin cambiar nada. ¿Qué verbo HTTP usa tu navegador?',
        options: [
          { id: 'a', label: 'GET', explanation: 'Correcto: GET pide y lee información.' },
          { id: 'b', label: 'POST', explanation: 'POST se usa para enviar datos nuevos, no solo para mirar.' },
          { id: 'c', label: 'DNS', explanation: 'DNS es la agenda de direcciones, no un verbo HTTP.' },
        ],
        correctOptionId: 'a',
        hints: [
          'En inglés, "get" significa obtener o traer.',
          'Solo estás consultando la carta del restaurante.',
          'El verbo correcto es GET.',
        ],
        feedbackCorrect: '¡Exacto! Cada vez que abres una página normal, tu navegador manda un GET.',
        feedbackWrong:
          'Para pedir y leer información sin modificar nada, HTTP usa siempre el verbo GET.',
        xp: 10,
      },
      {
        id: 'net-u2-l2-e2',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa el pedido para enviar un formulario nuevo de registro:',
        codeTemplate: '___ /registro  {"nombre": "Rosa"}',
        options: ['POST', 'GET', 'URL'],
        answer: 'POST',
        hints: [
          'Estás enviando información nueva para que el servidor la guarde.',
          'No es solo lectura (GET).',
          'Toca POST.',
        ],
        feedbackCorrect: '¡Muy bien! POST se usa al enviar formularios y pedidos nuevos.',
        feedbackWrong:
          'Cuando envías datos nuevos al servidor, el verbo HTTP adecuado es POST.',
        xp: 10,
      },
      {
        id: 'net-u2-l2-e3',
        type: 'match_pairs',
        prompt: 'Une cada acción cotidiana con su verbo HTTP:',
        pairs: [
          { id: 'p1', left: 'Ver horarios de buses', right: 'GET' },
          { id: 'p2', left: 'Enviar un comentario nuevo', right: 'POST' },
          { id: 'p3', left: 'Idioma que define ambos', right: 'HTTP' },
        ],
        hints: [
          'Consultar horarios es solo leer.',
          'Enviar un comentario crea algo nuevo.',
          'Ver = GET, Enviar = POST, Idioma = HTTP.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya hablas lo básico del idioma HTTP.',
        feedbackWrong:
          'Recuerda: consultar es GET, enviar datos nuevos es POST y el idioma común es HTTP.',
        xp: 15,
      },
      {
        id: 'net-u2-l2-e4',
        type: 'predict_output',
        language: 'http',
        prompt: 'Tu navegador envía "GET /ofertas". Según las reglas de HTTP, ¿qué hace el servidor?',
        code: 'GET /ofertas',
        options: [
          'Devolver la lista de ofertas sin borrar nada',
          'Borrar todas las ofertas de la tienda',
          'Apagar la cuenta del cliente',
        ],
        correctOutput: 'Devolver la lista de ofertas sin borrar nada',
        hints: [
          'GET es un verbo de solo lectura.',
          'Mirar la carta nunca borra platos de la cocina.',
          'Devuelve la lista de ofertas intacta.',
        ],
        feedbackCorrect: '¡Exacto! GET es seguro porque solo consulta.',
        feedbackWrong:
          'Un pedido GET solo lee y devuelve información; nunca debe borrar ni modificar datos.',
        xp: 10,
      },
      {
        id: 'net-u2-l2-e5',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que explica mal cómo funciona HTTP:',
        lines: [
          '1. HTTP es el idioma común entre navegador y servidor.',
          '2. GET se usa para pedir ver una página.',
          '3. POST se usa para enviar datos nuevos al servidor.',
          '4. HTTP recuerda automáticamente toda tu historia sin ayuda extra.',
        ],
        bugLineIndex: 3,
        fixedLine: '4. HTTP no tiene memoria propia: cada pedido debe llevar sus datos.',
        hints: [
          'Revisa el recuadro "Dónde deja de parecerse".',
          '¿HTTP recuerda conversaciones pasadas por sí solo?',
          'El error está en la línea 4.',
        ],
        feedbackCorrect: '¡Muy bien! Por eso más adelante verás para qué existen las cookies.',
        feedbackWrong:
          'La línea 4 es falsa: HTTP no guarda memoria de pedidos anteriores por sí solo.',
        xp: 15,
      },
      {
        id: 'net-u2-l2-e6',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena un intercambio HTTP al llenar un formulario de contacto:',
        items: [
          '3. El servidor confirma "Mensaje recibido"',
          '1. El cliente envía POST /contacto con tu texto',
          '2. El servidor guarda tu mensaje',
        ],
        correctOrder: [
          '1. El cliente envía POST /contacto con tu texto',
          '2. El servidor guarda tu mensaje',
          '3. El servidor confirma "Mensaje recibido"',
        ],
        hints: [
          'Primero el cliente envía el POST.',
          'Luego el servidor procesa y guarda.',
          'Al final el servidor responde con confirmación.',
        ],
        feedbackCorrect: '¡Perfecto! Así funciona cada botón de "Enviar" en internet.',
        feedbackWrong:
          'El orden es: el cliente manda POST, el servidor guarda y finalmente confirma.',
        xp: 15,
      },
      {
        id: 'net-u2-l2-e7',
        type: 'multiple_choice',
        prompt: 'Tocas "Pagar pedido" para enviar una orden nueva al servidor. ¿Qué verbo HTTP corresponde usar?',
        options: [
          { id: 'a', label: 'POST, porque envías un pedido nuevo al servidor', explanation: 'Correcto: estás creando un registro nuevo.' },
          { id: 'b', label: 'GET, porque solo estás mirando fotos', explanation: 'Confirmar un pago envía información nueva.' },
          { id: 'c', label: 'IP, porque es un número', explanation: 'La IP es la dirección, no el verbo HTTP.' },
        ],
        correctOptionId: 'a',
        hints: [
          '¿Estás solo mirando o estás enviando una orden nueva?',
          'Enviar información nueva usa POST.',
          'La respuesta es POST.',
        ],
        feedbackCorrect: '¡Muy bien! Crear un pedido siempre implica enviar datos con POST.',
        feedbackWrong:
          'Al confirmar un pedido envías datos nuevos al servidor, por eso se usa POST.',
        xp: 10,
      },
      {
        id: 'net-u2-l2-e8',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa el verbo para consultar la página de inicio:',
        codeTemplate: '___ /inicio',
        options: ['GET', 'POST', 'WIFI'],
        answer: 'GET',
        hints: [
          'Solo quieres abrir y leer la portada.',
          'El verbo de lectura es de tres letras.',
          'Toca GET.',
        ],
        feedbackCorrect: '¡Listo! Ya dominas GET y POST en HTTP.',
        feedbackWrong:
          'Para abrir y leer la página de inicio, el navegador envía GET /inicio.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U2): Códigos de estado (200, 404, 500)
  // =========================================================================
  {
    id: 'net-u2-l3',
    courseId: 'como-funciona-internet',
    unitId: 'net-u2',
    order: 3,
    title: 'Códigos 200, 404 y 500 sin misterio',
    subtitle: 'Aprende a leer los tres números que el servidor usa para avisar cómo fue tu pedido.',
    gancho:
      'Alguna vez abriste un enlace y viste "Error 404". Ese número no es un fallo de tu celular.',
    paraQue:
      'Esto sirve para saber al instante si el problema es un enlace roto o una falla del servidor.',
    conceptAnalogy:
      'Los códigos de estado son el semáforo del servidor. 200 es luz verde. 404 es "no existe". 500 es "falló mi cocina".',
    dondeDejaDeParecerse:
      'Ojo: un semáforo tiene tres colores. HTTP tiene más códigos, pero el primer número da la pista: 2 bien, 4 pedido, 5 servidor.',
    analogiaAlternativa:
      'Es como los sellos de una oficina: "Aprobado" (200), "Expediente no existe" (404) o "Sistema en reparación" (500).',
    contextoLocal: 'Entender por qué sale Error 404 al tocar un enlace viejo de una tienda',
    ejemploComentado: {
      title: 'Tres respuestas comunes del servidor',
      language: 'http',
      lines: [
        {
          code: '200 OK',
          explanation: 'Todo salió perfecto y el servidor te entregó la página.',
        },
        {
          code: '404 Not Found',
          explanation: 'La página que pediste no existe o el enlace está mal escrito.',
        },
        {
          code: '500 Internal Server Error',
          explanation: 'El servidor tuvo un problema interno; no fue tu culpa.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Pides /panes y existe: el servidor responde 200 OK con la página.',
        output: '200 OK -> Página cargada',
      },
      {
        lineIndex: 1,
        explanation: 'Pides /panes-gratis y no existe: el servidor avisa 404.',
        output: '404 -> No encontrado',
      },
      {
        lineIndex: 2,
        explanation: 'La base de datos del servidor falla: responde 500.',
        output: '500 -> Fallo interno del servidor',
      },
    ],
    erroresComunes: [
      'Culpar a tu celular ante un 404 o 500: esos códigos los envía el servidor, no tu equipo.',
      'Confundir 404 con falta de internet: si ves 404, sí tienes internet porque el servidor te contestó.',
    ],
    terminosGlosario: [
      {
        term: 'código de estado',
        simpleDefinition:
          'Número de tres cifras que el servidor devuelve para indicar si tu pedido salió bien o qué falló.',
        example: '200 (bien), 404 (no encontrado), 500 (error del servidor)',
      },
    ],
    resumen: {
      learnedPoints: [
        '200 significa que el pedido funcionó sin problemas.',
        '404 indica que la ruta pedida no existe en ese servidor.',
        '500 avisa que ocurrió un error interno en el servidor.',
      ],
      nextLessonTeaser:
        'En la próxima lección descubrirás por qué el candado de HTTPS protege tus contraseñas.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'net-u2-l3-e1',
        type: 'multiple_choice',
        prompt: 'La página abrió perfecto y ves todos los productos. ¿Qué código envió el servidor?',
        options: [
          { id: 'a', label: '200', explanation: 'Correcto: 200 es la luz verde de "todo bien".' },
          { id: 'b', label: '404', explanation: '404 significa que la página no existe.' },
          { id: 'c', label: '500', explanation: '500 indica un error interno del servidor.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el semáforo: los códigos que empiezan con 2 son luz verde.',
          'Es el número más famoso de éxito en la web.',
          'La respuesta es 200.',
        ],
        feedbackCorrect: '¡Exacto! 200 OK significa que todo salió perfecto.',
        feedbackWrong:
          'Cuando el servidor entrega la página sin problemas, responde con el código 200.',
        xp: 10,
      },
      {
        id: 'net-u2-l3-e2',
        type: 'match_pairs',
        prompt: 'Une cada código de estado con su significado en español claro:',
        pairs: [
          { id: 'p1', left: '200', right: 'Todo salió bien' },
          { id: 'p2', left: '404', right: 'Esa página no existe' },
          { id: 'p3', left: '500', right: 'Fallo interno del servidor' },
        ],
        hints: [
          '2xx es éxito, 4xx es problema con lo pedido, 5xx es fallo del servidor.',
          '404 es el clásico "No encontrado".',
          '200 = bien, 404 = no existe, 500 = fallo del servidor.',
        ],
        feedbackCorrect: '¡Perfecto! Con estos tres códigos ya entiendes casi toda la web.',
        feedbackWrong:
          'Recuerda: 200 es todo bien, 404 es no encontrado y 500 es fallo interno del servidor.',
        xp: 15,
      },
      {
        id: 'net-u2-l3-e3',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Pides una oferta vieja que la tienda borró ayer. ¿Qué código devuelve el servidor?',
        codeTemplate: 'GET /oferta-2020  --->  ___ Not Found',
        options: ['404', '200', '500'],
        answer: '404',
        hints: [
          'El recurso ya no existe en esa dirección.',
          'Es el código de "No encontrado".',
          'Toca 404.',
        ],
        feedbackCorrect: '¡Exacto! 404 te avisa que esa ruta ya no existe.',
        feedbackWrong:
          'Cuando una página fue borrada o la ruta no existe, el servidor responde 404.',
        xp: 10,
      },
      {
        id: 'net-u2-l3-e4',
        type: 'multiple_choice',
        prompt: 'Ves "Error 404" en pantalla. ¿Significa que te quedaste sin internet?',
        options: [
          {
            id: 'a',
            label: 'No, sí tienes internet porque el servidor logró responderte ese 404',
            explanation: 'Correcto: si no tuvieras internet, el servidor nunca te habría contestado.',
          },
          {
            id: 'b',
            label: 'Sí, se malogró tu router Wi-Fi',
            explanation: 'El router sí entregó tu pedido al servidor.',
          },
          {
            id: 'c',
            label: 'Sí, tu celular tiene un virus',
            explanation: 'Un 404 solo indica que el enlace no existe.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          '¿Quién te envió el mensaje "404"? El servidor.',
          'Para recibir esa respuesta, tu conexión a internet tuvo que funcionar.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Brillante! Un 404 prueba que tu internet sí llega al servidor.',
        feedbackWrong:
          'Si ves un 404 es porque el servidor te contestó: tu internet funciona, solo falló esa ruta.',
        xp: 15,
      },
      {
        id: 'net-u2-l3-e5',
        type: 'predict_output',
        language: 'http',
        prompt: 'El enlace está bien escrito, pero falló el programa interno del servidor. ¿Qué código verás?',
        code: 'GET /boletas  ---> [Fallo interno en el servidor]',
        options: ['500 Internal Server Error', '200 OK', '404 Not Found'],
        correctOutput: '500 Internal Server Error',
        hints: [
          'Los códigos que empiezan con 5 indican un fallo en la cocina (servidor).',
          'No es tu culpa ni un enlace mal escrito.',
          'La salida es 500 Internal Server Error.',
        ],
        feedbackCorrect: '¡Muy bien! Ante un 500 suele bastar con esperar unos minutos e intentar otra vez.',
        feedbackWrong:
          'Cuando falla el interior del servidor, devuelve un código de la familia 500.',
        xp: 10,
      },
      {
        id: 'net-u2-l3-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que asigna el código equivocado al caso:',
        lines: [
          '1. Página cargada con éxito -> 200',
          '2. Enlace escrito con una letra de más -> 404',
          '3. Fallo interno de la base de datos del servidor -> 200',
          '4. El código 404 significa que el sitio sí respondió.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Fallo interno de la base de datos del servidor -> 500',
        hints: [
          'Un fallo interno del servidor nunca puede ser luz verde (200).',
          'Revisa la línea 3.',
          'Debería decir 500 en lugar de 200.',
        ],
        feedbackCorrect: '¡Bien detectado! Un fallo interno siempre es 500, nunca 200.',
        feedbackWrong:
          'En la línea 3 dice 200 para un fallo interno del servidor; ese caso corresponde a 500.',
        xp: 15,
      },
      {
        id: 'net-u2-l3-e7',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena los códigos desde "todo bien" hasta "fallo interno del servidor":',
        items: ['500 (fallo del servidor)', '200 (todo bien)', '404 (no encontrado)'],
        correctOrder: ['200 (todo bien)', '404 (no encontrado)', '500 (fallo del servidor)'],
        hints: [
          'Empieza por la luz verde (familia 200).',
          'En medio va el error de ruta (familia 400).',
          'Al final va el fallo del servidor (familia 500).',
        ],
        feedbackCorrect: '¡Perfecto! 200 -> 404 -> 500 es facilísimo de recordar.',
        feedbackWrong:
          'El orden es de menor a mayor gravedad: 200 (bien), 404 (no existe) y 500 (fallo interno).',
        xp: 10,
      },
      {
        id: 'net-u2-l3-e8',
        type: 'multiple_choice',
        prompt: 'Ves un código 403 o 404. Solo con mirar el primer número (4), ¿qué pista te da?',
        options: [
          {
            id: 'a',
            label: 'Hay un problema con el pedido (no existe o no tienes permiso)',
            explanation: 'Correcto: la familia 4xx siempre señala un detalle del lado de la petición.',
          },
          {
            id: 'b',
            label: 'Todo salió perfecto y se guardó tu compra',
            explanation: 'El éxito empieza con 2 (como 200).',
          },
          {
            id: 'c',
            label: 'Debes reiniciar tu televisor',
            explanation: 'Los códigos HTTP no controlan tu televisor.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la regla de la primera cifra: 2xx bien, 4xx pedido, 5xx servidor.',
          'Tanto 403 como 404 empiezan por 4.',
          'La primera opción explica la familia 4xx.',
        ],
        feedbackCorrect: '¡Excelente! Solo con la primera cifra ya entiendes cualquier código HTTP.',
        feedbackWrong:
          'Todos los códigos que empiezan por 4 (4xx) indican un problema con la petición.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U2): HTTPS y el candado verde — CON DEMO INTERACTIVA
  // =========================================================================
  {
    id: 'net-u2-l4',
    courseId: 'como-funciona-internet',
    unitId: 'net-u2',
    order: 4,
    title: 'HTTPS: sobres sellados con candado',
    subtitle: 'Aprende por qué esa letra "S" protege tus contraseñas y pagos en redes públicas.',
    gancho:
      'Te conectas al Wi-Fi gratis de una cafetería para revisar tu cuenta. ¿Alguien podría leer lo que escribes?',
    paraQue:
      'Esto sirve para saber cuándo es seguro ingresar contraseñas o tarjetas en un sitio web.',
    conceptAnalogy:
      'HTTP es mandar una postal abierta: cualquiera en el camino la lee. HTTPS es meterla en un sobre sellado con candado que solo abre el destino.',
    dondeDejaDeParecerse:
      'Ojo: HTTPS cifra lo que escribes, pero alguien en tu red aún ve qué sitio visitas. Además, el candado no garantiza que la tienda sea honesta.',
    analogiaAlternativa:
      'Es como hablar en un código secreto que solo tú y tu banco entienden, incluso si alguien escucha cerca.',
    contextoLocal: 'Revisar el candado antes de pagar o poner tu clave en un Wi-Fi público',
    ejemploComentado: {
      title: 'HTTP abierto vs HTTPS cifrado',
      language: 'http',
      lines: [
        {
          code: 'http://mi-bodega.pe   -> clave = "sol2026"',
          explanation: 'Sin la "S", el texto viaja legible por toda la red.',
        },
        {
          code: 'https://mi-bodega.pe  -> 9f#k2!xQ8@m7$pL',
          explanation: 'Con HTTPS, el texto viaja cifrado y nadie en medio lo entiende.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'En HTTP simple, cualquiera en el mismo Wi-Fi podría ver tu clave tal cual.',
        output: 'Texto expuesto en la red',
      },
      {
        lineIndex: 1,
        explanation: 'En HTTPS, tu navegador revuelve los datos antes de enviarlos.',
        output: 'Solo el servidor destino puede abrirlo',
      },
    ],
    interactiveDemo: 'internet_https',
    erroresComunes: [
      'Creer que un sitio con candado es automáticamente confiable: una estafa también puede usar HTTPS.',
      'Ingresar contraseñas en un enlace que empieza por "http://" sin la S.',
    ],
    terminosGlosario: [
      {
        term: 'HTTPS',
        simpleDefinition:
          'Versión segura de HTTP que cifra los mensajes para que nadie en el camino pueda leerlos.',
        example: 'https://mi-bodega.pe/pagar',
      },
      {
        term: 'cifrado',
        simpleDefinition:
          'Técnica de convertir un mensaje legible en símbolos revueltos que solo el destino autorizado puede descifrar.',
        example: '"sol2026" -> "9f#k2!xQ8@m7"',
      },
    ],
    resumen: {
      learnedPoints: [
        'La "S" de HTTPS significa seguro: tus datos viajan cifrados.',
        'Nunca ingreses claves o tarjetas en sitios que solo dicen HTTP.',
        'HTTPS protege el camino, pero siempre debes verificar también el dominio real.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás qué son las cookies y la caché que hacen tu navegación más cómoda.',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'net-u2-l4-e1',
        type: 'multiple_choice',
        prompt: '¿Qué diferencia principal agrega la letra "S" en HTTPS?',
        options: [
          { id: 'a', label: 'Cifra los datos en el viaje para que nadie en medio los lea', explanation: 'Correcto: convierte la postal abierta en un sobre sellado.' },
          { id: 'b', label: 'Hace que el internet sea gratis', explanation: 'HTTPS da seguridad, no cambia tu plan de datos.' },
          { id: 'c', label: 'Cambia el color del fondo de la página', explanation: 'No tiene relación con el diseño visual.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en la diferencia entre una postal abierta y un sobre sellado.',
          'La "S" viene de Seguro.',
          'La opción A explica el cifrado en el viaje.',
        ],
        feedbackCorrect: '¡Exacto! HTTPS cifra todo lo que envías y recibes.',
        feedbackWrong:
          'La "S" de HTTPS cifra tus mensajes para que viajen como un sobre sellado.',
        xp: 10,
      },
      {
        id: 'net-u2-l4-e2',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Elige el protocolo seguro antes de entrar a pagar un recibo:',
        codeTemplate: '___://pagos-seguros.pe/luz',
        options: ['https', 'http', 'ftp'],
        answer: 'https',
        hints: [
          'Necesitas la versión con candado.',
          'Lleva la letra "s" al final.',
          'Toca https.',
        ],
        feedbackCorrect: '¡Muy bien! Nunca pagues ni pongas claves sin https.',
        feedbackWrong:
          'Para pagos y contraseñas siempre debes verificar que empiece por https.',
        xp: 10,
      },
      {
        id: 'net-u2-l4-e3',
        type: 'predict_output',
        language: 'http',
        prompt: 'Envías tu clave por "https://mi-bodega.pe" desde un Wi-Fi público. ¿Qué puede ver un curioso en la misma red?',
        code: 'HTTPS -> dominio: mi-bodega.pe | clave = "sol2026"',
        options: [
          'Puede ver que visitas mi-bodega.pe, pero tu clave viaja cifrada e ilegible',
          'Lee la palabra exacta sol2026 sin ningún problema',
          'No ve el dominio y además borra tu clave del servidor',
        ],
        correctOutput: 'Puede ver que visitas mi-bodega.pe, pero tu clave viaja cifrada e ilegible',
        hints: [
          'Recuerda el recuadro "Ojo": el contenido se cifra, pero el destino sigue visible en la red.',
          'El curioso sabe a qué sitio entraste, pero no qué escribiste adentro.',
          'La opción correcta es que ve mi-bodega.pe, pero la clave va cifrada e ilegible.',
        ],
        feedbackCorrect: '¡Exacto! HTTPS oculta lo que escribes, aunque el dominio visitado siga visible en la red.',
        feedbackWrong:
          'Con HTTPS el curioso puede ver qué sitio visitas (mi-bodega.pe), pero nunca leer tu clave cifrada.',
        xp: 15,
      },
      {
        id: 'net-u2-l4-e4',
        type: 'multiple_choice',
        prompt: 'Un enlace extraño tiene candado HTTPS, pero su dominio es "regalo-dudoso.xyz/banco". ¿Es seguro poner tu clave?',
        options: [
          {
            id: 'a',
            label: 'No, porque HTTPS solo cifra el camino; el dominio sigue siendo sospechoso',
            explanation: 'Correcto: un sobre sellado enviado a un estafador igual llega al estafador.',
          },
          {
            id: 'b',
            label: 'Sí, el candado garantiza que es el banco oficial',
            explanation: 'Cuidado: cualquiera puede activar HTTPS en un sitio falso.',
          },
          {
            id: 'c',
            label: 'Sí, porque dice "/banco" al final',
            explanation: 'Recuerda que la ruta final puede decir cualquier palabra.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Dónde deja de parecerse".',
          'HTTPS protege el viaje, pero no valida la honestidad del dueño.',
          'La primera opción combina ambas reglas de seguridad.',
        ],
        feedbackCorrect: '¡Excelente criterio! Candado + dominio oficial van siempre juntos.',
        feedbackWrong:
          'El candado solo cifra el viaje; si el dominio no es el oficial, nunca ingreses tu clave.',
        xp: 15,
      },
      {
        id: 'net-u2-l4-e5',
        type: 'match_pairs',
        prompt: 'Relaciona cada concepto con su analogía:',
        pairs: [
          { id: 'p1', left: 'HTTP', right: 'Postal abierta que cualquiera lee' },
          { id: 'p2', left: 'HTTPS', right: 'Sobre sellado con candado' },
          { id: 'p3', left: 'Cifrado', right: 'Revolver el texto en código secreto' },
        ],
        hints: [
          'HTTP no tiene la S de seguridad.',
          'Cifrar es transformar el texto para ocultarlo.',
          'HTTP = postal, HTTPS = sobre sellado, Cifrado = código secreto.',
        ],
        feedbackCorrect: '¡Clarísimo! Esa diferencia es oro puro para navegar tranquilo.',
        feedbackWrong:
          'HTTP es la postal abierta, HTTPS es el sobre sellado y el cifrado es el código secreto.',
        xp: 15,
      },
      {
        id: 'net-u2-l4-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea con un hábito inseguro al navegar:',
        lines: [
          '1. Revisar que el enlace tenga https:// antes de escribir claves.',
          '2. Comprobar el dominio real antes de la primera barra "/".',
          '3. Escribir la clave del banco en http://sin-candado.pe porque el Wi-Fi es rápido.',
          '4. Evitar enlaces dudosos enviados por desconocidos.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Usar siempre https:// y el dominio oficial del banco antes de escribir tu clave.',
        hints: [
          'La velocidad del Wi-Fi no protege tus contraseñas.',
          'Busca un enlace sin la "s" pidiendo una clave bancaria.',
          'El error está en la línea 3.',
        ],
        feedbackCorrect: '¡Bien detectado! Nunca ingreses claves en una dirección http://.',
        feedbackWrong:
          'La línea 3 es insegura: un sitio http:// sin candado deja tu clave expuesta.',
        xp: 15,
      },
      {
        id: 'net-u2-l4-e7',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena los pasos de un envío protegido con HTTPS:',
        items: [
          '3. El servidor destino descifra el mensaje y lo lee',
          '1. Tu navegador cifra tu clave antes de enviarla',
          '2. El mensaje viaja revuelto por la red',
        ],
        correctOrder: [
          '1. Tu navegador cifra tu clave antes de enviarla',
          '2. El mensaje viaja revuelto por la red',
          '3. El servidor destino descifra el mensaje y lo lee',
        ],
        hints: [
          'Primero se sella el sobre en tu propio equipo.',
          'Luego viaja protegido por la red.',
          'Al final solo el servidor destino lo abre.',
        ],
        feedbackCorrect: '¡Perfecto! Cifrar al salir, viajar sellado y abrir al llegar.',
        feedbackWrong:
          'Primero tu navegador cifra, luego viaja revuelto y finalmente el servidor lo descifra.',
        xp: 10,
      },
      {
        id: 'net-u2-l4-e8',
        type: 'multiple_choice',
        prompt: 'Antes de poner tu contraseña en una página nueva, ¿qué dos cosas revisas en la barra superior?',
        options: [
          { id: 'a', label: 'Que tenga https:// (candado) y que el dominio sea el correcto', explanation: 'Correcto: ambas revisiones juntas te dan seguridad real.' },
          { id: 'b', label: 'Solo que la página tenga fotos bonitas', explanation: 'Las fotos bonitas se copian fácil.' },
          { id: 'c', label: 'Que el enlace sea lo más largo posible', explanation: 'Un enlace largo no significa que sea seguro.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Une lo que aprendiste en la lección de URLs y en esta lección.',
          'Necesitas proteger el viaje y confirmar el destino.',
          'La opción A reúne las dos verificaciones.',
        ],
        feedbackCorrect: '¡Hábito de oro adquirido! Candado + dominio real.',
        feedbackWrong:
          'Siempre verifica dos cosas: el candado (https://) y que el dominio sea el verdadero.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U2): Caché y cookies (velocidad y memoria en tu navegador)
  // =========================================================================
  {
    id: 'net-u2-l5',
    courseId: 'como-funciona-internet',
    unitId: 'net-u2',
    order: 5,
    title: 'Caché y cookies: memoria del navegador',
    subtitle: 'Descubre por qué las páginas cargan más rápido la segunda vez y recuerdan tu sesión.',
    gancho:
      'Entras de nuevo a tu tienda favorita: carga rapidísimo y todavía recuerda tu carrito sin pedirte clave.',
    paraQue:
      'Esto sirve para entender qué guarda tu navegador en tu equipo y cuándo conviene limpiarlo.',
    conceptAnalogy:
      'La caché es dejar el diccionario sobre tu escritorio para no ir al estante cada vez. Una cookie es la pulsera del cine que recuerda quién eres.',
    dondeDejaDeParecerse:
      'Ojo: si la tienda cambia un precio, tu caché puede mostrar la copia vieja. Basta recargar para traer la versión nueva.',
    analogiaAlternativa:
      'La caché ahorra viajes guardando copias de logos y fotos. La cookie guarda una notita corta con tu sesión abierta.',
    contextoLocal: 'Volver a abrir una tienda online y encontrar tu carrito todavía guardado',
    ejemploComentado: {
      title: 'Qué guarda tu navegador localmente',
      language: 'http',
      lines: [
        {
          code: 'Caché:  logo-bodega.png (copia local)',
          explanation: 'Guarda imágenes pesadas para no descargarlas otra vez.',
        },
        {
          code: 'Cookie: sesion=rosa_123; carrito=3panes',
          explanation: 'Pequeña nota de texto para que el sitio recuerde tu sesión y carrito.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Al volver al sitio, el navegador muestra el logo desde tu caché al instante.',
        output: 'Carga rápida sin gastar datos extra',
      },
      {
        lineIndex: 1,
        explanation: 'El navegador envía tu cookie en el pedido y el servidor te reconoce.',
        output: 'Hola Rosa, tienes 3 panes en tu carrito',
      },
    ],
    erroresComunes: [
      'Creer que todas las cookies son virus: las cookies esenciales solo mantienen tu sesión o carrito.',
      'No saber por qué se cerró tu sesión al borrar cookies: al quitar la pulsera, el sitio vuelve a pedir tu clave.',
    ],
    terminosGlosario: [
      {
        term: 'caché',
        simpleDefinition:
          'Copia temporal que guarda tu navegador de imágenes y archivos para que una página cargue más rápido.',
        example: 'Guardar el logo de una tienda para no bajarlo cada vez',
      },
      {
        term: 'cookie',
        simpleDefinition:
          'Pequeño dato de texto que un sitio guarda en tu navegador para recordar tu sesión, idioma o carrito.',
        example: 'sesion=rosa_123',
      },
    ],
    resumen: {
      learnedPoints: [
        'La caché guarda copias temporales para cargar páginas más rápido y ahorrar datos.',
        'Las cookies son notas pequeñas que recuerdan tu sesión, idioma o carrito.',
        'Si borras cookies, deberás volver a iniciar sesión en tus sitios.',
      ],
      nextLessonTeaser:
        'Llegaste al mini proyecto final: usa todo lo aprendido para diagnosticar por qué no carga una página.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'net-u2-l5-e1',
        type: 'multiple_choice',
        prompt: '¿Para qué sirve la caché de tu navegador?',
        options: [
          { id: 'a', label: 'Para guardar copias temporales y cargar páginas más rápido', explanation: 'Correcto: evita descargar las mismas imágenes una y otra vez.' },
          { id: 'b', label: 'Para inventar direcciones IP nuevas', explanation: 'Las IP las gestiona la red, no la caché del navegador.' },
          { id: 'c', label: 'Para subir el brillo de la pantalla', explanation: 'La caché no controla el brillo.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en dejar el diccionario sobre el escritorio para no caminar al estante.',
          'Ayuda a cargar más rápido y gastar menos datos.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! La caché ahorra tiempo y datos móviles.',
        feedbackWrong:
          'La caché guarda copias locales de archivos e imágenes para que las páginas abran más rápido.',
        xp: 10,
      },
      {
        id: 'net-u2-l5-e2',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa qué guarda el sitio para recordar tu carrito de compras:',
        codeTemplate: 'Tu navegador envía una ___ con tu sesión para no pedir clave otra vez.',
        options: ['cookie', 'antena', 'IP'],
        answer: 'cookie',
        hints: [
          'En la analogía es como la pulsera del cine.',
          'Es una pequeña nota de texto que recuerda quién eres.',
          'Toca cookie.',
        ],
        feedbackCorrect: '¡Muy bien! Así compensan las cookies que HTTP no tenga memoria.',
        feedbackWrong:
          'La pequeña nota que recuerda tu sesión y carrito se llama cookie.',
        xp: 10,
      },
      {
        id: 'net-u2-l5-e3',
        type: 'match_pairs',
        prompt: 'Une cada herramienta con su trabajo exacto:',
        pairs: [
          { id: 'p1', left: 'Caché', right: 'Acelera la carga guardando imágenes' },
          { id: 'p2', left: 'Cookie', right: 'Recuerda tu sesión e idioma' },
          { id: 'p3', left: 'HTTPS', right: 'Protege el viaje con cifrado' },
        ],
        hints: [
          'Caché = velocidad; Cookie = memoria; HTTPS = seguridad.',
          'Relaciona cada palabra con su beneficio principal.',
          'Caché = imágenes, Cookie = sesión, HTTPS = cifrado.',
        ],
        feedbackCorrect: '¡Excelente! Tienes súper claras las tres piezas.',
        feedbackWrong:
          'Recuerda: caché acelera con copias, cookie recuerda tu sesión y HTTPS cifra el viaje.',
        xp: 15,
      },
      {
        id: 'net-u2-l5-e4',
        type: 'predict_output',
        language: 'http',
        prompt: 'Borras todas las cookies de tu navegador y vuelves a abrir tu correo. ¿Qué ocurrirá?',
        code: 'Cookies borradas -> Abrir correo',
        options: [
          'Te pedirá escribir tu usuario y contraseña otra vez',
          'Se borrarán todos tus correos recibidos',
          'Se desconectará tu cable de internet',
        ],
        correctOutput: 'Te pedirá escribir tu usuario y contraseña otra vez',
        hints: [
          'Borrar cookies es como quitarte la pulsera de entrada.',
          'Tus correos viven en el servidor, no en la cookie.',
          'Solo te volverá a pedir iniciar sesión.',
        ],
        feedbackCorrect: '¡Exacto! Borrar cookies no borra tus cuentas, solo cierra tus sesiones locales.',
        feedbackWrong:
          'Al borrar cookies el sitio ya no te reconoce al entrar y te pide iniciar sesión otra vez.',
        xp: 15,
      },
      {
        id: 'net-u2-l5-e5',
        type: 'multiple_choice',
        prompt: 'Tu amiga actualizó una foto en su web, pero tu navegador muestra la copia local anterior. ¿De dónde sale esa imagen vieja?',
        options: [
          { id: 'a', label: 'Tu navegador está mostrando la copia guardada en caché', explanation: 'Correcto: recargar la página trae la foto nueva.' },
          { id: 'b', label: 'Se rompió el protocolo HTTPS', explanation: 'HTTPS no guarda fotos viejas.' },
          { id: 'c', label: 'El DNS cambió tu nombre', explanation: 'El DNS solo traduce dominios a IP.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Dónde deja de parecerse".',
          'Tu navegador guardó una copia local para ir más rápido.',
          'La causa es la copia guardada en caché.',
        ],
        feedbackCorrect: '¡Muy bien! Por eso a veces te recomiendan "limpiar caché" o recargar.',
        feedbackWrong:
          'Cuando ves contenido desactualizado, suele ser porque tu caché muestra la copia anterior.',
        xp: 10,
      },
      {
        id: 'net-u2-l5-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la afirmación falsa sobre las cookies:',
        lines: [
          '1. Una cookie puede recordar que elegiste el modo oscuro.',
          '2. Las cookies ayudan a mantener tu carrito de compras.',
          '3. Todas las cookies son virus peligrosos que dañan tu celular.',
          '4. Si borras cookies, debes volver a iniciar sesión.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Las cookies son simples datos de texto; muchas son útiles para tu sesión.',
        hints: [
          'Recuerda los errores comunes de esta lección.',
          'Una cookie es solo texto, no un programa que infecta.',
          'La frase falsa está en la línea 3.',
        ],
        feedbackCorrect: '¡Bien visto! Las cookies son solo pequeñas notas de texto, no virus.',
        feedbackWrong:
          'La línea 3 es falsa: las cookies no son virus, son pequeñas notas de texto para recordar datos.',
        xp: 15,
      },
      {
        id: 'net-u2-l5-e7',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena cómo funciona la caché entre tu primera y segunda visita a una web:',
        items: [
          '3. En la segunda visita, el logo carga al instante desde tu equipo',
          '1. En la primera visita, el navegador descarga el logo del servidor',
          '2. El navegador guarda una copia del logo en caché',
        ],
        correctOrder: [
          '1. En la primera visita, el navegador descarga el logo del servidor',
          '2. El navegador guarda una copia del logo en caché',
          '3. En la segunda visita, el logo carga al instante desde tu equipo',
        ],
        hints: [
          'La primera vez sí o sí debe descargarlo del servidor.',
          'Luego lo guarda en caché.',
          'La segunda vez ya lo lee desde tu equipo.',
        ],
        feedbackCorrect: '¡Perfecto! Así ahorra tiempo tu navegador todos los días.',
        feedbackWrong:
          'Primero descarga, luego guarda en caché y en la siguiente visita carga al instante.',
        xp: 10,
      },
      {
        id: 'net-u2-l5-e8',
        type: 'multiple_choice',
        prompt: 'Usaste una computadora prestada en una cabina para entrar a tu correo. ¿Qué acción borra tu sesión activa en ese navegador?',
        options: [
          { id: 'a', label: 'Cerrar sesión (y borrar cookies) para que nadie entre a tu cuenta', explanation: 'Correcto: así quitas la pulsera que recordaba tu sesión.' },
          { id: 'b', label: 'Dejar la pestaña abierta para ayudar al siguiente usuario', explanation: 'Eso dejaría tu correo expuesto.' },
          { id: 'c', label: 'Desconectar el cable del monitor', explanation: 'Apagar la pantalla no cierra tu sesión en el navegador.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Si dejas la cookie de sesión activa, la siguiente persona entrará directo.',
          'Cerrar sesión borra esa autorización en esa computadora.',
          'La opción A es la práctica segura.',
        ],
        feedbackCorrect: '¡Excelente hábito digital! Así proteges tus cuentas en equipos compartidos.',
        feedbackWrong:
          'En equipos prestados debes cerrar sesión para borrar la cookie que te mantenía conectado.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U2): Diagnostica por qué no carga una página
  // =========================================================================
  {
    id: 'net-u2-l6',
    courseId: 'como-funciona-internet',
    unitId: 'net-u2',
    order: 6,
    title: 'Mini proyecto: detective de fallos web',
    subtitle: 'Aplica URLs, HTTP, códigos, HTTPS y caché para resolver problemas cotidianos.',
    gancho:
      'Tu vecino te dice: "No me abre esta página del recibo de luz". Ahora tienes todas las pistas para ayudarle.',
    paraQue:
      'Esto sirve para diagnosticar fallos diarios en internet con calma y sin adivinar.',
    conceptAnalogy:
      'Diagnosticar una web es como revisar una lámpara apagada. Compruebas enchufe (red), dirección (URL/DNS), respuesta (código) y seguridad (HTTPS).',
    dondeDejaDeParecerse:
      'Ojo: no necesitas herramientas de técnico. Con leer la barra de dirección y el mensaje de error resuelves la mayoría de casos.',
    analogiaAlternativa:
      'Eres un médico de cabecera digital: miras los síntomas en pantalla y sabes enseguida dónde está la causa.',
    contextoLocal: 'Ayudar a un familiar cuando no le abre una página de trámites o pagos',
    ejemploComentado: {
      title: 'Lista de chequeo de 3 pasos',
      language: 'http',
      lines: [
        {
          code: '1. ¿Abren otros sitios? -> Prueba tu router y red',
          explanation: 'Si nada abre, el problema está en tu Wi-Fi o proveedor.',
        },
        {
          code: '2. ¿Qué dice la URL y el código? -> 404 vs 500',
          explanation: '404 es enlace roto; 500 es fallo temporal del servidor.',
        },
        {
          code: '3. ¿Tiene https:// y dominio real? -> Seguridad',
          explanation: 'Confirma candado y dominio antes de escribir claves.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Primero descartas si el fallo es tu casa probando otro sitio conocido.',
        output: 'Otros sitios sí abren -> Tu red está bien',
      },
      {
        lineIndex: 1,
        explanation: 'Luego miras si el servidor respondió 404 (ruta) o 500 (servidor).',
        output: 'Síntoma identificado',
      },
      {
        lineIndex: 2,
        explanation: 'Antes de poner cualquier dato personal, revisas https:// y el dominio.',
        output: 'Navegación segura verificada',
      },
    ],
    erroresComunes: [
      'Reiniciar el router cuando el error es 404 o 500: tu router ya está funcionando bien.',
      'Reenviar un enlace sospechoso sin revisar el dominio antes de la primera barra.',
    ],
    terminosGlosario: [
      {
        term: 'diagnóstico',
        simpleDefinition:
          'Proceso ordenado de revisar pistas para encontrar la causa real de un fallo.',
        example: 'Probar otro sitio antes de reiniciar el router',
      },
    ],
    resumen: {
      learnedPoints: [
        'Probar otro sitio te dice en segundos si el fallo es de tu red o del servidor.',
        'Los códigos 404 y 500 te indican si falló el enlace o el servidor.',
        'Revisar https:// y el dominio real protege tus datos todos los días.',
      ],
      nextLessonTeaser:
        '¡Completaste Cómo funciona internet! Ya estás listo para HTML y CSS o APIs REST.',
    },
    estimatedMinutes: 5,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'net-u2-l6-e1',
        type: 'multiple_choice',
        prompt: 'Caso 1: tu tío no puede abrir ningún sitio web ni enviar WhatsApp, aunque el Wi-Fi aparece conectado. ¿Dónde está el fallo?',
        options: [
          { id: 'a', label: 'En la salida de su router o en el cable de su proveedor', explanation: 'Correcto: si nada abre, el corte está entre su casa y la red.' },
          { id: 'b', label: 'Es un error 404 de todos los sitios del mundo', explanation: 'No fallan todos los sitios del mundo a la vez.' },
          { id: 'c', label: 'Falta borrar una cookie del correo', explanation: 'Una cookie no corta el WhatsApp ni todas las webs.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Ningún sitio ni app responde.',
          'Recuerda la diferencia entre señal Wi-Fi y salida a la calle.',
          'El fallo está en el router o en el proveedor.',
        ],
        feedbackCorrect: '¡Primer caso resuelto! Aquí sí tiene sentido revisar o reiniciar el router.',
        feedbackWrong:
          'Cuando ninguna app ni web carga, el problema está en la salida del router o el cable del proveedor.',
        xp: 15,
      },
      {
        id: 'net-u2-l6-e2',
        type: 'multiple_choice',
        prompt: 'Caso 2: tocas un enlace de una oferta del año pasado y aparece "404 Not Found". ¿Qué haces?',
        options: [
          { id: 'a', label: 'Entrar al dominio principal de la tienda para buscar ofertas actuales', explanation: 'Correcto: la ruta vieja ya no existe, pero la tienda sí.' },
          { id: 'b', label: 'Apagar el celular por dos horas', explanation: 'Tu celular funciona perfecto; solo falló esa ruta vieja.' },
          { id: 'c', label: 'Cambiar de empresa de internet', explanation: 'Tu conexión funciona bien porque el servidor te contestó.' },
        ],
        correctOptionId: 'a',
        hints: [
          '404 significa que esa página específica fue borrada o movida.',
          'La tienda principal sigue activa.',
          'Entra al dominio principal para buscar la ruta nueva.',
        ],
        feedbackCorrect: '¡Segundo caso resuelto! No perdiste tiempo reiniciando nada.',
        feedbackWrong:
          'Ante un 404 por enlace viejo, basta con ir al dominio principal de la tienda.',
        xp: 15,
      },
      {
        id: 'net-u2-l6-e3',
        type: 'multiple_choice',
        prompt: 'Caso 3: la página de citas médicas muestra "500 Internal Server Error". ¿Qué le explicas a tu familiar?',
        options: [
          { id: 'a', label: 'Es un fallo temporal dentro del servidor del hospital; intentemos más tarde', explanation: 'Correcto: 500 siempre es un problema interno del servidor.' },
          { id: 'b', label: 'Escribiste mal tu nombre en el formulario', explanation: 'Un error 500 proviene del interior del servidor.' },
          { id: 'c', label: 'Tu celular se quedó sin espacio', explanation: 'El código 500 lo envía el servidor, no tu celular.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el semáforo: la familia 500 es fallo interno de la cocina (servidor).',
          'No es culpa del usuario ni de su teléfono.',
          'La opción A da la explicación exacta.',
        ],
        feedbackCorrect: '¡Tercer caso resuelto! Qué tranquilidad saber que no rompiste nada.',
        feedbackWrong:
          'El código 500 significa que falló el servidor del sitio; solo toca esperar e intentar luego.',
        xp: 15,
      },
      {
        id: 'net-u2-l6-e4',
        type: 'find_bug',
        language: 'http',
        prompt: 'Caso 4: revisa estos cuatro enlaces de pago y toca el único peligroso:',
        lines: [
          '1. https://agua-lima.pe/pagar',
          '2. https://luz-sur.pe/recibos',
          '3. http://cobro-raro.xyz/luz-sur/pagar',
          '4. https://bodega-don-pepe.pe/boleta',
        ],
        bugLineIndex: 2,
        fixedLine: '3. https://luz-sur.pe/pagar',
        hints: [
          'Busca un enlace sin la "s" de seguridad y con dominio extraño.',
          'Revisa qué hay antes de la primera barra en la línea 3.',
          'La línea 3 usa http:// y el dominio es cobro-raro.xyz.',
        ],
        feedbackCorrect: '¡Cuarto caso resuelto! Detectaste tanto la falta de HTTPS como el dominio falso.',
        feedbackWrong:
          'La línea 3 es peligrosa: no tiene https:// y el dominio real es cobro-raro.xyz.',
        xp: 15,
      },
      {
        id: 'net-u2-l6-e5',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Caso 5: la web de tu barrio cambió sus horarios, pero tu navegador sigue mostrando la imagen vieja. ¿Qué limpias?',
        codeTemplate: 'Recargo la página o limpio la ___ del navegador.',
        options: ['caché', 'IP', 'antena'],
        answer: 'caché',
        hints: [
          'Es donde el navegador guarda copias temporales de imágenes.',
          'Al limpiarla, vuelve a descargar la imagen nueva del servidor.',
          'Toca caché.',
        ],
        feedbackCorrect: '¡Quinto caso resuelto! Limpiar caché refresca copias viejas.',
        feedbackWrong:
          'Cuando ves una copia desactualizada de una imagen o página, conviene recargar o limpiar la caché.',
        xp: 15,
      },
      {
        id: 'net-u2-l6-e6',
        type: 'match_pairs',
        prompt: 'Caso 6: une cada síntoma de red con su causa técnica directa:',
        pairs: [
          { id: 'p1', left: 'No abre ninguna web', right: 'Router o proveedor sin salida' },
          { id: 'p2', left: 'Error 404 en un enlace', right: 'Ruta borrada o mal escrita' },
          { id: 'p3', left: 'Error 500 en un trámite', right: 'Fallo interno del servidor' },
          { id: 'p4', left: 'Pide clave de nuevo', right: 'Se borró o venció la cookie' },
        ],
        hints: [
          '404 = ruta, 500 = servidor, cookie = sesión.',
          'Si no abre nada, revisa tu router.',
          'Relaciona cada síntoma con su pieza exacta.',
        ],
        feedbackCorrect: '¡Impresionante! Tienes un diagnóstico rápido para los 4 casos más comunes.',
        feedbackWrong:
          'Revisa: nada abre = router, 404 = ruta, 500 = servidor y pedir clave = cookie borrada.',
        xp: 15,
      },
      {
        id: 'net-u2-l6-e7',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena la secuencia correcta al pagar un recibo en una web nueva:',
        items: [
          '3. Confirmar que el pedido devolvió un recibo claro (200)',
          '1. Revisar que la URL tenga https:// y el dominio oficial',
          '2. Enviar los datos del pago con seguridad',
        ],
        correctOrder: [
          '1. Revisar que la URL tenga https:// y el dominio oficial',
          '2. Enviar los datos del pago con seguridad',
          '3. Confirmar que el pedido devolvió un recibo claro (200)',
        ],
        hints: [
          'La verificación de URL y candado siempre va primero.',
          'Luego envías el pago.',
          'Al final confirmas el comprobante.',
        ],
        feedbackCorrect: '¡Muy bien! Así haces trámites online sin estrés.',
        feedbackWrong:
          'Primero revisas https:// y dominio, luego envías el pago y al final verificas la confirmación.',
        xp: 15,
      },
      {
        id: 'net-u2-l6-e8',
        type: 'predict_output',
        language: 'http',
        prompt: 'Último reto: escribes "bodega-don-ppe.pe" (faltó una "e"). ¿Qué pieza falla primero?',
        code: 'URL: https://bodega-don-ppe.pe',
        options: [
          'El DNS no encuentra ninguna IP para ese dominio',
          'El servidor responde 200 OK automáticamente',
          'La caché arregla la palabra sola',
        ],
        correctOutput: 'El DNS no encuentra ninguna IP para ese dominio',
        hints: [
          'Antes de llegar al servidor, el navegador busca el nombre en la agenda.',
          'Ese nombre mal escrito no está registrado.',
          'El DNS responde que no encuentra ninguna IP.',
        ],
        feedbackCorrect: '¡Curso completado! Ya entiendes internet de punta a punta con total claridad.',
        feedbackWrong:
          'Al faltar una letra en el dominio, el DNS no encuentra ninguna IP registrada para ese nombre.',
        xp: 15,
      },
    ],
  },
];
