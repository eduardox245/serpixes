import type { Lesson } from '@/features/exercises/schema';

export const TERMINAL_GIT_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Qué es la terminal y pwd (¿dónde estoy parado?)
  // =========================================================================
  {
    id: 'git-u1-l1',
    courseId: 'terminal-git',
    unitId: 'git-u1',
    order: 1,
    title: 'Tu brújula en la terminal: pwd',
    subtitle: 'Descubre qué es la terminal y cómo saber en qué carpeta estás parado.',
    gancho:
      'Entras a un mercado grande y te pierdes. Lo primero que buscas es un cartel que diga "Usted está aquí".',
    paraQue:
      'Esto sirve para orientarte siempre en la terminal antes de crear o mover archivos.',
    conceptAnalogy:
      'La terminal es un chat de texto con tu computadora. Escribes órdenes cortas. El comando pwd es tu brújula y muestra tu carpeta actual.',
    dondeDejaDeParecerse:
      'Ojo: la terminal no entiende saludos ni frases largas. Solo entiende comandos cortos y exactos en minúscula.',
    analogiaAlternativa:
      'Imagina llamar a un asistente en tu casa y preguntarle: "¿En qué cuarto estás?". Te responde "casa / cocina". Eso hace pwd.',
    contextoLocal: 'Ubicarte dentro de las carpetas de la casa (cuentas, fotos, recetas)',
    ejemploComentado: {
      title: 'Preguntar dónde estás parado',
      language: 'pseudocode',
      lines: [
        {
          code: 'pwd',
          explanation: 'Significa "Print Working Directory": muestra tu carpeta actual.',
        },
        {
          code: '/usuarios/carlos/documentos',
          explanation: 'Es la ruta: estás dentro de "documentos", que vive en "carlos".',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Escribes pwd y presionas Enter para pedir tu ubicación.',
        output: 'Consultando carpeta actual...',
      },
      {
        lineIndex: 1,
        explanation: 'La terminal responde con la ruta completa separada por barras.',
        output: '/usuarios/carlos/documentos',
      },
    ],
    erroresComunes: [
      'Escribir PWD en mayúsculas: la terminal suele distinguir mayúsculas y minúsculas.',
      'Confundir la barra "/" con texto: la barra solo separa una carpeta de otra.',
    ],
    terminosGlosario: [
      {
        term: 'terminal',
        simpleDefinition:
          'Ventana de texto donde le das órdenes directas a tu computadora escribiendo comandos cortos.',
        example: 'pwd',
      },
      {
        term: 'comando',
        simpleDefinition:
          'Palabra corta que escribes en la terminal para pedirle una acción concreta a la computadora.',
        example: 'pwd (muestra dónde estás)',
      },
      {
        term: 'ruta',
        simpleDefinition:
          'Dirección completa de carpetas separadas por barras que indica dónde está guardado algo.',
        example: '/usuarios/carlos/cuentas',
      },
    ],
    resumen: {
      learnedPoints: [
        'La terminal te permite darle órdenes por texto a tu computadora sin depender del ratón.',
        'El comando pwd siempre te responde con la ruta de la carpeta actual.',
        'Cada barra "/" separa una carpeta que está dentro de otra.',
      ],
      nextLessonTeaser: 'En la próxima lección abrirás el cajón para ver qué hay adentro con ls.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'git-u1-l1-e1',
        type: 'multiple_choice',
        prompt: 'Acabas de abrir la terminal y quieres saber en qué carpeta estás parado. ¿Qué comando escribes?',
        options: [
          { id: 'a', label: 'pwd', explanation: 'Correcto: pwd muestra la ruta de tu carpeta actual.' },
          { id: 'b', label: 'hola', explanation: 'La terminal no entiende saludos, necesita comandos precisos.' },
          { id: 'c', label: 'cerrar', explanation: 'Eso no muestra tu ubicación actual.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Es una sigla corta de tres letras en minúscula.',
          'Viene de "Print Working Directory".',
          'La respuesta es pwd.',
        ],
        feedbackCorrect: '¡Excelente! pwd es siempre tu primer paso para orientarte sin miedo.',
        feedbackWrong: 'Recuerda: la brújula de la terminal se escribe con tres letras minúsculas: pwd.',
        xp: 10,
      },
      {
        id: 'git-u1-l1-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el comando para consultar tu ubicación actual:',
        codeTemplate: '___',
        options: ['pwd', 'PWD', 'donde'],
        answer: 'pwd',
        hints: [
          'Recuerda que los comandos van en minúsculas.',
          'Son las tres letras de Print Working Directory.',
          'Toca pwd.',
        ],
        feedbackCorrect: '¡Perfecto! Escribir pwd en minúsculas funciona en cualquier terminal.',
        feedbackWrong: 'Cuidado con las mayúsculas o palabras en español: el comando exacto es pwd.',
        xp: 10,
      },
      {
        id: 'git-u1-l1-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Si estás dentro de la carpeta "recetas" (que está dentro de "casa") y ejecutas pwd, ¿qué verás?',
        code: 'pwd',
        options: ['/casa/recetas', 'recetas borradas', 'Error: sin archivo'],
        correctOutput: '/casa/recetas',
        hints: [
          'pwd muestra la ruta separando carpetas con "/".',
          'Primero va la carpeta externa y al final donde estás ahora.',
          'La salida es /casa/recetas.',
        ],
        feedbackCorrect: '¡Exacto! La barra "/" va indicando el camino desde la carpeta grande hasta la actual.',
        feedbackWrong: 'pwd nunca borra ni da error por consultar: solo muestra la ruta /casa/recetas.',
        xp: 10,
      },
      {
        id: 'git-u1-l1-e4',
        type: 'multiple_choice',
        prompt: 'Ves esta ruta en pantalla: /usuarios/rosa/bodega/boletas. ¿En qué carpeta estás parado ahora mismo?',
        options: [
          { id: 'a', label: 'boletas', explanation: 'Correcto: la última carpeta de la ruta es donde estás parado.' },
          { id: 'b', label: 'usuarios', explanation: 'Esa es la carpeta más externa, al principio del camino.' },
          { id: 'c', label: 'rosa', explanation: 'Estás dos niveles más adentro que rosa.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Lee la ruta de izquierda a derecha, como entrando cuarto por cuarto.',
          'Tu ubicación actual siempre es el último nombre de la derecha.',
          'El último nombre es boletas.',
        ],
        feedbackCorrect: '¡Muy bien! El último tramo de la ruta siempre señala tu posición actual.',
        feedbackWrong: 'Lee de izquierda a derecha: el último nombre al final de la ruta (boletas) es donde estás.',
        xp: 10,
      },
      {
        id: 'git-u1-l1-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Carlos quiso ver dónde estaba parado, pero la terminal le dio error. Toca la línea con el problema:',
        lines: ['# Quiero saber mi carpeta actual', 'PWD'],
        bugLineIndex: 1,
        fixedLine: 'pwd',
        hints: [
          'La primera línea es solo un comentario que empieza con #.',
          'Fíjate en las mayúsculas del comando.',
          'Toca la línea 2 (PWD): debe escribirse en minúsculas como pwd.',
        ],
        feedbackCorrect: '¡Buen ojo! En la terminal, las mayúsculas importan: pwd va en minúsculas.',
        feedbackWrong: 'La línea con # es un comentario. El error está en PWD por estar en mayúsculas.',
        xp: 15,
      },
      {
        id: 'git-u1-l1-e6',
        type: 'match_pairs',
        prompt: 'Une cada concepto con su equivalente cotidiano:',
        pairs: [
          { id: 'p1', left: 'terminal', right: 'Chat de texto con la computadora' },
          { id: 'p2', left: 'pwd', right: 'Cartel de "Usted está aquí"' },
          { id: 'p3', left: 'ruta', right: 'Dirección carpeta por carpeta' },
        ],
        hints: [
          'pwd es tu brújula.',
          'La ruta te dice el camino completo separado por barras.',
          'Une terminal con chat de texto, pwd con cartel y ruta con dirección.',
        ],
        feedbackCorrect: '¡Clavado! Ya dominas el vocabulario base sin jerga innecesaria.',
        feedbackWrong: 'Revisa las tres ideas: terminal = chat de texto, pwd = dónde estás, ruta = dirección.',
        xp: 15,
      },
      {
        id: 'git-u1-l1-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena las carpetas de más grande a más específica para formar la ruta /casa/cocina/postres:',
        items: ['postres', 'casa', 'cocina'],
        correctOrder: ['casa', 'cocina', 'postres'],
        hints: [
          'Empieza por el lugar más grande que contiene a los demás.',
          'Dentro de casa está cocina, y ahí están los postres.',
          'El orden es: casa, cocina, postres.',
        ],
        feedbackCorrect: '¡Genial! Así se leen todas las rutas: de lo general a lo específico.',
        feedbackWrong: 'Piensa como muñecas rusas: casa contiene a cocina, y cocina contiene a postres.',
        xp: 10,
      },
      {
        id: 'git-u1-l1-e8',
        type: 'multiple_choice',
        prompt: '¿Qué pasa si escribes pwd cinco veces seguidas?',
        options: [
          { id: 'a', label: 'Nada malo: solo muestra tu ruta cinco veces', explanation: 'Correcto: pwd solo mira e informa, nunca modifica archivos.' },
          { id: 'b', label: 'Borra la carpeta actual', explanation: 'pwd jamás borra nada.' },
          { id: 'c', label: 'Crea cinco carpetas nuevas', explanation: 'pwd no crea carpetas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'pwd es solo una pregunta de lectura.',
          'Consultar dónde estás nunca modifica tus archivos.',
          'Solo te vuelve a mostrar tu ruta actual.',
        ],
        feedbackCorrect: '¡Así es! Puedes usar pwd todas las veces que quieras para sentirte seguro.',
        feedbackWrong: 'Tranquilo: pwd solo consulta y muestra tu ubicación; nunca cambia ni borra nada.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2: Mirar qué hay adentro con ls
  // =========================================================================
  {
    id: 'git-u1-l2',
    courseId: 'terminal-git',
    unitId: 'git-u1',
    order: 2,
    title: 'Mirar adentro de la carpeta: ls',
    subtitle: 'Muestra los archivos y subcarpetas que tienes delante sin abrir ventanas.',
    gancho:
      'Antes de cocinar, abres la alacena para ver qué ingredientes tienes a mano.',
    paraQue:
      'Esto sirve para ver rápido qué archivos y carpetas hay dentro de tu ubicación actual.',
    conceptAnalogy:
      'El comando ls abre la puerta de tu carpeta actual. Te muestra todos los archivos y subcarpetas adentro.',
    dondeDejaDeParecerse:
      'Ojo: ls solo muestra los nombres. No abre ni modifica ningún archivo.',
    analogiaAlternativa:
      'Es como encender la luz de un cuarto oscuro. No mueve ningún mueble, solo te deja ver qué hay.',
    contextoLocal: 'Revisar los recibos y carpetas guardados en la computadora familiar',
    ejemploComentado: {
      title: 'Listar el contenido de una carpeta',
      language: 'pseudocode',
      lines: [
        { code: 'ls', explanation: 'Muestra los nombres de archivos y carpetas visibles aquí.' },
        {
          code: 'ls -a',
          explanation: 'La opción -a ("all") muestra también los archivos ocultos que empiezan con punto.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'ls muestra los archivos y carpetas normales de esta ubicación.',
        output: 'boletas.txt  recetas/',
      },
      {
        lineIndex: 1,
        explanation: 'ls -a revela además los archivos ocultos que empiezan con punto.',
        output: '.git  boletas.txt  recetas/',
      },
    ],
    erroresComunes: [
      'Escribir "ls-a" todo junto sin espacio entre el comando y la opción.',
      'Pensar que ls abre los archivos: solo muestra sus nombres en lista.',
    ],
    terminosGlosario: [
      {
        term: 'archivo oculto',
        simpleDefinition:
          'Archivo cuyo nombre empieza con un punto (como .git) para no estorbar la vista diaria.',
        example: '.env o .git',
      },
      {
        term: 'opción (flag)',
        simpleDefinition:
          'Modificador corto que empieza con guion y cambia un poco cómo trabaja un comando.',
        example: 'ls -a',
      },
    ],
    resumen: {
      learnedPoints: [
        'ls lista los archivos y carpetas dentro de tu ubicación actual.',
        'ls -a incluye los archivos ocultos que empiezan con punto.',
        'Siempre va un espacio entre el comando (ls) y su opción (-a).',
      ],
      nextLessonTeaser: 'Ahora que ves las carpetas, aprenderás a entrar y salir de ellas con cd.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'git-u1-l2-e1',
        type: 'multiple_choice',
        prompt: 'Estás en la carpeta "cuentas" y quieres ver qué archivos hay adentro. ¿Qué comando escribes?',
        options: [
          { id: 'a', label: 'ls', explanation: 'Correcto: ls lista el contenido de la carpeta actual.' },
          { id: 'b', label: 'pwd', explanation: 'pwd solo te dice el nombre de la carpeta donde estás, no lo que hay adentro.' },
          { id: 'c', label: 'ver', explanation: 'La terminal usa el comando estándar ls.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Viene de la palabra inglesa "list" (listar).',
          'Son solo dos letras en minúscula.',
          'La respuesta es ls.',
        ],
        feedbackCorrect: '¡Perfecto! ls es el comando que más vas a usar para mirar alrededor.',
        feedbackWrong: 'pwd te dice dónde estás, pero para listar lo que hay adentro se usa ls.',
        xp: 10,
      },
      {
        id: 'git-u1-l2-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el comando para ver también los archivos ocultos:',
        codeTemplate: 'ls ___',
        options: ['-a', 'ocultos', '-z'],
        answer: '-a',
        hints: [
          'La opción viene de "all" (todos).',
          'Lleva un guion delante de la letra a.',
          'Toca -a.',
        ],
        feedbackCorrect: '¡Muy bien! ls -a te deja ver hasta los archivos que empiezan con punto.',
        feedbackWrong: 'Para incluir todos los archivos (incluso ocultos), la opción correcta es -a.',
        xp: 10,
      },
      {
        id: 'git-u1-l2-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'En tu carpeta "bodega" guardaste "pan.txt" y "leche.txt". ¿Qué verás al ejecutar ls?',
        code: 'ls',
        options: ['leche.txt  pan.txt', '/usuarios/bodega', 'pan.txt eliminado'],
        correctOutput: 'leche.txt  pan.txt',
        hints: [
          'ls muestra los nombres de los archivos guardados ahí.',
          'No muestra la ruta (eso es pwd) ni borra archivos.',
          'Verás leche.txt  pan.txt.',
        ],
        feedbackCorrect: '¡Exacto! ls te muestra los nombres tal como están guardados.',
        feedbackWrong: 'Recuerda: ls solo lista los archivos de la carpeta, en este caso leche.txt y pan.txt.',
        xp: 10,
      },
      {
        id: 'git-u1-l2-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Elena quiso listar todos los archivos incluyendo ocultos, pero la terminal dijo "comando no encontrado". Encuentra el error:',
        lines: ['pwd', 'ls-a'],
        bugLineIndex: 1,
        fixedLine: 'ls -a',
        hints: [
          'Mira la segunda línea con atención.',
          'Falta un espacio entre el comando y la opción.',
          'Toca la línea 2 (ls-a): debe ser ls -a.',
        ],
        feedbackCorrect: '¡Bien visto! Sin espacio, la terminal cree que "ls-a" es un comando distinto.',
        feedbackWrong: 'pwd está perfecto; el fallo está en ls-a porque falta el espacio antes de -a.',
        xp: 15,
      },
      {
        id: 'git-u1-l2-e5',
        type: 'multiple_choice',
        prompt: '¿Cuál de estos archivos es un archivo oculto que solo aparece con ls -a?',
        options: [
          { id: 'a', label: '.git', explanation: 'Correcto: empieza con un punto, así que permanece oculto por defecto.' },
          { id: 'b', label: 'cuentas.txt', explanation: 'No empieza con punto, así que ls normal ya lo muestra.' },
          { id: 'c', label: 'fotos', explanation: 'Es una carpeta visible normal.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Fíjate en el primer carácter de cada nombre.',
          'Los archivos ocultos siempre comienzan con un punto ".".',
          'La respuesta es .git.',
        ],
        feedbackCorrect: '¡Genial! Más adelante verás que Git guarda su historial justo en esa carpeta .git.',
        feedbackWrong: 'Los archivos ocultos se distinguen porque empiezan con un punto, como .git.',
        xp: 10,
      },
      {
        id: 'git-u1-l2-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena las piezas para listar todos los archivos (incluidos ocultos):',
        items: ['-a', 'ls'],
        correctOrder: ['ls', '-a'],
        hints: [
          'Primero va siempre el comando principal.',
          'Después del espacio va la opción con guion.',
          'El orden es: ls, luego -a.',
        ],
        feedbackCorrect: '¡Excelente! Comando primero, opción después: esa regla sirve en casi toda la terminal.',
        feedbackWrong: 'En la terminal primero escribes el comando (ls) y después su opción (-a).',
        xp: 10,
      },
      {
        id: 'git-u1-l2-e7',
        type: 'match_pairs',
        prompt: 'Relaciona cada comando con lo que hace:',
        pairs: [
          { id: 'p1', left: 'pwd', right: 'Muestra la ruta de tu carpeta actual' },
          { id: 'p2', left: 'ls', right: 'Muestra archivos y carpetas visibles' },
          { id: 'p3', left: 'ls -a', right: 'Muestra visibles y también ocultos' },
        ],
        hints: [
          'pwd es la brújula.',
          'ls -a agrega los archivos que empiezan con punto.',
          'Une cada comando con su acción exacta.',
        ],
        feedbackCorrect: '¡Perfecto! Ya tienes las dos herramientas básicas para explorar sin perderte.',
        feedbackWrong: 'Repasa: pwd = ruta actual, ls = visibles, ls -a = todos (incluidos ocultos).',
        xp: 15,
      },
      {
        id: 'git-u1-l2-e8',
        type: 'multiple_choice',
        prompt: 'Si ejecutas ls en una carpeta recién creada y vacía, ¿qué ocurre?',
        options: [
          { id: 'a', label: 'No muestra nombres porque todavía no hay nada adentro', explanation: 'Correcto: una carpeta vacía devuelve un resultado vacío sin error.' },
          { id: 'b', label: 'Se cierra la terminal', explanation: 'ls nunca cierra la terminal.' },
          { id: 'c', label: 'Borra la carpeta por estar vacía', explanation: 'ls solo lee, jamás borra.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en abrir un cajón vacío.',
          'No es un error: simplemente no hay nada que listar.',
          'No muestra nombres porque está vacía.',
        ],
        feedbackCorrect: '¡Exacto! Que ls no imprima nada solo significa que el cajón está limpio y vacío.',
        feedbackWrong: 'Si una carpeta está vacía, ls simplemente no muestra nombres; no es ningún error.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3: Entrar y salir de carpetas con cd y cd ..
  // =========================================================================
  {
    id: 'git-u1-l3',
    courseId: 'terminal-git',
    unitId: 'git-u1',
    order: 3,
    title: 'Caminar entre carpetas: cd y cd ..',
    subtitle: 'Entra a una subcarpeta y vuelve atrás un paso cuando quieras.',
    gancho:
      'En casa caminas de la sala a la cocina para buscar algo. Luego regresas a la sala por la misma puerta.',
    paraQue:
      'Esto sirve para moverte de una carpeta a otra sin abrir ventanas del explorador.',
    conceptAnalogy:
      'cd te hace caminar a otra carpeta. cd fotos entra a "fotos". cd .. da un paso hacia atrás.',
    dondeDejaDeParecerse:
      'Ojo: siempre deja un espacio entre cd y los dos puntos (cd ..). Si lo pegas, da error.',
    analogiaAlternativa:
      'Piensa en el botón "Atrás" de tu celular. cd entra a una carpeta y cd .. sube un nivel.',
    contextoLocal: 'Entrar y salir de carpetas de gastos, fotos y recetas',
    ejemploComentado: {
      title: 'Entrar a una carpeta y regresar',
      language: 'pseudocode',
      lines: [
        { code: 'cd cuentas', explanation: 'Entra a la carpeta "cuentas" que está aquí.' },
        { code: 'cd ..', explanation: 'Los dos puntos ".." significan "la carpeta de arriba". Regresas un nivel.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'cd cuentas te lleva adentro de la subcarpeta cuentas.',
        output: 'Ubicación: /casa/cuentas',
      },
      {
        lineIndex: 1,
        explanation: 'cd .. sube un nivel y regresas a la carpeta padre.',
        output: 'Ubicación: /casa',
      },
    ],
    erroresComunes: [
      'Escribir "cd.." sin espacio entre cd y los dos puntos.',
      'Intentar entrar a una carpeta con un nombre mal escrito o que no existe ahí.',
    ],
    terminosGlosario: [
      {
        term: 'carpeta padre',
        simpleDefinition:
          'La carpeta más grande que contiene a la carpeta donde estás ahora.',
        example: 'En /casa/cocina, "casa" es la carpeta padre de "cocina".',
      },
    ],
    resumen: {
      learnedPoints: [
        'cd nombre te mueve dentro de esa subcarpeta.',
        'cd .. (con espacio) sube un nivel hacia la carpeta padre.',
        'Puedes usar pwd después de cd para confirmar que llegaste bien.',
      ],
      nextLessonTeaser: 'En la siguiente lección crearás tus propias carpetas y archivos con mkdir y touch.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'git-u1-l3-e1',
        type: 'multiple_choice',
        prompt: 'Estás en /casa y ves la carpeta "fotos". ¿Cómo entras a ella?',
        options: [
          { id: 'a', label: 'cd fotos', explanation: 'Correcto: cd cambia tu ubicación a la carpeta fotos.' },
          { id: 'b', label: 'ls fotos', explanation: 'ls solo muestra qué hay adentro, no te mueve ahí.' },
          { id: 'c', label: 'pwd fotos', explanation: 'pwd solo informa dónde estás.' },
        ],
        correctOptionId: 'a',
        hints: [
          'El comando viene de "change directory" (cambiar carpeta).',
          'Son dos letras seguidas del nombre de la carpeta.',
          'La respuesta es cd fotos.',
        ],
        feedbackCorrect: '¡Muy bien! Con cd fotos ya estás parado dentro de /casa/fotos.',
        feedbackWrong: 'Para entrar a una carpeta siempre usamos cd seguido de un espacio y su nombre.',
        xp: 10,
      },
      {
        id: 'git-u1-l3-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Terminaste de revisar "fotos" y quieres volver un nivel atrás a /casa:',
        codeTemplate: 'cd ___',
        options: ['..', 'atras', '/'],
        answer: '..',
        hints: [
          'Se representa con dos puntos seguidos.',
          'Significa "carpeta padre".',
          'Toca ..',
        ],
        feedbackCorrect: '¡Exacto! cd .. es tu paso hacia atrás universal.',
        feedbackWrong: 'En la terminal, subir un nivel se escribe con dos puntos: cd ..',
        xp: 10,
      },
      {
        id: 'git-u1-l3-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Empiezas en /casa/bodega. Ejecutas estos dos comandos. ¿Qué imprime pwd al final?',
        code: 'cd ..\npwd',
        options: ['/casa', '/casa/bodega/..', '/bodega'],
        correctOutput: '/casa',
        hints: [
          'Estabas en /casa/bodega y subiste un nivel con cd ..',
          'La carpeta padre de bodega es casa.',
          'pwd imprimirá /casa.',
        ],
        feedbackCorrect: '¡Clavado! Subiste un nivel limpio hasta /casa.',
        feedbackWrong: 'Al hacer cd .. desde /casa/bodega, regresas a la carpeta padre: /casa.',
        xp: 10,
      },
      {
        id: 'git-u1-l3-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Pedro quiso subir a la carpeta padre pero la terminal le dio error. Toca la línea incorrecta:',
        lines: ['cd cuentas', 'cd..', 'pwd'],
        bugLineIndex: 1,
        fixedLine: 'cd ..',
        hints: [
          'Revisa los espacios entre el comando y su destino.',
          'En la línea 2 falta un espacio.',
          'Toca la línea 2 (cd..): debe escribirse cd ..',
        ],
        feedbackCorrect: '¡Excelente! Ese espacio entre cd y .. es obligatorio.',
        feedbackWrong: 'Fíjate en la línea 2: cd.. está pegado y necesita un espacio (cd ..).',
        xp: 15,
      },
      {
        id: 'git-u1-l3-e5',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Estás en /casa. Ordena los comandos para entrar a "gastos", listar lo que hay adentro y regresar a /casa:',
        items: ['cd ..', 'ls', 'cd gastos'],
        correctOrder: ['cd gastos', 'ls', 'cd ..'],
        hints: [
          'Primero debes entrar a la carpeta gastos.',
          'Una vez adentro, miras su contenido con ls y al final regresas.',
          'El orden es: cd gastos, ls, cd ..',
        ],
        feedbackCorrect: '¡Flujo impecable! Entraste, miraste y volviste sin perderte.',
        feedbackWrong: 'Primero entra con cd gastos, luego mira con ls y al final sal con cd ..',
        xp: 15,
      },
      {
        id: 'git-u1-l3-e6',
        type: 'multiple_choice',
        prompt: 'Estás en /casa y escribes "cd piscina", pero esa carpeta no existe. ¿Qué pasará?',
        options: [
          { id: 'a', label: 'La terminal avisa que no existe esa carpeta y te deja donde estabas', explanation: 'Correcto: cd nunca crea carpetas nuevas ni rompe nada si te equivocas de nombre.' },
          { id: 'b', label: 'Crea automáticamente una carpeta llamada piscina', explanation: 'cd solo camina, no crea carpetas.' },
          { id: 'c', label: 'Se borra la carpeta /casa', explanation: 'Nunca borra nada.' },
        ],
        correctOptionId: 'a',
        hints: [
          'cd solo sirve para moverte a lugares que ya existen.',
          'Si escribes mal un nombre, simplemente te avisa.',
          'Te avisa que no existe y te deja en /casa.',
        ],
        feedbackCorrect: '¡Así es! Equivocarte al escribir en cd no daña nada; solo te avisa.',
        feedbackWrong: 'cd no crea ni borra carpetas: si el nombre no existe, solo te avisa y sigues en /casa.',
        xp: 10,
      },
      {
        id: 'git-u1-l3-e7',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Entra directo a la subcarpeta "enero" que está dentro de "boletas":',
        codeTemplate: 'cd boletas/___',
        options: ['enero', '..', 'pwd'],
        answer: 'enero',
        hints: [
          'Puedes encadenar carpetas usando la barra "/".',
          'Después de boletas/ va el nombre de la subcarpeta.',
          'Toca enero.',
        ],
        feedbackCorrect: '¡Qué práctico! Puedes avanzar dos carpetas de un solo paso usando "/".',
        feedbackWrong: 'Para entrar a enero dentro de boletas, completa con enero.',
        xp: 10,
      },
      {
        id: 'git-u1-l3-e8',
        type: 'match_pairs',
        prompt: 'Une cada comando con el movimiento que produce:',
        pairs: [
          { id: 'p1', left: 'cd recetas', right: 'Entra a la carpeta recetas' },
          { id: 'p2', left: 'cd ..', right: 'Sube un nivel hacia atrás' },
          { id: 'p3', left: 'pwd', right: 'Confirma en qué carpeta quedaste' },
        ],
        hints: [
          'cd .. siempre sube un nivel.',
          'pwd confirma tu ubicación actual.',
          'Une cada comando con su efecto.',
        ],
        feedbackCorrect: '¡Dominado! Ya sabes moverte por toda tu computadora desde la terminal.',
        feedbackWrong: 'Recuerda: cd entra, cd .. retrocede un nivel y pwd confirma tu ruta.',
        xp: 15,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4: Crear carpetas y archivos con mkdir y touch
  // =========================================================================
  {
    id: 'git-u1-l4',
    courseId: 'terminal-git',
    unitId: 'git-u1',
    order: 4,
    title: 'Crear carpetas y archivos: mkdir y touch',
    subtitle: 'Arma tu propio archivero digital desde cero con dos comandos simples.',
    gancho:
      'Empieza el mes y compras un fólder nuevo para las boletas de luz. Adentro metes una hoja en blanco.',
    paraQue:
      'Esto sirve para crear carpetas y archivos nuevos en un segundo sin hacer varios clics.',
    conceptAnalogy:
      'mkdir fabrica una carpeta vacía, como comprar un fólder. touch crea un archivo en blanco, como poner una hoja nueva.',
    dondeDejaDeParecerse:
      'Ojo: mkdir solo hace carpetas y touch solo hace archivos. Evita espacios en los nombres; usa guiones.',
    analogiaAlternativa:
      'Piensa en una bodega. mkdir arma un estante nuevo y touch coloca una libreta vacía encima.',
    contextoLocal: 'Crear carpetas para gastos del mes y hojas de lista de compras',
    ejemploComentado: {
      title: 'Crear una carpeta y un archivo adentro',
      language: 'pseudocode',
      lines: [
        { code: 'mkdir mercado', explanation: 'Crea una carpeta nueva llamada "mercado".' },
        { code: 'cd mercado', explanation: 'Entra a la carpeta recién creada.' },
        { code: 'touch compras.txt', explanation: 'Crea un archivo de texto vacío llamado "compras.txt".' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'mkdir mercado crea una carpeta vacía llamada mercado.',
        output: 'Carpeta creada: mercado/',
      },
      {
        lineIndex: 1,
        explanation: 'cd mercado entra dentro de la carpeta recién creada.',
        output: 'Ubicación: /mercado',
      },
      {
        lineIndex: 2,
        explanation: 'touch compras.txt crea el archivo vacío adentro.',
        output: 'Archivo creado: compras.txt',
      },
    ],
    erroresComunes: [
      'Poner espacios en nombres de carpeta sin comillas (mejor usar guion: "lista-compras").',
      'Confundir mkdir (carpeta) con touch (archivo).',
    ],
    terminosGlosario: [
      {
        term: 'extensión de archivo',
        simpleDefinition:
          'Las letras después del punto en un archivo (como .txt o .py) que indican qué tipo de contenido guarda.',
        example: 'compras.txt es un archivo de texto simple.',
      },
    ],
    resumen: {
      learnedPoints: [
        'mkdir nombre crea una carpeta nueva.',
        'touch archivo.txt crea un archivo vacío.',
        'Usa nombres sin espacios (por ejemplo lista-pan.txt) para evitar confusiones.',
      ],
      nextLessonTeaser: 'En la próxima lección copiarás, moverás y renombrarás archivos con cp y mv.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'git-u1-l4-e1',
        type: 'multiple_choice',
        prompt: 'Quieres crear una carpeta nueva llamada "recetas". ¿Qué comando usas?',
        options: [
          { id: 'a', label: 'mkdir recetas', explanation: 'Correcto: mkdir crea una carpeta nueva.' },
          { id: 'b', label: 'touch recetas', explanation: 'touch crea un archivo vacío, no una carpeta.' },
          { id: 'c', label: 'cd recetas', explanation: 'cd solo entra a carpetas que ya existen.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Viene de "make directory" (crear carpeta).',
          'touch es para archivos; para carpetas usamos mkdir.',
          'La respuesta es mkdir recetas.',
        ],
        feedbackCorrect: '¡Excelente! mkdir crea tu carpeta nueva en un instante.',
        feedbackWrong: 'Recuerda: mkdir crea carpetas ("make directory") y touch crea archivos.',
        xp: 10,
      },
      {
        id: 'git-u1-l4-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Crea un archivo de texto vacío llamado "vuelto.txt":',
        codeTemplate: '___ vuelto.txt',
        options: ['touch', 'mkdir', 'ls'],
        answer: 'touch',
        hints: [
          'No es una carpeta, es un archivo .txt.',
          'El comando para crear un archivo vacío es touch.',
          'Toca touch.',
        ],
        feedbackCorrect: '¡Muy bien! Con touch vuelto.txt ya tienes tu hoja lista para escribir.',
        feedbackWrong: 'Para crear un archivo vacío (como vuelto.txt) el comando es touch.',
        xp: 10,
      },
      {
        id: 'git-u1-l4-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'En una carpeta vacía ejecutas estos comandos. ¿Qué mostrará ls al final?',
        code: 'mkdir panaderia\ntouch notas.txt\nls',
        options: ['notas.txt  panaderia', 'vacio', 'Error: falta carpeta'],
        correctOutput: 'notas.txt  panaderia',
        hints: [
          'Creaste una carpeta (panaderia) y un archivo (notas.txt) en el mismo lugar.',
          'ls listará ambos elementos.',
          'La salida es notas.txt  panaderia.',
        ],
        feedbackCorrect: '¡Exacto! Ambos aparecen juntos en la lista de tu carpeta.',
        feedbackWrong: 'Al crear panaderia y notas.txt aquí, ls mostrará ambos nombres.',
        xp: 10,
      },
      {
        id: 'git-u1-l4-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Marta quiso crear UNA sola carpeta llamada "gastos-enero", pero la terminal creó DOS carpetas separadas ("gastos" y "enero"). Toca la línea problemática:',
        lines: ['pwd', 'mkdir gastos enero', 'ls'],
        bugLineIndex: 1,
        fixedLine: 'mkdir gastos-enero',
        hints: [
          'Un espacio separa argumentos distintos en la terminal.',
          'Mira cómo está escrito el nombre en la línea 2.',
          'Toca la línea 2 (mkdir gastos enero): únelo con guion como mkdir gastos-enero.',
        ],
        feedbackCorrect: '¡Gran hallazgo! Usar guiones (gastos-enero) evita que la terminal parta el nombre en dos.',
        feedbackWrong: 'El error está en la línea 2: el espacio hace que mkdir cree dos carpetas distintas.',
        xp: 15,
      },
      {
        id: 'git-u1-l4-e5',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para crear la carpeta "luz", entrar a ella y crear "recibo.txt" adentro:',
        items: ['touch recibo.txt', 'cd luz', 'mkdir luz'],
        correctOrder: ['mkdir luz', 'cd luz', 'touch recibo.txt'],
        hints: [
          'Primero debes crear la carpeta antes de poder entrar.',
          'Una vez adentro de luz, creas el archivo.',
          'El orden es: mkdir luz, cd luz, touch recibo.txt.',
        ],
        feedbackCorrect: '¡Impecable! Ese trío (mkdir, cd, touch) te servirá en todos tus proyectos.',
        feedbackWrong: 'Primero crea la carpeta (mkdir luz), luego entra (cd luz) y al final crea el archivo.',
        xp: 15,
      },
      {
        id: 'git-u1-l4-e6',
        type: 'multiple_choice',
        prompt: '¿Qué nombre de archivo es más cómodo y seguro para trabajar en la terminal?',
        options: [
          { id: 'a', label: 'lista-mercado.txt', explanation: 'Correcto: sin espacios, en minúsculas y con extensión clara.' },
          { id: 'b', label: 'Mi Lista Del Mercado Final.txt', explanation: 'Los espacios y mayúsculas obligan a usar comillas y provocan errores.' },
          { id: 'c', label: 'archivo 1 2 3', explanation: 'Tiene espacios y no indica extensión.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Evita espacios en blanco en los nombres.',
          'Las minúsculas con guiones son el hábito más limpio.',
          'La mejor opción es lista-mercado.txt.',
        ],
        feedbackCorrect: '¡Excelente hábito! Usar minúsculas y guiones ahorra muchos dolores de cabeza.',
        feedbackWrong: 'En la terminal conviene evitar espacios: lista-mercado.txt es mucho más limpio.',
        xp: 10,
      },
      {
        id: 'git-u1-l4-e7',
        type: 'match_pairs',
        prompt: 'Une cada acción con su comando:',
        pairs: [
          { id: 'p1', left: 'Crear una carpeta nueva', right: 'mkdir' },
          { id: 'p2', left: 'Crear un archivo vacío', right: 'touch' },
          { id: 'p3', left: 'Entrar a una carpeta', right: 'cd' },
        ],
        hints: [
          'mkdir = make directory (carpeta).',
          'touch = hoja en blanco (archivo).',
          'cd = cambiar de carpeta.',
        ],
        feedbackCorrect: '¡Muy bien! Ya sabes construir estructuras enteras de carpetas.',
        feedbackWrong: 'Repasa: mkdir crea carpetas, touch crea archivos y cd entra a una carpeta.',
        xp: 15,
      },
      {
        id: 'git-u1-l4-e8',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el comando para crear la carpeta "boletas-marzo":',
        codeTemplate: 'mkdir ___',
        options: ['boletas-marzo', 'boletas marzo', '..'],
        answer: 'boletas-marzo',
        hints: [
          'Evita espacios para no crear dos carpetas.',
          'Usa el guion medio.',
          'Toca boletas-marzo.',
        ],
        feedbackCorrect: '¡Listo! Una sola carpeta bien nombrada y fácil de encontrar.',
        feedbackWrong: 'Usa boletas-marzo con guion para crear una sola carpeta.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5: Copiar, mover y renombrar sin miedo (cp y mv)
  // =========================================================================
  {
    id: 'git-u1-l5',
    courseId: 'terminal-git',
    unitId: 'git-u1',
    order: 5,
    title: 'Copiar y mover archivos: cp y mv',
    subtitle: 'Saca copias de respaldo, ordena tus carpetas y cambia nombres sin miedo.',
    gancho:
      'Antes de prestar una receta familiar escrita a mano, le sacas una fotocopia por si se mancha.',
    paraQue:
      'Esto sirve para guardar copias de respaldo, ordenar archivos y cambiarles el nombre.',
    conceptAnalogy:
      'cp es la fotocopiadora: deja el original y crea una copia. mv mueve el archivo o le cambia el nombre.',
    dondeDejaDeParecerse:
      'Ojo: siempre escribe primero el origen y después el destino. Si los inviertes, puedes sobreescribir algo.',
    analogiaAlternativa:
      'Con cp terminas con dos hojas iguales. Con mv sigues teniendo una hoja, pero en otro lugar o con otro título.',
    contextoLocal: 'Hacer copias de respaldo de presupuestos y mover recibos a su mes',
    ejemploComentado: {
      title: 'Copiar un respaldo y renombrar un archivo',
      language: 'pseudocode',
      lines: [
        { code: 'cp presupuesto.txt respaldo.txt', explanation: 'Crea una copia llamada "respaldo.txt" sin tocar el original.' },
        { code: 'mv recibo.txt marzo/', explanation: 'Mueve "recibo.txt" dentro de la carpeta "marzo".' },
        { code: 'mv borrador.txt final.txt', explanation: 'Cambia el nombre de "borrador.txt" a "final.txt".' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'cp duplica presupuesto.txt y crea respaldo.txt sin tocar el original.',
        output: 'presupuesto.txt  respaldo.txt',
      },
      {
        lineIndex: 1,
        explanation: 'mv traslada recibo.txt adentro de la carpeta marzo/.',
        output: 'marzo/recibo.txt',
      },
      {
        lineIndex: 2,
        explanation: 'mv renombra borrador.txt a final.txt en el mismo lugar.',
        output: 'final.txt',
      },
    ],
    erroresComunes: [
      'Invertir el orden: siempre va primero el archivo origen y después el destino.',
      'Confundir cp (deja dos archivos) con mv (mueve o renombra el único archivo).',
    ],
    terminosGlosario: [
      {
        term: 'respaldo (backup)',
        simpleDefinition:
          'Copia de seguridad de un archivo importante para no perderlo si algo sale mal.',
        example: 'cp gastos.txt gastos-copia.txt',
      },
    ],
    resumen: {
      learnedPoints: [
        'cp origen destino duplica un archivo dejando intacto el original.',
        'mv origen destino mueve un archivo a otra carpeta o le cambia el nombre.',
        'Siempre escribe primero el origen y luego el destino.',
      ],
      nextLessonTeaser: 'Cierra la unidad con tu mini proyecto guiado: organiza las cuentas de la casa.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'git-u1-l5-e1',
        type: 'multiple_choice',
        prompt: 'Quieres sacar una copia de seguridad de "cuentas.txt" llamada "cuentas-copia.txt" sin borrar el original. ¿Qué comando usas?',
        options: [
          { id: 'a', label: 'cp cuentas.txt cuentas-copia.txt', explanation: 'Correcto: cp duplica el archivo y conserva ambos.' },
          { id: 'b', label: 'mv cuentas.txt cuentas-copia.txt', explanation: 'mv renombraría el original y solo te quedaría uno.' },
          { id: 'c', label: 'touch cuentas-copia.txt', explanation: 'touch crearía un archivo vacío, no una copia.' },
        ],
        correctOptionId: 'a',
        hints: [
          'El comando viene de "copy" (copiar).',
          'Necesitas conservar el original y tener además la copia.',
          'La respuesta es cp cuentas.txt cuentas-copia.txt.',
        ],
        feedbackCorrect: '¡Perfecto! Ahora tienes tu original a salvo y tu copia lista.',
        feedbackWrong: 'Para duplicar conservando el original se usa cp, no mv ni touch.',
        xp: 10,
      },
      {
        id: 'git-u1-l5-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Cambia el nombre de "nota.txt" a "mercado.txt":',
        codeTemplate: '___ nota.txt mercado.txt',
        options: ['mv', 'cp', 'pwd'],
        answer: 'mv',
        hints: [
          'No quieres dos archivos, solo renombrar el que ya tienes.',
          'En la terminal, renombrar se hace con el comando de mover.',
          'Toca mv.',
        ],
        feedbackCorrect: '¡Muy bien! mv sirve tanto para mover de carpeta como para renombrar.',
        feedbackWrong: 'Renombrar sin duplicar se hace con mv (move).',
        xp: 10,
      },
      {
        id: 'git-u1-l5-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Tienes solo "pan.txt". Ejecutas estos comandos. ¿Qué mostrará ls?',
        code: 'cp pan.txt pan-backup.txt\nls',
        options: ['pan-backup.txt  pan.txt', 'pan-backup.txt', 'pan.txt'],
        correctOutput: 'pan-backup.txt  pan.txt',
        hints: [
          'cp es una fotocopiadora: conserva el archivo original.',
          'Terminarás con dos archivos en la carpeta.',
          'Verás pan-backup.txt  pan.txt.',
        ],
        feedbackCorrect: '¡Exacto! El original sigue ahí junto a su copia de respaldo.',
        feedbackWrong: 'Recuerda que cp duplica: tendrás tanto pan.txt como pan-backup.txt.',
        xp: 10,
      },
      {
        id: 'git-u1-l5-e4',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Ahora tienes solo "borrador.txt" y ejecutas mv. ¿Qué mostrará ls?',
        code: 'mv borrador.txt listo.txt\nls',
        options: ['listo.txt', 'borrador.txt  listo.txt', 'borrador.txt'],
        correctOutput: 'listo.txt',
        hints: [
          'mv no duplica: cambia el nombre del único archivo.',
          '"borrador.txt" pasa a llamarse "listo.txt".',
          'Verás solo listo.txt.',
        ],
        feedbackCorrect: '¡Clavado! Ya distingues al instante cuándo usar cp y cuándo mv.',
        feedbackWrong: 'mv renombra el mismo archivo, así que solo queda listo.txt.',
        xp: 10,
      },
      {
        id: 'git-u1-l5-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Luis quiso copiar "receta.txt" hacia "receta-copia.txt", pero le dijo que el archivo origen no existe. Toca la línea con el orden invertido:',
        lines: ['ls', 'cp receta-copia.txt receta.txt'],
        bugLineIndex: 1,
        fixedLine: 'cp receta.txt receta-copia.txt',
        hints: [
          'En cp siempre va primero el archivo que YA existe.',
          'Mira el orden de los dos nombres en la línea 2.',
          'Toca la línea 2: primero va receta.txt y después receta-copia.txt.',
        ],
        feedbackCorrect: '¡Buen ojo! Regla de oro: siempre origen primero, destino después.',
        feedbackWrong: 'En la línea 2 el orden está al revés: el archivo que ya existe (receta.txt) debe ir primero.',
        xp: 15,
      },
      {
        id: 'git-u1-l5-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena las piezas para mover "luz.txt" dentro de la carpeta "abril/":',
        items: ['abril/', 'mv', 'luz.txt'],
        correctOrder: ['mv', 'luz.txt', 'abril/'],
        hints: [
          'Empieza con el comando mv.',
          'Luego el archivo que mueves y al final la carpeta destino.',
          'El orden es: mv, luz.txt, abril/.',
        ],
        feedbackCorrect: '¡Excelente! luz.txt quedó ordenado dentro de abril/.',
        feedbackWrong: 'Recuerda la fórmula: comando (mv) + origen (luz.txt) + destino (abril/).',
        xp: 15,
      },
      {
        id: 'git-u1-l5-e7',
        type: 'match_pairs',
        prompt: 'Conecta cada objetivo con el comando adecuado:',
        pairs: [
          { id: 'p1', left: 'Duplicar un archivo', right: 'cp' },
          { id: 'p2', left: 'Cambiar el nombre de un archivo', right: 'mv' },
          { id: 'p3', left: 'Crear una carpeta nueva', right: 'mkdir' },
        ],
        hints: [
          'cp = copiar.',
          'mv = mover o renombrar.',
          'mkdir = crear carpeta.',
        ],
        feedbackCorrect: '¡Sólido! Tienes todo listo para el mini proyecto de la Unidad 1.',
        feedbackWrong: 'Repasa: cp duplica, mv renombra o mueve, y mkdir crea carpetas.',
        xp: 15,
      },
      {
        id: 'git-u1-l5-e8',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Mueve "boleta.txt" hacia la carpeta padre (".."):',
        codeTemplate: 'mv boleta.txt ___',
        options: ['..', 'touch', 'ls'],
        answer: '..',
        hints: [
          '¿Cómo representamos la carpeta de arriba?',
          'Son los mismos dos puntos que aprendiste con cd.',
          'Toca ..',
        ],
        feedbackCorrect: '¡Genial! Los símbolos como ".." funcionan en todos los comandos de la terminal.',
        feedbackWrong: 'Para apuntar a la carpeta padre en mv también usamos los dos puntos (..).',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO): Organiza la carpeta de cuentas de la casa
  // =========================================================================
  {
    id: 'git-u1-l6',
    courseId: 'terminal-git',
    unitId: 'git-u1',
    order: 6,
    title: 'Mini proyecto: Cuentas de la casa',
    subtitle: 'Combina pwd, ls, cd, mkdir, touch, cp y mv para ordenar tus archivos reales.',
    gancho:
      'Llega fin de mes con boletas regadas en el escritorio. Vamos a ordenarlas en dos minutos desde la terminal.',
    paraQue:
      'Esto sirve para combinar varios comandos pequeños y resolver una tarea real de principio a fin.',
    conceptAnalogy:
      'Organizar carpetas con comandos es como armar un archivero real. Creas la caja, pones separadores y guardas un respaldo.',
    dondeDejaDeParecerse:
      'Ojo: no puedes entrar a una carpeta que aún no existe. Primero se crea con mkdir y luego se entra con cd.',
    analogiaAlternativa:
      'Es igual que ordenar una alacena. Primero miras qué hay. Luego armas envases con etiqueta y acomodas cada producto.',
    contextoLocal: 'Ordenar las cuentas mensuales de luz, agua y compras de la bodega',
    ejemploComentado: {
      title: 'Flujo completo de organización',
      language: 'pseudocode',
      lines: [
        { code: 'mkdir cuentas-casa', explanation: 'Crea la carpeta principal.' },
        { code: 'cd cuentas-casa', explanation: 'Entra a la carpeta principal.' },
        { code: 'mkdir mayo', explanation: 'Crea la subcarpeta del mes.' },
        { code: 'touch mayo/luz.txt', explanation: 'Crea el archivo dentro de mayo.' },
        { code: 'cp mayo/luz.txt mayo/luz-copia.txt', explanation: 'Guarda un respaldo seguro.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Creas la carpeta principal cuentas-casa.',
        output: 'Carpeta: cuentas-casa/',
      },
      {
        lineIndex: 2,
        explanation: 'Creas la subcarpeta mayo adentro de cuentas-casa.',
        output: 'cuentas-casa/mayo/',
      },
      {
        lineIndex: 4,
        explanation: 'Creas la copia de respaldo luz-copia.txt.',
        output: 'mayo/luz.txt  mayo/luz-copia.txt',
      },
    ],
    erroresComunes: [
      'Intentar entrar a una carpeta antes de crearla.',
      'Olvidar confirmar con pwd o ls dónde estás antes de mover archivos.',
    ],
    terminosGlosario: [
      {
        term: 'flujo de trabajo',
        simpleDefinition:
          'Secuencia ordenada de pasos que repites para completar una tarea sin errores.',
        example: 'Crear carpeta -> entrar -> crear archivo -> respaldar.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Ya puedes orientarte, explorar, crear, copiar y mover archivos desde la terminal.',
        'Combinar comandos pequeños resuelve tareas reales con rapidez y orden.',
        'Siempre puedes usar pwd y ls para revisar tus pasos con tranquilidad.',
      ],
      nextLessonTeaser: 'En la Unidad 2 conocerás Git para guardar versiones seguras de cualquier proyecto.',
    },
    estimatedMinutes: 5,
    xpReward: 40,
    isMiniProject: true,
    exercises: [
      {
        id: 'git-u1-l6-e1',
        type: 'multiple_choice',
        prompt: 'Paso 1 del proyecto: acabas de abrir la terminal. ¿Qué comando te confirma dónde estás antes de empezar?',
        options: [
          { id: 'a', label: 'pwd', explanation: 'Correcto: siempre conviene mirar dónde estás parado primero.' },
          { id: 'b', label: 'cp', explanation: 'cp copia archivos, no te muestra tu ruta.' },
          { id: 'c', label: 'mkdir', explanation: 'mkdir crea carpetas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Es tu brújula de tres letras.',
          'Print Working Directory.',
          'La respuesta es pwd.',
        ],
        feedbackCorrect: '¡Gran comienzo! Revisar tu ubicación evita crear carpetas en el lugar equivocado.',
        feedbackWrong: 'Antes de crear carpetas, usa pwd para saber exactamente dónde estás.',
        xp: 10,
      },
      {
        id: 'git-u1-l6-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Paso 2: crea la carpeta principal "cuentas-casa":',
        codeTemplate: '___ cuentas-casa',
        options: ['mkdir', 'touch', 'cd'],
        answer: 'mkdir',
        hints: [
          'Vamos a crear una carpeta nueva.',
          'Recuerda "make directory".',
          'Toca mkdir.',
        ],
        feedbackCorrect: '¡Listo! Ya tienes la carpeta principal cuentas-casa.',
        feedbackWrong: 'Para crear una carpeta nueva usamos mkdir.',
        xp: 10,
      },
      {
        id: 'git-u1-l6-e3',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Paso 3: ordena los comandos para entrar a "cuentas-casa", crear la subcarpeta "mayo" y crear "bodega.txt" adentro:',
        items: ['touch mayo/bodega.txt', 'mkdir mayo', 'cd cuentas-casa'],
        correctOrder: ['cd cuentas-casa', 'mkdir mayo', 'touch mayo/bodega.txt'],
        hints: [
          'Primero entra a cuentas-casa.',
          'Luego crea mayo y al final el archivo dentro de mayo.',
          'Orden: cd cuentas-casa, mkdir mayo, touch mayo/bodega.txt.',
        ],
        feedbackCorrect: '¡Excelente! Tu estructura cuentas-casa/mayo/bodega.txt ya existe.',
        feedbackWrong: 'Primero entra con cd cuentas-casa, crea mayo con mkdir y luego toca el archivo.',
        xp: 15,
      },
      {
        id: 'git-u1-l6-e4',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Paso 4: guarda una copia de respaldo de "bodega.txt" dentro de "mayo":',
        codeTemplate: '___ mayo/bodega.txt mayo/bodega-respaldo.txt',
        options: ['cp', 'mv', 'ls'],
        answer: 'cp',
        hints: [
          'Queremos conservar el archivo original y crear un respaldo.',
          'La fotocopiadora de la terminal es cp.',
          'Toca cp.',
        ],
        feedbackCorrect: '¡Muy bien! Ya tienes copia de respaldo sin tocar el original.',
        feedbackWrong: 'Para hacer una copia de seguridad sin perder el original usamos cp.',
        xp: 10,
      },
      {
        id: 'git-u1-l6-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Paso 5: alguien intentó mover "agua.txt" dentro de "mayo/", pero escribió mal un comando. Encuentra el error:',
        lines: ['cd cuentas-casa', 'touch agua.txt', 'mv mayo/ agua.txt'],
        bugLineIndex: 2,
        fixedLine: 'mv agua.txt mayo/',
        hints: [
          'Revisa la última línea.',
          'Recuerda la regla: primero origen, luego destino.',
          'Toca la línea 3 (mv mayo/ agua.txt): debe ser mv agua.txt mayo/.',
        ],
        feedbackCorrect: '¡Atrapado! Siempre va primero el archivo que mueves y después la carpeta destino.',
        feedbackWrong: 'En la línea 3 el orden está al revés: primero agua.txt y después mayo/.',
        xp: 15,
      },
      {
        id: 'git-u1-l6-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Paso 6: entras a "mayo" y ejecutas ls. ¿Qué archivos deberías ver ahora?',
        code: 'cd mayo\nls',
        options: [
          'agua.txt  bodega-respaldo.txt  bodega.txt',
          'cuentas-casa',
          'No hay archivos',
        ],
        correctOutput: 'agua.txt  bodega-respaldo.txt  bodega.txt',
        hints: [
          'Dentro de mayo creaste bodega.txt, hiciste su respaldo y moviste agua.txt.',
          'Deberían aparecer los tres archivos.',
          'La salida es agua.txt  bodega-respaldo.txt  bodega.txt.',
        ],
        feedbackCorrect: '¡Todo ordenado y verificado! Tres archivos claros en su carpeta del mes.',
        feedbackWrong: 'Dentro de mayo pusiste bodega.txt, bodega-respaldo.txt y moviste agua.txt.',
        xp: 10,
      },
      {
        id: 'git-u1-l6-e7',
        type: 'match_pairs',
        prompt: 'Repaso rápido de tu caja de herramientas de la Unidad 1:',
        pairs: [
          { id: 'p1', left: 'pwd', right: 'Saber dónde estoy' },
          { id: 'p2', left: 'ls -a', right: 'Ver todos los archivos (incluso ocultos)' },
          { id: 'p3', left: 'cd ..', right: 'Subir a la carpeta padre' },
          { id: 'p4', left: 'mv', right: 'Mover o renombrar' },
        ],
        hints: [
          'pwd = ubicación, cd .. = volver un nivel.',
          'ls -a incluye ocultos y mv mueve o renombra.',
          'Une cada comando con su función.',
        ],
        feedbackCorrect: '¡Dominas la terminal básica! Cero miedo a la pantalla de texto.',
        feedbackWrong: 'Revisa los cuatro pares: pwd (ubicación), ls -a (todos), cd .. (subir), mv (mover).',
        xp: 15,
      },
      {
        id: 'git-u1-l6-e8',
        type: 'multiple_choice',
        prompt: '¿Qué comando usarías al final para volver de "mayo" a "cuentas-casa"?',
        options: [
          { id: 'a', label: 'cd ..', explanation: 'Correcto: subes un nivel exacto de mayo a cuentas-casa.' },
          { id: 'b', label: 'mkdir ..', explanation: 'mkdir intenta crear una carpeta, no caminar.' },
          { id: 'c', label: 'touch ..', explanation: 'touch es para crear archivos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'cuentas-casa es la carpeta padre de mayo.',
          'Para subir un nivel usamos cd con dos puntos.',
          'La respuesta es cd ..',
        ],
        feedbackCorrect: '¡Felicidades! Completaste la Unidad 1 y ya te mueves con soltura en la terminal.',
        feedbackWrong: 'Para subir un nivel desde mayo hacia su carpeta padre cuentas-casa, usa cd ..',
        xp: 15,
      },
    ],
  },
];
