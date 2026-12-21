import type { Lesson } from '@/features/exercises/schema';

export const PROMPTS_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U2): Usar IA para estudiar sin dejar de aprender
  // =========================================================================
  {
    id: 'prm-u2-l1',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u2',
    order: 1,
    title: 'Estudiar con IA sin copiar y pegar',
    subtitle: 'Pide analogías, pistas y preguntas de repaso para aprender de verdad.',
    gancho:
      'Si alguien te hace toda la tarea, entregas el cuaderno rápido, pero en el examen te quedas en blanco.',
    paraQue:
      'Esto sirve para usar la IA como un profesor paciente. Te hace pensar en vez de resolver todo por ti.',
    conceptAnalogy:
      'Estudiar con IA es ir al gimnasio con entrenador. Si él levanta las pesas por ti, tú no ganas fuerza.',
    dondeDejaDeParecerse:
      'Ojo: un chat de IA por defecto siempre intenta darte la respuesta completa de golpe. Debes pedirle expresamente que te dé solo pistas.',
    analogiaAlternativa:
      'Pide el mapa y las señales del camino, no que te lleven cargado con los ojos cerrados.',
    contextoLocal: 'Estudiar un concepto nuevo de Excel o programación por la noche',
    ejemploComentado: {
      title: 'Prompt pasivo vs prompt de aprendizaje activo',
      language: 'pseudocode',
      lines: [
        {
          code: 'Pasivo: "Resuelve este ejercicio de Excel por mí."',
          explanation: 'Copias la fórmula sin entender cómo se construyó.',
        },
        {
          code: 'Activo: "No me des la solución. Dame una analogía y 1 pista."',
          explanation: 'Te mantiene pensando y construyendo tu propio criterio.',
        },
        {
          code: 'Activo: "Al final hazme 2 preguntas cortas para comprobar si entendí."',
          explanation: 'Cierra el estudio verificando que dominas la idea.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Pedir la solución directa ahorra 2 minutos hoy pero impide aprender.',
        output: 'Aprendizaje nulo',
      },
      {
        lineIndex: 1,
        explanation: 'Pedir analogía y pista obliga al asistente a guiar en vez de resolver.',
        output: 'Comprensión paso a paso',
      },
      {
        lineIndex: 2,
        explanation: 'Las 2 preguntas finales confirman si de verdad entendiste.',
        output: 'Conocimiento consolidado',
      },
    ],
    erroresComunes: [
      'Pedir "dame la respuesta directa" cuando estás practicando un tema nuevo.',
      'No pedir ejemplos sencillos cuando una explicación salió demasiado teórica.',
    ],
    terminosGlosario: [
      {
        term: 'aprendizaje activo',
        simpleDefinition:
          'Forma de estudiar donde tú resuelves, preguntas y explicas con tus palabras en vez de solo copiar respuestas.',
        example: 'Pedir una pista y 2 preguntas de comprobación al asistente',
      },
    ],
    resumen: {
      learnedPoints: [
        'Por defecto la IA resuelve todo de golpe; pídele pistas y analogías.',
        'Explicar el concepto con tus palabras y pedir corrección fija lo aprendido.',
        'Pedir 2 o 3 preguntas de repaso comprueba si realmente entendiste.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cómo pedir ayuda para encontrar y entender errores en tu código.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'prm-u2-l1-e1',
        type: 'multiple_choice',
        prompt: '¿Cuál de estos prompts aplica aprendizaje activo al estudiar un tema nuevo?',
        options: [
          {
            id: 'a',
            label: '"Explícamelo con una analogía cotidiana sin darme la solución final, y luego hazme 2 preguntas."',
            explanation: 'Correcto: guía tu comprensión y comprueba que aprendiste.',
          },
          { id: 'b', label: '"Dame solo la respuesta final para copiar y pegar."', explanation: 'Copiar y pegar impide que ganes dominio real.' },
          { id: 'c', label: '"Haz mi examen completo sin explicarme nada."', explanation: 'No genera ningún aprendizaje.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del gimnasio: tú debes levantar las pesas.',
          'Busca el prompt que pide analogía, sin solución directa, y preguntas de repaso.',
          'La primera opción es aprendizaje activo.',
        ],
        feedbackCorrect: '¡Exacto! Así conviertes cualquier chat en un gran tutor.',
        feedbackWrong:
          'La opción A fomenta aprendizaje activo al pedir analogía, evitar la solución directa y añadir preguntas.',
        xp: 10,
      },
      {
        id: 'prm-u2-l1-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el límite necesario para que el chat no te arruine el ejercicio:',
        codeTemplate: 'Límite: no me des la ___ completa; dame solo una ___ primero.',
        options: ['solución', 'pista', 'contraseña'],
        answer: ['solución', 'pista'],
        hints: [
          'Por defecto el chat entrega el resultado entero.',
          'Tú quieres una ayuda pequeña para intentarlo primero.',
          'Primero solución, luego pista.',
        ],
        feedbackCorrect: '¡Muy bien! Esa frase frena el impulso de resolverlo todo.',
        feedbackWrong:
          'Debes pedir expresamente: "no me des la solución completa; dame solo una pista primero".',
        xp: 10,
      },
      {
        id: 'prm-u2-l1-e3',
        type: 'match_pairs',
        prompt: 'Une cada objetivo de estudio con el prompt que corresponde a cada caso:',
        pairs: [
          { id: 'p1', left: 'Entender una idea difícil', right: '"Explícalo con una analogía de cocina"' },
          { id: 'p2', left: 'Comprobar si entendí', right: '"Voy a explicártelo con mis palabras; corrígeme"' },
          { id: 'p3', left: 'Destrabar un ejercicio', right: '"Dame solo la primera pista, sin el resultado"' },
        ],
        hints: [
          'Analogía sirve para entender.',
          'Explicar con tus palabras comprueba comprensión.',
          'Entender = analogía, Comprobar = tus palabras, Destrabar = pista.',
        ],
        feedbackCorrect: '¡Excelente! Tres prompts de estudio listos para usar hoy.',
        feedbackWrong:
          'Entender -> analogía; Comprobar -> explicar con tus palabras; Destrabar -> primera pista.',
        xp: 15,
      },
      {
        id: 'prm-u2-l1-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que anula el aprendizaje activo en este prompt de estudio:',
        lines: [
          '1. Actúa como tutor paciente de programación básica.',
          '2. Explícame el error con palabras sencillas.',
          '3. Escríbeme toda la tarea terminada para copiarla sin leer.',
          '4. Hazme 2 preguntas cortas al final.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Dame solo una pista para que yo corrija el ejercicio por mi cuenta.',
        hints: [
          'Busca la línea que pide copiar sin pensar.',
          'Mira la línea 3.',
          'Pedir toda la tarea hecha anula el aprendizaje.',
        ],
        feedbackCorrect: '¡Atrapado! Copiar sin leer equivale a no entrenar.',
        feedbackWrong:
          'La línea 3 pide la tarea terminada para copiarla sin leer, lo cual impide aprender.',
        xp: 15,
      },
      {
        id: 'prm-u2-l1-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Escribes al chat: "Tengo esta duda en mi ejercicio de Python" sin pedirle que solo dé pistas. ¿Qué hará por defecto?',
        code: 'Prompt: "No me sale este ejercicio: [código]"',
        options: [
          'Te entregará el código completo ya resuelto de golpe',
          'Se negará a responder sin permiso escolar',
          'Solo enviará una pregunta en blanco',
        ],
        correctOutput: 'Te entregará el código completo ya resuelto de golpe',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Por defecto intenta ser servicial dando toda la solución.',
          'Entregará el código completo de golpe.',
        ],
        feedbackCorrect: '¡Exacto! Por eso siempre agregas el límite "no me des la solución".',
        feedbackWrong:
          'Sin el límite de pistas, el asistente entrega por defecto el código resuelto de golpe.',
        xp: 10,
      },
      {
        id: 'prm-u2-l1-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena una sesión corta de estudio activo con IA:',
        items: [
          '3. Explicar la idea con tus palabras y pedir 2 preguntas de prueba',
          '1. Pedir una explicación breve con analogía cotidiana',
          '2. Intentar resolver un ejercicio por tu cuenta usando solo pistas',
        ],
        correctOrder: [
          '1. Pedir una explicación breve con analogía cotidiana',
          '2. Intentar resolver un ejercicio por tu cuenta usando solo pistas',
          '3. Explicar la idea con tus palabras y pedir 2 preguntas de prueba',
        ],
        hints: [
          'Primero entiendes la idea con analogía.',
          'Luego practicas intentando resolver.',
          'Al final compruebas explicando con tus palabras.',
        ],
        feedbackCorrect: '¡Perfecto! Entender -> Practicar -> Comprobar.',
        feedbackWrong:
          'El orden es: entender con analogía, intentar resolver con pistas y comprobar con tus palabras.',
        xp: 15,
      },
      {
        id: 'prm-u2-l1-e7',
        type: 'multiple_choice',
        prompt: '¿Por qué es tan útil escribir "Te lo explico con mis palabras; dime si me equivoqué en algo"?',
        options: [
          {
            id: 'a',
            label: 'Porque te obliga a ordenar la idea y detecta huecos reales en tu comprensión',
            explanation: 'Correcto: explicar con tus propias palabras demuestra si dominas el tema.',
          },
          { id: 'b', label: 'Porque hace que el asistente haga tu tarea solo', explanation: 'Al contrario, tú haces el esfuerzo activo.' },
          { id: 'c', label: 'Porque apaga las alucinaciones para siempre', explanation: 'No apaga alucinaciones; mejora tu comprensión.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Cuando intentas explicar algo, notas enseguida qué parte no tienes clara.',
          'Esa técnica obliga a tu cerebro a trabajar.',
          'La primera opción da la razón real.',
        ],
        feedbackCorrect: '¡Excelente! Esa técnica es una de las más efectivas para estudiar.',
        feedbackWrong:
          'Explicar con tus palabras ordena tu mente y saca a la luz cualquier hueco de comprensión.',
        xp: 10,
      },
      {
        id: 'prm-u2-l1-e8',
        type: 'multiple_choice',
        prompt: 'El asistente te dio una explicación llena de términos difíciles. ¿Qué ajuste puntual pides?',
        options: [
          { id: 'a', label: '"Explícalo otra vez en 50 palabras, sin tecnicismos y con un ejemplo de bodega."', explanation: 'Correcto: fija extensión, límite de vocabulario y contexto cercano.' },
          { id: 'b', label: '"No entendí nada."', explanation: 'No le dice cómo simplificarlo.' },
          { id: 'c', label: '"Usa términos todavía más avanzados."', explanation: 'Lo haría más difícil de leer.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Aplica lo aprendido en la Unidad 1: límites claros y ejemplo cercano.',
          'La opción A fija palabras, tono y ejemplo.',
          'Marca la primera opción.',
        ],
        feedbackCorrect: '¡Dominado! Tú diriges el nivel de tu tutor.',
        feedbackWrong:
          'Pedir máximo 50 palabras, sin tecnicismos y con un ejemplo cotidiano transforma la explicación.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U2): Depurar errores paso a paso con IA
  // =========================================================================
  {
    id: 'prm-u2-l2',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u2',
    order: 2,
    title: 'Depurar errores paso a paso',
    subtitle: 'Descubre los 3 datos que debes incluir cuando un código o fórmula falla.',
    gancho:
      'Llevas tu auto al taller y solo dices "no anda". El mecánico necesita saber qué ruido hace y cuándo empezó.',
    paraQue:
      'Esto sirve para recibir diagnósticos precisos cuando un programa o fórmula de Excel da error.',
    conceptAnalogy:
      'Pedir ayuda con un error es ir al médico. Dices qué esperabas, muestras el código y pegas el error exacto.',
    dondeDejaDeParecerse:
      'Ojo: nunca pegues contraseñas, claves de acceso ni datos reales de clientes junto con tu código. Reemplázalos por datos de prueba.',
    analogiaAlternativa:
      'Los 3 ingredientes de una buena consulta de error: qué esperaba + qué escribí + qué error salió.',
    contextoLocal: 'Pedir ayuda cuando una fórmula de Excel o un ejercicio de Python falla',
    ejemploComentado: {
      title: 'Consulta completa de depuración',
      language: 'pseudocode',
      lines: [
        {
          code: '1. Qué esperaba: "Sumar precios de 3 productos y ver 15."',
          explanation: 'Aclara tu objetivo real.',
        },
        {
          code: '2. Qué escribí: "total = \'10\' + 5"',
          explanation: 'Muestra el código mínimo donde ocurre el fallo.',
        },
        {
          code: '3. Error exacto: "TypeError: can only concatenate str..."',
          explanation: 'El mensaje textual señala la causa sin adivinar.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'El asistente entiende qué resultado buscabas.',
        output: 'Meta clara: obtener 15',
      },
      {
        lineIndex: 1,
        explanation: 'Ve que "10" tiene comillas (texto) y 5 es número.',
        output: 'Causa ubicada en línea 1',
      },
      {
        lineIndex: 2,
        explanation: 'El error exacto confirma que intentaste sumar texto y número.',
        output: 'Diagnóstico preciso en 1 turno',
      },
    ],
    erroresComunes: [
      'Escribir solo "me da error, ayúdame" sin pegar el código ni el mensaje de error.',
      'Pegar claves privadas o contraseñas junto al código.',
    ],
    terminosGlosario: [
      {
        term: 'depuración guiada',
        simpleDefinition:
          'Proceso de encontrar y entender un fallo compartiendo objetivo, código mínimo y mensaje de error exacto.',
        example: 'Compartir qué esperabas, el código y el mensaje TypeError',
      },
    ],
    resumen: {
      learnedPoints: [
        'Toda consulta de error necesita 3 datos: objetivo, código mínimo y error exacto.',
        'Pide que te explique por qué ocurrió el fallo, no solo el código arreglado.',
        'Reemplaza siempre contraseñas o datos reales por ejemplos falsos antes de pegar.',
      ],
      nextLessonTeaser:
        'En la próxima lección pedirás formatos estructurados limpios: tablas, viñetas y JSON.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'prm-u2-l2-e1',
        type: 'multiple_choice',
        prompt: '¿Qué 3 datos concretos debe incluir un buen prompt para depurar un error?',
        options: [
          {
            id: 'a',
            label: 'Qué esperabas lograr, el código mínimo escrito y el mensaje de error exacto',
            explanation: 'Correcto: con esas 3 pistas el diagnóstico es directo.',
          },
          { id: 'b', label: 'Solo la frase "no funciona"', explanation: 'Obliga a adivinar sin ninguna pista.' },
          { id: 'c', label: 'Tu contraseña personal y la marca de tu silla', explanation: 'Datos privados o irrelevantes no ayudan.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del mecánico o el médico.',
          'Necesita meta, código y mensaje de error.',
          'La primera opción reúne los 3 datos.',
        ],
        feedbackCorrect: '¡Exacto! Objetivo + código + error = diagnóstico al instante.',
        feedbackWrong:
          'Para depurar bien debes dar: qué esperabas, el código mínimo y el mensaje de error exacto.',
        xp: 10,
      },
      {
        id: 'prm-u2-l2-e2',
        type: 'match_pairs',
        prompt: 'Une cada pieza de tu consulta de error con su papel:',
        pairs: [
          { id: 'p1', left: '"Quería mostrar el total 15"', right: 'Resultado esperado' },
          { id: 'p2', left: '"total = \'10\' + 5"', right: 'Código escrito' },
          { id: 'p3', left: '"TypeError: cannot..."', right: 'Mensaje de error exacto' },
        ],
        hints: [
          'TypeError es el texto que devolvió la computadora.',
          'total = ... es el código.',
          'Relaciona cada pieza con su nombre.',
        ],
        feedbackCorrect: '¡Clarísimo! Con esas 3 piezas resuelves fallos 5 veces más rápido.',
        feedbackWrong:
          'Total 15 = esperado, total = ... = código y TypeError = mensaje de error.',
        xp: 15,
      },
      {
        id: 'prm-u2-l2-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la regla de seguridad antes de pegar código en un chat público:',
        codeTemplate: 'Antes de pegar tu código, quita ___ y usa datos de ___.',
        options: ['contraseñas', 'prueba', 'colores'],
        answer: ['contraseñas', 'prueba'],
        hints: [
          'Nunca pegues claves ni datos personales reales.',
          'Reemplázalos por valores ficticios de ejemplo.',
          'Primero contraseñas, luego prueba.',
        ],
        feedbackCorrect: '¡Muy bien! Seguridad primero siempre.',
        feedbackWrong:
          'Siempre quita contraseñas o claves y reemplaza datos reales por datos de prueba.',
        xp: 10,
      },
      {
        id: 'prm-u2-l2-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que falta corregir por seguridad antes de enviar esta consulta de error:',
        lines: [
          '1. Esperaba: conectar con mi tienda de prueba.',
          '2. Código: usuario = "ana_demo"',
          '3. Código: clave_real_banco = "MiClaveSecreta2026!"',
          '4. Error: ConnectionError al conectar.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Código: clave_prueba = "CLAVE_DE_PRUEBA"',
        hints: [
          'Busca un secreto real pegado en el código.',
          'Mira la línea 3.',
          'clave_real_banco nunca se pega en un chat.',
        ],
        feedbackCorrect: '¡Atrapado! Reemplazar claves por "CLAVE_DE_PRUEBA" evita filtraciones.',
        feedbackWrong:
          'La línea 3 expone una clave real; siempre cámbiala por un texto falso como "CLAVE_DE_PRUEBA".',
        xp: 15,
      },
      {
        id: 'prm-u2-l2-e5',
        type: 'multiple_choice',
        prompt: 'Escribes: "Mi fórmula de Excel =SUMA(A1:A5) no me da lo que quiero. ¿Qué pasa?" ¿Qué dato clave falta?',
        options: [
          {
            id: 'a',
            label: 'Qué valores hay en A1:A5, qué esperabas ver y qué resultado o error salió',
            explanation: 'Correcto: sin ver datos ni resultado real, nadie puede saber por qué falló.',
          },
          { id: 'b', label: 'El color de fondo de tu escritorio', explanation: 'Es irrelevante para una fórmula.' },
          { id: 'c', label: 'No falta ningún dato', explanation: 'Faltan los datos de ejemplo y el resultado obtenido.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Imagina que alguien te pregunta eso sin enseñarte la hoja.',
          'Necesitas ver los valores de prueba y qué salió.',
          'La primera opción señala los datos faltantes.',
        ],
        feedbackCorrect: '¡Exacto! Dar valores de prueba y resultado evita vueltas inútiles.',
        feedbackWrong:
          'Faltan los valores de prueba en A1:A5, qué esperabas y qué resultado o error salió.',
        xp: 10,
      },
      {
        id: 'prm-u2-l2-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo pedir ayuda para entender un fallo sin solo copiar la solución:',
        items: [
          '3. Pedir que explique la causa en 2 frases y dé una pista',
          '1. Limpiar claves o datos privados del fragmento',
          '2. Escribir qué esperabas, el código mínimo y el error exacto',
        ],
        correctOrder: [
          '1. Limpiar claves o datos privados del fragmento',
          '2. Escribir qué esperabas, el código mínimo y el error exacto',
          '3. Pedir que explique la causa en 2 frases y dé una pista',
        ],
        hints: [
          'Primero limpias secretos.',
          'Luego armas los 3 datos del fallo.',
          'Al final pides explicación y pista.',
        ],
        feedbackCorrect: '¡Perfecto! Limpio, completo y educativo.',
        feedbackWrong:
          'Primero limpia claves, luego escribe los 3 datos y pide explicación con pista.',
        xp: 15,
      },
      {
        id: 'prm-u2-l2-e7',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Envías tu código + error y agregas: "Explícame por qué falla en lenguaje simple antes de mostrar la corrección." ¿Qué recibirás?',
        code: 'Límite: explicar la causa antes de corregir',
        options: [
          'Primero la causa explicada en español claro y luego cómo arreglarlo',
          'Un bloque gigante de código sin ninguna explicación',
          'Un error de red',
        ],
        correctOutput: 'Primero la causa explicada en español claro y luego cómo arreglarlo',
        hints: [
          'Fijaste un orden claro en tu pedido.',
          'Así aprendes a evitar ese mismo fallo la próxima vez.',
          'La primera opción describe el resultado.',
        ],
        feedbackCorrect: '¡Muy bien! Entender la causa evita tropezar dos veces.',
        feedbackWrong:
          'Al pedir la causa primero, recibes la explicación clara antes de la corrección.',
        xp: 10,
      },
      {
        id: 'prm-u2-l2-e8',
        type: 'multiple_choice',
        prompt: '¿Por qué conviene pegar solo las 5 líneas donde ocurre el fallo en vez de 500 líneas de todo el proyecto?',
        options: [
          {
            id: 'a',
            label: 'Porque enfoca la ventana de contexto en el problema real y evita distracciones',
            explanation: 'Correcto: menos ruido = diagnóstico más preciso.',
          },
          { id: 'b', label: 'Porque los chats solo aceptan 5 líneas por semana', explanation: 'Aceptan más, pero el código mínimo enfoca mejor.' },
          { id: 'c', label: 'Porque 500 líneas borran el error automáticamente', explanation: 'El error sigue ahí, solo más escondido.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la ventana de contexto (mesa de trabajo limpia).',
          'Menos ruido facilita ver el fallo.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Código mínimo reproducible = depuración rápida.',
        feedbackWrong:
          'Pegar solo las líneas relevantes mantiene limpio el contexto y enfoca el diagnóstico.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U2): Pedir formatos estructurados (tablas y JSON)
  // =========================================================================
  {
    id: 'prm-u2-l3',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u2',
    order: 3,
    title: 'Pedir tablas, pasos y JSON limpio',
    subtitle: 'Obtén respuestas ordenadas que puedes copiar directo a Excel o a un programa.',
    gancho:
      'Tienes 10 mensajes de pedidos en texto suelto y quieres pasarlos a una hoja de cálculo sin teclear todo.',
    paraQue:
      'Esto sirve para pedir salidas con estructura fija (tablas, pasos numerados o JSON) fáciles de reutilizar.',
    conceptAnalogy:
      'Pedir formato estructurado es dar una bandeja con compartimentos. Aquí va el nombre, aquí la cantidad y aquí el precio.',
    dondeDejaDeParecerse:
      'Ojo: si pides JSON para un programa, indica las claves exactas. Pide "sin texto extra" para no romper la lectura.',
    analogiaAlternativa:
      'Una tabla sirve para ojos humanos y Excel. El JSON sirve para que otro programa lea datos sin ambigüedad.',
    contextoLocal: 'Ordenar pedidos recibidos por WhatsApp en una tabla lista para Excel',
    ejemploComentado: {
      title: 'Pedir JSON con claves exactas',
      language: 'pseudocode',
      lines: [
        {
          code: 'Prompt: "Extrae producto y cantidad en JSON con claves exactas."',
          explanation: 'Define exactamente los nombres de los campos.',
        },
        {
          code: 'Claves: {"producto": texto, "cantidad": numero}',
          explanation: 'Entrega el molde vacío para evitar nombres inventados.',
        },
        {
          code: 'Salida: {"producto": "pan", "cantidad": 4}',
          explanation: 'Dato limpio listo para usar en cualquier sistema.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Indicas que la salida debe ser JSON estructurado.',
        output: 'Formato: JSON',
      },
      {
        lineIndex: 1,
        explanation: 'Fijas las claves exactas: producto y cantidad.',
        output: 'Molde definido',
      },
      {
        lineIndex: 2,
        explanation: 'Recibes el objeto limpio sin párrafos de relleno.',
        output: '{"producto": "pan", "cantidad": 4}',
      },
    ],
    erroresComunes: [
      'Pedir "en JSON" sin indicar los nombres exactos de las claves.',
      'Olvidar pedir "sin texto extra" cuando necesitas pegar el JSON directo en un programa.',
    ],
    terminosGlosario: [
      {
        term: 'JSON',
        simpleDefinition:
          'Formato de texto ordenado por pares de clave y valor entre llaves, muy usado para intercambiar datos entre programas.',
        example: '{"producto": "pan", "cantidad": 4}',
      },
    ],
    resumen: {
      learnedPoints: [
        'Tablas y pasos numerados facilitan la lectura humana y el copiado a Excel.',
        'JSON con claves exactas permite conectar respuestas con otros programas.',
        'Indica siempre las columnas o claves exactas y evita texto de relleno.',
      ],
      nextLessonTeaser:
        'En la próxima lección aplicarás la regla del doble chequeo para verificar hechos y fuentes.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'prm-u2-l3-e1',
        type: 'match_pairs',
        prompt: 'Une cada necesidad con el formato de salida adecuado:',
        pairs: [
          { id: 'p1', left: 'Pegar precios en Excel', right: 'Tabla con columnas exactas' },
          { id: 'p2', left: 'Seguir una receta en orden', right: 'Pasos numerados (1, 2, 3)' },
          { id: 'p3', left: 'Leer el dato desde un programa', right: 'JSON con claves exactas' },
        ],
        hints: [
          'Excel trabaja con filas y columnas (tabla).',
          'Los programas leen JSON.',
          'Excel = tabla, Receta = pasos, Programa = JSON.',
        ],
        feedbackCorrect: '¡Exacto! Elegir el formato correcto te ahorra trabajo manual.',
        feedbackWrong:
          'Excel -> tabla, receta -> pasos numerados y programa -> JSON con claves exactas.',
        xp: 15,
      },
      {
        id: 'prm-u2-l3-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la instrucción para recibir JSON limpio listo para un programa:',
        codeTemplate: 'Devuelve solo ___ con las claves exactas y sin ___ extra.',
        options: ['JSON', 'texto', 'colores'],
        answer: ['JSON', 'texto'],
        hints: [
          'Es el formato de llaves con clave y valor.',
          'Evitas saludos o explicaciones antes y después.',
          'Primero JSON, luego texto.',
        ],
        feedbackCorrect: '¡Muy bien! Así evitas que un saludo rompa tu archivo JSON.',
        feedbackWrong:
          'Pide devolver solo JSON con claves exactas y sin texto extra.',
        xp: 10,
      },
      {
        id: 'prm-u2-l3-e3',
        type: 'multiple_choice',
        prompt: 'Pides: "Convierte estos 5 pedidos a tabla." ¿Qué detalle falta para que las columnas coincidan con tu hoja de Excel?',
        options: [
          { id: 'a', label: 'Indicar el nombre y orden exacto de las columnas (ej. Cliente | Producto | Cantidad)', explanation: 'Correcto: si no las nombras, el asistente inventará encabezados distintos.' },
          { id: 'b', label: 'Indicar el tamaño de tu monitor', explanation: 'El monitor no define las columnas.' },
          { id: 'c', label: 'No falta nada, siempre adivina tus columnas', explanation: 'Sin indicar nombres puede cambiar el orden o crear columnas extra.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la bandeja con compartimentos etiquetados.',
          'Tu hoja de Excel espera columnas en un orden fijo.',
          'La primera opción lo especifica con precisión.',
        ],
        feedbackCorrect: '¡Exacto! Nombrar tus columnas evita reordenar después.',
        feedbackWrong:
          'Debes indicar los nombres y orden exacto de las columnas para que encajen en tu Excel.',
        xp: 10,
      },
      {
        id: 'prm-u2-l3-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que impediría leer esta salida como JSON puro en un programa:',
        lines: [
          '¡Claro! Aquí tienes el JSON que me pediste:',
          '{',
          '  "producto": "Leche",',
          '  "cantidad": 2',
          '}',
        ],
        bugLineIndex: 0,
        fixedLine: '// Sin texto de saludo antes de la llave {',
        hints: [
          'Un archivo JSON puro siempre empieza con "{" o "[".',
          'Mira la primera línea.',
          'El saludo "¡Claro! Aquí tienes..." rompe la lectura automática.',
        ],
        feedbackCorrect: '¡Buen ojo! Por eso pedimos "sin texto extra antes ni después".',
        feedbackWrong:
          'La línea 1 es un saludo en texto normal que rompe la lectura automática del JSON.',
        xp: 15,
      },
      {
        id: 'prm-u2-l3-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Pides JSON con claves `{"cliente": texto, "total": numero}` para `"Rosa pagó 18 soles"`. ¿Cuál salida cumple exactamente?',
        code: 'Entrada: "Rosa pagó 18 soles"\nMolde: {"cliente": texto, "total": numero}',
        options: [
          '{"cliente": "Rosa", "total": 18}',
          'Rosa pagó dieciocho soles en efectivo.',
          '{"nombre_completo": "Rosa", "precio": "18 soles"}',
        ],
        correctOutput: '{"cliente": "Rosa", "total": 18}',
        hints: [
          'Comprueba que las claves sean exactamente "cliente" y "total".',
          'El total debe ser un número (18), no texto con la palabra soles.',
          'La primera opción cumple el molde al pie de la letra.',
        ],
        feedbackCorrect: '¡Perfecto! Claves exactas y tipo numérico respetado.',
        feedbackWrong:
          'Solo {"cliente": "Rosa", "total": 18} respeta las claves exactas y el tipo numérico.',
        xp: 15,
      },
      {
        id: 'prm-u2-l3-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los elementos de un prompt para extraer datos en tabla:',
        items: [
          '3. Texto de entrada con los 5 mensajes desordenados',
          '1. Objetivo: Extrae los pedidos en una tabla',
          '2. Columnas exactas: Cliente | Producto | Cantidad',
        ],
        correctOrder: [
          '1. Objetivo: Extrae los pedidos en una tabla',
          '2. Columnas exactas: Cliente | Producto | Cantidad',
          '3. Texto de entrada con los 5 mensajes desordenados',
        ],
        hints: [
          'Primero das la orden.',
          'Luego defines las columnas exactas.',
          'Al final pegas los datos de entrada.',
        ],
        feedbackCorrect: '¡Excelente! Ordenado y fácil de leer.',
        feedbackWrong:
          'El orden es: objetivo, columnas exactas y al final el texto con los pedidos.',
        xp: 10,
      },
      {
        id: 'prm-u2-l3-e7',
        type: 'multiple_choice',
        prompt: '¿Qué ventaja concreta tiene pedir "pasos numerados del 1 al 5" en lugar de un solo párrafo largo?',
        options: [
          {
            id: 'a',
            label: 'Permite seguir cada paso en orden y marcar cuáles ya completaste',
            explanation: 'Correcto: los pasos numerados reducen errores y olvidos.',
          },
          { id: 'b', label: 'Elimina los números del texto', explanation: 'Justamente agrega numeración clara.' },
          { id: 'c', label: 'Hace el texto más difícil de leer en celular', explanation: 'Al contrario, lo hace mucho más legible en pantalla chica.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en seguir una receta o un trámite.',
          'Numerar pasos te permite avanzar uno por uno.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Muy bien! Formatos pensados para lectura real.',
        feedbackWrong:
          'Los pasos numerados permiten seguir el orden exacto y verificar cada paso completado.',
        xp: 10,
      },
      {
        id: 'prm-u2-l3-e8',
        type: 'multiple_choice',
        prompt: 'Si quieres copiar el resultado directo a Excel, ¿cuál formato corresponde pedir?',
        options: [
          { id: 'a', label: 'Tabla con encabezados de columna claros', explanation: 'Correcto: se pega directo en filas y columnas.' },
          { id: 'b', label: 'Un relato narrativo de una página', explanation: 'Un relato no se separa en columnas.' },
          { id: 'c', label: 'Una canción rimada', explanation: 'No sirve para hojas de cálculo.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Excel organiza datos en filas y columnas.',
          'La tabla encaja directo.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Ya manejas formatos estructurados.',
        feedbackWrong:
          'Para pegar datos directo en Excel corresponde pedir una tabla con columnas claras.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U2): Regla del doble chequeo (verificar hechos y dudas)
  // =========================================================================
  {
    id: 'prm-u2-l4',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u2',
    order: 4,
    title: 'Doble chequeo: pedir dudas y fuentes',
    subtitle: 'Usa prompts defensivos que reduzcan inventos y marquen qué debes verificar.',
    gancho:
      'Si solo preguntas "¿cuánto cuesta este trámite?", el asistente suele responder un monto seguro aunque esté desactualizado.',
    paraQue:
      'Esto sirve para pedir al asistente que separe lo que sabe con certeza de lo que debes confirmar afuera.',
    conceptAnalogy:
      'El doble chequeo es pedir un recibo detallado en vez de solo el total. Así revisas cada cifra y detectas fallos.',
    dondeDejaDeParecerse:
      'Ojo: pedir "no inventes" reduce errores, pero no garantiza cero fallos. Confirma siempre los datos afuera.',
    analogiaAlternativa:
      'Es como pedirle a un ayudante que subraye con lápiz rojo cualquier cifra que no esté 100% confirmada.',
    contextoLocal: 'Consultar requisitos de un trámite o precios variables antes de salir de casa',
    ejemploComentado: {
      title: 'Prompt defensivo con doble chequeo',
      language: 'pseudocode',
      lines: [
        {
          code: '1. "Si algún dato puede cambiar con el tiempo, indícalo."',
          explanation: 'Pide honestidad sobre tarifas, horarios o requisitos variables.',
        },
        {
          code: '2. "Separa en dos bloques: Orientación general y Qué verificar en la web oficial."',
          explanation: 'Te entrega lista exacta de qué confirmar afuera.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Le das permiso explícito al asistente para admitir incertidumbre.',
        output: 'Menor presión por inventar',
      },
      {
        lineIndex: 1,
        explanation: 'Recibes una lista clara de qué datos debes comprobar en la fuente oficial.',
        output: 'Checklist de verificación lista',
      },
    ],
    erroresComunes: [
      'Creer que escribir "no alucines" hace 100% infalible al asistente.',
      'No darle permiso para responder "no tengo ese dato exacto".',
    ],
    terminosGlosario: [
      {
        term: 'doble chequeo',
        simpleDefinition:
          'Hábito de pedir al asistente que señale datos inciertos y luego confirmarlos en una fuente oficial externa.',
        example: 'Separar orientación general de datos que cambian cada año',
      },
    ],
    resumen: {
      learnedPoints: [
        'Dar permiso explícito para decir "no lo sé" reduce inventos.',
        'Pide separar la orientación general de los datos que debes confirmar afuera.',
        'Ningún prompt vuelve infalible a una IA: la fuente oficial siempre manda.',
      ],
      nextLessonTeaser:
        'En la próxima lección crearás plantillas reutilizables para tareas que haces cada semana.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'prm-u2-l4-e1',
        type: 'multiple_choice',
        prompt: '¿Qué frase agregada a tu prompt ayuda a reducir datos inventados?',
        options: [
          {
            id: 'a',
            label: '"Si no tienes un dato exacto o puede haber cambiado, dime que debo verificarlo en vez de inventar."',
            explanation: 'Correcto: da permiso explícito para señalar incertidumbre.',
          },
          { id: 'b', label: '"Responde siempre un número aunque no estés seguro."', explanation: 'Eso fomenta alucinaciones.' },
          { id: 'c', label: '"No me avises si tienes dudas."', explanation: 'Oculta posibles errores.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Dar permiso para decir "no lo sé" baja la presión por inventar.',
          'Busca la opción que pide avisar cuándo verificar.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Dar permiso para dudar hace las respuestas más honestas.',
        feedbackWrong:
          'La opción A reduce inventos al pedir explícitamente que avise qué datos deben verificarse.',
        xp: 10,
      },
      {
        id: 'prm-u2-l4-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la regla de oro del doble chequeo:',
        codeTemplate: 'Pedir "no inventes" ___ errores, pero la confirmación final es en la ___ oficial.',
        options: ['reduce', 'fuente', 'elimina siempre'],
        answer: ['reduce', 'fuente'],
        hints: [
          'Recuerda el recuadro "Ojo": ayuda, pero no garantiza 0% de fallos.',
          'Los hechos exactos se comprueban afuera.',
          'Primero reduce, luego fuente.',
        ],
        feedbackCorrect: '¡Muy bien! Expectativa realista + confirmación externa.',
        feedbackWrong:
          'Pedir no inventar reduce errores, pero la confirmación final siempre va en la fuente oficial.',
        xp: 10,
      },
      {
        id: 'prm-u2-l4-e3',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que empuja al asistente a inventar datos en vez de ser honesto:',
        lines: [
          '1. Explícame los pasos generales para renovar un pasaporte.',
          '2. Usa lenguaje sencillo y pasos numerados.',
          '3. Invéntate el costo exacto de este mes para que la respuesta se vea completa.',
          '4. Al final indícame qué datos debo confirmar en la web oficial.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. No inventes tarifas: indícame dónde consultar el costo vigente.',
        hints: [
          '¿Debes pedirle que invente costos actuales?',
          'Revisa la línea 3.',
          'La línea 3 pide inventar un costo.',
        ],
        feedbackCorrect: '¡Bien detectado! Las tarifas vigentes siempre se consultan en la fuente oficial.',
        feedbackWrong:
          'La línea 3 le pide inventar un costo; las tarifas siempre deben verificarse en la web oficial.',
        xp: 15,
      },
      {
        id: 'prm-u2-l4-e4',
        type: 'match_pairs',
        prompt: 'Une cada dato con si necesita confirmación externa obligatoria:',
        pairs: [
          { id: 'p1', left: 'Tarifa actual de un trámite', right: 'Confirmar en fuente oficial' },
          { id: 'p2', left: 'Ideas de saludo para un correo', right: 'No requiere fuente oficial' },
          { id: 'p3', left: 'Horario de atención de hoy', right: 'Confirmar en fuente oficial' },
        ],
        hints: [
          'Precios y horarios cambian en el tiempo.',
          'Un saludo es solo redacción creativa.',
          'Tarifa y horario = fuente oficial; Saludo = no requiere.',
        ],
        feedbackCorrect: '¡Clarísimo! Sabes exactamente dónde aplicar el doble chequeo.',
        feedbackWrong:
          'Tarifas y horarios cambian y exigen fuente oficial; un saludo es redacción creativa.',
        xp: 15,
      },
      {
        id: 'prm-u2-l4-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Escribes: "No inventes nada, dame el teléfono exacto de la ferretería de mi esquina." ¿Es 100% seguro que acertará?',
        code: 'Prompt: "No inventes nada. Teléfono de la ferretería de mi esquina."',
        options: [
          'No, ningún prompt garantiza 0% de alucinaciones; igual debes verificarlo',
          'Sí, al decir "no inventes" se vuelve 100% infalible',
          'Sí, porque los chats tienen guía telefónica en vivo de cada esquina',
        ],
        correctOutput: 'No, ningún prompt garantiza 0% de alucinaciones; igual debes verificarlo',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Esas instrucciones ayudan, pero no dan garantía absoluta.',
          'La primera opción es la respuesta realista.',
        ],
        feedbackCorrect: '¡Exacto! Doble chequeo siempre para teléfonos y direcciones.',
        feedbackWrong:
          'Ningún prompt garantiza 0% de alucinaciones; los teléfonos locales siempre se verifican.',
        xp: 10,
      },
      {
        id: 'prm-u2-l4-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena el proceso de doble chequeo antes de compartir información importante:',
        items: [
          '3. Compartir solo los datos ya confirmados',
          '1. Pedir al chat que separe orientación general de datos que cambian',
          '2. Verificar en la web oficial los montos, fechas y requisitos',
        ],
        correctOrder: [
          '1. Pedir al chat que separe orientación general de datos que cambian',
          '2. Verificar en la web oficial los montos, fechas y requisitos',
          '3. Compartir solo los datos ya confirmados',
        ],
        hints: [
          'Primero pides separar qué necesita verificación.',
          'Luego confirmas afuera.',
          'Al final compartes con tranquilidad.',
        ],
        feedbackCorrect: '¡Perfecto! Separar -> Confirmar -> Compartir.',
        feedbackWrong:
          'El orden es: pedir separación en el chat, verificar en la web oficial y luego compartir.',
        xp: 15,
      },
      {
        id: 'prm-u2-l4-e7',
        type: 'multiple_choice',
        prompt: '¿Qué ventaja tiene pedir al asistente: "Al final agrega una sección llamada Puntos que debo verificar"?',
        options: [
          {
            id: 'a',
            label: 'Te entrega una lista rápida de las cifras o requisitos que conviene comprobar afuera',
            explanation: 'Correcto: convierte la verificación en un hábito rápido de 1 minuto.',
          },
          { id: 'b', label: 'Evita tener que leer la respuesta', explanation: 'Siempre debes leer la respuesta completa.' },
          { id: 'c', label: 'Cambia el idioma de la respuesta', explanation: 'No cambia el idioma.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de subrayar con lápiz rojo lo que falta confirmar.',
          'Te ahorra buscar qué partes son sensibles.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Excelente hábito! Te ahorra tiempo y evita errores.',
        feedbackWrong:
          'Esa sección te da una guía rápida de qué cifras o requisitos confirmar en fuentes oficiales.',
        xp: 10,
      },
      {
        id: 'prm-u2-l4-e8',
        type: 'multiple_choice',
        prompt: 'Un chat te cita el nombre de un artículo técnico que suena muy real. ¿Qué haces antes de citarlo en tu trabajo?',
        options: [
          { id: 'a', label: 'Buscar el artículo real y confirmar que existe y dice eso', explanation: 'Correcto: las citas bibliográficas se alucinan con frecuencia.' },
          { id: 'b', label: 'Citarlo sin abrirlo porque el título suena académico', explanation: 'Los títulos académicos inventados son muy comunes.' },
          { id: 'c', label: 'Preguntarle al mismo chat "¿estás seguro?" y confiar ciegamente', explanation: 'El mismo chat puede insistir en su alucinación.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Confirmar fuera del chat es la única prueba real.',
          'Preguntarle al mismo chat no verifica el mundo real.',
          'La primera opción es el doble chequeo correcto.',
        ],
        feedbackCorrect: '¡Dominado! Regla del doble chequeo aprendida.',
        feedbackWrong:
          'Antes de citar cualquier fuente o artículo, debes buscarlo fuera del chat y confirmar que existe.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U2): Plantillas reutilizables
  // =========================================================================
  {
    id: 'prm-u2-l5',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u2',
    order: 5,
    title: 'Plantillas reutilizables con espacios',
    subtitle: 'Guarda tus mejores prompts como moldes con corchetes `[ ]` para usarlos cada semana.',
    gancho:
      'Todas las semanas escribes el mismo tipo de mensaje para ofertas o resúmenes. Volver a pensar el prompt desde cero quita tiempo.',
    paraQue:
      'Esto sirve para crear una libreta personal de prompts probados donde solo cambias 2 o 3 datos.',
    conceptAnalogy:
      'Una plantilla es un sello con espacios en blanco. El diseño ya funciona y tú solo llenas `[PRODUCTO]` y `[PRECIO]`.',
    dondeDejaDeParecerse:
      'Ojo: siempre reemplaza todos los corchetes `[ ]` antes de enviar el prompt. Si dejas uno vacío, el asistente inventará ese dato.',
    analogiaAlternativa:
      'Es igual que un recibo preimpreso. No vuelves a dibujar las líneas; solo llenas los datos nuevos.',
    contextoLocal: 'Tener un molde guardado en notas del celular para ofertas semanales de tu negocio',
    ejemploComentado: {
      title: 'Molde reutilizable con corchetes',
      language: 'pseudocode',
      lines: [
        {
          code: 'Redacta un aviso de [PALABRAS] palabras para WhatsApp.',
          explanation: 'El espacio [PALABRAS] se cambia según el caso.',
        },
        {
          code: 'Producto: [PRODUCTO] a [PRECIO]. Válido hasta [FECHA].',
          explanation: 'Cada corchete recibe tu dato real de esta semana.',
        },
        {
          code: 'Formato: 3 viñetas cortas. Tono: cercano. No inventes datos.',
          explanation: 'La parte fija que ya probaste y siempre funciona bien.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Copias tu plantilla guardada desde tus notas.',
        output: 'Molde cargado',
      },
      {
        lineIndex: 1,
        explanation: 'Rellenas [PRODUCTO], [PRECIO] y [FECHA] en 10 segundos.',
        output: 'Datos reales completados',
      },
      {
        lineIndex: 2,
        explanation: 'La estructura probada entrega un aviso limpio a la primera.',
        output: 'Tiempo ahorrado cada semana',
      },
    ],
    erroresComunes: [
      'Enviar la plantilla olvidando llenar un corchete como [FECHA].',
      'Guardar prompts sin probar antes si realmente dan buenos resultados.',
    ],
    terminosGlosario: [
      {
        term: 'plantilla de prompt',
        simpleDefinition:
          'Prompt probado y guardado con espacios entre corchetes [ ] que solo rellenas cuando lo vuelves a usar.',
        example: '"Resume [TEMA] en [CANTIDAD] viñetas para [PUBLICO]."',
      },
    ],
    resumen: {
      learnedPoints: [
        'Una plantilla guarda la estructura que ya te funcionó con espacios [ ].',
        'Ahorra tiempo en tareas repetitivas semanales.',
        'Revisa siempre que no quede ningún corchete sin rellenar antes de enviar.',
      ],
      nextLessonTeaser:
        'Llegaste al mini proyecto final: diseña una plantilla de tutor personal con pistas.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'prm-u2-l5-e1',
        type: 'multiple_choice',
        prompt: '¿Para qué sirve usar corchetes como `[PRODUCTO]` o `[PRECIO]` dentro de una plantilla de prompt?',
        options: [
          {
            id: 'a',
            label: 'Para marcar claramente qué datos cambian cada vez que reutilizas el molde',
            explanation: 'Correcto: ves de un vistazo qué campos rellenar antes de enviar.',
          },
          { id: 'b', label: 'Para ocultar la información al asistente', explanation: 'Antes de enviar debes reemplazar los corchetes por tus datos reales.' },
          { id: 'c', label: 'Para que el chat borre tus notas', explanation: 'No borra ninguna nota.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del recibo preimpreso con espacios en blanco.',
          'Te señala exactamente qué llenar en cada uso.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Los corchetes destacan qué datos actualizar cada vez.',
        feedbackWrong:
          'Los corchetes [ ] marcan los espacios que debes reemplazar por tus datos nuevos en cada uso.',
        xp: 10,
      },
      {
        id: 'prm-u2-l5-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa los espacios de esta plantilla reutilizable para estudiar:',
        codeTemplate: 'Explícame [___] con una analogía cotidiana en máximo [___] palabras.',
        options: ['TEMA', 'PALABRAS', 'CLAVE'],
        answer: ['TEMA', 'PALABRAS'],
        hints: [
          'El primer espacio es el asunto que quieres aprender.',
          'El segundo espacio es el límite de extensión.',
          'Primero TEMA, luego PALABRAS.',
        ],
        feedbackCorrect: '¡Muy bien! Esa plantilla sirve para cualquier curso.',
        feedbackWrong:
          'Los dos espacios correctos son [TEMA] y [PALABRAS].',
        xp: 10,
      },
      {
        id: 'prm-u2-l5-e3',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que tiene un corchete olvidado sin rellenar antes de enviar el prompt:',
        lines: [
          '1. Redacta un aviso de 35 palabras para WhatsApp.',
          '2. Producto: Naranjas dulces a S/ 4.00 el kilo.',
          '3. Oferta válida hasta [FECHA].',
          '4. Formato: 3 viñetas cortas sin inventar datos.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Oferta válida hasta el domingo 15.',
        hints: [
          'Busca una palabra todavía encerrada entre [ ].',
          'Mira la línea 3.',
          '[FECHA] quedó sin rellenar.',
        ],
        feedbackCorrect: '¡Buen ojo! Si enviabas [FECHA], el asistente habría inventado una fecha.',
        feedbackWrong:
          'En la línea 3 quedó [FECHA] sin reemplazar por tu fecha real.',
        xp: 15,
      },
      {
        id: 'prm-u2-l5-e4',
        type: 'match_pairs',
        prompt: 'Une cada tarea repetitiva con la plantilla que conviene guardar:',
        pairs: [
          { id: 'p1', left: 'Ofertas semanales de tienda', right: 'Molde con [PRODUCTO], [PRECIO], [FECHA]' },
          { id: 'p2', left: 'Resumir textos largos', right: 'Molde con [TEXTO] y [CANTIDAD] viñetas' },
          { id: 'p3', left: 'Consultar errores de código', right: 'Molde con [ESPERADO], [CODIGO], [ERROR]' },
        ],
        hints: [
          'Errores de código usa esperado, código y error.',
          'Ofertas usa producto, precio y fecha.',
          'Relaciona cada tarea con sus corchetes exactos.',
        ],
        feedbackCorrect: '¡Impecable! Ya tienes 3 plantillas prácticas para tu semana.',
        feedbackWrong:
          'Ofertas -> producto/precio/fecha; Resumir -> texto/viñetas; Errores -> esperado/código/error.',
        xp: 15,
      },
      {
        id: 'prm-u2-l5-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Envías una plantilla olvidando reemplazar `[PRECIO]`. ¿Qué hará probablemente el asistente?',
        code: 'Prompt enviado: "Anuncia pan francés a [PRECIO]."',
        options: [
          'Inventará un precio cualquiera o dejará [PRECIO] literal en el aviso',
          'Averiguará el precio real de tu panadería',
          'Cerrará tu cuenta de correo',
        ],
        correctOutput: 'Inventará un precio cualquiera o dejará [PRECIO] literal en el aviso',
        hints: [
          'El asistente no puede saber tu precio real si dejaste [PRECIO].',
          'O lo inventa o deja el corchete tal cual.',
          'La primera opción describe el resultado real.',
        ],
        feedbackCorrect: '¡Exacto! Por eso revisas todos los [ ] antes de enviar.',
        feedbackWrong:
          'Sin reemplazar [PRECIO], el asistente inventará un número o dejará [PRECIO] escrito.',
        xp: 10,
      },
      {
        id: 'prm-u2-l5-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo crear y guardar una plantilla de prompt confiable:',
        items: [
          '3. Guardar la versión probada en tus notas con espacios [ ]',
          '1. Escribir y probar el prompt en un caso real hasta que funcione bien',
          '2. Reemplazar los datos cambiantes por etiquetas claras entre [ ]',
        ],
        correctOrder: [
          '1. Escribir y probar el prompt en un caso real hasta que funcione bien',
          '2. Reemplazar los datos cambiantes por etiquetas claras entre [ ]',
          '3. Guardar la versión probada en tus notas con espacios [ ]',
        ],
        hints: [
          'Primero pruebas que el prompt realmente dé buenos resultados.',
          'Luego conviertes los datos cambiantes en [ ].',
          'Al final lo guardas en tus notas.',
        ],
        feedbackCorrect: '¡Perfecto! Probar -> Generalizar -> Guardar.',
        feedbackWrong:
          'Primero pruebas el prompt en un caso real, luego cambias los datos a [ ] y lo guardas.',
        xp: 15,
      },
      {
        id: 'prm-u2-l5-e7',
        type: 'multiple_choice',
        prompt: '¿Qué parte de una plantilla de prompt permanece FIJA entre un uso y otro?',
        options: [
          {
            id: 'a',
            label: 'La estructura probada (formato, tono y límites como "no inventes datos")',
            explanation: 'Correcto: esa parte ya demostró funcionar bien.',
          },
          { id: 'b', label: 'La fecha exacta del día de hoy', explanation: 'La fecha cambia en cada uso.' },
          { id: 'c', label: 'El precio de la oferta pasada', explanation: 'El precio cambia según el producto.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el recibo preimpreso: las líneas y reglas son fijas; los datos cambian.',
          'Formato, tono y límites quedan fijos.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Muy bien! Fijo = estructura probada; variable = tus datos en [ ].',
        feedbackWrong:
          'Lo fijo en la plantilla es tu estructura probada (formato, tono y límites); fechas y precios cambian.',
        xp: 10,
      },
      {
        id: 'prm-u2-l5-e8',
        type: 'multiple_choice',
        prompt: '¿En qué caso aporta utilidad crear una plantilla de prompt con corchetes `[ ]`?',
        options: [
          { id: 'a', label: 'Cuando repites la misma tarea cada semana o mes (ej. avisos, resúmenes, depuración)', explanation: 'Correcto: ahorra tiempo y mantiene calidad constante.' },
          { id: 'b', label: 'Cuando es una pregunta única que jamás volverás a hacer', explanation: 'Para preguntas únicas no hace falta plantilla.' },
          { id: 'c', label: 'Antes de probar si el prompt funciona', explanation: 'Primero se prueba y luego se guarda.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Las plantillas brillan en tareas repetitivas ya probadas.',
          'Descarta tareas únicas o prompts sin probar.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para el mini proyecto final.',
        feedbackWrong:
          'Conviene crear plantillas para tareas repetitivas usando prompts ya probados.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U2): Diseña tu tutor personal con pistas
  // =========================================================================
  {
    id: 'prm-u2-l6',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u2',
    order: 6,
    title: 'Mini proyecto: tu tutor con pistas',
    subtitle: 'Arma una plantilla maestra de tutoría que enseñe sin darte la respuesta directa.',
    gancho:
      'Quieres estudiar programación o Excel cada noche. Buscas un tutor paciente que te guíe sin hacer trampa por ti.',
    paraQue:
      'Esto sirve para juntar ambas unidades en una plantilla maestra lista para usar hoy.',
    conceptAnalogy:
      'Diseñar tu tutor es fijar las reglas de clase. Defines cómo explicar, cuándo dar pistas, el formato y cómo evaluar.',
    dondeDejaDeParecerse:
      'Ojo: el tutor de IA es un gran apoyo para practicar. Igual comprueba siempre conceptos clave en tu material oficial.',
    analogiaAlternativa:
      'Juntas 4 bloques + aprendizaje activo + formato claro + doble chequeo + espacios [ ] en un solo molde.',
    contextoLocal: 'Plantilla personal de estudio nocturno para aprender programación o Excel',
    ejemploComentado: {
      title: 'Plantilla maestra de tutor personal',
      language: 'pseudocode',
      lines: [
        {
          code: 'Objetivo y contexto: "Actúa como tutor paciente de [TEMA] para principiante."',
          explanation: 'Fija el papel, el tema variable y el nivel.',
        },
        {
          code: 'Límites: "No me des la solución directa. Dame 1 pista y una analogía."',
          explanation: 'Garantiza aprendizaje activo en cada turno.',
        },
        {
          code: 'Formato y chequeo: "Máximo 60 palabras. Al final hazme 1 pregunta corta."',
          explanation: 'Mantiene pantallas breves y comprueba comprensión.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Al llenar [TEMA], el tutor adapta todo a lo que estudias hoy.',
        output: 'Tema configurado',
      },
      {
        lineIndex: 1,
        explanation: 'El límite anti-solución evita que copie y resuelva por ti.',
        output: 'Modo pistas activado',
      },
      {
        lineIndex: 2,
        explanation: 'El formato corto y la pregunta final cierran el ciclo de estudio.',
        output: 'Tutor personal listo',
      },
    ],
    erroresComunes: [
      'Olvidar el límite "no me des la solución directa": el chat volverá a resolver todo de golpe.',
      'Dejar respuestas sin límite de extensión y recibir muros largos de texto.',
    ],
    terminosGlosario: [
      {
        term: 'prompt de tutoría',
        simpleDefinition:
          'Plantilla diseñada para que la IA guíe tu aprendizaje con analogías, pistas y preguntas sin resolver por ti.',
        example: 'Tutor de [TEMA] que da 1 pista y 1 pregunta en máximo 60 palabras',
      },
    ],
    resumen: {
      learnedPoints: [
        'Construiste una plantilla maestra reutilizable con los 4 bloques y [TEMA].',
        'Combinaste aprendizaje activo, depuración guiada, formato limpio y doble chequeo.',
        'Ya sabes dirigir a cualquier asistente de IA con precisión y criterio.',
      ],
      nextLessonTeaser:
        '¡Completaste Prompts efectivos! Tu siguiente paso ideal es Ética y límites de la IA.',
    },
    estimatedMinutes: 5,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'prm-u2-l6-e1',
        type: 'match_pairs',
        prompt: 'Paso 1: une cada regla de tu plantilla de tutor con lo que logra:',
        pairs: [
          { id: 'p1', left: '"No me des la solución directa"', right: 'Aprendizaje activo' },
          { id: 'p2', left: '"Máximo 60 palabras en viñetas"', right: 'Formato y límite' },
          { id: 'p3', left: '"Señala si un dato debe verificarse"', right: 'Doble chequeo' },
          { id: 'p4', left: '"Tutor de [TEMA]"', right: 'Plantilla reutilizable' },
        ],
        hints: [
          '[TEMA] permite reusar el molde en cualquier materia.',
          '60 palabras en viñetas = formato y límite.',
          'Relaciona cada regla con su objetivo exacto.',
        ],
        feedbackCorrect: '¡Excelente mapa! Todas las piezas del curso conectadas.',
        feedbackWrong:
          'Sin solución = activo, 60 palabras = formato/límite, verificar = doble chequeo, [TEMA] = plantilla.',
        xp: 15,
      },
      {
        id: 'prm-u2-l6-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Paso 2: completa las dos piezas clave del tutor de pistas:',
        codeTemplate: 'Explícame [___] con una analogía diaria; no me des la ___ final.',
        options: ['TEMA', 'solución', 'clave'],
        answer: ['TEMA', 'solución'],
        hints: [
          'El corchete indica el asunto que estudias hoy.',
          'Evitas que te entregue el resultado hecho.',
          'Primero TEMA, luego solución.',
        ],
        feedbackCorrect: '¡Muy bien! Tutor configurado en modo aprendizaje activo.',
        feedbackWrong:
          'Completa con [TEMA] para reusarlo y "solución" para evitar que resuelva por ti.',
        xp: 15,
      },
      {
        id: 'prm-u2-l6-e3',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Paso 3: toca la línea que arruina tu plantilla de tutor:',
        lines: [
          '1. Actúa como tutor paciente de [TEMA] para un principiante.',
          '2. Usa analogías cotidianas y máximo 60 palabras por turno.',
          '3. Resuelve todos los ejercicios por mí sin explicarme ni preguntarme.',
          '4. Al final hazme 1 pregunta corta para comprobar si entendí.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Dame solo 1 pista por turno para que yo resuelva el ejercicio.',
        hints: [
          'Busca la regla que destruye el aprendizaje activo.',
          'Revisa la línea 3.',
          'Resolver todo sin explicar ni preguntar rompe la tutoría.',
        ],
        feedbackCorrect: '¡Atrapado! Un buen tutor guía con pistas, nunca hace trampa.',
        feedbackWrong:
          'La línea 3 rompe la tutoría al pedir que resuelva todo sin explicar ni preguntar.',
        xp: 15,
      },
      {
        id: 'prm-u2-l6-e4',
        type: 'multiple_choice',
        prompt: 'Paso 4: estás usando tu tutor para depurar un ejercicio de SQL que falla. ¿Qué 3 datos le pegas?',
        options: [
          {
            id: 'a',
            label: 'Qué resultado esperabas, tu consulta SQL mínima y el mensaje de error exacto',
            explanation: 'Correcto: le das las 3 pistas exactas sin ruido ni secretos.',
          },
          { id: 'b', label: 'Solo "mi SQL no anda"', explanation: 'Sin código ni error no puede guiarte.' },
          { id: 'c', label: 'Tu contraseña personal y una foto borrosa', explanation: 'Nunca pegues claves ni fotos ilegibles.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la lección de depuración paso a paso.',
          'Objetivo + código mínimo + error exacto.',
          'La primera opción reúne los 3 datos.',
        ],
        feedbackCorrect: '¡Exacto! Así el tutor te da la pista justa al primer turno.',
        feedbackWrong:
          'Siempre entrega: resultado esperado, consulta mínima y mensaje de error exacto.',
        xp: 15,
      },
      {
        id: 'prm-u2-l6-e5',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Paso 5: ordena las 4 partes de tu plantilla maestra de tutor:',
        items: [
          '4. Cierre: hazme 1 pregunta corta para comprobar mi comprensión',
          '2. Límites: no des la solución final; usa máximo 60 palabras',
          '1. Rol y tema: actúa como tutor paciente de [TEMA] para principiante',
          '3. Estilo: usa 1 analogía cotidiana y 1 pista concreta',
        ],
        correctOrder: [
          '1. Rol y tema: actúa como tutor paciente de [TEMA] para principiante',
          '2. Límites: no des la solución final; usa máximo 60 palabras',
          '3. Estilo: usa 1 analogía cotidiana y 1 pista concreta',
          '4. Cierre: hazme 1 pregunta corta para comprobar mi comprensión',
        ],
        hints: [
          'Empieza por el rol y el [TEMA].',
          'Luego fija límites y estilo.',
          'Cierra con la pregunta de comprobación.',
        ],
        feedbackCorrect: '¡Perfecto! Plantilla maestra lista para guardar en tus notas.',
        feedbackWrong:
          'El orden es: Rol/tema -> Límites -> Estilo -> Pregunta de cierre.',
        xp: 15,
      },
      {
        id: 'prm-u2-l6-e6',
        type: 'multiple_choice',
        prompt: 'Paso 6: quieres que el tutor te devuelva un glosario de 4 palabras nuevas listo para pegar en Excel. ¿Qué agregas al prompt?',
        options: [
          {
            id: 'a',
            label: '"Devuélvelo en una tabla de 2 columnas: Término | Explicación simple."',
            explanation: 'Correcto: formato estructurado con columnas exactas.',
          },
          { id: 'b', label: '"Escríbelo en un solo bloque sin comas ni saltos."', explanation: 'Sería imposible pegarlo en Excel.' },
          { id: 'c', label: '"Invéntate 4 palabras que no existan."', explanation: 'No sirve para estudiar.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Excel necesita tabla con encabezados claros.',
          'La opción A fija formato y nombres exactos de columna.',
          'Marca la opción A.',
        ],
        feedbackCorrect: '¡Muy bien! Glosario directo a tu hoja de estudio.',
        feedbackWrong:
          'Pedir una tabla con columnas Término | Explicación simple lo deja listo para Excel.',
        xp: 15,
      },
      {
        id: 'prm-u2-l6-e7',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Paso 7: tu tutor te explica una regla de Excel, pero al probarla en tu hoja da un resultado distinto. ¿Qué haces?',
        code: 'Prueba real en Excel != explicación del chat',
        options: [
          'Confías en el resultado real de Excel y revisas la documentación oficial',
          'Ignoras Excel y asumes que el chat siempre tiene razón',
          'Borras tu archivo de Excel',
        ],
        correctOutput: 'Confías en el resultado real de Excel y revisas la documentación oficial',
        hints: [
          'Aplica la regla del doble chequeo.',
          'La prueba real y la fuente oficial mandan sobre el chat.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Excelente criterio! La realidad y la fuente oficial siempre mandan.',
        feedbackWrong:
          'Si el programa real contradice al chat, manda la prueba real y la documentación oficial.',
        xp: 15,
      },
      {
        id: 'prm-u2-l6-e8',
        type: 'multiple_choice',
        prompt: 'Cierre del curso: ¿cuál hábito te convierte en un usuario realmente efectivo de prompts?',
        options: [
          {
            id: 'a',
            label: 'Dar objetivo, contexto, formato y límites, iterar con precisión y verificar siempre los datos',
            explanation: 'Correcto: reúne todas las habilidades de las Unidades 1 y 2.',
          },
          { id: 'b', label: 'Memorizar trucos secretos mágicos sin revisar nunca las respuestas', explanation: 'No existen trucos mágicos; manda la claridad y verificación.' },
          { id: 'c', label: 'Pegar datos privados y aceptar el primer borrador sin leerlo', explanation: 'Es riesgoso e ineficiente.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Resume los pilares de todo el curso.',
          'Claridad + iteración + verificación humana.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Curso completado! Ya dominas Prompts efectivos con criterio profesional.',
        feedbackWrong:
          'La opción A resume el curso: 4 bloques claros, iteración precisa y verificación humana.',
        xp: 15,
      },
    ],
  },
];
