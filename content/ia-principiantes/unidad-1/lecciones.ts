import type { Lesson } from '@/features/exercises/schema';

export const IA_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Qué es la inteligencia artificial (y qué no es)
  // =========================================================================
  {
    id: 'ia-u1-l1',
    courseId: 'ia-principiantes',
    unitId: 'ia-u1',
    order: 1,
    title: 'Qué es la inteligencia artificial',
    subtitle: 'Separa la realidad de las películas: software que detecta patrones en datos.',
    gancho:
      'Tu celular reconoce tu rostro para desbloquearse y filtra correos falsos. ¿Piensa como una persona?',
    paraQue:
      'Esto sirve para entender qué hace realmente la IA hoy sin miedo ni falsas expectativas.',
    conceptAnalogy:
      'La IA actual es como un aprendiz muy rápido que mira miles de ejemplos y detecta patrones repetidos. No tiene mente ni sentimientos.',
    dondeDejaDeParecerse:
      'Ojo: un aprendiz humano comprende lo que siente y vive. Una IA solo calcula probabilidades con números y nunca entiende el mundo real.',
    analogiaAlternativa:
      'Imagina un clasificador experto de frutas que aprendió mirando diez mil fotos de manzanas y naranjas. Reconoce formas, pero no sabe a qué saben.',
    contextoLocal: 'Usar el filtro de correo no deseado o el dictado por voz en WhatsApp',
    ejemploComentado: {
      title: 'Cómo decide un filtro de mensajes falsos',
      language: 'pseudocode',
      lines: [
        {
          code: 'Entrada: "Ganaste un premio urgente, haz clic aquí"',
          explanation: 'El sistema recibe el texto del mensaje sospechoso.',
        },
        {
          code: 'Patrón detectado: "premio urgente" + enlace extraño',
          explanation: 'Compara el texto contra miles de estafas vistas antes.',
        },
        {
          code: 'Salida: 96% probable que sea correo basura',
          explanation: 'Devuelve una probabilidad y lo mueve a la carpeta de spam.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Llega un mensaje nuevo a tu bandeja de entrada.',
        output: 'Leyendo mensaje...',
      },
      {
        lineIndex: 1,
        explanation: 'La IA busca señales repetidas de mensajes falsos anteriores.',
        output: 'Coincidencia alta con spam',
      },
      {
        lineIndex: 2,
        explanation: 'Calcula un porcentaje y separa el mensaje sin que tú lo toques.',
        output: 'Movido a correo no deseado',
      },
    ],
    erroresComunes: [
      'Creer que la IA tiene conciencia o emociones: solo procesa datos y calcula probabilidades.',
      'Pensar que la IA nunca se equivoca: como trabaja con probabilidades, siempre puede fallar.',
    ],
    terminosGlosario: [
      {
        term: 'inteligencia artificial',
        simpleDefinition:
          'Programas capaces de detectar patrones en datos para clasificar, predecir o generar texto e imágenes.',
        example: 'Filtro de correo basura o traductor automático',
      },
      {
        term: 'patrón',
        simpleDefinition:
          'Característica o señal que se repite en muchos ejemplos parecidos.',
        example: 'Los correos falsos suelen repetir frases de urgencia',
      },
    ],
    resumen: {
      learnedPoints: [
        'La IA es software que encuentra patrones en muchos ejemplos.',
        'No piensa ni siente como un humano: calcula probabilidades.',
        'Ya la usas a diario en mapas, traductores y filtros de spam.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás la diferencia entre un programa de reglas fijas y uno que aprende.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ia-u1-l1-e1',
        type: 'multiple_choice',
        prompt: '¿Cómo trabaja realmente un sistema de inteligencia artificial actual?',
        options: [
          {
            id: 'a',
            label: 'Detecta patrones en muchos ejemplos y calcula probabilidades',
            explanation: 'Correcto: aprende de patrones numéricos en los datos.',
          },
          {
            id: 'b',
            label: 'Tiene conciencia propia y emociones como una persona',
            explanation: 'La IA no tiene conciencia ni sentimientos.',
          },
          {
            id: 'c',
            label: 'Adivina el futuro sin necesitar ningún dato previo',
            explanation: 'Sin datos de ejemplo, la IA no puede aprender patrones.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del aprendiz que mira miles de ejemplos.',
          'No tiene mente ni sentimientos: usa cálculos y probabilidades.',
          'La primera opción describe su trabajo real.',
        ],
        feedbackCorrect: '¡Exacto! Detectar patrones con probabilidades es el corazón de la IA.',
        feedbackWrong:
          'La IA no siente ni adivina por magia: detecta patrones en datos y calcula probabilidades.',
        xp: 10,
      },
      {
        id: 'ia-u1-l1-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa qué busca la IA dentro de miles de correos para detectar spam:',
        codeTemplate: 'La IA detecta ___ repetidos y calcula una ___.',
        options: ['patrones', 'probabilidad', 'emoción'],
        answer: ['patrones', 'probabilidad'],
        hints: [
          'Las señales repetidas se llaman patrones.',
          'El resultado es un porcentaje o probabilidad.',
          'Primero patrones, luego probabilidad.',
        ],
        feedbackCorrect: '¡Muy bien! Patrones y probabilidades explican casi toda la IA moderna.',
        feedbackWrong:
          'La IA busca patrones repetidos y devuelve una probabilidad, nunca una emoción.',
        xp: 10,
      },
      {
        id: 'ia-u1-l1-e3',
        type: 'match_pairs',
        prompt: 'Une cada ejemplo diario con el patrón que detecta la IA:',
        pairs: [
          { id: 'p1', left: 'Filtro de spam', right: 'Frases repetidas de estafas' },
          { id: 'p2', left: 'Desbloqueo facial', right: 'Rasgos de tu rostro en la cámara' },
          { id: 'p3', left: 'Dictado de voz', right: 'Sonidos que corresponden a palabras' },
        ],
        hints: [
          'El filtro de spam lee texto de correos.',
          'El desbloqueo usa la cámara para ver tu rostro.',
          'Spam = frases, Facial = rasgos, Voz = sonidos.',
        ],
        feedbackCorrect: '¡Excelente! Ya ves la IA funcionando en herramientas cotidianas.',
        feedbackWrong:
          'Relaciona cada uso con su señal: spam analiza frases, desbloqueo analiza rasgos y voz analiza sonidos.',
        xp: 15,
      },
      {
        id: 'ia-u1-l1-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la afirmación falsa sobre la inteligencia artificial actual:',
        lines: [
          '1. La IA aprende encontrando patrones en muchos ejemplos.',
          '2. La IA puede equivocarse porque trabaja con probabilidades.',
          '3. La IA entiende las emociones humanas porque tiene sentimientos.',
          '4. Los filtros de correo basura usan IA todos los días.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. La IA no tiene sentimientos ni conciencia propia.',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          '¿Puede un programa tener sentimientos reales?',
          'La afirmación falsa está en la línea 3.',
        ],
        feedbackCorrect: '¡Bien visto! La IA puede imitar un tono amable, pero nunca siente nada.',
        feedbackWrong:
          'La línea 3 es falsa: una IA nunca tiene sentimientos ni conciencia humana.',
        xp: 15,
      },
      {
        id: 'ia-u1-l1-e5',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los 3 pasos de un filtro de correo basura basado en IA:',
        items: [
          '3. Mueve el correo a la carpeta de spam',
          '1. Recibe el texto de un correo nuevo',
          '2. Compara el texto con patrones de estafas anteriores',
        ],
        correctOrder: [
          '1. Recibe el texto de un correo nuevo',
          '2. Compara el texto con patrones de estafas anteriores',
          '3. Mueve el correo a la carpeta de spam',
        ],
        hints: [
          'Primero debe entrar el mensaje nuevo.',
          'Después compara con patrones previos.',
          'Al final toma la acción de moverlo a spam.',
        ],
        feedbackCorrect: '¡Perfecto! Entrada, detección de patrón y salida.',
        feedbackWrong:
          'El orden es: recibe el texto, compara con patrones anteriores y luego lo mueve a spam.',
        xp: 10,
      },
      {
        id: 'ia-u1-l1-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Un sistema clasificador vio 10 000 fotos de manzanas y naranjas. Le muestras una manzana. ¿Qué entrega?',
        code: 'Entrada: foto de manzana\nModelo: clasificador de frutas',
        options: [
          'Una probabilidad alta de que la foto sea "manzana"',
          'Una opinión sobre si la manzana está dulce',
          'Una receta inventada sin mirar la foto',
        ],
        correctOutput: 'Una probabilidad alta de que la foto sea "manzana"',
        hints: [
          'Recuerda la analogía alternativa de las frutas.',
          'El sistema solo reconoce formas visuales, no sabe el sabor.',
          'Entrega una probabilidad alta de "manzana".',
        ],
        feedbackCorrect: '¡Exacto! Reconoce el patrón visual, pero no experimenta el sabor.',
        feedbackWrong:
          'El clasificador solo calcula la probabilidad visual de que sea una manzana.',
        xp: 10,
      },
      {
        id: 'ia-u1-l1-e7',
        type: 'multiple_choice',
        prompt: 'Un programa de IA responde con mucha amabilidad: "Me alegra ayudarte". ¿Significa que siente alegría?',
        options: [
          {
            id: 'a',
            label: 'No, solo genera palabras corteses porque aprendió ese patrón en textos',
            explanation: 'Correcto: imita el estilo humano sin sentir emociones.',
          },
          {
            id: 'b',
            label: 'Sí, está feliz de conversar contigo',
            explanation: 'Es software: no puede experimentar alegría ni tristeza.',
          },
          {
            id: 'c',
            label: 'Sí, pero solo cuando tiene batería llena',
            explanation: 'La batería no genera sentimientos.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la diferencia entre imitar palabras y sentir de verdad.',
          'La IA copia el tono cortés de millones de conversaciones humanas.',
          'La primera opción explica por qué responde así.',
        ],
        feedbackCorrect: '¡Muy bien! No confundir un tono amable con sentimientos reales es clave.',
        feedbackWrong:
          'La IA usa frases amables porque aprendió ese patrón en textos, no porque sienta alegría.',
        xp: 10,
      },
      {
        id: 'ia-u1-l1-e8',
        type: 'multiple_choice',
        prompt: '¿Por qué un sistema de IA puede equivocarse al clasificar una foto borrosa?',
        options: [
          {
            id: 'a',
            label: 'Porque decide por probabilidades y la foto borrosa confunde los patrones',
            explanation: 'Correcto: si las señales visuales se ven mal, el cálculo puede fallar.',
          },
          {
            id: 'b',
            label: 'Porque estaba distraído pensando en otra cosa',
            explanation: 'Un programa no se distrae ni piensa.',
          },
          {
            id: 'c',
            label: 'Porque la IA nunca falla con fotografías',
            explanation: 'Ningún sistema basado en probabilidades es infalible.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en cómo decide la IA: por patrones y probabilidades.',
          'Si la imagen es borrosa, los patrones no se distinguen bien.',
          'La primera opción explica el motivo técnico real.',
        ],
        feedbackCorrect: '¡Listo! Primera lección dominada con total claridad.',
        feedbackWrong:
          'Como la IA decide por probabilidades sobre patrones visuales, una foto borrosa puede hacerla fallar.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2: Reglas fijas vs aprender de ejemplos
  // =========================================================================
  {
    id: 'ia-u1-l2',
    courseId: 'ia-principiantes',
    unitId: 'ia-u1',
    order: 2,
    title: 'Reglas fijas vs aprender de ejemplos',
    subtitle: 'Distingue cuándo basta un cálculo normal y cuándo conviene usar IA.',
    gancho:
      'Para calcular el vuelto de una compra usas una resta exacta. Para reconocer la letra a mano de un doctor, una resta no alcanza.',
    paraQue:
      'Esto sirve para saber qué problemas se resuelven con código normal y cuáles necesitan IA.',
    conceptAnalogy:
      'Un programa clásico es una calculadora con reglas escritas a mano. La IA es un aprendiz que descubre sus propias pistas mirando ejemplos.',
    dondeDejaDeParecerse:
      'Ojo: la IA no reemplaza a las reglas fijas. Para sumar precios o cobrar impuestos, una regla fija siempre es más rápida y exacta.',
    analogiaAlternativa:
      'Reglas fijas es seguir una receta exacta con medidas en gramos. Aprender de ejemplos es probar cien platos para reconocer si llevan canela.',
    contextoLocal: 'Calcular el vuelto en una bodega vs leer fotos de boletas arrugadas',
    ejemploComentado: {
      title: 'Dos problemas, dos herramientas',
      language: 'pseudocode',
      lines: [
        {
          code: 'Regla fija: vuelto = pago - total',
          explanation: 'Regla exacta: siempre da el mismo resultado sin error.',
        },
        {
          code: 'IA: foto_boleta -> leer texto escrito a mano',
          explanation: 'Cada letra manuscrita es distinta; se aprende con miles de ejemplos.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Con pago = 50 y total = 32, la resta exacta siempre devuelve 18.',
        output: 'Vuelto exacto: S/ 18',
      },
      {
        lineIndex: 1,
        explanation: 'Con una foto arrugada, la IA busca patrones de trazos aprendidos.',
        output: 'Texto leído: "3 panes - S/ 1.20"',
      },
    ],
    erroresComunes: [
      'Usar IA para cálculos exactos de dinero: una regla fija nunca se equivoca al sumar.',
      'Intentar escribir reglas fijas para reconocer rostros: hay demasiadas luces y ángulos distintos.',
    ],
    terminosGlosario: [
      {
        term: 'aprendizaje automático',
        simpleDefinition:
          'Rama de la IA donde el programa aprende patrones a partir de muchos ejemplos en vez de reglas escritas a mano.',
        example: 'Reconocer letras escritas a mano tras ver miles de muestras',
      },
    ],
    resumen: {
      learnedPoints: [
        'Las reglas fijas son ideales para cálculos exactos y pasos claros.',
        'La IA brilla cuando hay miles de variaciones difíciles de escribir a mano.',
        'Nunca uses IA donde una fórmula simple ya da exactitud total.',
      ],
      nextLessonTeaser:
        'En la próxima lección descubrirás por qué los datos de entrenamiento definen si la IA acierta o falla.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ia-u1-l2-e1',
        type: 'multiple_choice',
        prompt: 'Quieres calcular el total de una compra sumando 5 precios en tu bodega. ¿Qué herramienta corresponde?',
        options: [
          { id: 'a', label: 'Una regla fija (fórmula de suma exacta)', explanation: 'Correcto: sumar precios requiere exactitud al 100%, no probabilidades.' },
          { id: 'b', label: 'Una IA entrenada con fotos de billetes', explanation: 'Sería innecesario y podría equivocarse por probabilidad.' },
          { id: 'c', label: 'Ninguna, las computadoras no saben sumar', explanation: 'Sumar es lo más exacto que hace una computadora.' },
        ],
        correctOptionId: 'a',
        hints: [
          'En dinero no quieres "95% probable que el vuelto sea S/ 18".',
          'Una fórmula fija siempre da el número exacto.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Para cuentas exactas, las reglas fijas siempre ganan.',
        feedbackWrong:
          'Sumar precios tiene una fórmula exacta: siempre corresponde usar una regla fija.',
        xp: 10,
      },
      {
        id: 'ia-u1-l2-e2',
        type: 'multiple_choice',
        prompt: '¿Cuál de estas tareas necesita aprendizaje automático (IA) en lugar de reglas fijas?',
        options: [
          { id: 'a', label: 'Reconocer la voz de distintas personas con ruido de fondo', explanation: 'Correcto: hay miles de tonos y acentos imposibles de escribir en reglas fijas.' },
          { id: 'b', label: 'Aplicar un descuento fijo del 10% a un precio', explanation: 'Eso es una multiplicación exacta.' },
          { id: 'c', label: 'Ordenar nombres de la A a la Z', explanation: 'El orden alfabético sigue una regla fija exacta.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca la tarea donde cada caso real varía demasiado.',
          'Descuentos y orden alfabético tienen reglas exactas.',
          'Reconocer voces humanas requiere aprender de miles de ejemplos.',
        ],
        feedbackCorrect: '¡Muy bien! Voz, fotos y escritura a mano son terrenos ideales para la IA.',
        feedbackWrong:
          'Reconocer voces varía tanto de persona a persona que requiere aprender de ejemplos (IA).',
        xp: 10,
      },
      {
        id: 'ia-u1-l2-e3',
        type: 'match_pairs',
        prompt: 'Une cada tarea con la herramienta adecuada:',
        pairs: [
          { id: 'p1', left: 'Calcular el IGV de una boleta', right: 'Regla fija' },
          { id: 'p2', left: 'Detectar un perro en una foto', right: 'IA (ejemplos)' },
          { id: 'p3', left: 'Restar stock al vender un pan', right: 'Regla fija' },
          { id: 'p4', left: 'Transcribir un audio de WhatsApp', right: 'IA (ejemplos)' },
        ],
        hints: [
          'Cálculos exactos de dinero o stock = Regla fija.',
          'Fotos y audio humano = IA.',
          'IGV y stock son reglas fijas; perro y audio son IA.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya separas cálculo exacto de reconocimiento de patrones.',
        feedbackWrong:
          'Recuerda: cuentas exactas (IGV, stock) usan reglas fijas; fotos y audio usan IA.',
        xp: 15,
      },
      {
        id: 'ia-u1-l2-e4',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la diferencia central entre ambos enfoques:',
        codeTemplate: 'Un programa clásico sigue ___ fijas; la IA aprende de muchos ___.',
        options: ['reglas', 'ejemplos', 'cables'],
        answer: ['reglas', 'ejemplos'],
        hints: [
          'En código clásico tú escribes instrucciones exactas.',
          'La IA observa miles de muestras reales.',
          'Primero reglas, luego ejemplos.',
        ],
        feedbackCorrect: '¡Perfecto! Esa frase resume la gran diferencia.',
        feedbackWrong:
          'El programa clásico usa reglas fijas y la IA aprende de muchos ejemplos.',
        xp: 10,
      },
      {
        id: 'ia-u1-l2-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea donde se eligió la herramienta equivocada:',
        lines: [
          '1. Calcular vuelto exacto -> Regla fija.',
          '2. Traducir una foto de un cartel -> IA.',
          '3. Sumar los gastos mensuales de casa -> IA con probabilidades.',
          '4. Detectar correos de estafa nuevos -> IA.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Sumar los gastos mensuales de casa -> Regla fija (suma exacta).',
        hints: [
          '¿Usarías probabilidades para sumar tus gastos del mes?',
          'Revisa la línea 3.',
          'Sumar gastos debe usar una regla fija exacta.',
        ],
        feedbackCorrect: '¡Bien detectado! Nunca se usan probabilidades para una simple suma.',
        feedbackWrong:
          'La línea 3 está mal: sumar gastos requiere exactitud con una regla fija, no probabilidades.',
        xp: 15,
      },
      {
        id: 'ia-u1-l2-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Usas una regla fija "pago - total" con pago = 100 y total = 65. ¿Qué resultado entrega siempre?',
        code: 'vuelto = 100 - 65',
        options: ['Siempre 35, sin margen de error', 'A veces 35 y a veces 36', 'Depende de la luz del cuarto'],
        correctOutput: 'Siempre 35, sin margen de error',
        hints: [
          'Las reglas fijas son 100% predecibles.',
          '100 menos 65 siempre da el mismo número.',
          'Siempre 35, sin margen de error.',
        ],
        feedbackCorrect: '¡Exacto! Por eso las reglas fijas siguen siendo indispensables.',
        feedbackWrong:
          'Una regla fija de resta siempre devuelve el resultado exacto: 35, sin error.',
        xp: 10,
      },
      {
        id: 'ia-u1-l2-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo se crea un sistema de aprendizaje automático:',
        items: [
          '3. Predice en casos nuevos parecidos',
          '1. Se reúnen miles de ejemplos claros',
          '2. El programa busca patrones en esos ejemplos',
        ],
        correctOrder: [
          '1. Se reúnen miles de ejemplos claros',
          '2. El programa busca patrones en esos ejemplos',
          '3. Predice en casos nuevos parecidos',
        ],
        hints: [
          'Sin ejemplos iniciales no hay nada que aprender.',
          'Luego el programa extrae patrones.',
          'Al final usa esos patrones en casos nuevos.',
        ],
        feedbackCorrect: '¡Excelente! Ejemplos -> Patrones -> Predicción.',
        feedbackWrong:
          'Primero se reúnen ejemplos, luego se buscan patrones y al final se predice en casos nuevos.',
        xp: 15,
      },
      {
        id: 'ia-u1-l2-e8',
        type: 'multiple_choice',
        prompt: '¿Por qué es tan difícil reconocer rostros usando solo reglas fijas escritas a mano?',
        options: [
          {
            id: 'a',
            label: 'Porque cambian la luz, el ángulo, los lentes y la expresión en cada foto',
            explanation: 'Correcto: existen demasiadas combinaciones para escribirlas una por una.',
          },
          {
            id: 'b',
            label: 'Porque las cámaras no pueden guardar fotos digitales',
            explanation: 'Las cámaras sí guardan fotos digitales sin problema.',
          },
          {
            id: 'c',
            label: 'Porque los rostros nunca tienen ojos ni nariz',
            explanation: 'Todos tienen rasgos comunes, pero cambian mucho según luz y ángulo.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en cuántas formas distintas puede salir tu cara en una foto.',
          'No puedes escribir una regla manual para cada sombra o sonrisa.',
          'La opción A explica la razón real.',
        ],
        feedbackCorrect: '¡Dominado! Ahora sabes cuándo elegir reglas fijas y cuándo IA.',
        feedbackWrong:
          'La luz, el ángulo y las expresiones generan tantas variaciones que se necesita aprender de ejemplos.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3: Datos de entrenamiento (basura entra, basura sale)
  // =========================================================================
  {
    id: 'ia-u1-l3',
    courseId: 'ia-principiantes',
    unitId: 'ia-u1',
    order: 3,
    title: 'Datos de entrenamiento: su combustible',
    subtitle: 'Entiende por qué una IA solo es tan buena como los ejemplos con los que estudió.',
    gancho:
      'Si un alumno estudia con un libro que tiene respuestas equivocadas, repetirá esos mismos errores en el examen.',
    paraQue:
      'Esto sirve para entender por qué la IA falla con temas poco comunes o datos desordenados.',
    conceptAnalogy:
      'Los datos de entrenamiento son los cuadernos con los que estudia la IA. Si el cuaderno tiene errores o faltan temas, la IA aprenderá mal.',
    dondeDejaDeParecerse:
      'Ojo: un estudiante humano puede dudar si ve un dato raro en un libro. La IA acepta sus datos de entrenamiento tal cual vienen.',
    analogiaAlternativa:
      'En cocina dicen: "con ingredientes pasados no sale un buen plato". En tecnología dicen: "si entra basura, sale basura".',
    contextoLocal: 'Entrenar un reconocedor de frutas solo con fotos de día y usarlo de noche',
    ejemploComentado: {
      title: 'Qué pasa cuando faltan ejemplos variados',
      language: 'pseudocode',
      lines: [
        {
          code: 'Entrenamiento: 1 000 fotos de taxis amarillos de día',
          explanation: 'La IA solo vio taxis amarillos con buena luz.',
        },
        {
          code: 'Caso nuevo: foto de un taxi blanco de noche',
          explanation: 'Le mostramos un caso que nunca estuvo en su cuaderno.',
        },
        {
          code: 'Resultado: falla y dice "no es un taxi"',
          explanation: 'Confundió el color amarillo con la definición de taxi.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'La IA memoriza que "taxi" casi siempre coincide con color amarillo.',
        output: 'Patrón aprendido: amarillo = taxi',
      },
      {
        lineIndex: 1,
        explanation: 'Llega una foto real de un taxi blanco nocturno.',
        output: 'Sin color amarillo detectado',
      },
      {
        lineIndex: 2,
        explanation: 'Al faltar variedad en el entrenamiento, la IA falla.',
        output: 'Error: no reconocido',
      },
    ],
    erroresComunes: [
      'Creer que "más datos" siempre arregla todo: mil datos repetidos o erróneos empeoran el resultado.',
      'Olvidar la variedad: si entrenas solo con un grupo o horario, la IA fallará en el resto.',
    ],
    terminosGlosario: [
      {
        term: 'datos de entrenamiento',
        simpleDefinition:
          'Conjunto de ejemplos limpios y variados que se usan para enseñar patrones a una IA.',
        example: 'Miles de fotos variadas de frutas con luz de día y de noche',
      },
    ],
    resumen: {
      learnedPoints: [
        'La calidad de una IA depende directo de sus datos de entrenamiento.',
        'Si los datos tienen errores o poca variedad, la IA repetirá esos fallos.',
        'Datos limpios y variados valen más que millones de datos malos.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás las dos tareas clásicas de la IA: clasificar y predecir.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ia-u1-l3-e1',
        type: 'multiple_choice',
        prompt: 'Entrenas una IA de voz solo con voces de hombres adultos. ¿Qué ocurrirá al hablarle un niño?',
        options: [
          {
            id: 'a',
            label: 'Cometerá más errores porque no estudió ejemplos de voces infantiles',
            explanation: 'Correcto: si falta variedad en el entrenamiento, falla en los casos omitidos.',
          },
          {
            id: 'b',
            label: 'Funcionará perfecto porque adivina cualquier voz nueva',
            explanation: 'La IA depende de los patrones vistos en sus datos.',
          },
          {
            id: 'c',
            label: 'Se apagará el micrófono del celular',
            explanation: 'No apaga hardware; solo reconoce mal las palabras.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el ejemplo de los taxis amarillos.',
          'Si nunca estudió ese tipo de ejemplo, le costará reconocerlo.',
          'La primera opción explica el fallo.',
        ],
        feedbackCorrect: '¡Exacto! Por eso la variedad en los datos de entrenamiento es vital.',
        feedbackWrong:
          'Sin ejemplos de voces infantiles en su entrenamiento, la IA cometerá más errores al escucharlas.',
        xp: 10,
      },
      {
        id: 'ia-u1-l3-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la regla de oro de la calidad de datos:',
        codeTemplate: 'Si los datos de ___ tienen errores, la IA repetirá esos ___.',
        options: ['entrenamiento', 'errores', 'colores'],
        answer: ['entrenamiento', 'errores'],
        hints: [
          'Son los cuadernos con los que estudia la IA.',
          'Lo que entra mal, sale mal.',
          'Primero entrenamiento, luego errores.',
        ],
        feedbackCorrect: '¡Muy bien! "Si entra basura, sale basura" nunca falla.',
        feedbackWrong:
          'Si los datos de entrenamiento traen errores, la IA aprenderá y repetirá esos errores.',
        xp: 10,
      },
      {
        id: 'ia-u1-l3-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Entrenas un detector de monedas usando solo fotos tomadas con mucha luz solar. Lo pruebas en una bodega oscura. ¿Qué pasa?',
        code: 'Entrenamiento: solo luz solar\nPrueba: bodega con poca luz',
        options: [
          'Fallará con frecuencia al no reconocer las sombras',
          'Encenderá una linterna mágica en la foto',
          'Acertará el 100% sin importar la oscuridad',
        ],
        correctOutput: 'Fallará con frecuencia al no reconocer las sombras',
        hints: [
          'El escenario de prueba no existía en sus datos de entrenamiento.',
          'La poca luz cambia mucho el patrón visual.',
          'Fallará con frecuencia.',
        ],
        feedbackCorrect: '¡Exacto! Los datos deben parecerse a las condiciones reales de uso.',
        feedbackWrong:
          'Al no haber estudiado fotos con poca luz, el detector fallará con frecuencia en la bodega oscura.',
        xp: 10,
      },
      {
        id: 'ia-u1-l3-e4',
        type: 'match_pairs',
        prompt: 'Une cada problema en los datos con su consecuencia:',
        pairs: [
          { id: 'p1', left: 'Ejemplos mal etiquetados', right: 'La IA aprende respuestas falsas' },
          { id: 'p2', left: 'Solo fotos de día', right: 'Falla cuando es de noche' },
          { id: 'p3', left: 'Ejemplos limpios y variados', right: 'La IA acierta en más casos reales' },
        ],
        hints: [
          'Etiquetas equivocadas generan respuestas falsas.',
          'Datos limpios y variados dan mejores aciertos.',
          'Mal etiquetados = falsas, Solo día = falla noche, Variados = más aciertos.',
        ],
        feedbackCorrect: '¡Excelente! Tienes muy clara la relación causa-efecto en los datos.',
        feedbackWrong:
          'Revisa: etiquetas malas enseñan errores, solo día falla de noche y variedad da más aciertos.',
        xp: 15,
      },
      {
        id: 'ia-u1-l3-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la afirmación incorrecta sobre los datos de entrenamiento:',
        lines: [
          '1. Limpiar errores antes de entrenar mejora la IA.',
          '2. Incluir casos variados ayuda a que falle menos.',
          '3. La IA detecta y corrige sola cualquier error en sus datos de estudio.',
          '4. Los datos deben parecerse a las situaciones reales de uso.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. La IA no sabe si un dato de estudio es falso; las personas deben revisarlos.',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          '¿Puede la IA dudar de sus propios cuadernos como un humano?',
          'La afirmación falsa está en la línea 3.',
        ],
        feedbackCorrect: '¡Bien detectado! Limpiar y revisar los datos es trabajo humano.',
        feedbackWrong:
          'La línea 3 es falsa: la IA acepta los datos de entrenamiento tal cual, sin saber si están equivocados.',
        xp: 15,
      },
      {
        id: 'ia-u1-l3-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para entrenar bien un detector de frutas:',
        items: [
          '3. Probar el detector con fotos nuevas que no vio antes',
          '1. Reunir fotos variadas (día, noche, distintos ángulos)',
          '2. Revisar que cada foto tenga su etiqueta correcta',
        ],
        correctOrder: [
          '1. Reunir fotos variadas (día, noche, distintos ángulos)',
          '2. Revisar que cada foto tenga su etiqueta correcta',
          '3. Probar el detector con fotos nuevas que no vio antes',
        ],
        hints: [
          'Primero juntas el material variado.',
          'Luego verificas que las etiquetas no tengan errores.',
          'Al final pruebas con casos nuevos.',
        ],
        feedbackCorrect: '¡Perfecto! Reunir, limpiar etiquetas y probar en casos nuevos.',
        feedbackWrong:
          'El orden correcto es: reunir fotos variadas, revisar etiquetas y probar con fotos nuevas.',
        xp: 15,
      },
      {
        id: 'ia-u1-l3-e7',
        type: 'multiple_choice',
        prompt: 'Tienes dos opciones para entrenar un clasificador: 500 ejemplos limpios y variados o 5 000 ejemplos repetidos con errores. ¿Cuál dará mejores resultados?',
        options: [
          {
            id: 'a',
            label: 'Los 500 ejemplos limpios y variados',
            explanation: 'Correcto: calidad y variedad superan a cantidad con errores.',
          },
          {
            id: 'b',
            label: 'Los 5 000 ejemplos con errores porque son más',
            explanation: 'Más errores solo refuerzan respuestas equivocadas.',
          },
          {
            id: 'c',
            label: 'Ambos dan exactamente el mismo resultado',
            explanation: 'Los datos con errores degradan el aprendizaje.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda los errores comunes: más datos malos empeoran el resultado.',
          'Calidad y variedad valen más que cantidad sucia.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Muy bien! En IA, la calidad del dato siempre manda.',
        feedbackWrong:
          'Mil datos con errores solo enseñan errores; 500 ejemplos limpios y variados entrenan mucho mejor.',
        xp: 10,
      },
      {
        id: 'ia-u1-l3-e8',
        type: 'multiple_choice',
        prompt: '¿Qué significa la frase "basura entra, basura sale" en inteligencia artificial?',
        options: [
          {
            id: 'a',
            label: 'Si entrenas con datos malos o incompletos, las respuestas saldrán mal',
            explanation: 'Correcto: la salida refleja la calidad de los datos de entrada.',
          },
          {
            id: 'b',
            label: 'Que la IA solo sirve para reciclar residuos',
            explanation: 'Es una metáfora sobre la calidad de los datos.',
          },
          {
            id: 'c',
            label: 'Que debes borrar tus archivos cada semana',
            explanation: 'Se refiere a la calidad de los datos de entrenamiento.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en la analogía de los ingredientes en la cocina.',
          'Si los datos de entrada son malos, la salida también lo será.',
          'La primera opción lo explica exactamente.',
        ],
        feedbackCorrect: '¡Excelente! Esa regla explica la mitad de los fallos de la IA real.',
        feedbackWrong:
          'Significa que si entrenas una IA con datos malos o incompletos, sus resultados también serán malos.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4: Clasificar y predecir en tu día a día
  // =========================================================================
  {
    id: 'ia-u1-l4',
    courseId: 'ia-principiantes',
    unitId: 'ia-u1',
    order: 4,
    title: 'Clasificar y predecir todos los días',
    subtitle: 'Reconoce los dos trabajos más comunes de la IA en apps que ya usas.',
    gancho:
      'Tu app de mapas estima cuántos minutos falta para llegar. Tu banco marca si un gasto parece extraño.',
    paraQue:
      'Esto sirve para distinguir cuándo una IA pone una etiqueta (clasifica) y cuándo estima un número (predice).',
    conceptAnalogy:
      'Clasificar es poner cada fruta en su canasta ("correo normal" o "spam"). Predecir es estimar un número futuro ("llegarás en 18 minutos").',
    dondeDejaDeParecerse:
      'Ojo: predecir no es adivinar con certeza. Si ocurre un accidente repentino en la avenida, el mapa debe recalcular su estimado.',
    analogiaAlternativa:
      'Clasificar es responder "¿qué categoría es?". Predecir un número es responder "¿cuánto será aproximadamente?".',
    contextoLocal: 'Estimar cuánto tarda el bus en llegar y separar mensajes de estafa',
    ejemploComentado: {
      title: 'Clasificación vs predicción numérica',
      language: 'pseudocode',
      lines: [
        {
          code: 'Clasificar: correo -> "Normal" o "Spam"',
          explanation: 'Elige una categoría entre opciones definidas.',
        },
        {
          code: 'Predecir:   tráfico + distancia -> "22 minutos"',
          explanation: 'Estima un valor numérico usando datos históricos.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'La IA revisa el correo y le coloca una de dos etiquetas posibles.',
        output: 'Etiqueta: Spam',
      },
      {
        lineIndex: 1,
        explanation: 'La IA combina hora, distancia y tráfico habitual para estimar minutos.',
        output: 'Estimado: 22 minutos',
      },
    ],
    erroresComunes: [
      'Confundir un estimado con una promesa exacta: los mapas predicen según tráfico pasado y actual.',
      'Mezclar categoría (texto/etiqueta) con cantidad (número estimado).',
    ],
    terminosGlosario: [
      {
        term: 'clasificación',
        simpleDefinition:
          'Tarea de IA que asigna una categoría o etiqueta a un dato, como "spam" o "normal".',
        example: 'Separar mensajes urgentes de mensajes publicitarios',
      },
      {
        term: 'predicción',
        simpleDefinition:
          'Estimación que hace una IA sobre un valor o resultado probable usando datos anteriores.',
        example: 'Estimar cuántos panes se venderán el domingo',
      },
    ],
    resumen: {
      learnedPoints: [
        'Clasificar consiste en elegir una categoría o etiqueta para un dato.',
        'Predecir un valor estima un número futuro basado en patrones previos.',
        'Toda predicción es un estimado que cambia si cambian las condiciones.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cómo funcionan los chats de IA que escriben texto palabra por palabra.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ia-u1-l4-e1',
        type: 'multiple_choice',
        prompt: 'El banco marca una compra como "Normal" o "Sospechosa". ¿Qué tarea de IA está haciendo?',
        options: [
          { id: 'a', label: 'Clasificación (elige una categoría)', explanation: 'Correcto: asigna una de dos etiquetas definidas.' },
          { id: 'b', label: 'Estimación de temperatura', explanation: 'No calcula grados ni clima.' },
          { id: 'c', label: 'Generación de música', explanation: 'No está creando audio.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en poner el dato en una de dos canastas.',
          'Elegir entre "Normal" o "Sospechosa" es poner una etiqueta.',
          'Eso se llama clasificación.',
        ],
        feedbackCorrect: '¡Exacto! Separar en categorías es clasificación.',
        feedbackWrong:
          'Asignar una etiqueta como "Normal" o "Sospechosa" es una tarea de clasificación.',
        xp: 10,
      },
      {
        id: 'ia-u1-l4-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el tipo de tarea para cada ejemplo:',
        codeTemplate: 'Elegir una categoría es ___; estimar cuántos minutos faltan es ___.',
        options: ['clasificar', 'predecir', 'borrar'],
        answer: ['clasificar', 'predecir'],
        hints: [
          'Poner en canastas = clasificar.',
          'Estimar un número futuro = predecir.',
          'Primero clasificar, luego predecir.',
        ],
        feedbackCorrect: '¡Muy bien! Dos conceptos simples que aparecen en casi toda app.',
        feedbackWrong:
          'Elegir categoría es clasificar; estimar un valor futuro como minutos es predecir.',
        xp: 10,
      },
      {
        id: 'ia-u1-l4-e3',
        type: 'match_pairs',
        prompt: 'Une cada ejemplo real con su tipo de tarea:',
        pairs: [
          { id: 'p1', left: 'Estimar 15 min de viaje', right: 'Predecir un número' },
          { id: 'p2', left: 'Etiquetar correo como Spam', right: 'Clasificar en categoría' },
          { id: 'p3', left: 'Estimar ventas de pan del lunes', right: 'Predecir un número' },
          { id: 'p4', left: 'Decir si una foto tiene perro o gato', right: 'Clasificar en categoría' },
        ],
        hints: [
          'Minutos y cantidad de panes son números estimados.',
          'Spam y perro/gato son categorías.',
          'Relaciona números con predecir y etiquetas con clasificar.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya reconoces ambos tipos al instante.',
        feedbackWrong:
          'Recuerda: categorías (spam, perro/gato) son clasificación; números (minutos, panes) son predicción.',
        xp: 15,
      },
      {
        id: 'ia-u1-l4-e4',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Tu mapa predice "20 minutos" a tu destino, pero ocurre un cierre inesperado de avenida. ¿Qué hace la app?',
        code: 'Estimado inicial: 20 min\nEvento nuevo: avenida cerrada',
        options: [
          'Recalcula y actualiza el tiempo estimado con el nuevo dato',
          'Mantiene 20 minutos fijos aunque el tráfico esté detenido',
          'Cierra la carretera en la vida real',
        ],
        correctOutput: 'Recalcula y actualiza el tiempo estimado con el nuevo dato',
        hints: [
          'Recuerda "Ojo · Dónde deja de parecerse": una predicción no es una certeza fija.',
          'Si llegan nuevos datos de tráfico, el estimado se actualiza.',
          'La primera opción describe lo que ocurre.',
        ],
        feedbackCorrect: '¡Exacto! Las predicciones se ajustan cuando cambia la realidad.',
        feedbackWrong:
          'Una predicción depende de los datos del momento; si cambia el tráfico, la app recalcula.',
        xp: 10,
      },
      {
        id: 'ia-u1-l4-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que etiqueta mal el tipo de tarea:',
        lines: [
          '1. Separar boletas pagadas y pendientes -> Clasificación.',
          '2. Estimar el monto de luz del próximo mes -> Predicción numérica.',
          '3. Decidir si un mensaje es reclamo o consulta -> Predicción de temperatura.',
          '4. Estimar minutos de llegada de un delivery -> Predicción numérica.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Decidir si un mensaje es reclamo o consulta -> Clasificación.',
        hints: [
          'Reclamo o consulta son dos categorías de texto.',
          'Revisa la línea 3.',
          'No tiene nada que ver con temperatura: es clasificación.',
        ],
        feedbackCorrect: '¡Bien visto! Reclamo vs consulta es clasificación pura.',
        feedbackWrong:
          'La línea 3 está mal: separar reclamo de consulta es clasificación, no temperatura.',
        xp: 15,
      },
      {
        id: 'ia-u1-l4-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo estima una app cuántos panes venderá tu bodega el domingo:',
        items: [
          '3. Entrega el estimado: "alrededor de 140 panes"',
          '1. Reúne el historial de ventas de domingos anteriores',
          '2. Detecta el patrón de demanda de cada domingo',
        ],
        correctOrder: [
          '1. Reúne el historial de ventas de domingos anteriores',
          '2. Detecta el patrón de demanda de cada domingo',
          '3. Entrega el estimado: "alrededor de 140 panes"',
        ],
        hints: [
          'Primero necesita el historial de domingos pasados.',
          'Luego identifica el patrón de ventas.',
          'Al final entrega el número estimado.',
        ],
        feedbackCorrect: '¡Perfecto! Historial -> Patrón -> Estimado.',
        feedbackWrong:
          'Primero se reúne el historial, luego se detecta el patrón y finalmente se entrega el estimado.',
        xp: 15,
      },
      {
        id: 'ia-u1-l4-e7',
        type: 'multiple_choice',
        prompt: 'Una app separa automáticamente tus fotos en las carpetas "Familia", "Comida" y "Recibos". ¿Qué tarea hace?',
        options: [
          { id: 'a', label: 'Clasificación en tres categorías', explanation: 'Correcto: asigna cada foto a una de las tres etiquetas.' },
          { id: 'b', label: 'Suma de precios', explanation: 'No está calculando sumas.' },
          { id: 'c', label: 'Predicción del clima', explanation: 'No estima el clima.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Cada carpeta es una canasta con etiqueta.',
          'Separar elementos en canastas se llama clasificar.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Tres carpetas = tres categorías de clasificación.',
        feedbackWrong:
          'Ubicar cada foto en una carpeta según su tema es una tarea de clasificación.',
        xp: 10,
      },
      {
        id: 'ia-u1-l4-e8',
        type: 'multiple_choice',
        prompt: '¿Por qué un estimado de ventas con IA dice "alrededor de 140 panes" y no "exactamente 140"?',
        options: [
          {
            id: 'a',
            label: 'Porque se basa en patrones pasados y el día real puede variar',
            explanation: 'Correcto: un feriado o lluvia puede cambiar cuántos clientes llegan.',
          },
          {
            id: 'b',
            label: 'Porque no sabe contar hasta 140',
            explanation: 'Sabe contar perfectamente; lo incierto es el futuro.',
          },
          {
            id: 'c',
            label: 'Porque siempre inventa cualquier número al azar',
            explanation: 'Usa el historial previo, no el azar puro.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Nadie conoce el futuro con 100% de certeza.',
          'El estimado se apoya en datos pasados, pero el día real puede traer sorpresas.',
          'La opción A explica ese límite con precisión.',
        ],
        feedbackCorrect: '¡Excelente criterio! Así se leen las predicciones en la vida real.',
        feedbackWrong:
          'Las predicciones se basan en patrones pasados y siempre tienen un margen de variación.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5: Modelos de lenguaje (predecir la siguiente palabra)
  // =========================================================================
  {
    id: 'ia-u1-l5',
    courseId: 'ia-principiantes',
    unitId: 'ia-u1',
    order: 5,
    title: 'Cómo escribe un chat de IA',
    subtitle: 'Descubre el mecanismo simple detrás de los modelos de lenguaje: predecir la siguiente palabra.',
    gancho:
      'Si alguien dice "Más vale pájaro en mano que...", tu cerebro completa la frase al instante.',
    paraQue:
      'Esto sirve para entender cómo redactan los asistentes de texto y por qué suenan tan naturales.',
    conceptAnalogy:
      'Un modelo de lenguaje es como el autocompletar de tu teclado de WhatsApp, pero entrenado con enormes bibliotecas de texto. Predice la siguiente palabra una por una.',
    dondeDejaDeParecerse:
      'Ojo: el teclado de tu celular solo sugiere una palabra suelta. Un modelo de lenguaje predice párrafos enteros manteniendo el hilo de tu pregunta.',
    analogiaAlternativa:
      'Imagina un redactor que leyó millones de cartas y manuales. Al ver el inicio de tu frase, calcula qué palabras suelen continuar mejor.',
    contextoLocal: 'Usar el autocompletar de WhatsApp al escribir "Buenos días, ¿cómo..."',
    ejemploComentado: {
      title: 'Predicción palabra por palabra',
      language: 'pseudocode',
      lines: [
        {
          code: 'Texto actual: "Buenos días, ¿cómo"',
          explanation: 'El modelo lee todas las palabras escritas hasta ese momento.',
        },
        {
          code: 'Opciones probables: "estás" (82%), "amaneciste" (12%), "zapato" (0%)',
          explanation: 'Calcula qué palabra tiene mayor probabilidad de seguir.',
        },
        {
          code: 'Elige "estás" -> repite el proceso para la siguiente palabra',
          explanation: 'Así construye oraciones y párrafos completos paso a paso.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Recibe el inicio de la frase como pista.',
        output: 'Leyendo: "Buenos días, ¿cómo"',
      },
      {
        lineIndex: 1,
        explanation: 'Asigna porcentajes a las palabras más probables según lo aprendido.',
        output: 'Más probable: "estás"',
      },
      {
        lineIndex: 2,
        explanation: 'Agrega "estás" y vuelve a predecir la palabra que sigue.',
        output: 'Buenos días, ¿cómo estás?',
      },
    ],
    erroresComunes: [
      'Creer que el chat busca tu respuesta en una enciclopedia fija: en realidad genera palabra por palabra.',
      'Pensar que porque escribe con buena ortografía, todo lo que dice es verdad comprobada.',
    ],
    terminosGlosario: [
      {
        term: 'modelo de lenguaje',
        simpleDefinition:
          'Sistema de IA entrenado con grandes cantidades de texto para predecir y generar palabras coherentes.',
        example: 'Un asistente de chat que redacta un correo o resume un texto',
      },
    ],
    resumen: {
      learnedPoints: [
        'Un modelo de lenguaje construye respuestas prediciendo palabra por palabra.',
        'Funciona como un autocompletar muy avanzado entrenado con millones de textos.',
        'Escribir con fluidez no garantiza que cada dato sea verdadero.',
      ],
      nextLessonTeaser:
        'Llegó el mini proyecto de la Unidad 1: decide qué tareas de una bodega necesitan IA y cuáles no.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ia-u1-l5-e1',
        type: 'multiple_choice',
        prompt: '¿Cuál es el mecanismo básico con el que redacta respuestas un modelo de lenguaje?',
        options: [
          {
            id: 'a',
            label: 'Predice la siguiente palabra más probable una tras otra',
            explanation: 'Correcto: construye la respuesta paso a paso calculando probabilidades.',
          },
          {
            id: 'b',
            label: 'Copia y pega una sola respuesta fija guardada por un humano',
            explanation: 'Genera texto nuevo cada vez, no pega respuestas fijas.',
          },
          {
            id: 'c',
            label: 'Llama por teléfono a un experto en secreto',
            explanation: 'Es un programa automático, no una llamada humana.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del autocompletar de tu teclado.',
          'Arma las frases prediciendo palabra por palabra.',
          'La primera opción lo explica exactamente.',
        ],
        feedbackCorrect: '¡Exacto! Predecir la siguiente palabra explica casi todo su comportamiento.',
        feedbackWrong:
          'Un modelo de lenguaje construye sus textos prediciendo la siguiente palabra más probable.',
        xp: 10,
      },
      {
        id: 'ia-u1-l5-e2',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'El texto actual es "El pan se hornea en el...". ¿Qué palabra tiene mayor probabilidad de seguir?',
        code: 'Entrada: "El pan se hornea en el"',
        options: ['horno', 'paraguas', 'semáforo'],
        correctOutput: 'horno',
        hints: [
          'Piensa qué palabra aparece casi siempre después de "hornea en el".',
          'Paraguas y semáforo tienen probabilidad casi cero aquí.',
          'La palabra más probable es "horno".',
        ],
        feedbackCorrect: '¡Muy bien! Acabas de pensar igual que el predictor de palabras.',
        feedbackWrong:
          'Según el patrón del idioma, después de "se hornea en el" la palabra más probable es "horno".',
        xp: 10,
      },
      {
        id: 'ia-u1-l5-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa cómo construye un párrafo un modelo de lenguaje:',
        codeTemplate: 'Lee tu pregunta, calcula la siguiente ___ más ___ y repite el paso.',
        options: ['palabra', 'probable', 'contraseña'],
        answer: ['palabra', 'probable'],
        hints: [
          'Avanza de a una unidad de texto.',
          'Usa porcentajes para elegir la opción más común.',
          'Primero palabra, luego probable.',
        ],
        feedbackCorrect: '¡Perfecto! Así nacen párrafos completos en segundos.',
        feedbackWrong:
          'El modelo calcula la siguiente palabra más probable y repite ese ciclo.',
        xp: 10,
      },
      {
        id: 'ia-u1-l5-e4',
        type: 'match_pairs',
        prompt: 'Une cada herramienta con su alcance real:',
        pairs: [
          { id: 'p1', left: 'Teclado de WhatsApp', right: 'Sugiere una palabra suelta' },
          { id: 'p2', left: 'Modelo de lenguaje', right: 'Genera párrafos siguiendo tu hilo' },
          { id: 'p3', left: 'Calculadora', right: 'Aplica reglas matemáticas exactas' },
        ],
        hints: [
          'El teclado solo te da 1 palabra rápida.',
          'La calculadora usa reglas exactas.',
          'WhatsApp = 1 palabra, Modelo = párrafos, Calculadora = reglas exactas.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya ves la escala exacta de cada herramienta.',
        feedbackWrong:
          'El teclado sugiere 1 palabra, el modelo genera párrafos y la calculadora usa reglas exactas.',
        xp: 15,
      },
      {
        id: 'ia-u1-l5-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que contiene una idea falsa sobre los modelos de lenguaje:',
        lines: [
          '1. Se entrenan leyendo enormes cantidades de texto.',
          '2. Generan respuestas prediciendo palabra por palabra.',
          '3. Si escriben con buena ortografía, significa que todos sus datos son verdaderos.',
          '4. Pueden ayudar a redactar correos y resumir documentos.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Buena ortografía no garantiza verdad: siempre hay que verificar datos.',
        hints: [
          '¿Escribir bonito garantiza decir la verdad?',
          'Revisa la línea 3.',
          'Un modelo puede redactar perfecto un dato inventado.',
        ],
        feedbackCorrect: '¡Gran ojo crítico! Fluidez no es sinónimo de veracidad.',
        feedbackWrong:
          'La línea 3 es falsa: un modelo puede escribir con perfecta ortografía y aun así equivocarse en un dato.',
        xp: 15,
      },
      {
        id: 'ia-u1-l5-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo completa un modelo la frase "Gracias por tu...":',
        items: [
          '3. Agrega la palabra elegida y repite para la siguiente',
          '1. Lee las palabras "Gracias por tu"',
          '2. Calcula probabilidades ("ayuda" 70%, "compra" 20%)',
        ],
        correctOrder: [
          '1. Lee las palabras "Gracias por tu"',
          '2. Calcula probabilidades ("ayuda" 70%, "compra" 20%)',
          '3. Agrega la palabra elegida y repite para la siguiente',
        ],
        hints: [
          'Primero lee lo escrito.',
          'Luego calcula porcentajes de continuación.',
          'Al final escribe la palabra y repite.',
        ],
        feedbackCorrect: '¡Excelente! Ese ciclo se repite cientos de veces por segundo.',
        feedbackWrong:
          'El orden es: lee el texto actual, calcula probabilidades y agrega la palabra para repetir.',
        xp: 15,
      },
      {
        id: 'ia-u1-l5-e7',
        type: 'multiple_choice',
        prompt: '¿En qué se diferencia un modelo de lenguaje del autocompletar simple del celular?',
        options: [
          {
            id: 'a',
            label: 'Mantiene el hilo de toda tu pregunta para generar párrafos completos',
            explanation: 'Correcto: no solo sugiere la siguiente palabra aislada, sino textos coherentes.',
          },
          {
            id: 'b',
            label: 'No usa texto para entrenarse',
            explanation: 'Al contrario, se entrena con enormes bibliotecas de texto.',
          },
          {
            id: 'c',
            label: 'Solo funciona con números del 1 al 9',
            explanation: 'Trabaja con lenguaje natural completo.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'El teclado sugiere una palabra; el modelo construye párrafos coherentes.',
          'La opción A explica esa diferencia.',
        ],
        feedbackCorrect: '¡Muy bien! Misma idea de base, distinta escala.',
        feedbackWrong:
          'A diferencia del teclado simple, un modelo de lenguaje mantiene el hilo y genera párrafos completos.',
        xp: 10,
      },
      {
        id: 'ia-u1-l5-e8',
        type: 'multiple_choice',
        prompt: 'Un chat de IA redacta un aviso muy elegante para tu bodega, pero escribe mal tu horario de cierre. ¿Por qué pasó?',
        options: [
          {
            id: 'a',
            label: 'Predijo un horario común en textos porque no conocía el horario real de tu bodega',
            explanation: 'Correcto: completó con lo más probable si no le diste ese dato exacto.',
          },
          {
            id: 'b',
            label: 'Quiso hacerte una broma a propósito',
            explanation: 'La IA no tiene intenciones ni hace bromas.',
          },
          {
            id: 'c',
            label: 'Se conectó a la cámara de tu puerta',
            explanation: 'No tiene acceso a tu local físico.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda cómo funciona: predice lo más común en sus textos.',
          'Si no le dices tu horario, completa con un horario típico.',
          'La primera opción da la causa real.',
        ],
        feedbackCorrect: '¡Exacto! Por eso siempre debes darle tus datos exactos y revisar el resultado.',
        feedbackWrong:
          'Como predice palabras probables, si no le das tu horario real inventará uno típico de tienda.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U1): ¿Regla fija o IA en tu bodega?
  // =========================================================================
  {
    id: 'ia-u1-l6',
    courseId: 'ia-principiantes',
    unitId: 'ia-u1',
    order: 6,
    title: 'Mini proyecto: plan de IA en tu bodega',
    subtitle: 'Decide con criterio qué tareas automatizar con reglas fijas y cuáles con IA.',
    gancho:
      'Quieres modernizar tu bodega del barrio. Un vendedor te ofrece "poner IA en todo". Tú vas a decidir con cabeza fría.',
    paraQue:
      'Esto sirve para integrar todo lo aprendido en la Unidad 1 y tomar decisiones prácticas sin dejarte llevar por modas.',
    conceptAnalogy:
      'Armar tus herramientas es como equipar una cocina. Usas cuchillo para cortar (regla fija) y licuadora solo cuando hace falta (IA).',
    dondeDejaDeParecerse:
      'Ojo: usar IA donde basta una fórmula no mejora tu negocio. Solo lo vuelve más caro y menos exacto.',
    analogiaAlternativa:
      'No contratas un detective para sumar 2 + 2. Cada herramienta va en el problema donde brilla.',
    contextoLocal: 'Evaluar 5 mejoras tecnológicas reales para una bodega de barrio',
    ejemploComentado: {
      title: 'Evaluación de tareas de la bodega',
      language: 'pseudocode',
      lines: [
        {
          code: 'Cobrar vuelto exacto   -> Regla fija (resta exacta)',
          explanation: 'Exige cero error: una fórmula simple es imbatible.',
        },
        {
          code: 'Leer audios de pedidos -> IA (reconocimiento de voz)',
          explanation: 'Cada cliente habla distinto; necesita aprender patrones.',
        },
        {
          code: 'Estimar pan del domingo -> IA (predicción con historial)',
          explanation: 'Usa ventas pasadas para dar un estimado útil.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Primero descartas IA en el cobro de caja porque debe ser 100% exacto.',
        output: 'Caja -> Regla fija',
      },
      {
        lineIndex: 1,
        explanation: 'Eliges IA para pasar audios de WhatsApp a texto por la variedad de voces.',
        output: 'Audios -> IA',
      },
      {
        lineIndex: 2,
        explanation: 'Usas predicción con historial limpio para estimar demanda dominical.',
        output: 'Demanda -> Predicción IA',
      },
    ],
    erroresComunes: [
      'Comprar "IA" para todo sin preguntar si una hoja de cálculo ya lo resuelve mejor.',
      'Entrenar una herramienta con datos sucios o solo de un día atípico.',
    ],
    terminosGlosario: [
      {
        term: 'criterio técnico',
        simpleDefinition:
          'Capacidad de elegir la herramienta más simple y confiable para cada problema real.',
        example: 'Usar regla fija para cobrar y IA para transcribir audios',
      },
    ],
    resumen: {
      learnedPoints: [
        'Cuentas exactas y stock siempre van con reglas fijas.',
        'Voz, fotos, clasificación de mensajes y estimaciones aprovechan la IA.',
        'La calidad de los datos históricos determina si la IA ayudará o fallará.',
      ],
      nextLessonTeaser:
        '¡Unidad 1 completa! En la Unidad 2 verás contexto, alucinaciones, temperatura y verificación humana.',
    },
    estimatedMinutes: 5,
    xpReward: 45,
    isMiniProject: true,
    exercises: [
      {
        id: 'ia-u1-l6-e1',
        type: 'match_pairs',
        prompt: 'Paso 1 del plan: asigna la herramienta correcta a cada necesidad de la bodega:',
        pairs: [
          { id: 'p1', left: 'Calcular el vuelto en caja', right: 'Regla fija exacta' },
          { id: 'p2', left: 'Transcribir audios de clientes', right: 'IA de voz' },
          { id: 'p3', left: 'Separar mensajes en "Pedido" o "Queja"', right: 'IA de clasificación' },
          { id: 'p4', left: 'Estimar cuántos panes hornear', right: 'IA de predicción' },
        ],
        hints: [
          'Vuelto = exactitud total (regla fija).',
          'Separar en etiquetas = clasificación; estimar cantidad = predicción.',
          'Vuelto = regla, Audios = voz, Mensajes = clasificación, Panes = predicción.',
        ],
        feedbackCorrect: '¡Gran arranque! Cada necesidad quedó con su herramienta exacta.',
        feedbackWrong:
          'Revisa: vuelto usa regla fija; audios usan voz; etiquetas son clasificación y panes son predicción.',
        xp: 15,
      },
      {
        id: 'ia-u1-l6-e2',
        type: 'multiple_choice',
        prompt: 'Paso 2: el vendedor insiste en usar IA para restar el stock cuando vendes 1 botella de agua. ¿Qué respondes?',
        options: [
          {
            id: 'a',
            label: 'No hace falta IA: restar 1 al inventario es una regla fija exacta',
            explanation: 'Correcto: una resta simple nunca falla y no necesita entrenamiento.',
          },
          {
            id: 'b',
            label: 'Sí, porque restar 1 requiere millones de ejemplos',
            explanation: 'Una resta no requiere entrenamiento alguno.',
          },
          {
            id: 'c',
            label: 'Sí, porque las probabilidades son más exactas que restar',
            explanation: 'Una fórmula exacta siempre es más precisa que una probabilidad.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Si tienes 10 botellas y vendes 1, siempre quedan 9.',
          '¿Necesitas probabilidades para saber que 10 - 1 = 9?',
          'La primera opción aplica buen criterio técnico.',
        ],
        feedbackCorrect: '¡Ahorraste dinero y evitaste errores! Regla fija para el inventario.',
        feedbackWrong:
          'Restar 1 al stock es una operación exacta: corresponde una regla fija, no IA.',
        xp: 15,
      },
      {
        id: 'ia-u1-l6-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Paso 3: quieres entrenar el clasificador de mensajes de WhatsApp. Completa qué necesitas preparar:',
        codeTemplate: 'Necesito datos de ___ limpios y ___ (pedidos, consultas y quejas).',
        options: ['entrenamiento', 'variados', 'repetidos'],
        answer: ['entrenamiento', 'variados'],
        hints: [
          'Son los ejemplos con los que estudiará el clasificador.',
          'Debe incluir todas las categorías, no solo una repetida.',
          'Primero entrenamiento, luego variados.',
        ],
        feedbackCorrect: '¡Muy bien! Datos limpios y variados aseguran un buen clasificador.',
        feedbackWrong:
          'Para entrenar bien necesitas datos de entrenamiento limpios y variados.',
        xp: 15,
      },
      {
        id: 'ia-u1-l6-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Paso 4: revisa el plan escrito para tu bodega y toca la línea con un error de criterio:',
        lines: [
          '1. Usar fórmulas fijas para boletas y vueltos.',
          '2. Reunir historial de ventas limpio de los últimos meses.',
          '3. Entrenar el lector de boletas solo con 5 fotos borrosas.',
          '4. Revisar siempre los avisos redactados por un modelo de lenguaje.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Entrenar el lector con cientos de fotos nítidas y variadas.',
        hints: [
          'Recuerda la regla "basura entra, basura sale".',
          '¿Bastan 5 fotos borrosas para aprender bien?',
          'El error está en la línea 3.',
        ],
        feedbackCorrect: '¡Atrapado! 5 fotos borrosas harían fallar el lector todo el tiempo.',
        feedbackWrong:
          'La línea 3 falla: entrenar con pocas fotos borrosas produce un sistema poco confiable.',
        xp: 15,
      },
      {
        id: 'ia-u1-l6-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Paso 5: el modelo de lenguaje redacta un aviso de oferta para tus clientes, pero tú no le indicaste el precio del pan. ¿Qué hará?',
        code: 'Pedido al chat: "Escribe un aviso de oferta de pan"\nDato omitido: precio real',
        options: [
          'Inventará un precio probable o dejará un espacio para que tú lo completes',
          'Adivinará el precio exacto de tu cuaderno físico',
          'Llamará a tu proveedor de harina',
        ],
        correctOutput: 'Inventará un precio probable o dejará un espacio para que tú lo completes',
        hints: [
          'Un modelo de lenguaje no puede ver tu cuaderno de precios.',
          'Solo predice palabras probables según lo que le escribes.',
          'La primera opción describe su comportamiento real.',
        ],
        feedbackCorrect: '¡Exacto! Nunca olvides incluir tus datos reales y revisar el borrador.',
        feedbackWrong:
          'Sin el precio real, el modelo solo puede inventar un número probable o dejar un hueco.',
        xp: 15,
      },
      {
        id: 'ia-u1-l6-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Paso 6: ordena el proceso correcto para poner en marcha un estimador de ventas de pan:',
        items: [
          '3. Revisar el estimado cada semana frente a las ventas reales',
          '1. Limpiar el registro de ventas de meses anteriores',
          '2. Entrenar el modelo para encontrar el patrón semanal',
        ],
        correctOrder: [
          '1. Limpiar el registro de ventas de meses anteriores',
          '2. Entrenar el modelo para encontrar el patrón semanal',
          '3. Revisar el estimado cada semana frente a las ventas reales',
        ],
        hints: [
          'Todo empieza limpiando los datos históricos.',
          'Luego se entrena para detectar el patrón.',
          'Al final verificas contra la realidad.',
        ],
        feedbackCorrect: '¡Impecable! Limpiar, entrenar y verificar contra la realidad.',
        feedbackWrong:
          'Primero limpias el registro, luego entrenas el modelo y después verificas sus estimados.',
        xp: 15,
      },
      {
        id: 'ia-u1-l6-e7',
        type: 'multiple_choice',
        prompt: 'Paso 7: tu clasificador de WhatsApp falla con mensajes escritos con abreviaturas locales ("xfa", "q tal"). ¿Cómo lo mejoras?',
        options: [
          {
            id: 'a',
            label: 'Agregando ejemplos reales con esas abreviaturas a los datos de entrenamiento',
            explanation: 'Correcto: necesita estudiar la forma real en que escriben tus clientes.',
          },
          {
            id: 'b',
            label: 'Prohibiendo a tus clientes usar WhatsApp',
            explanation: 'La herramienta debe adaptarse a los clientes, no al revés.',
          },
          {
            id: 'c',
            label: 'Cambiando el color del teclado',
            explanation: 'El color no enseña nuevos patrones de texto.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Si nunca estudió esas abreviaturas, no las reconoce.',
          '¿Cómo aprende nuevos patrones una IA? Con ejemplos reales.',
          'La opción A resuelve la causa raíz.',
        ],
        feedbackCorrect: '¡Excelente! Agregar casos reales del barrio mejora los datos al instante.',
        feedbackWrong:
          'La forma real de mejorarlo es incluir ejemplos con esas abreviaturas en el entrenamiento.',
        xp: 15,
      },
      {
        id: 'ia-u1-l6-e8',
        type: 'multiple_choice',
        prompt: 'Cierre de proyecto: ¿cuál afirmación resume con exactitud la Unidad 1?',
        options: [
          {
            id: 'a',
            label: 'La IA aprende patrones de datos y complementa a las reglas fijas, sin reemplazar el criterio humano',
            explanation: 'Correcto: reúne todos los pilares de esta unidad.',
          },
          {
            id: 'b',
            label: 'La IA piensa igual que un humano y debe reemplazar toda fórmula matemática',
            explanation: 'No piensa como humano ni reemplaza cálculos exactos.',
          },
          {
            id: 'c',
            label: 'Cualquier cantidad de datos sucios produce una IA perfecta',
            explanation: 'Datos sucios siempre producen salidas malas.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca la frase que une patrones, reglas fijas y criterio humano.',
          'Descarta las ideas de IA perfecta o mente humana.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Felicidades! Completaste el mini proyecto de la Unidad 1.',
        feedbackWrong:
          'La opción A resume exactamente la unidad: patrones en datos, complemento a reglas fijas y criterio humano.',
        xp: 15,
      },
    ],
  },
];
