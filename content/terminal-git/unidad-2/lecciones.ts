import type { Lesson } from '@/features/exercises/schema';

export const TERMINAL_GIT_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Qué es Git y git init
  // =========================================================================
  {
    id: 'git-u2-l1',
    courseId: 'terminal-git',
    unitId: 'git-u2',
    order: 1,
    title: 'Tu cuaderno de versiones: git init',
    subtitle: 'Entiende para qué sirve Git y cómo activarlo en una carpeta.',
    gancho:
      '¿Alguna vez guardaste "receta.doc", "receta_final.doc" y "receta_final_ahora_si.doc" por miedo a perder cambios?',
    paraQue:
      'Esto sirve para activar un historial automático de versiones en cualquier carpeta importante.',
    conceptAnalogy:
      'Git es un álbum de fotos automático para tu carpeta. Con git init lo activas una sola vez. Así guardas versiones sin duplicar archivos.',
    dondeDejaDeParecerse:
      'Ojo: git init solo activa el álbum en esa carpeta. Todavía no guarda fotos hasta que uses git add y git commit.',
    analogiaAlternativa:
      'Imagina un cuaderno con marcadores de página. Si una hoja sale mal, regresas al marcador anterior en un segundo.',
    contextoLocal: 'Guardar versiones de la lista de precios de una bodega sin perder la anterior',
    ejemploComentado: {
      title: 'Activar Git en tu proyecto',
      language: 'pseudocode',
      lines: [
        { code: 'cd precios-bodega', explanation: 'Entras a la carpeta que quieres proteger.' },
        { code: 'git init', explanation: 'Crea una carpeta oculta .git que llevará el historial de versiones.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Entras a la carpeta precios-bodega para activar Git ahí adentro.',
        output: 'Ubicación: /precios-bodega',
      },
      {
        lineIndex: 1,
        explanation: 'git init crea la carpeta oculta .git con tu álbum de versiones.',
        output: 'Repositorio Git inicializado en /precios-bodega/.git',
      },
    ],
    erroresComunes: [
      'Ejecutar git init fuera de la carpeta del proyecto (por ejemplo en todo tu disco).',
      'Borrar la carpeta oculta .git pensando que es basura: ahí vive todo tu historial.',
    ],
    terminosGlosario: [
      {
        term: 'Git',
        simpleDefinition:
          'Herramienta que guarda un historial ordenado de versiones de tus archivos para poder volver atrás cuando quieras.',
        example: 'git init',
      },
      {
        term: 'repositorio',
        simpleDefinition:
          'Carpeta que ya está protegida y vigilada por Git (contiene su carpeta oculta .git).',
        example: 'Al ejecutar git init, tu carpeta se vuelve un repositorio.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Git evita tener decenas de copias "final_final_2" de un mismo archivo.',
        'git init activa Git una sola vez dentro de la carpeta de tu proyecto.',
        'Una carpeta vigilada por Git se llama repositorio.',
      ],
      nextLessonTeaser: 'En la próxima lección revisarás qué archivos cambiaron con git status.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'git-u2-l1-e1',
        type: 'multiple_choice',
        prompt: 'Quieres empezar a guardar el historial de versiones dentro de tu carpeta "recetas-casa". ¿Qué comando ejecutas una sola vez ahí adentro?',
        options: [
          { id: 'a', label: 'git init', explanation: 'Correcto: git init inicia el repositorio en esa carpeta.' },
          { id: 'b', label: 'mkdir git', explanation: 'Eso solo crea una carpeta vacía llamada git, no activa el historial.' },
          { id: 'c', label: 'ls -a', explanation: 'ls -a solo muestra archivos ocultos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Todos los comandos de Git empiezan con la palabra git.',
          'Viene de "initialize" (iniciar).',
          'La respuesta es git init.',
        ],
        feedbackCorrect: '¡Excelente! Tu carpeta ahora es un repositorio listo para guardar versiones.',
        feedbackWrong: 'Para activar Git en una carpeta siempre escribimos git init.',
        xp: 10,
      },
      {
        id: 'git-u2-l1-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el comando para convertir tu carpeta actual en un repositorio:',
        codeTemplate: 'git ___',
        options: ['init', 'crear', 'pwd'],
        answer: 'init',
        hints: [
          'Es la abreviatura de iniciar en inglés.',
          'Son cuatro letras: i-n-i-t.',
          'Toca init.',
        ],
        feedbackCorrect: '¡Muy bien! Con git init ya se creó la carpeta oculta .git.',
        feedbackWrong: 'El comando para iniciar un repositorio es git init.',
        xp: 10,
      },
      {
        id: 'git-u2-l1-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Ejecutas git init en una carpeta vacía y luego miras los archivos ocultos con ls -a. ¿Qué carpeta nueva aparecerá?',
        code: 'git init\nls -a',
        options: ['.git', 'historial.doc', 'version_1.txt'],
        correctOutput: '.git',
        hints: [
          'Es una carpeta oculta, así que empieza con un punto.',
          'Lleva el nombre de la herramienta.',
          'Aparecerá .git.',
        ],
        feedbackCorrect: '¡Exacto! Dentro de .git se guarda tu historial sin ensuciar tus archivos diarios.',
        feedbackWrong: 'git init crea una carpeta oculta llamada .git donde guarda todo el historial.',
        xp: 10,
      },
      {
        id: 'git-u2-l1-e4',
        type: 'multiple_choice',
        prompt: '¿Qué problema resuelve Git en la vida diaria?',
        options: [
          { id: 'a', label: 'Llevar un historial ordenado de versiones y volver atrás si algo falla', explanation: 'Correcto: ese es el corazón de Git.' },
          { id: 'b', label: 'Acelerar el Wi-Fi de la casa', explanation: 'Git trabaja con tus archivos, incluso sin internet.' },
          { id: 'c', label: 'Cambiar el color de la pantalla', explanation: 'Git no modifica colores de pantalla.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en "archivo_final_final_v3".',
          'Sirve para guardar versiones seguras y recuperar cambios.',
          'Lleva un historial ordenado de versiones.',
        ],
        feedbackCorrect: '¡Clavado! Además Git funciona offline en tu propia computadora.',
        feedbackWrong: 'Git sirve para guardar versiones ordenadas de tus archivos y volver atrás si lo necesitas.',
        xp: 10,
      },
      {
        id: 'git-u2-l1-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Jorge quiso iniciar Git dentro de "mi-bodega", pero activó Git ANTES de entrar a la carpeta. Toca la línea que quedó en el lugar equivocado:',
        lines: ['mkdir mi-bodega', 'git init', 'cd mi-bodega'],
        bugLineIndex: 1,
        fixedLine: 'cd mi-bodega',
        hints: [
          'Debes entrar a la carpeta ANTES de ejecutar git init.',
          'Mira el orden entre la línea 2 y la línea 3.',
          'Toca la línea 2 (git init): primero había que entrar con cd mi-bodega.',
        ],
        feedbackCorrect: '¡Excelente criterio! Siempre entra a tu proyecto antes de correr git init.',
        feedbackWrong: 'El error está en la línea 2: ejecutó git init antes de hacer cd mi-bodega.',
        xp: 15,
      },
      {
        id: 'git-u2-l1-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos correctos para crear la carpeta "presupuesto" y convertirla en repositorio:',
        items: ['git init', 'cd presupuesto', 'mkdir presupuesto'],
        correctOrder: ['mkdir presupuesto', 'cd presupuesto', 'git init'],
        hints: [
          'Primero crea la carpeta.',
          'Después entra a ella y al final inicia Git.',
          'Orden: mkdir presupuesto, cd presupuesto, git init.',
        ],
        feedbackCorrect: '¡Perfecto! Así se empieza cualquier proyecto limpio con Git.',
        feedbackWrong: 'Primero crea la carpeta (mkdir), luego entra (cd) y al final activa Git (git init).',
        xp: 15,
      },
      {
        id: 'git-u2-l1-e7',
        type: 'match_pairs',
        prompt: 'Une cada término con su significado simple:',
        pairs: [
          { id: 'p1', left: 'Git', right: 'Álbum de versiones de tus archivos' },
          { id: 'p2', left: 'repositorio', right: 'Carpeta protegida por Git' },
          { id: 'p3', left: '.git', right: 'Carpeta oculta donde vive el historial' },
        ],
        hints: [
          'repositorio es la carpeta del proyecto vigilada por Git.',
          '.git es la carpeta oculta que no debes borrar.',
          'Une cada término con su definición.',
        ],
        feedbackCorrect: '¡Muy bien! Ya dominas los primeros conceptos de control de versiones.',
        feedbackWrong: 'Repasa: Git = herramienta de versiones, repositorio = carpeta protegida, .git = historial oculto.',
        xp: 15,
      },
      {
        id: 'git-u2-l1-e8',
        type: 'multiple_choice',
        prompt: '¿Necesitas ejecutar git init todos los días en el mismo proyecto?',
        options: [
          { id: 'a', label: 'No, solo una vez al comenzar el proyecto', explanation: 'Correcto: una vez creada la carpeta .git, el repositorio queda listo para siempre.' },
          { id: 'b', label: 'Sí, antes de cada archivo nuevo', explanation: 'No hace falta repetirlo.' },
          { id: 'c', label: 'Sí, cada vez que apagas la computadora', explanation: 'La carpeta .git queda guardada en el disco.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en abrir un cuaderno nuevo: solo lo compras una vez.',
          'Después solo vas anotando versiones.',
          'Solo se ejecuta una vez al empezar.',
        ],
        feedbackCorrect: '¡Exacto! git init es un único paso inicial por proyecto.',
        feedbackWrong: 'git init solo se ejecuta una vez por proyecto; después el repositorio ya está activo.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2: Revisar qué cambió con git status
  // =========================================================================
  {
    id: 'git-u2-l2',
    courseId: 'terminal-git',
    unitId: 'git-u2',
    order: 2,
    title: 'Mirar el estado actual: git status',
    subtitle: 'Pregunta a Git qué archivos cambiaron o faltan guardar antes de dar el siguiente paso.',
    gancho:
      'Antes de cerrar la bodega de noche, miras el mostrador para ver qué quedó pendiente de anotar.',
    paraQue:
      'Esto sirve para revisar qué archivos cambiaste hoy antes de guardar una versión.',
    conceptAnalogy:
      'git status es tu tablero de resumen. Te dice qué archivos son nuevos, cuáles editaste y cuáles están listos.',
    dondeDejaDeParecerse:
      'Ojo: git status solo mira e informa. Nunca cambia ni borra nada; puedes usarlo siempre sin miedo.',
    analogiaAlternativa:
      'Es como preguntarle a un ayudante ordenado: "¿Qué hojas tocamos hoy que todavía no archivamos?".',
    contextoLocal: 'Revisar qué archivos de precios o cuentas cambiaste hoy',
    ejemploComentado: {
      title: 'Consultar el estado de tu repositorio',
      language: 'pseudocode',
      lines: [
        { code: 'touch precios.txt', explanation: 'Creas un archivo nuevo en tu repositorio.' },
        { code: 'git status', explanation: 'Git te avisa que "precios.txt" es nuevo y aún no está guardado.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Creas un archivo vacío llamado precios.txt en la carpeta.',
        output: 'Archivo creado: precios.txt',
      },
      {
        lineIndex: 1,
        explanation: 'git status detecta precios.txt y avisa que aún no tiene seguimiento.',
        output: 'Archivos sin seguimiento: precios.txt',
      },
    ],
    erroresComunes: [
      'Tener miedo a ejecutar git status: igual que pwd, solo lee e informa, nunca rompe nada.',
      'No leer el mensaje de git status: casi siempre te sugiere el siguiente comando exacto.',
    ],
    terminosGlosario: [
      {
        term: 'archivo sin seguimiento (untracked)',
        simpleDefinition:
          'Archivo nuevo que existe en tu carpeta pero que Git todavía no ha guardado ninguna vez.',
        example: 'Acabas de crear precios.txt y git status lo marca como nuevo.',
      },
    ],
    resumen: {
      learnedPoints: [
        'git status es el comando más seguro y útil para saber qué pasa en tu repositorio.',
        'Te distingue entre archivos nuevos, modificados y listos para guardar.',
        'Puedes ejecutarlo tantas veces como quieras sin modificar nada.',
      ],
      nextLessonTeaser: 'En la próxima lección tomarás tu primera foto oficial con git add y git commit.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'git-u2-l2-e1',
        type: 'multiple_choice',
        prompt: 'Editaste dos archivos y no recuerdas cuáles eran. ¿Qué comando le pregunta a Git qué cambió?',
        options: [
          { id: 'a', label: 'git status', explanation: 'Correcto: git status te muestra el resumen exacto de tus cambios.' },
          { id: 'b', label: 'git init', explanation: 'git init solo se usa al inicio para crear el repositorio.' },
          { id: 'c', label: 'pwd', explanation: 'pwd solo muestra tu ruta de carpetas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Empieza con git seguido de la palabra "estado" en inglés.',
          'Es git + status.',
          'La respuesta es git status.',
        ],
        feedbackCorrect: '¡Muy bien! Cuando tengas dudas en Git, ejecuta git status primero.',
        feedbackWrong: 'Para ver qué archivos cambiaron o son nuevos, usa siempre git status.',
        xp: 10,
      },
      {
        id: 'git-u2-l2-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Consulta el estado de tu repositorio:',
        codeTemplate: 'git ___',
        options: ['status', 'ls', 'init'],
        answer: 'status',
        hints: [
          'Queremos ver el estado actual.',
          'Se escribe status.',
          'Toca status.',
        ],
        feedbackCorrect: '¡Perfecto! git status será tu mejor compañero en todo el curso.',
        feedbackWrong: 'El comando para revisar el estado es git status.',
        xp: 10,
      },
      {
        id: 'git-u2-l2-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Acabas de crear "pan.txt" con touch y corres git status. ¿Cómo describirá Git a "pan.txt"?',
        code: 'touch pan.txt\ngit status',
        options: [
          'Archivo nuevo sin seguimiento (pan.txt)',
          'pan.txt borrado',
          'Todo guardado sin cambios',
        ],
        correctOutput: 'Archivo nuevo sin seguimiento (pan.txt)',
        hints: [
          'pan.txt acaba de nacer y Git aún no lo ha guardado.',
          'Lo mostrará como archivo nuevo sin seguimiento.',
          'La respuesta es Archivo nuevo sin seguimiento (pan.txt).',
        ],
        feedbackCorrect: '¡Exacto! Git detecta al instante que apareció un archivo nuevo en tu carpeta.',
        feedbackWrong: 'Como recién creaste pan.txt, Git te avisará que es un archivo nuevo sin seguimiento.',
        xp: 10,
      },
      {
        id: 'git-u2-l2-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Sofía quiso revisar el estado pero olvidó el espacio entre git y status. Toca la línea con el error:',
        lines: ['cd mi-bodega', 'gitstatus'],
        bugLineIndex: 1,
        fixedLine: 'git status',
        hints: [
          'Todos los comandos de Git llevan un espacio después de "git".',
          'Mira la línea 2.',
          'Toca la línea 2 (gitstatus): debe ser git status.',
        ],
        feedbackCorrect: '¡Buen ojo! Siempre va un espacio: git status.',
        feedbackWrong: 'La línea 2 está pegada: debe escribirse git status con espacio.',
        xp: 15,
      },
      {
        id: 'git-u2-l2-e5',
        type: 'multiple_choice',
        prompt: 'Si git status dice "nada para guardar, árbol de trabajo limpio", ¿qué significa?',
        options: [
          { id: 'a', label: 'Que todos tus cambios ya están guardados y no falta nada pendiente', explanation: 'Correcto: es una buena noticia, tu trabajo está al día.' },
          { id: 'b', label: 'Que se borraron todos tus archivos', explanation: 'Al contrario: tus archivos están seguros y sin cambios pendientes.' },
          { id: 'c', label: 'Que Git dejó de funcionar', explanation: 'Git está funcionando perfectamente.' },
        ],
        correctOptionId: 'a',
        hints: [
          '"Limpio" en Git significa "sin pendientes".',
          'Tus archivos siguen ahí y ya están respaldados.',
          'Significa que todo está guardado al día.',
        ],
        feedbackCorrect: '¡Así es! "Árbol de trabajo limpio" es la mejor frase que Git te puede decir.',
        feedbackWrong: '"Limpio" no significa borrado: significa que no hay cambios pendientes por guardar.',
        xp: 10,
      },
      {
        id: 'git-u2-l2-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para crear un archivo y comprobar que Git lo detectó:',
        items: ['git status', 'touch boleta.txt'],
        correctOrder: ['touch boleta.txt', 'git status'],
        hints: [
          'Primero crea el archivo nuevo.',
          'Luego pregunta a Git qué cambió.',
          'Orden: touch boleta.txt, luego git status.',
        ],
        feedbackCorrect: '¡Genial! Crear y revisar con git status te da control total.',
        feedbackWrong: 'Primero crea boleta.txt con touch y después comprueba con git status.',
        xp: 10,
      },
      {
        id: 'git-u2-l2-e7',
        type: 'match_pairs',
        prompt: 'Conecta cada situación con lo que te dirá git status:',
        pairs: [
          { id: 'p1', left: 'Creaste un archivo nuevo', right: 'Sin seguimiento (nuevo)' },
          { id: 'p2', left: 'Cambiaste un precio en un archivo ya guardado', right: 'Modificado' },
          { id: 'p3', left: 'Todo está guardado al día', right: 'Árbol de trabajo limpio' },
        ],
        hints: [
          'Un archivo nuevo aparece como sin seguimiento.',
          'Si ya estaba guardado y lo editas, aparece como modificado.',
          'Sin cambios pendientes = árbol de trabajo limpio.',
        ],
        feedbackCorrect: '¡Perfecto! Ya sabes leer el tablero de Git como un profesional.',
        feedbackWrong: 'Revisa los tres estados: nuevo (sin seguimiento), editado (modificado), al día (limpio).',
        xp: 15,
      },
      {
        id: 'git-u2-l2-e8',
        type: 'multiple_choice',
        prompt: '¿git status modifica o borra algún archivo de tu carpeta?',
        options: [
          { id: 'a', label: 'Nunca, solo mira y te informa', explanation: 'Correcto: puedes ejecutarlo cien veces sin riesgo.' },
          { id: 'b', label: 'Sí, borra los archivos sin seguimiento', explanation: 'git status jamás borra archivos.' },
          { id: 'c', label: 'Sí, guarda automáticamente todo', explanation: 'Solo muestra el estado; guardar es el paso siguiente.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Es solo una consulta de lectura.',
          'Igual que pwd y ls, es 100 % seguro.',
          'Nunca modifica ni borra nada.',
        ],
        feedbackCorrect: '¡Exacto! Úsalo siempre que quieras confirmar dónde estás parado en Git.',
        feedbackWrong: 'Tranquilo: git status es solo informativo, nunca modifica ni borra archivos.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3: Preparar y guardar una foto con git add y git commit
  // =========================================================================
  {
    id: 'git-u2-l3',
    courseId: 'terminal-git',
    unitId: 'git-u2',
    order: 3,
    title: 'Guardar una foto: git add y git commit',
    subtitle: 'Aprende los dos pasos para guardar una versión segura con un mensaje claro.',
    gancho:
      'Para tomar una foto familiar primero acomodas a todos frente a la cámara. Luego presionas el botón.',
    paraQue:
      'Esto sirve para guardar una versión segura de tus archivos con una nota clara de qué cambió.',
    conceptAnalogy:
      'Guardar en Git tiene dos pasos. git add acomoda los archivos frente a la cámara. git commit toma la foto con una nota.',
    dondeDejaDeParecerse:
      'Ojo: si ejecutas git commit sin hacer git add antes, Git no guarda nada porque nadie posó para la foto.',
    analogiaAlternativa:
      'Es como empacar una caja de mudanza. git add mete los objetos elegidos. git commit la cierra y pega la etiqueta.',
    contextoLocal: 'Guardar una nueva lista de precios de la bodega con una nota clara',
    ejemploComentado: {
      title: 'Preparar y guardar tu primera versión',
      language: 'pseudocode',
      lines: [
        { code: 'git add precios.txt', explanation: 'Pone "precios.txt" en el área de preparación (frente a la cámara).' },
        {
          code: 'git commit -m "Agrega precios del pan"',
          explanation: 'Toma la foto oficial y guarda el mensaje explicativo entre comillas.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'git add coloca precios.txt en el área de preparación.',
        output: 'Preparado para commit: precios.txt',
      },
      {
        lineIndex: 1,
        explanation: 'git commit guarda la foto permanente con tu mensaje entre comillas.',
        output: '[main] Agrega precios del pan (1 archivo guardado)',
      },
    ],
    erroresComunes: [
      'Hacer git commit sin haber hecho git add antes (Git dirá que no hay nada preparado).',
      'Olvidar la opción -m o las comillas en el mensaje del commit.',
    ],
    terminosGlosario: [
      {
        term: 'commit',
        simpleDefinition:
          'Foto permanente de tus archivos en un momento dado, guardada en Git junto con un mensaje descriptivo.',
        example: 'git commit -m "Agrega precios del pan"',
      },
      {
        term: 'área de preparación (staging)',
        simpleDefinition:
          'Bandeja intermedia donde colocas con git add los archivos que entrarán en tu próximo commit.',
        example: 'git add precios.txt',
      },
    ],
    resumen: {
      learnedPoints: [
        'git add archivo selecciona qué cambios entrarán en la próxima foto.',
        'git commit -m "mensaje" guarda esa foto de forma permanente en el historial.',
        'El mensaje entre comillas explica en pocas palabras qué hiciste.',
      ],
      nextLessonTeaser: 'En la próxima lección revisarás tu álbum de fotos guardadas con git log.',
    },
    estimatedMinutes: 4,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'git-u2-l3-e1',
        type: 'multiple_choice',
        prompt: 'Acabas de editar "precios.txt". ¿Cuál es el PRIMER paso para prepararlo antes de guardar la foto?',
        options: [
          { id: 'a', label: 'git add precios.txt', explanation: 'Correcto: primero lo pones en el área de preparación.' },
          { id: 'b', label: 'git init precios.txt', explanation: 'git init no prepara archivos.' },
          { id: 'c', label: 'pwd precios.txt', explanation: 'pwd solo muestra tu carpeta actual.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la foto familiar: primero acomodas el archivo frente a la cámara.',
          'El verbo en inglés es "add" (agregar).',
          'La respuesta es git add precios.txt.',
        ],
        feedbackCorrect: '¡Muy bien! precios.txt ya está listo en la bandeja de preparación.',
        feedbackWrong: 'El primer paso antes del commit es preparar el archivo con git add precios.txt.',
        xp: 10,
      },
      {
        id: 'git-u2-l3-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Ahora guarda la foto con el mensaje "Actualiza precio del pan":',
        codeTemplate: 'git ___ -m "Actualiza precio del pan"',
        options: ['commit', 'add', 'status'],
        answer: 'commit',
        hints: [
          'Ya hiciste git add; ahora toca tomar la foto definitiva.',
          'El comando es commit.',
          'Toca commit.',
        ],
        feedbackCorrect: '¡Excelente! Tu primera versión quedó guardada de forma segura en Git.',
        feedbackWrong: 'Para guardar la foto definitiva con su mensaje se usa git commit -m "...".',
        xp: 10,
      },
      {
        id: 'git-u2-l3-e3',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena el flujo completo para guardar "recetas.txt" en Git:',
        items: ['git commit -m "Agrega receta de arroz"', 'git add recetas.txt', 'git status'],
        correctOrder: ['git status', 'git add recetas.txt', 'git commit -m "Agrega receta de arroz"'],
        hints: [
          'Primero revisas qué cambió con git status.',
          'Después preparas con git add y al final guardas con git commit.',
          'Orden: git status, git add, git commit.',
        ],
        feedbackCorrect: '¡Ritmo perfecto! status -> add -> commit es la coreografía diaria de Git.',
        feedbackWrong: 'El orden sano es: mirar con git status, preparar con git add y guardar con git commit.',
        xp: 15,
      },
      {
        id: 'git-u2-l3-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Raúl quiso hacer un commit con mensaje, pero olvidó la opción -m antes de las comillas. Toca la línea con el error:',
        lines: ['git add lista.txt', 'git commit "Agrega lista de compras"'],
        bugLineIndex: 1,
        fixedLine: 'git commit -m "Agrega lista de compras"',
        hints: [
          'Revisa la segunda línea.',
          'Antes del mensaje entre comillas siempre va -m (de "message").',
          'Toca la línea 2: falta -m antes de las comillas.',
        ],
        feedbackCorrect: '¡Gran ojo! Sin -m, Git no sabe que ese texto es el mensaje del commit.',
        feedbackWrong: 'En la línea 2 falta la opción -m entre commit y el mensaje entre comillas.',
        xp: 15,
      },
      {
        id: 'git-u2-l3-e5',
        type: 'multiple_choice',
        prompt: '¿Qué mensaje de commit es más útil si lo lees dentro de un mes?',
        options: [
          { id: 'a', label: '"Agrega precios de frutas de mayo"', explanation: 'Correcto: dice exactamente qué cambió y se entiende al instante.' },
          { id: 'b', label: '"cambios"', explanation: 'Dentro de un mes no sabrás qué cambios hiciste.' },
          { id: 'c', label: '"asdfg"', explanation: 'Un mensaje sin sentido arruina la utilidad del historial.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Imagina leerlo dentro de 30 días sin recordar nada.',
          'Un buen mensaje explica qué hiciste en una frase corta.',
          'La mejor opción es "Agrega precios de frutas de mayo".',
        ],
        feedbackCorrect: '¡Exacto! Un buen mensaje es un regalo para tu yo del futuro.',
        feedbackWrong: 'Evita mensajes vagos como "cambios": describe en una frase corta qué actualizaste.',
        xp: 10,
      },
      {
        id: 'git-u2-l3-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Editaste "pan.txt", pero haces git commit SIN haber hecho git add antes. ¿Qué te responderá Git?',
        code: 'git commit -m "Sube precio"',
        options: [
          'Nada preparado para guardar (usa git add primero)',
          'Foto guardada con éxito',
          'Archivo borrado',
        ],
        correctOutput: 'Nada preparado para guardar (usa git add primero)',
        hints: [
          'Nadie se acomodó frente a la cámara todavía.',
          'Git te avisará que falta git add.',
          'Responderá que no hay nada preparado para guardar.',
        ],
        feedbackCorrect: '¡Clavado! Por eso nunca pasa nada grave si olvidas git add: Git solo te lo recuerda.',
        feedbackWrong: 'Sin git add no hay cambios en la bandeja de preparación, así que Git te pide usar git add primero.',
        xp: 10,
      },
      {
        id: 'git-u2-l3-e7',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Prepara TODOS los archivos modificados de la carpeta actual con un punto ".":',
        codeTemplate: 'git add ___',
        options: ['.', 'commit', 'log'],
        answer: '.',
        hints: [
          'Un solo punto "." representa la carpeta actual completa.',
          'Es el atajo más usado para preparar varios archivos a la vez.',
          'Toca .',
        ],
        feedbackCorrect: '¡Qué buen atajo! git add . prepara todos los cambios de tu carpeta actual.',
        feedbackWrong: 'Un punto (.) le indica a git add que prepare todos los cambios de la carpeta actual.',
        xp: 10,
      },
      {
        id: 'git-u2-l3-e8',
        type: 'match_pairs',
        prompt: 'Conecta cada comando con su papel en la analogía de la foto:',
        pairs: [
          { id: 'p1', left: 'git status', right: 'Mirar quién falta acomodarse' },
          { id: 'p2', left: 'git add', right: 'Acomodar los archivos frente a la cámara' },
          { id: 'p3', left: 'git commit -m', right: 'Tomar la foto y escribir la fecha/nota atrás' },
        ],
        hints: [
          'git add prepara la escena.',
          'git commit -m toma la foto definitiva.',
          'Une cada paso con su imagen mental.',
        ],
        feedbackCorrect: '¡Dominado! Ya sabes guardar versiones seguras en cualquier proyecto.',
        feedbackWrong: 'Repasa: status mira, add prepara frente a la cámara y commit -m toma la foto.',
        xp: 15,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4: Ver el historial con git log
  // =========================================================================
  {
    id: 'git-u2-l4',
    courseId: 'terminal-git',
    unitId: 'git-u2',
    order: 4,
    title: 'Abrir el álbum de versiones: git log',
    subtitle: 'Revisa tus commits pasados, quién los hizo y cuándo se guardaron.',
    gancho:
      'Abres el cuaderno de cuentas de la bodega. Ves anotado día por día cada cambio de precio con su fecha.',
    paraQue:
      'Esto sirve para revisar el historial de cambios guardados, quién los hizo y cuándo.',
    conceptAnalogy:
      'git log abre tu álbum de fotos de la más reciente a la más antigua. Cada foto muestra fecha y mensaje.',
    dondeDejaDeParecerse:
      'Ojo: git status mira lo pendiente hoy. git log solo muestra las fotos que ya guardaste con commit.',
    analogiaAlternativa:
      'Es como el estado de cuenta de tu tarjeta. Cada línea registra un movimiento pasado en orden.',
    contextoLocal: 'Revisar el historial de cambios de un presupuesto familiar',
    ejemploComentado: {
      title: 'Ver tu historial completo o resumido',
      language: 'pseudocode',
      lines: [
        { code: 'git log', explanation: 'Muestra todos los commits con fecha, autor y mensaje completo.' },
        { code: 'git log --oneline', explanation: 'Muestra cada commit en una sola línea compacta, muy fácil de leer.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'git log lista todos tus commits con fecha, autor y mensaje.',
        output: 'a1b2c3d - Agrega precios del pan (Hoy)',
      },
      {
        lineIndex: 1,
        explanation: 'git log --oneline compacta cada commit en una sola línea fácil de leer.',
        output: 'a1b2c3d Agrega precios del pan',
      },
    ],
    erroresComunes: [
      'Confundir git status (lo pendiente hoy) con git log (el historial ya guardado).',
      'Escribir "-oneline" con un solo guion en vez de "--oneline" con doble guion.',
    ],
    terminosGlosario: [
      {
        term: 'historial (log)',
        simpleDefinition:
          'Lista ordenada en el tiempo de todos los commits que has guardado en un repositorio.',
        example: 'git log --oneline',
      },
    ],
    resumen: {
      learnedPoints: [
        'git log muestra los commits ya guardados, del más nuevo al más antiguo.',
        'git log --oneline resume cada commit en una línea limpia.',
        'git status mira el presente; git log mira el pasado guardado.',
      ],
      nextLessonTeaser: 'En la próxima lección probarás cambios sin miedo usando ramas (git branch y git switch).',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'git-u2-l4-e1',
        type: 'multiple_choice',
        prompt: 'Quieres ver el registro de todas las versiones (commits) que ya guardaste en tu proyecto. ¿Qué comando usas?',
        options: [
          { id: 'a', label: 'git log', explanation: 'Correcto: git log abre el historial de commits guardados.' },
          { id: 'b', label: 'git status', explanation: 'git status solo muestra cambios pendientes de hoy.' },
          { id: 'c', label: 'git add', explanation: 'git add prepara archivos para un nuevo commit.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en un libro de registro ("log").',
          'Son git + log.',
          'La respuesta es git log.',
        ],
        feedbackCorrect: '¡Excelente! git log te deja viajar por la historia completa de tu proyecto.',
        feedbackWrong: 'Para ver los commits ya guardados en el historial, usa git log.',
        xp: 10,
      },
      {
        id: 'git-u2-l4-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Muestra el historial en formato resumido de una sola línea por commit:',
        codeTemplate: 'git log ___',
        options: ['--oneline', '-a', 'init'],
        answer: '--oneline',
        hints: [
          'Lleva doble guion al principio.',
          'Significa "en una línea" en inglés.',
          'Toca --oneline.',
        ],
        feedbackCorrect: '¡Qué vista tan limpia! git log --oneline es ideal para revisar de un vistazo.',
        feedbackWrong: 'Para ver cada commit en una sola línea se usa la opción --oneline.',
        xp: 10,
      },
      {
        id: 'git-u2-l4-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Guardaste primero "Crea menu" y luego "Agrega pan". ¿Cuál aparece ARRIBA al ejecutar git log --oneline?',
        code: 'git log --oneline',
        options: [
          'Agrega pan (arriba) y Crea menu (abajo)',
          'Crea menu (arriba) y Agrega pan (abajo)',
          'Solo aparece el primero',
        ],
        correctOutput: 'Agrega pan (arriba) y Crea menu (abajo)',
        hints: [
          'Igual que en un chat de WhatsApp o un estado de cuenta, lo más reciente va primero.',
          '"Agrega pan" fue el último commit.',
          'Aparece Agrega pan arriba y Crea menu abajo.',
        ],
        feedbackCorrect: '¡Exacto! git log siempre muestra primero el cambio más reciente.',
        feedbackWrong: 'git log ordena del más reciente al más antiguo, así que "Agrega pan" sale arriba.',
        xp: 10,
      },
      {
        id: 'git-u2-l4-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Carmen quiso ver el historial resumido pero puso un solo guion en vez de dos. Toca la línea con el error:',
        lines: ['git status', 'git log -oneline'],
        bugLineIndex: 1,
        fixedLine: 'git log --oneline',
        hints: [
          'Las opciones de palabra completa en Git llevan doble guion (--).',
          'Revisa la línea 2.',
          'Toca la línea 2 (git log -oneline): debe ser git log --oneline.',
        ],
        feedbackCorrect: '¡Bien visto! Regla útil: una letra lleva un guion (-m), una palabra lleva dos (--oneline).',
        feedbackWrong: 'En la línea 2 falta el segundo guion: debe escribirse git log --oneline.',
        xp: 15,
      },
      {
        id: 'git-u2-l4-e5',
        type: 'match_pairs',
        prompt: 'Distingue el presente del pasado en Git:',
        pairs: [
          { id: 'p1', left: 'git status', right: 'Muestra cambios pendientes de hoy' },
          { id: 'p2', left: 'git log', right: 'Muestra commits ya guardados en el pasado' },
          { id: 'p3', left: 'git log --oneline', right: 'Resumen corto de una línea por commit' },
        ],
        hints: [
          'status = presente; log = pasado.',
          '--oneline compacta el historial.',
          'Une cada comando con su descripción.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya nunca confundirás status con log.',
        feedbackWrong: 'Recuerda: git status mira lo pendiente hoy y git log mira el historial ya guardado.',
        xp: 15,
      },
      {
        id: 'git-u2-l4-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para guardar un cambio y confirmar que apareció en tu historial:',
        items: ['git log --oneline', 'git commit -m "Agrega leche"', 'git add precios.txt'],
        correctOrder: ['git add precios.txt', 'git commit -m "Agrega leche"', 'git log --oneline'],
        hints: [
          'Primero prepara el archivo, luego haz commit.',
          'Al final abre el historial para comprobar que quedó grabado.',
          'Orden: git add, git commit, git log --oneline.',
        ],
        feedbackCorrect: '¡Impecable! Ver tu commit aparecer arriba en git log da mucha tranquilidad.',
        feedbackWrong: 'Primero prepara (add), luego guarda (commit) y al final verifica con git log --oneline.',
        xp: 15,
      },
      {
        id: 'git-u2-l4-e7',
        type: 'multiple_choice',
        prompt: 'En git log --oneline ves "a1b2c3d Agrega precio del arroz". ¿Qué es "a1b2c3d"?',
        options: [
          { id: 'a', label: 'El código único de identificación de ese commit', explanation: 'Correcto: cada commit tiene su propio DNI corto para poder referirse a él.' },
          { id: 'b', label: 'Un error de teclado', explanation: 'No es un error, Git lo genera automáticamente.' },
          { id: 'c', label: 'Tu contraseña secreta', explanation: 'Es solo el identificador del commit.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Es como el número de boleta o DNI de cada foto guardada.',
          'Permite distinguir un commit de cualquier otro.',
          'Es el código único de identificación de ese commit.',
        ],
        feedbackCorrect: '¡Muy bien! Ese código corto identifica de forma única cada versión guardada.',
        feedbackWrong: 'Es el código único (identificador) que Git asigna a cada commit para ubicarlo.',
        xp: 10,
      },
      {
        id: 'git-u2-l4-e8',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el comando para ver el historial de commits:',
        codeTemplate: 'git ___',
        options: ['log', 'pwd', 'touch'],
        answer: 'log',
        hints: [
          'Viene de libro de registro.',
          'Son tres letras: l-o-g.',
          'Toca log.',
        ],
        feedbackCorrect: '¡Listo! Ya sabes consultar tu historial cuando lo necesites.',
        feedbackWrong: 'Para ver el historial de commits el comando es git log.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5: Probar cambios sin romper nada con ramas (git branch y git switch)
  // =========================================================================
  {
    id: 'git-u2-l5',
    courseId: 'terminal-git',
    unitId: 'git-u2',
    order: 5,
    title: 'Probar sin miedo: ramas en Git',
    subtitle: 'Crea un borrador aparte con git switch -c para experimentar sin tocar lo que ya funciona.',
    gancho:
      'Quieres probar una receta nueva de arroz con pollo. La cocinas en otra olla para no arruinar el almuerzo principal.',
    paraQue:
      'Esto sirve para probar cambios grandes sin riesgo de dañar la versión que ya funciona.',
    conceptAnalogy:
      'Una rama es una línea de trabajo paralela. Tu rama main queda segura mientras experimentas en otra rama.',
    dondeDejaDeParecerse:
      'Ojo: revisa siempre en qué rama estás con git branch antes de guardar. Los nombres de rama no llevan espacios.',
    analogiaAlternativa:
      'Es como fotocopiar un plano de tu casa para dibujar una mejora. Si no te convence, el original sigue limpio.',
    contextoLocal: 'Probar ofertas nuevas de fin de semana sin tocar la lista principal de precios',
    ejemploComentado: {
      title: 'Crear y cambiar a una rama de prueba',
      language: 'pseudocode',
      lines: [
        { code: 'git branch', explanation: 'Muestra tus ramas y marca con "*" en cuál estás ahora.' },
        { code: 'git switch -c ofertas', explanation: 'Crea la rama "ofertas" y te cambia a ella de una vez.' },
        { code: 'git switch main', explanation: 'Regresa a la rama principal "main" cuando quieras.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'git branch muestra tus ramas y marca la actual con *.',
        output: '* main',
      },
      {
        lineIndex: 1,
        explanation: 'git switch -c ofertas crea la rama ofertas y te mueve a ella.',
        output: 'Cambiado a nueva rama: ofertas',
      },
      {
        lineIndex: 2,
        explanation: 'git switch main te regresa a la rama principal segura.',
        output: 'Cambiado a rama: main',
      },
    ],
    erroresComunes: [
      'Olvidar en qué rama estás parado antes de hacer commit (usa git branch o git status).',
      'Usar espacios en el nombre de la rama: mejor usar guiones como "ofertas-mayo".',
    ],
    terminosGlosario: [
      {
        term: 'rama (branch)',
        simpleDefinition:
          'Copia paralela del proyecto dentro de Git donde puedes probar cambios sin afectar la versión principal.',
        example: 'git switch -c ofertas',
      },
      {
        term: 'main',
        simpleDefinition:
          'Nombre habitual de la rama principal donde vive la versión estable de tu proyecto.',
        example: 'git switch main',
      },
    ],
    resumen: {
      learnedPoints: [
        'Las ramas te dejan probar cambios grandes sin riesgo de dañar main.',
        'git switch -c nombre crea una rama nueva y te mueve a ella.',
        'git branch te muestra todas tus ramas y cuál está activa.',
      ],
      nextLessonTeaser: 'Cierra el curso con tu mini proyecto guiado: un flujo completo de guardado seguro.',
    },
    estimatedMinutes: 4,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'git-u2-l5-e1',
        type: 'multiple_choice',
        prompt: '¿Para qué sirve crear una rama nueva en Git?',
        options: [
          { id: 'a', label: 'Para probar cambios aparte sin arriesgar la versión principal (main)', explanation: 'Correcto: es tu espacio seguro de pruebas.' },
          { id: 'b', label: 'Para borrar el historial pasado', explanation: 'Las ramas nunca borran el historial.' },
          { id: 'c', label: 'Para apagar la terminal', explanation: 'No tiene relación con apagar la terminal.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de la olla aparte o el plano en borrador.',
          'Sirve para experimentar sin tocar main.',
          'La respuesta es probar cambios aparte sin arriesgar main.',
        ],
        feedbackCorrect: '¡Exacto! Las ramas te quitan el miedo a experimentar.',
        feedbackWrong: 'Una rama sirve para trabajar en cambios nuevos sin tocar tu versión principal main.',
        xp: 10,
      },
      {
        id: 'git-u2-l5-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Crea y cámbiate a la rama "ofertas" en un solo comando:',
        codeTemplate: 'git switch ___ ofertas',
        options: ['-c', '-m', 'init'],
        answer: '-c',
        hints: [
          'La opción viene de "create" (crear).',
          'Lleva un guion seguido de la letra c.',
          'Toca -c.',
        ],
        feedbackCorrect: '¡Muy bien! Ya estás trabajando en la rama segura "ofertas".',
        feedbackWrong: 'Para crear una rama nueva al cambiar con git switch se usa la opción -c.',
        xp: 10,
      },
      {
        id: 'git-u2-l5-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Creaste la rama "ofertas" con git switch -c ofertas y ahora ejecutas git branch. ¿Cuál llevará el asterisco "*"?',
        code: 'git branch',
        options: ['* ofertas  (y main sin asterisco)', '* main  (y ofertas sin asterisco)', 'Ninguna'],
        correctOutput: '* ofertas  (y main sin asterisco)',
        hints: [
          'El asterisco "*" siempre marca la rama donde estás parado ahora.',
          'Acabas de cambiarte a ofertas.',
          'Aparecerá * ofertas.',
        ],
        feedbackCorrect: '¡Clavado! El asterisco siempre te confirma en qué rama estás trabajando.',
        feedbackWrong: 'Como te cambiaste a ofertas, el asterisco (*) marcará a ofertas.',
        xp: 10,
      },
      {
        id: 'git-u2-l5-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Ana quiso crear la rama "ofertas-junio", pero puso un espacio en el nombre. Toca la línea con el error:',
        lines: ['git branch', 'git switch -c ofertas junio'],
        bugLineIndex: 1,
        fixedLine: 'git switch -c ofertas-junio',
        hints: [
          'Los nombres de ramas no admiten espacios.',
          'Revisa la línea 2.',
          'Toca la línea 2: únelo con guion como ofertas-junio.',
        ],
        feedbackCorrect: '¡Buen ojo! Igual que las carpetas, los nombres de ramas van con guiones sin espacios.',
        feedbackWrong: 'En la línea 2 hay un espacio en "ofertas junio"; debe ser ofertas-junio.',
        xp: 15,
      },
      {
        id: 'git-u2-l5-e5',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Vuelve desde "ofertas" a tu rama principal "main":',
        codeTemplate: 'git switch ___',
        options: ['main', '-c', '..'],
        answer: 'main',
        hints: [
          'main ya existe, así que no lleva -c.',
          'Solo escribe el nombre de la rama principal.',
          'Toca main.',
        ],
        feedbackCorrect: '¡Perfecto! Volviste a tu rama principal main en un segundo.',
        feedbackWrong: 'Como main ya existe, solo escribes git switch main.',
        xp: 10,
      },
      {
        id: 'git-u2-l5-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para crear una rama de prueba, guardar un cambio ahí y regresar a main:',
        items: ['git switch main', 'git switch -c prueba', 'git commit -m "Prueba descuento"'],
        correctOrder: ['git switch -c prueba', 'git commit -m "Prueba descuento"', 'git switch main'],
        hints: [
          'Primero crea y entra a la rama prueba.',
          'Haz tu commit dentro de prueba y al final regresa a main.',
          'Orden: switch -c prueba, commit, switch main.',
        ],
        feedbackCorrect: '¡Excelente! Tu rama main quedó intacta mientras probabas en otra rama.',
        feedbackWrong: 'Primero crea la rama (switch -c prueba), haz el commit y luego vuelve a main.',
        xp: 15,
      },
      {
        id: 'git-u2-l5-e7',
        type: 'match_pairs',
        prompt: 'Une cada comando de ramas con su propósito:',
        pairs: [
          { id: 'p1', left: 'git branch', right: 'Ver lista de ramas y cuál está activa' },
          { id: 'p2', left: 'git switch -c', right: 'Crear rama nueva y entrar a ella' },
          { id: 'p3', left: 'git switch main', right: 'Volver a la rama principal' },
        ],
        hints: [
          'git branch solo lista.',
          '-c crea una rama nueva.',
          'switch main regresa a la rama principal.',
        ],
        feedbackCorrect: '¡Muy bien! Ya sabes moverte entre ramas con confianza.',
        feedbackWrong: 'Repasa: branch lista, switch -c crea y entra, switch main vuelve a main.',
        xp: 15,
      },
      {
        id: 'git-u2-l5-e8',
        type: 'multiple_choice',
        prompt: 'Hiciste cambios experimentales en la rama "prueba" y los guardaste ahí. Si vuelves a "main", ¿cómo estará "main"?',
        options: [
          { id: 'a', label: 'Intacta, tal como la dejaste antes del experimento', explanation: 'Correcto: cada rama mantiene sus cambios aislados hasta que decidas unirlos.' },
          { id: 'b', label: 'Borrada por completo', explanation: 'main nunca se borra al crear otra rama.' },
          { id: 'c', label: 'Mezclada automáticamente sin avisarte', explanation: 'Git no mezcla ramas sin tu permiso.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Cada rama trabaja en paralelo.',
          'Lo que pasa en "prueba" se queda en "prueba" hasta que tú decidas unirlo.',
          'main sigue intacta.',
        ],
        feedbackCorrect: '¡Así es! Por eso las ramas son el superpoder favorito de quienes programan.',
        feedbackWrong: 'Tus experimentos en "prueba" no alteran "main": main permanece intacta.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO): Flujo completo de guardado seguro con Git
  // =========================================================================
  {
    id: 'git-u2-l6',
    courseId: 'terminal-git',
    unitId: 'git-u2',
    order: 6,
    title: 'Mini proyecto: Tu primer flujo con Git',
    subtitle: 'Aplica todo el curso desde crear la carpeta hasta guardar versiones en una rama segura.',
    gancho:
      'Vas a crear un recetario digital familiar. Armarás la carpeta, iniciarás Git, guardarás la base y abrirás una rama.',
    paraQue:
      'Esto sirve para dominar el flujo diario completo que usan los programadores para cuidar su trabajo.',
    conceptAnalogy:
      'Trabajar con Git es como cocinar en orden. Preparas la mesa, anotas la receta base y pruebas mejoras aparte.',
    dondeDejaDeParecerse:
      'Ojo: recuerda el orden real. Primero creas el archivo, luego haces git add y recién después git commit.',
    analogiaAlternativa:
      'Es igual que llevar un negocio ordenado. Abres el libro de registros, anotas cada cambio y haces borradores aparte.',
    contextoLocal: 'Crear y versionar un recetario familiar desde la terminal',
    ejemploComentado: {
      title: 'Flujo completo Terminal + Git',
      language: 'pseudocode',
      lines: [
        { code: 'mkdir recetario && cd recetario', explanation: 'Creas la carpeta y entras.' },
        { code: 'git init', explanation: 'Activas Git en tu recetario.' },
        { code: 'touch ceviche.txt', explanation: 'Creas tu primera receta.' },
        { code: 'git add ceviche.txt', explanation: 'La preparas para la foto.' },
        { code: 'git commit -m "Agrega receta de ceviche"', explanation: 'Guardas tu primera versión.' },
        { code: 'git switch -c postres', explanation: 'Abres una rama aparte para probar postres.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 1,
        explanation: 'git init activa el historial dentro de la carpeta recetario.',
        output: 'Repositorio listo en /recetario',
      },
      {
        lineIndex: 3,
        explanation: 'git add prepara ceviche.txt para guardarlo.',
        output: 'Preparado: ceviche.txt',
      },
      {
        lineIndex: 4,
        explanation: 'git commit guarda tu primera versión en main.',
        output: '[main] Agrega receta de ceviche',
      },
      {
        lineIndex: 5,
        explanation: 'git switch -c postres crea una rama segura para tus nuevas pruebas.',
        output: 'Cambiado a nueva rama: postres',
      },
    ],
    erroresComunes: [
      'Olvidar git add antes de git commit.',
      'Hacer commits en main cuando querías probar en una rama aparte.',
    ],
    terminosGlosario: [
      {
        term: 'control de versiones',
        simpleDefinition:
          'Sistema que registra cada cambio importante de tus archivos para trabajar en orden y sin miedo a perder nada.',
        example: 'Usar Git con commits claros y ramas de prueba.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Completaste el flujo profesional completo: crear carpeta, git init, status, add, commit, log y ramas.',
        'Ya tienes la base real de Terminal y Git que usan todos los programadores cada día.',
        'Puedes practicar cualquier curso de programación sabiendo cuidar tu trabajo.',
      ],
      nextLessonTeaser: '¡Felicidades por terminar Terminal y Git! Explora el siguiente curso en el selector.',
    },
    estimatedMinutes: 5,
    xpReward: 45,
    isMiniProject: true,
    exercises: [
      {
        id: 'git-u2-l6-e1',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Paso 1: ordena los comandos para crear la carpeta "recetario", entrar y activar Git:',
        items: ['git init', 'mkdir recetario', 'cd recetario'],
        correctOrder: ['mkdir recetario', 'cd recetario', 'git init'],
        hints: [
          'Primero crea la carpeta.',
          'Luego entra y al final inicia Git.',
          'Orden: mkdir recetario, cd recetario, git init.',
        ],
        feedbackCorrect: '¡Arranque limpio! Tu repositorio recetario está activo.',
        feedbackWrong: 'Primero crea la carpeta (mkdir), luego entra (cd) y al final ejecuta git init.',
        xp: 15,
      },
      {
        id: 'git-u2-l6-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Paso 2: crea tu primer archivo de receta "ceviche.txt":',
        codeTemplate: '___ ceviche.txt',
        options: ['touch', 'mkdir', 'git'],
        answer: 'touch',
        hints: [
          'Es un archivo vacío nuevo.',
          'Usa el comando de la Unidad 1 para archivos.',
          'Toca touch.',
        ],
        feedbackCorrect: '¡Listo! Ya tienes ceviche.txt dentro del repositorio.',
        feedbackWrong: 'Para crear un archivo vacío se usa touch ceviche.txt.',
        xp: 10,
      },
      {
        id: 'git-u2-l6-e3',
        type: 'multiple_choice',
        prompt: 'Paso 3: antes de guardar, quieres verificar que Git detectó "ceviche.txt". ¿Qué ejecutas?',
        options: [
          { id: 'a', label: 'git status', explanation: 'Correcto: confirma que ceviche.txt está pendiente de agregar.' },
          { id: 'b', label: 'git log', explanation: 'Todavía no hay commits en el historial.' },
          { id: 'c', label: 'cd ..', explanation: 'Eso te sacaría de la carpeta.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Aún no hiciste ningún commit, quieres ver el estado actual.',
          'Es git + status.',
          'La respuesta es git status.',
        ],
        feedbackCorrect: '¡Muy bien! Confirmar con git status es un hábito excelente.',
        feedbackWrong: 'Antes de guardar, usa git status para revisar tus cambios pendientes.',
        xp: 10,
      },
      {
        id: 'git-u2-l6-e4',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Paso 4: prepara "ceviche.txt" y guarda tu primer commit con mensaje claro:',
        items: ['git commit -m "Agrega receta de ceviche"', 'git add ceviche.txt'],
        correctOrder: ['git add ceviche.txt', 'git commit -m "Agrega receta de ceviche"'],
        hints: [
          'Primero prepara el archivo con git add.',
          'Después guarda la foto con git commit -m.',
          'Orden: git add ceviche.txt, luego git commit.',
        ],
        feedbackCorrect: '¡Primera versión guardada! Ya quedó en el historial para siempre.',
        feedbackWrong: 'Recuerda siempre el orden: primero git add y después git commit -m "...".',
        xp: 15,
      },
      {
        id: 'git-u2-l6-e5',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Paso 5: comprueba tu historial en una línea por commit:',
        codeTemplate: 'git log ___',
        options: ['--oneline', '-c', '-m'],
        answer: '--oneline',
        hints: [
          'Lleva doble guion.',
          'Resume cada commit en una sola línea.',
          'Toca --oneline.',
        ],
        feedbackCorrect: '¡Perfecto! Ahí aparece tu primer commit limpio y ordenado.',
        feedbackWrong: 'Para ver el historial compacto usa git log --oneline.',
        xp: 10,
      },
      {
        id: 'git-u2-l6-e6',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Paso 6: quieres crear la rama "postres-caseros" y cambiarte a ella, pero hay un error en una línea. Encuéntralo:',
        lines: ['git status', 'git switch -c postres caseros', 'git branch'],
        bugLineIndex: 1,
        fixedLine: 'git switch -c postres-caseros',
        hints: [
          'Revisa el nombre de la rama en la línea 2.',
          'Los nombres de rama no llevan espacios.',
          'Toca la línea 2: debe ser postres-caseros.',
        ],
        feedbackCorrect: '¡Atrapado! Con guion medio la rama se crea sin problemas.',
        feedbackWrong: 'En la línea 2 hay un espacio en el nombre de la rama; únelo con guion.',
        xp: 15,
      },
      {
        id: 'git-u2-l6-e7',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Paso 7: guardaste "mazamorra.txt" en la rama "postres-caseros" y ahora vuelves a "main". ¿Qué pasa con "main"?',
        code: 'git switch main\nls',
        options: [
          'Solo está ceviche.txt (main sigue intacta)',
          'Se borraron todas las recetas',
          'Aparece un error grave',
        ],
        correctOutput: 'Solo está ceviche.txt (main sigue intacta)',
        hints: [
          'mazamorra.txt fue guardada en la rama postres-caseros.',
          'Al volver a main, ves exactamente lo que tenía main.',
          'Solo está ceviche.txt.',
        ],
        feedbackCorrect: '¡Exacto! Trabajar en ramas protege tu versión principal en todo momento.',
        feedbackWrong: 'En main solo estaba ceviche.txt, porque mazamorra.txt vive aislada en su rama.',
        xp: 10,
      },
      {
        id: 'git-u2-l6-e8',
        type: 'match_pairs',
        prompt: 'Cierre del curso: une los 4 pilares de Git que ya dominas:',
        pairs: [
          { id: 'p1', left: 'git init', right: 'Activar el repositorio una vez' },
          { id: 'p2', left: 'git add + commit', right: 'Preparar y guardar una foto con mensaje' },
          { id: 'p3', left: 'git log --oneline', right: 'Ver el historial guardado' },
          { id: 'p4', left: 'git switch -c', right: 'Abrir una rama segura de pruebas' },
        ],
        hints: [
          'init inicia, add+commit guarda.',
          'log muestra el historial y switch -c abre una rama.',
          'Une los cuatro pares.',
        ],
        feedbackCorrect: '¡Misión cumplida! Terminaste el curso de Terminal y Git con honores.',
        feedbackWrong: 'Repasa los cuatro pilares: init (iniciar), add+commit (guardar), log (historial), switch -c (rama).',
        xp: 20,
      },
    ],
  },
];
