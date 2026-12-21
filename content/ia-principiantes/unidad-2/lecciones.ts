import type { Lesson } from '@/features/exercises/schema';

export const IA_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U2): Contexto y memoria de conversación
  // =========================================================================
  {
    id: 'ia-u2-l1',
    courseId: 'ia-principiantes',
    unitId: 'ia-u2',
    order: 1,
    title: 'Contexto: la mesa de trabajo de la IA',
    subtitle: 'Entiende cuánta información puede tener presente un chat de IA en una conversación.',
    gancho:
      'Conversas largo rato con un chat de IA y, al final, olvida un detalle que dijiste al principio.',
    paraQue:
      'Esto sirve para organizar tus preguntas y no perder información clave en charlas largas.',
    conceptAnalogy:
      'La ventana de contexto es la mesa de trabajo de la IA. Solo ve los papeles que caben encima; si pones muchos nuevos, los más viejos se caen.',
    dondeDejaDeParecerse:
      'Ojo: tú puedes recordar algo de ayer sin tener el papel enfrente. La IA solo "recuerda" lo que sigue dentro de su mesa actual.',
    analogiaAlternativa:
      'Es como una pizarra de tamaño fijo. Cuando se llena, para escribir abajo hay que borrar las primeras líneas de arriba.',
    contextoLocal: 'Pedir ayuda a un chat para planear un presupuesto familiar largo',
    ejemploComentado: {
      title: 'Cómo funciona la mesa de contexto',
      language: 'pseudocode',
      lines: [
        {
          code: 'Mensaje 1: "Mi presupuesto máximo es S/ 200"',
          explanation: 'El dato entra a la mesa de trabajo actual.',
        },
        {
          code: 'Mensajes 2 a 40: muchos temas distintos mezclados',
          explanation: 'Llenan la mesa y empujan el primer mensaje fuera del borde.',
        },
        {
          code: 'Solución: abrir un chat nuevo con un resumen claro',
          explanation: 'Despejas la mesa y dejas solo los datos importantes.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Al inicio el chat tiene tu presupuesto visible sobre la mesa.',
        output: 'Contexto activo: S/ 200',
      },
      {
        lineIndex: 1,
        explanation: 'Tras muchos mensajes largos, el primer dato sale de la ventana.',
        output: 'Dato inicial olvidado',
      },
      {
        lineIndex: 2,
        explanation: 'Un chat nuevo con un breve resumen mantiene el foco limpio.',
        output: 'Mesa despejada y precisa',
      },
    ],
    erroresComunes: [
      'Mezclar cinco temas distintos en el mismo chat infinito: el contexto se ensucia y confunde respuestas.',
      'Suponer que un chat nuevo recuerda automáticamente lo que escribiste ayer en otro chat.',
    ],
    terminosGlosario: [
      {
        term: 'ventana de contexto',
        simpleDefinition:
          'Cantidad máxima de texto que una IA puede leer y tener presente al mismo tiempo durante una conversación.',
        example: 'La mesa donde caben tu pregunta y los últimos mensajes del chat',
      },
    ],
    resumen: {
      learnedPoints: [
        'La ventana de contexto es el espacio limitado que la IA lee en cada turno.',
        'Mezclar muchos temas en un solo chat empeora las respuestas.',
        'Abrir un chat nuevo por tema mantiene limpia la mesa de trabajo.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás por qué una IA a veces inventa datos falsos con total seguridad.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ia-u2-l1-e1',
        type: 'multiple_choice',
        prompt: 'Según la analogía de la mesa de trabajo, ¿qué es la ventana de contexto?',
        options: [
          {
            id: 'a',
            label: 'El espacio limitado de texto que la IA puede leer y recordar en ese momento',
            explanation: 'Correcto: solo trabaja con lo que cabe dentro de esa ventana.',
          },
          {
            id: 'b',
            label: 'El brillo de la pantalla de tu computadora',
            explanation: 'No tiene relación con la pantalla física.',
          },
          {
            id: 'c',
            label: 'Una memoria infinita que jamás olvida ningún chat antiguo',
            explanation: 'La ventana de contexto siempre tiene un límite.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en los papeles que caben sobre una mesa.',
          'Es el texto que la IA tiene presente en ese turno.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Entender ese límite te ahorra mucha frustración al chatear.',
        feedbackWrong:
          'La ventana de contexto es el espacio limitado de texto que la IA puede leer en ese momento.',
        xp: 10,
      },
      {
        id: 'ia-u2-l1-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la buena práctica cuando cambias de tema en un chat de IA:',
        codeTemplate: 'Al empezar un tema nuevo, abre un ___ nuevo para mantener limpio el ___.',
        options: ['chat', 'contexto', 'router'],
        answer: ['chat', 'contexto'],
        hints: [
          'Equivale a despejar la mesa de papeles viejos.',
          'Así la conversación nueva no se mezcla con la anterior.',
          'Primero chat, luego contexto.',
        ],
        feedbackCorrect: '¡Muy bien! Un chat por tema da respuestas mucho más claras.',
        feedbackWrong:
          'Abrir un chat nuevo mantiene limpio el contexto de tu consulta.',
        xp: 10,
      },
      {
        id: 'ia-u2-l1-e3',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'En el mismo chat hablas de recetas de sopa, luego de arreglar una bici y luego pides un correo formal. ¿Qué ocurre con el contexto?',
        code: 'Chat único: sopa + bicicleta + correo formal',
        options: [
          'Los temas se mezclan y la IA puede perder el foco del correo',
          'La IA repara automáticamente tu bicicleta',
          'El chat se vuelve el doble de preciso',
        ],
        correctOutput: 'Los temas se mezclan y la IA puede perder el foco del correo',
        hints: [
          'Imagina tu mesa llena de recetas y tuercas mientras escribes una carta.',
          'Mezclar temas ensucia la ventana de contexto.',
          'La primera opción describe el efecto real.',
        ],
        feedbackCorrect: '¡Exacto! Mantener temas separados evita respuestas revueltas.',
        feedbackWrong:
          'Al mezclar temas distintos en el mismo chat, el contexto se ensucia y se pierde el foco.',
        xp: 10,
      },
      {
        id: 'ia-u2-l1-e4',
        type: 'match_pairs',
        prompt: 'Une cada acción con su efecto en la ventana de contexto:',
        pairs: [
          { id: 'p1', left: 'Abrir un chat nuevo', right: 'Despeja la mesa de trabajo' },
          { id: 'p2', left: 'Conversación muy larga', right: 'Los primeros datos salen de vista' },
          { id: 'p3', left: 'Pegar un resumen breve', right: 'Vuelve a poner los datos clave en mesa' },
        ],
        hints: [
          'Chat nuevo = mesa limpia.',
          'Resumen breve = traer de vuelta lo importante.',
          'Nuevo = despeja, Larga = salen datos, Resumen = recupera foco.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya sabes manejar el contexto como un experto.',
        feedbackWrong:
          'Chat nuevo despeja la mesa, charla larga empuja datos viejos y un resumen recupera lo clave.',
        xp: 15,
      },
      {
        id: 'ia-u2-l1-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que contiene una creencia equivocada sobre el contexto:',
        lines: [
          '1. La ventana de contexto tiene un tamaño limitado.',
          '2. Abrir un chat nuevo evita mezclar temas distintos.',
          '3. Un chat nuevo siempre recuerda todo lo que hablaste en otros chats sin decírselo.',
          '4. Resumir tus datos clave al inicio ayuda a obtener mejores respuestas.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Un chat nuevo empieza con la mesa limpia y no ve otros chats por defecto.',
        hints: [
          'Recuerda los errores comunes de esta lección.',
          'Cuando abres una conversación nueva, la mesa empieza vacía.',
          'La creencia falsa está en la línea 3.',
        ],
        feedbackCorrect: '¡Bien visto! Por eso conviene dar el contexto esencial al abrir un chat nuevo.',
        feedbackWrong:
          'La línea 3 es falsa: un chat nuevo arranca con la mesa vacía y no ve tus charlas anteriores.',
        xp: 15,
      },
      {
        id: 'ia-u2-l1-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para retomar un proyecto largo sin perder datos clave:',
        items: [
          '3. Haces tu nueva pregunta concreta sobre ese resumen',
          '1. Abres un chat nuevo para despejar la mesa',
          '2. Pegas un resumen corto con las 3 reglas importantes',
        ],
        correctOrder: [
          '1. Abres un chat nuevo para despejar la mesa',
          '2. Pegas un resumen corto con las 3 reglas importantes',
          '3. Haces tu nueva pregunta concreta sobre ese resumen',
        ],
        hints: [
          'Primero limpias la mesa.',
          'Luego colocas el resumen clave encima.',
          'Al final haces tu nueva pregunta.',
        ],
        feedbackCorrect: '¡Perfecto! Ese truco mantiene las respuestas nítidas siempre.',
        feedbackWrong:
          'El orden es: abrir chat nuevo, pegar resumen corto y hacer la nueva pregunta.',
        xp: 15,
      },
      {
        id: 'ia-u2-l1-e7',
        type: 'multiple_choice',
        prompt: 'Llevas 50 mensajes en el mismo chat y notas que la IA olvidó tu presupuesto inicial de S/ 200. ¿Qué pasó?',
        options: [
          {
            id: 'a',
            label: 'Ese primer dato quedó fuera de la ventana de contexto por lo largo del chat',
            explanation: 'Correcto: los mensajes nuevos empujaron al primero fuera de la mesa.',
          },
          {
            id: 'b',
            label: 'La IA se enojó y decidió ignorarte',
            explanation: 'La IA no tiene emociones ni decide ignorar.',
          },
          {
            id: 'c',
            label: 'Se borró el número 200 de internet',
            explanation: 'Solo salió del límite de contexto de esa charla.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en la pizarra de tamaño fijo que se va borrando arriba.',
          'Después de 50 mensajes, el primero salió de la ventana.',
          'La opción A explica la causa exacta.',
        ],
        feedbackCorrect: '¡Exacto! Basta recordar el dato o empezar un chat limpio.',
        feedbackWrong:
          'Al alargarse tanto la charla, el dato inicial salió de la ventana de contexto.',
        xp: 10,
      },
      {
        id: 'ia-u2-l1-e8',
        type: 'multiple_choice',
        prompt: '¿Qué ventaja concreta tiene incluir tus datos clave al inicio del chat?',
        options: [
          {
            id: 'a',
            label: 'La IA responde usando tus condiciones reales desde el primer turno',
            explanation: 'Correcto: tiene todos los papeles importantes sobre la mesa.',
          },
          {
            id: 'b',
            label: 'Hace que el chat funcione sin electricidad',
            explanation: 'No cambia los requisitos físicos del equipo.',
          },
          {
            id: 'c',
            label: 'Elimina la necesidad de leer la respuesta',
            explanation: 'Siempre debes leer y verificar lo que responde.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Poner los papeles clave sobre la mesa desde el inicio evita suposiciones.',
          'Así responde ajustado a tu situación real.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Ya manejas el contexto con soltura.',
        feedbackWrong:
          'Dar tus datos clave al inicio permite que la IA responda ajustada a tus condiciones reales.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U2): Alucinaciones (inventar con tono seguro)
  // =========================================================================
  {
    id: 'ia-u2-l2',
    courseId: 'ia-principiantes',
    unitId: 'ia-u2',
    order: 2,
    title: 'Alucinaciones: cuando la IA inventa',
    subtitle: 'Comprende por qué un chat puede afirmar un dato falso con total seguridad.',
    gancho:
      'Le preguntas a un chat por el teléfono de una clínica de tu distrito. Te da un número muy creíble, pero al llamar no existe.',
    paraQue:
      'Esto sirve para nunca confiar a ciegas en fechas, leyes, teléfonos o citas generadas por IA.',
    conceptAnalogy:
      'Una alucinación es como un alumno que no sabe la respuesta. Redacta algo que suena seguro para no dejar la hoja vacía.',
    dondeDejaDeParecerse:
      'Ojo: el alumno sabe que inventa. La IA no lo sabe: solo predijo palabras que sonaban creíbles.',
    analogiaAlternativa:
      'Es como completar un rompecabezas faltando una pieza dibujando una parecida: encaja en color, pero no es la pieza real.',
    contextoLocal: 'Pedir el horario de una municipalidad o un teléfono local a un chat de IA',
    ejemploComentado: {
      title: 'Cómo se ve una alucinación típica',
      language: 'pseudocode',
      lines: [
        {
          code: 'Pregunta: "¿Qué teléfono tiene la posta de mi barrio?"',
          explanation: 'Pides un dato exacto y cambiante que el modelo no memorizó.',
        },
        {
          code: 'IA responde: "El teléfono oficial es (01) 555-8492"',
          explanation: 'El formato parece real, pero el número es inventado.',
        },
        {
          code: 'Verificación: buscar en la web oficial de la entidad',
          explanation: 'Los datos exactos siempre se confirman en la fuente oficial.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Haces una pregunta sobre un dato local específico.',
        output: 'Buscando patrón de respuesta...',
      },
      {
        lineIndex: 1,
        explanation: 'El modelo predice un formato típico de teléfono para sonar útil.',
        output: 'Dato inventado con tono seguro',
      },
      {
        lineIndex: 2,
        explanation: 'Compruebas en la página oficial antes de llamar o compartir.',
        output: 'Error evitado a tiempo',
      },
    ],
    erroresComunes: [
      'Creer un dato solo porque la IA respondió con tono formal y seguro.',
      'Usar IA sin verificación para dosis médicas, trámites legales o teléfonos oficiales.',
    ],
    terminosGlosario: [
      {
        term: 'alucinación',
        simpleDefinition:
          'Respuesta inventada o falsa que una IA presenta con seguridad como si fuera un hecho real.',
        example: 'Inventar un número de teléfono o un libro que nunca existió',
      },
    ],
    resumen: {
      learnedPoints: [
        'Una alucinación ocurre cuando la IA inventa un dato que suena real.',
        'La IA no miente con malicia: solo predice texto verosímil.',
        'Teléfonos, leyes, salud y finanzas siempre se verifican en fuentes oficiales.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cómo la "temperatura" cambia si la IA es más precisa o más creativa.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ia-u2-l2-e1',
        type: 'multiple_choice',
        prompt: '¿Qué es una "alucinación" en un chat de inteligencia artificial?',
        options: [
          {
            id: 'a',
            label: 'Un dato falso o inventado que la IA afirma con tono seguro',
            explanation: 'Correcto: suena creíble porque imita el estilo, pero no es real.',
          },
          {
            id: 'b',
            label: 'Un corte de luz en tu router Wi-Fi',
            explanation: 'No tiene relación con la electricidad ni el router.',
          },
          {
            id: 'c',
            label: 'Una respuesta comprobada en un libro oficial',
            explanation: 'Al contrario, es un dato que no corresponde a la realidad.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el ejemplo del número de teléfono inventado.',
          'Suena convincente, pero es falso.',
          'La primera opción lo define exactamente.',
        ],
        feedbackCorrect: '¡Exacto! Reconocer las alucinaciones es la defensa número uno.',
        feedbackWrong:
          'Una alucinación es cuando la IA inventa un dato falso presentándolo con tono seguro.',
        xp: 10,
      },
      {
        id: 'ia-u2-l2-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa dónde debes confirmar teléfonos, horarios oficiales o requisitos legales:',
        codeTemplate: 'Los datos exactos se verifican siempre en la ___ oficial, nunca solo en el ___.',
        options: ['fuente', 'chat', 'teclado'],
        answer: ['fuente', 'chat'],
        hints: [
          'La web o documento oficial de la institución es la fuente.',
          'El chat puede alucinar números o fechas.',
          'Primero fuente, luego chat.',
        ],
        feedbackCorrect: '¡Muy bien! Fuente oficial primero para datos críticos.',
        feedbackWrong:
          'Siempre debes confirmar datos exactos en la fuente oficial y no depender solo del chat.',
        xp: 10,
      },
      {
        id: 'ia-u2-l2-e3',
        type: 'multiple_choice',
        prompt: '¿Por qué la IA produce alucinaciones aunque nadie le haya pedido mentir?',
        options: [
          {
            id: 'a',
            label: 'Porque está diseñada para predecir palabras probables, no para comprobar hechos',
            explanation: 'Correcto: completa el texto con lo que suena coherente, aunque sea inventado.',
          },
          {
            id: 'b',
            label: 'Porque quiere engañar al usuario a propósito',
            explanation: 'La IA no tiene malicia ni intenciones personales.',
          },
          {
            id: 'c',
            label: 'Porque solo funciona bien los lunes',
            explanation: 'Puede alucinar cualquier día si el dato es incierto.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Une esto con lo que aprendiste en la Unidad 1: predice la siguiente palabra.',
          'No tiene intención de engañar; solo genera texto plausible.',
          'La opción A explica la causa técnica real.',
        ],
        feedbackCorrect: '¡Excelente! No es malicia, es cómo funciona la predicción de texto.',
        feedbackWrong:
          'La IA alucina porque predice palabras que suenan coherentes, sin verificar si son hechos reales.',
        xp: 15,
      },
      {
        id: 'ia-u2-l2-e4',
        type: 'match_pairs',
        prompt: 'Une cada tipo de consulta con su nivel de riesgo ante alucinaciones:',
        pairs: [
          { id: 'p1', left: 'Pedir ideas de nombres para una bodega', right: 'Riesgo bajo (es creativo)' },
          { id: 'p2', left: 'Pedir una dosis de medicamento', right: 'Riesgo alto (requiere médico)' },
          { id: 'p3', left: 'Pedir un número de ley o multa', right: 'Riesgo alto (verificar fuente)' },
        ],
        hints: [
          'Ideas creativas no requieren exactitud legal ni médica.',
          'Salud y leyes siempre tienen riesgo alto.',
          'Nombres = bajo, Medicamento = alto médico, Ley = alto fuente.',
        ],
        feedbackCorrect: '¡Gran criterio! Sabes exactamente dónde ser más cuidadoso.',
        feedbackWrong:
          'Ideas creativas tienen riesgo bajo; salud y leyes siempre requieren verificación profesional u oficial.',
        xp: 15,
      },
      {
        id: 'ia-u2-l2-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea con una práctica peligrosa al usar un chat de IA:',
        lines: [
          '1. Usar el chat para mejorar la redacción de un aviso.',
          '2. Confirmar en la web del banco un número de atención al cliente.',
          '3. Tomar una dosis médica recomendada solo por el chat sin consultar doctor.',
          '4. Pedirle que señale si no está seguro de una fecha.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Consultar siempre a un profesional de la salud para dosis y tratamientos.',
        hints: [
          'Nunca delegues decisiones de salud a un predictor de palabras.',
          'Revisa la línea 3.',
          'Las dosis médicas siempre las indica un médico.',
        ],
        feedbackCorrect: '¡Bien detectado! En salud, la IA nunca reemplaza al médico.',
        feedbackWrong:
          'La línea 3 es peligrosa: nunca tomes dosis médicas basándote solo en un chat de IA.',
        xp: 15,
      },
      {
        id: 'ia-u2-l2-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Pides a un chat de IA: "Dame 3 libros reales de un autor local poco conocido". ¿Qué puede ocurrir?',
        code: 'Pedido: 3 libros de un autor poco conocido',
        options: [
          'Puede inventar títulos que suenan reales pero nunca se publicaron',
          'Siempre acierta el 100% porque tiene todos los libros del mundo',
          'Se niega a responder cualquier pregunta sobre libros',
        ],
        correctOutput: 'Puede inventar títulos que suenan reales pero nunca se publicaron',
        hints: [
          'Los temas poco conocidos tienen pocos datos en su entrenamiento.',
          'Para llenar el pedido, puede generar títulos plausibles pero falsos.',
          'La primera opción describe esa alucinación clásica.',
        ],
        feedbackCorrect: '¡Exacto! Inventar títulos y citas es una de las alucinaciones más frecuentes.',
        feedbackWrong:
          'Con temas poco conocidos, la IA suele inventar títulos o citas que suenan reales pero no existen.',
        xp: 10,
      },
      {
        id: 'ia-u2-l2-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena el protocolo seguro cuando la IA te da un requisito de trámite municipal:',
        items: [
          '3. Realizas el trámite con los requisitos confirmados',
          '1. Usas la respuesta de la IA solo como orientación inicial',
          '2. Verificas los requisitos en la web oficial de la municipalidad',
        ],
        correctOrder: [
          '1. Usas la respuesta de la IA solo como orientación inicial',
          '2. Verificas los requisitos en la web oficial de la municipalidad',
          '3. Realizas el trámite con los requisitos confirmados',
        ],
        hints: [
          'La IA sirve para orientarte primero.',
          'Antes de ir, confirmas en la web oficial.',
          'Al final haces el trámite seguro.',
        ],
        feedbackCorrect: '¡Perfecto! Así aprovechas la IA sin perder viajes ni tiempo.',
        feedbackWrong:
          'El orden seguro es: orientación con IA, verificación en web oficial y luego el trámite.',
        xp: 15,
      },
      {
        id: 'ia-u2-l2-e8',
        type: 'multiple_choice',
        prompt: 'Si un chat responde con mucha seguridad: "Según la norma vigente, es gratis", ¿basta ese tono seguro como prueba?',
        options: [
          {
            id: 'a',
            label: 'No, el tono seguro es parte del estilo de escritura y no prueba veracidad',
            explanation: 'Correcto: una alucinación casi siempre viene escrita con tono seguro.',
          },
          {
            id: 'b',
            label: 'Sí, solo usa tono seguro cuando está 100% confirmado',
            explanation: 'El tono seguro aparece igual en datos verdaderos y en alucinaciones.',
          },
          {
            id: 'c',
            label: 'Sí, porque las normas nunca cambian',
            explanation: 'Las normas cambian y deben verificarse en fuentes oficiales.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del alumno que redacta muy seguro.',
          'El estilo formal no garantiza exactitud.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Excelente! Nunca confundas seguridad en el tono con verdad comprobada.',
        feedbackWrong:
          'El tono seguro es solo estilo de redacción; no sirve como prueba de que el dato sea real.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U2): Temperatura (predecible vs creativo)
  // =========================================================================
  {
    id: 'ia-u2-l3',
    courseId: 'ia-principiantes',
    unitId: 'ia-u2',
    order: 3,
    title: 'Temperatura: precisión o creatividad',
    subtitle: 'Descubre por qué la misma pregunta puede dar respuestas distintas cada vez.',
    gancho:
      'Haces exactamente la misma pregunta dos veces a un chat de IA y te responde con palabras diferentes.',
    paraQue:
      'Esto sirve para entender cómo se controla si una IA es más conservadora o más creativa.',
    conceptAnalogy:
      'La temperatura es como la perilla de una cocina. A fuego bajo la IA elige siempre la palabra más segura; a fuego alto arriesga ideas más variadas.',
    dondeDejaDeParecerse:
      'Ojo: la temperatura de la IA no calienta tu computadora. Es solo un ajuste numérico que controla cuánta variedad se permite al elegir palabras.',
    analogiaAlternativa:
      'Fuego bajo es pedirle a un contador un resumen serio. Fuego alto es pedirle a un publicista diez eslóganes originales.',
    contextoLocal: 'Pedir un resumen exacto de un recibo vs inventar nombres creativos para un negocio',
    ejemploComentado: {
      title: 'Mismo pedido con distinta temperatura',
      language: 'pseudocode',
      lines: [
        {
          code: 'Temperatura baja -> elige casi siempre la opción más probable',
          explanation: 'Ideal para resumir un texto, traducir o responder con precisión.',
        },
        {
          code: 'Temperatura alta -> permite opciones menos comunes y más variadas',
          explanation: 'Ideal para lluvia de ideas, cuentos o títulos creativos.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Con temperatura baja, repetir la pregunta produce respuestas muy parecidas.',
        output: 'Resultado estable y directo',
      },
      {
        lineIndex: 1,
        explanation: 'Con temperatura alta, aparecen ideas originales, pero con mayor riesgo de desvío.',
        output: 'Resultado creativo y variado',
      },
    ],
    erroresComunes: [
      'Creer que temperatura alta hace a la IA más inteligente: solo la hace más variada y menos predecible.',
      'Usar creatividad alta cuando necesitas extraer datos exactos de un texto.',
    ],
    terminosGlosario: [
      {
        term: 'temperatura',
        simpleDefinition:
          'Ajuste que controla si una IA elige las palabras más predecibles (baja) o más creativas y variadas (alta).',
        example: 'Temperatura baja para resumir; temperatura alta para crear eslóganes',
      },
    ],
    resumen: {
      learnedPoints: [
        'La temperatura controla el equilibrio entre precisión y creatividad.',
        'Temperatura baja produce respuestas más estables y predecibles.',
        'Temperatura alta genera más variedad, pero aumenta el riesgo de errores.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cómo la IA multimodal trabaja también con imágenes y audio.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ia-u2-l3-e1',
        type: 'multiple_choice',
        prompt: '¿Qué controla el ajuste llamado "temperatura" en una IA de texto?',
        options: [
          {
            id: 'a',
            label: 'Qué tan predecible o variada es la IA al elegir las siguientes palabras',
            explanation: 'Correcto: baja = más predecible, alta = más creativa y variada.',
          },
          {
            id: 'b',
            label: 'Cuántos grados de calor genera la batería del celular',
            explanation: 'Es una metáfora matemática, no calor físico.',
          },
          {
            id: 'c',
            label: 'El pronóstico del clima en tu ciudad',
            explanation: 'No tiene relación con el clima.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la perilla de fuego bajo vs fuego alto.',
          'No calienta el equipo: ajusta variedad al redactar.',
          'La primera opción lo explica con exactitud.',
        ],
        feedbackCorrect: '¡Exacto! Ahora sabes por qué dos respuestas nunca salen idénticas.',
        feedbackWrong:
          'La temperatura ajusta qué tan predecible (baja) o variada y creativa (alta) es la respuesta.',
        xp: 10,
      },
      {
        id: 'ia-u2-l3-e2',
        type: 'match_pairs',
        prompt: 'Une cada tarea con la temperatura que corresponde:',
        pairs: [
          { id: 'p1', left: 'Resumir un contrato corto', right: 'Temperatura baja (precisa)' },
          { id: 'p2', left: 'Inventar 10 nombres para una juguería', right: 'Temperatura alta (creativa)' },
          { id: 'p3', left: 'Traducir instrucciones de uso', right: 'Temperatura baja (precisa)' },
          { id: 'p4', left: 'Crear un cuento para niños', right: 'Temperatura alta (creativa)' },
        ],
        hints: [
          'Resúmenes y traducciones buscan fidelidad (baja).',
          'Nombres y cuentos buscan originalidad (alta).',
          'Contrato y traducción = baja; Nombres y cuento = alta.',
        ],
        feedbackCorrect: '¡Perfecto! Sabes girar la perilla según el objetivo.',
        feedbackWrong:
          'Recuerda: tareas fieles (resumir, traducir) usan temperatura baja; tareas creativas usan temperatura alta.',
        xp: 15,
      },
      {
        id: 'ia-u2-l3-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa cómo se comporta la IA en cada extremo:',
        codeTemplate: 'Temperatura ___ da respuestas más estables; temperatura ___ da ideas más variadas.',
        options: ['baja', 'alta', 'negativa'],
        answer: ['baja', 'alta'],
        hints: [
          'Fuego bajo = estable y seguro.',
          'Fuego alto = variado y creativo.',
          'Primero baja, luego alta.',
        ],
        feedbackCorrect: '¡Muy bien! Fácil de recordar con la perilla de cocina.',
        feedbackWrong:
          'Temperatura baja da respuestas estables y temperatura alta da ideas más variadas.',
        xp: 10,
      },
      {
        id: 'ia-u2-l3-e4',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Configuras temperatura muy alta para extraer fechas exactas de un recibo. ¿Qué riesgo aparece?',
        code: 'Tarea: copiar fechas exactas\nAjuste: temperatura muy alta',
        options: [
          'Mayor riesgo de que altere datos o se desvíe del texto original',
          'Exactitud garantizada al 100%',
          'El recibo se imprime solo en papel',
        ],
        correctOutput: 'Mayor riesgo de que altere datos o se desvíe del texto original',
        hints: [
          'Temperatura alta fomenta elegir palabras menos probables.',
          'Para datos exactos no quieres improvisación.',
          'Aumenta el riesgo de desvíos.',
        ],
        feedbackCorrect: '¡Exacto! Por eso para extraer datos siempre se usa temperatura baja.',
        feedbackWrong:
          'Con temperatura muy alta la IA arriesga más palabras y puede alterar datos exactos.',
        xp: 10,
      },
      {
        id: 'ia-u2-l3-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la afirmación incorrecta sobre la temperatura:',
        lines: [
          '1. Temperatura baja ayuda a que dos intentos salgan muy parecidos.',
          '2. Temperatura alta sirve para generar lluvia de ideas.',
          '3. Subir la temperatura hace a la IA más inteligente y sin errores.',
          '4. La temperatura no afecta el calor físico del dispositivo.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Subir la temperatura solo aumenta la variedad, no la inteligencia ni la exactitud.',
        hints: [
          'Recuerda los errores comunes de esta lección.',
          '¿Ser más creativo significa cometer cero errores?',
          'La afirmación falsa está en la línea 3.',
        ],
        feedbackCorrect: '¡Bien detectado! Más variedad no significa mayor inteligencia.',
        feedbackWrong:
          'La línea 3 es falsa: subir la temperatura aumenta la variedad, pero también el riesgo de errores.',
        xp: 15,
      },
      {
        id: 'ia-u2-l3-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena de menor a mayor variedad en las respuestas:',
        items: [
          '3. Temperatura alta (ideas muy variadas)',
          '1. Temperatura muy baja (respuesta casi fija)',
          '2. Temperatura media (equilibrio natural)',
        ],
        correctOrder: [
          '1. Temperatura muy baja (respuesta casi fija)',
          '2. Temperatura media (equilibrio natural)',
          '3. Temperatura alta (ideas muy variadas)',
        ],
        hints: [
          'Empieza por la más estable.',
          'En medio va el punto equilibrado.',
          'Termina con la más creativa.',
        ],
        feedbackCorrect: '¡Excelente! Baja -> Media -> Alta.',
        feedbackWrong:
          'De menor a mayor variedad el orden es: muy baja, media y alta.',
        xp: 10,
      },
      {
        id: 'ia-u2-l3-e7',
        type: 'multiple_choice',
        prompt: '¿Por qué un chat de IA puede darte dos redacciones distintas aunque pegues exactamente la misma pregunta?',
        options: [
          {
            id: 'a',
            label: 'Porque con temperatura mayor a cero permite elegir entre varias palabras probables',
            explanation: 'Correcto: no siempre toma una sola palabra rígida.',
          },
          {
            id: 'b',
            label: 'Porque se desconectó tu teclado',
            explanation: 'No tiene relación con el teclado.',
          },
          {
            id: 'c',
            label: 'Porque cambia de idioma al azar',
            explanation: 'Sigue respondiendo en tu mismo idioma.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Cuando hay varias palabras con buena probabilidad, la temperatura deja variar.',
          'Eso hace que las redacciones suenen más naturales.',
          'La opción A explica ese comportamiento.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya entendiste uno de los misterios más comunes de los chats.',
        feedbackWrong:
          'Con temperatura mayor a cero, el modelo puede elegir entre varias palabras probables distintas.',
        xp: 10,
      },
      {
        id: 'ia-u2-l3-e8',
        type: 'multiple_choice',
        prompt: 'Necesitas traducir un aviso corto de inglés a español sin inventar nada extra. ¿Qué temperatura corresponde?',
        options: [
          { id: 'a', label: 'Temperatura baja', explanation: 'Correcto: prioriza fidelidad al texto original.' },
          { id: 'b', label: 'Temperatura muy alta', explanation: 'Podría añadir adornos o cambiar el sentido.' },
          { id: 'c', label: 'No influye en absoluto', explanation: 'Sí influye en cuánto se apega al texto original.' },
        ],
        correctOptionId: 'a',
        hints: [
          'En una traducción quieres fidelidad, no inventar una historia nueva.',
          'Fidelidad = fuego bajo.',
          'La respuesta es temperatura baja.',
        ],
        feedbackCorrect: '¡Dominado! Temperatura clara de principio a fin.',
        feedbackWrong:
          'Para traducir con fidelidad sin inventar adornos corresponde temperatura baja.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U2): IA multimodal (texto, imagen y audio)
  // =========================================================================
  {
    id: 'ia-u2-l4',
    courseId: 'ia-principiantes',
    unitId: 'ia-u2',
    order: 4,
    title: 'IA multimodal: texto, imagen y audio',
    subtitle: 'Descubre cómo un mismo sistema combina palabras, fotos y voz en una sola tarea.',
    gancho:
      'Tomas foto a un recibo borroso o mandas una nota de voz y la app extrae los datos en texto.',
    paraQue:
      'Esto sirve para aprovechar entradas de imagen y voz cuando escribir todo a mano toma demasiado tiempo.',
    conceptAnalogy:
      'Una IA multimodal usa varios sentidos a la vez. Lee un cartel, mira una foto y escucha un audio para responder.',
    dondeDejaDeParecerse:
      'Ojo: la IA no "ve" ni "escucha" con ojos ni oídos. Convierte fotos en cuadrículas de números y sonidos en ondas numéricas.',
    analogiaAlternativa:
      'Un sistema antiguo solo entendía texto. Uno multimodal acepta varios formatos de entrada y puede devolver texto, audio o imagen.',
    contextoLocal: 'Tomar foto a los ingredientes en tu mesa para pedir ideas de almuerzo',
    ejemploComentado: {
      title: 'Ejemplos de entradas y salidas multimodales',
      language: 'pseudocode',
      lines: [
        {
          code: 'Foto de recibo  ---> Texto ordenado con monto y fecha',
          explanation: 'Entrada de imagen convertida en texto útil.',
        },
        {
          code: 'Nota de voz     ---> Resumen escrito en puntos clave',
          explanation: 'Entrada de audio convertida en texto resumido.',
        },
        {
          code: 'Texto descriptivo ---> Imagen ilustrativa nueva',
          explanation: 'Entrada de texto convertida en una imagen generada.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'La imagen del recibo se transforma en números de píxeles y se lee el texto.',
        output: 'Monto: S/ 45.00',
      },
      {
        lineIndex: 1,
        explanation: 'El audio se convierte en texto y luego se resume en puntos cortos.',
        output: 'Resumen listo',
      },
      {
        lineIndex: 2,
        explanation: 'Las palabras describen una escena y el modelo genera una imagen nueva.',
        output: 'Imagen creada',
      },
    ],
    erroresComunes: [
      'Subir fotos borrosas o cortadas esperando lectura perfecta: si tú no lees el número, la IA tampoco.',
      'Creer que toda imagen generada por IA es una fotografía real de algo que ocurrió.',
    ],
    terminosGlosario: [
      {
        term: 'multimodal',
        simpleDefinition:
          'Capacidad de un sistema de IA para entender o producir más de un formato, como texto, imagen y audio.',
        example: 'Subir una foto de un recibo y recibir los datos en texto',
      },
    ],
    resumen: {
      learnedPoints: [
        'Multimodal significa combinar varios formatos: texto, imagen y audio.',
        'Internamente, fotos y sonidos siempre se convierten en números.',
        'Una foto nítida y bien iluminada reduce errores al leer recibos o carteles.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás el principio más importante de todos: la IA propone, tú decides.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ia-u2-l4-e1',
        type: 'multiple_choice',
        prompt: '¿Qué significa que un sistema de IA sea "multimodal"?',
        options: [
          {
            id: 'a',
            label: 'Que puede trabajar con varios formatos como texto, imagen y audio',
            explanation: 'Correcto: combina distintas modalidades de entrada y salida.',
          },
          {
            id: 'b',
            label: 'Que solo funciona si tienes cinco celulares',
            explanation: 'Se refiere a formatos de datos, no a cantidad de teléfonos.',
          },
          {
            id: 'c',
            label: 'Que únicamente acepta texto escrito a mano',
            explanation: 'Justamente acepta múltiples formatos.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          '"Multi" significa varios; "modal" viene de modos o formatos.',
          'Texto, foto y audio son distintos formatos.',
          'La primera opción lo define con precisión.',
        ],
        feedbackCorrect: '¡Exacto! Multimodal = varios formatos en un mismo sistema.',
        feedbackWrong:
          'Multimodal significa que la IA puede entender o generar varios formatos como texto, imagen y audio.',
        xp: 10,
      },
      {
        id: 'ia-u2-l4-e2',
        type: 'match_pairs',
        prompt: 'Une cada uso cotidiano con su combinación de entrada y salida:',
        pairs: [
          { id: 'p1', left: 'Leer un recibo de luz', right: 'Imagen -> Texto' },
          { id: 'p2', left: 'Resumir una nota de voz', right: 'Audio -> Texto' },
          { id: 'p3', left: 'Crear un dibujo desde una frase', right: 'Texto -> Imagen' },
          { id: 'p4', left: 'Escuchar un texto en voz alta', right: 'Texto -> Audio' },
        ],
        hints: [
          'Recibo = foto de entrada, texto de salida.',
          'Nota de voz = audio de entrada.',
          'Recibo = Imagen->Texto, Voz = Audio->Texto, Dibujo = Texto->Imagen, Leer = Texto->Audio.',
        ],
        feedbackCorrect: '¡Impecable! Ya identificas los 4 cruces multimodales principales.',
        feedbackWrong:
          'Revisa qué entra y qué sale en cada caso: recibo es imagen a texto, voz es audio a texto.',
        xp: 15,
      },
      {
        id: 'ia-u2-l4-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa cómo procesa realmente la IA una foto o un audio por dentro:',
        codeTemplate: 'Por dentro, la IA convierte fotos y sonidos en ___ para buscar ___.',
        options: ['números', 'patrones', 'papeles'],
        answer: ['números', 'patrones'],
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Las computadoras solo operan con números.',
          'Primero números, luego patrones.',
        ],
        feedbackCorrect: '¡Muy bien! Todo formato termina convertido en números.',
        feedbackWrong:
          'La IA convierte fotos y sonidos en números para poder detectar patrones.',
        xp: 10,
      },
      {
        id: 'ia-u2-l4-e4',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Subes una foto muy borrosa y oscura de una boleta para extraer el total. ¿Qué es probable que suceda?',
        code: 'Entrada: foto borrosa con números cortados',
        options: [
          'La IA leerá mal algunas cifras o inventará números parecidos',
          'La IA reconstruirá con 100% de certeza los números ocultos',
          'La boleta original cambiará de precio',
        ],
        correctOutput: 'La IA leerá mal algunas cifras o inventará números parecidos',
        hints: [
          'Si un humano no distingue un "3" de un "8" borroso, la IA tampoco.',
          'Aplica la misma regla de calidad de entrada.',
          'La primera opción describe el resultado real.',
        ],
        feedbackCorrect: '¡Exacto! Una buena foto con luz clara evita errores de lectura.',
        feedbackWrong:
          'Con una foto borrosa y cortada, la IA puede confundir cifras o alucinar números parecidos.',
        xp: 10,
      },
      {
        id: 'ia-u2-l4-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que afirma algo falso sobre imágenes generadas por IA:',
        lines: [
          '1. Una IA multimodal puede describir el contenido de una fotografía.',
          '2. También puede crear ilustraciones nuevas a partir de texto.',
          '3. Toda imagen realista creada por IA demuestra que el hecho ocurrió en la realidad.',
          '4. Es buena práctica verificar los datos extraídos de una foto de recibo.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Una imagen realista creada por IA puede representar algo que nunca existió.',
        hints: [
          'Hoy se pueden generar imágenes muy realistas de escenas inventadas.',
          'Revisa la línea 3.',
          'Una imagen realista ya no basta sola como prueba de realidad.',
        ],
        feedbackCorrect: '¡Excelente ojo crítico! Muy útil para no caer en noticias falsas.',
        feedbackWrong:
          'La línea 3 es falsa: una IA puede crear imágenes muy realistas de escenas que nunca ocurrieron.',
        xp: 15,
      },
      {
        id: 'ia-u2-l4-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para usar bien un lector multimodal de recibos:',
        items: [
          '3. Confirmar que el monto extraído coincida con el papel',
          '1. Tomar una foto nítida y con buena luz del recibo',
          '2. Pedir a la IA que extraiga fecha y monto en texto',
        ],
        correctOrder: [
          '1. Tomar una foto nítida y con buena luz del recibo',
          '2. Pedir a la IA que extraiga fecha y monto en texto',
          '3. Confirmar que el monto extraído coincida con el papel',
        ],
        hints: [
          'Primero aseguras una buena foto.',
          'Luego pides la extracción.',
          'Al final verificas contra el recibo real.',
        ],
        feedbackCorrect: '¡Perfecto! Buena entrada + extracción + verificación rápida.',
        feedbackWrong:
          'Primero toma foto nítida, luego pide la extracción y al final confirma el monto contra el papel.',
        xp: 15,
      },
      {
        id: 'ia-u2-l4-e7',
        type: 'multiple_choice',
        prompt: 'Grabas un audio de 2 minutos explicando tus ideas y pides un resumen en 4 puntos. ¿Qué modalidad estás usando?',
        options: [
          { id: 'a', label: 'Entrada de audio y salida de texto', explanation: 'Correcto: hablas y recibes texto resumido.' },
          { id: 'b', label: 'Entrada de imagen y salida de video', explanation: 'No hay fotos ni video en este caso.' },
          { id: 'c', label: 'Solo cálculo matemático', explanation: 'Es procesamiento de voz y texto.' },
        ],
        correctOptionId: 'a',
        hints: [
          '¿Qué formato enviaste? Un audio.',
          '¿Qué formato recibiste? Un resumen escrito (texto).',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Muy bien! Audio a texto es uno de los usos más prácticos.',
        feedbackWrong:
          'Al enviar una grabación y recibir un resumen escrito usas entrada de audio y salida de texto.',
        xp: 10,
      },
      {
        id: 'ia-u2-l4-e8',
        type: 'multiple_choice',
        prompt: '¿Qué precaución debes tener antes de subir la foto de un documento personal a una herramienta de IA pública?',
        options: [
          {
            id: 'a',
            label: 'Tapar o evitar subir datos sensibles como DNI, claves o números de tarjeta',
            explanation: 'Correcto: protege siempre tu privacidad antes de subir imágenes.',
          },
          {
            id: 'b',
            label: 'Subir también la foto de tu tarjeta bancaria por ambos lados',
            explanation: 'Nunca compartas tarjetas ni claves en herramientas públicas.',
          },
          {
            id: 'c',
            label: 'No hace falta ninguna precaución con fotos',
            explanation: 'Las fotos contienen texto y datos personales legibles.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Una foto contiene datos que el sistema puede leer igual que texto.',
          'DNI, claves y tarjetas son datos privados.',
          'La primera opción protege tu privacidad.',
        ],
        feedbackCorrect: '¡Excelente hábito! La privacidad aplica igual a fotos y audios.',
        feedbackWrong:
          'Antes de subir imágenes a una IA pública, tapa o evita datos sensibles como DNI o tarjetas.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U2): El rol humano (la IA propone, tú decides)
  // =========================================================================
  {
    id: 'ia-u2-l5',
    courseId: 'ia-principiantes',
    unitId: 'ia-u2',
    order: 5,
    title: 'La IA propone, tú decides',
    subtitle: 'Aplica una rutina simple de verificación humana antes de usar cualquier salida de IA.',
    gancho:
      'Un GPS te sugiere doblar a la derecha, pero ves que la calle está en obras. Tú frenas porque tú conduces.',
    paraQue:
      'Esto sirve para mantener siempre el control y la responsabilidad sobre lo que envías, publicas o decides.',
    conceptAnalogy:
      'La IA es tu copiloto, nunca el conductor. El copiloto lee el mapa y sugiere rutas, pero tú tienes las manos en el volante.',
    dondeDejaDeParecerse:
      'Ojo: un copiloto humano comparte el viaje contigo y asume consecuencias. La IA nunca asume responsabilidad si un error te perjudica.',
    analogiaAlternativa:
      'Es como un borrador rápido que prepara un practicante. Ahorra tiempo, pero tú firmas solo después de revisarlo.',
    contextoLocal: 'Revisar un correo importante o un presupuesto redactado con ayuda de IA antes de enviarlo',
    ejemploComentado: {
      title: 'La regla de las 3 revisiones antes de usar',
      language: 'pseudocode',
      lines: [
        {
          code: '1. ¿Los números y nombres son reales?',
          explanation: 'Comprueba montos, fechas, teléfonos y nombres propios.',
        },
        {
          code: '2. ¿Tiene sentido para mi situación?',
          explanation: 'Descarta consejos genéricos que no aplican a tu caso.',
        },
        {
          code: '3. ¿Me hago responsable de enviarlo?',
          explanation: 'Si lleva tu firma, tú respondes por su contenido.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Verificas montos y fechas contra tus propios apuntes.',
        output: 'Datos comprobados',
      },
      {
        lineIndex: 1,
        explanation: 'Ajustas el texto a tu tono y realidad local.',
        output: 'Texto adaptado',
      },
      {
        lineIndex: 2,
        explanation: 'Apruebas y envías con tranquilidad porque revisaste todo.',
        output: 'Listo para enviar',
      },
    ],
    erroresComunes: [
      'Copiar y pegar sin leer lo que generó la IA: pueden colarse errores o frases fuera de lugar.',
      'Culpar a la herramienta de un error enviado con tu nombre.',
    ],
    terminosGlosario: [
      {
        term: 'verificación humana',
        simpleDefinition:
          'Hábito de revisar, comprobar datos y aprobar con criterio propio cualquier resultado creado por IA.',
        example: 'Revisar fechas y precios de un aviso antes de publicarlo',
      },
    ],
    resumen: {
      learnedPoints: [
        'La IA funciona mejor como copiloto o primer borrador, no como autoridad final.',
        'La responsabilidad de lo que envías o decides es siempre humana.',
        'Revisa siempre datos exactos, sentido práctico y tono antes de usar una salida.',
      ],
      nextLessonTeaser:
        'Llegaste al mini proyecto final: audita 4 salidas reales de IA usando todo tu criterio.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ia-u2-l5-e1',
        type: 'multiple_choice',
        prompt: 'Según la analogía del copiloto, ¿quién tiene la responsabilidad final de un texto enviado con ayuda de IA?',
        options: [
          { id: 'a', label: 'Tú, porque revisas, decides y firmas lo que envías', explanation: 'Correcto: tú llevas las manos en el volante.' },
          { id: 'b', label: 'El servidor donde corre la IA', explanation: 'La herramienta no asume responsabilidad legal ni personal.' },
          { id: 'c', label: 'Nadie, porque lo escribió un programa', explanation: 'Quien envía o publica siempre responde por el contenido.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el ejemplo del GPS y la calle en obras.',
          'Quien conduce y firma es responsable.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Copiloto sugiere, conductor decide.',
        feedbackWrong:
          'La responsabilidad final siempre es de la persona que revisa, aprueba y envía el contenido.',
        xp: 10,
      },
      {
        id: 'ia-u2-l5-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el lema de trabajo saludable con inteligencia artificial:',
        codeTemplate: 'La IA ___ un borrador, pero tú ___ y decides.',
        options: ['propone', 'verificas', 'olvidas'],
        answer: ['propone', 'verificas'],
        hints: [
          'El copiloto sugiere o propone.',
          'Antes de aprobar, tú revisas o verificas.',
          'Primero propone, luego verificas.',
        ],
        feedbackCorrect: '¡Muy bien! Proponer + verificar es la fórmula ganadora.',
        feedbackWrong:
          'El lema es claro: la IA propone un borrador, pero tú verificas y decides.',
        xp: 10,
      },
      {
        id: 'ia-u2-l5-e3',
        type: 'match_pairs',
        prompt: 'Une cada pregunta de verificación con lo que busca detectar:',
        pairs: [
          { id: 'p1', left: '¿Son reales los números?', right: 'Alucinaciones en montos o fechas' },
          { id: 'p2', left: '¿Aplica a mi realidad?', right: 'Consejos genéricos fuera de contexto' },
          { id: 'p3', left: '¿Suena natural con mi voz?', right: 'Frases rígidas o robóticas' },
        ],
        hints: [
          'Números y fechas = detectar alucinaciones.',
          'Mi voz = revisar tono natural.',
          'Números = alucinaciones, Realidad = genéricos, Voz = robóticas.',
        ],
        feedbackCorrect: '¡Clarísimo! Esas 3 preguntas toman 30 segundos y evitan mil problemas.',
        feedbackWrong:
          'Revisa: números detectan alucinaciones, realidad filtra lo genérico y tu voz quita lo robótico.',
        xp: 15,
      },
      {
        id: 'ia-u2-l5-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que muestra un mal hábito al usar IA:',
        lines: [
          '1. Pedir un primer borrador para ahorrar tiempo al redactar.',
          '2. Verificar fechas y precios contra tus apuntes reales.',
          '3. Copiar y enviar un correo formal sin leerlo porque la IA escribe bien.',
          '4. Ajustar las palabras para que suenen naturales.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Leer completo el borrador y corregir detalles antes de enviarlo.',
        hints: [
          'Nunca envíes con tu nombre algo que no leíste.',
          'Revisa la línea 3.',
          'Copiar y enviar sin leer es el mal hábito.',
        ],
        feedbackCorrect: '¡Bien visto! Leer antes de enviar es regla obligatoria.',
        feedbackWrong:
          'La línea 3 es un mal hábito: nunca copies y envíes un texto de IA sin leerlo primero.',
        xp: 15,
      },
      {
        id: 'ia-u2-l5-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Un vecino copia sin leer una carta redactada por IA que incluye "[INSERTAR TU NOMBRE AQUÍ]". ¿Qué ocurre al enviarla?',
        code: 'Carta enviada: "Atentamente, [INSERTAR TU NOMBRE AQUÍ]"',
        options: [
          'Queda en evidencia que no revisó el borrador antes de enviarlo',
          'El correo rellena su nombre automáticamente por telepatía',
          'La carta se vuelve más formal y respetuosa',
        ],
        correctOutput: 'Queda en evidencia que no revisó el borrador antes de enviarlo',
        hints: [
          'Ese texto entre corchetes era una marca para que el humano la completara.',
          'Sin revisión humana, sale tal cual.',
          'La primera opción describe lo que pasa.',
        ],
        feedbackCorrect: '¡Exacto! Ese error clásico se evita con una lectura rápida.',
        feedbackWrong:
          'Al enviar sin leer, quedan marcas de borrador que evidencian falta de revisión.',
        xp: 10,
      },
      {
        id: 'ia-u2-l5-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena el flujo correcto para redactar un aviso importante con IA:',
        items: [
          '3. Publicas la versión final aprobada por ti',
          '1. Pides un borrador dando tus datos exactos',
          '2. Revisas precios, fechas y tono con tus propios ojos',
        ],
        correctOrder: [
          '1. Pides un borrador dando tus datos exactos',
          '2. Revisas precios, fechas y tono con tus propios ojos',
          '3. Publicas la versión final aprobada por ti',
        ],
        hints: [
          'Primero pides el borrador con tus datos.',
          'Luego verificas todo.',
          'Al final publicas.',
        ],
        feedbackCorrect: '¡Perfecto! Pedir, verificar y publicar.',
        feedbackWrong:
          'El orden correcto es: pedir borrador con datos exactos, revisar todo y luego publicar.',
        xp: 15,
      },
      {
        id: 'ia-u2-l5-e7',
        type: 'multiple_choice',
        prompt: 'Un GPS con IA te indica girar hacia una calle cerrada por obras. ¿Qué ilustra este ejemplo?',
        options: [
          {
            id: 'a',
            label: 'Que la observación humana en la realidad siempre manda sobre la sugerencia de la IA',
            explanation: 'Correcto: tú ves el mundo real y decides.',
          },
          {
            id: 'b',
            label: 'Que debes obedecer al GPS aunque haya obras',
            explanation: 'Nunca se sigue una sugerencia automática contra la realidad visible.',
          },
          {
            id: 'c',
            label: 'Que los mapas nunca sirven para nada',
            explanation: 'Sirven mucho como copiloto, siempre bajo tu supervisión.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Tú tienes las manos en el volante y ves la calle real.',
          'La herramienta sugiere, pero tu criterio manda.',
          'La opción A resume la lección.',
        ],
        feedbackCorrect: '¡Excelente! Criterio humano siempre al volante.',
        feedbackWrong:
          'El ejemplo muestra que tu observación en el mundo real siempre manda sobre la sugerencia de la IA.',
        xp: 10,
      },
      {
        id: 'ia-u2-l5-e8',
        type: 'multiple_choice',
        prompt: '¿Para cuál de estas tareas funciona mejor usar IA como primer borrador?',
        options: [
          {
            id: 'a',
            label: 'Ordenar tus ideas para un mensaje largo que luego revisarás y ajustarás',
            explanation: 'Correcto: ahorra tiempo de arranque mientras tú conservas el control final.',
          },
          {
            id: 'b',
            label: 'Firmar un contrato legal sin leer ninguna cláusula',
            explanation: 'Un contrato legal requiere lectura y asesoría real.',
          },
          {
            id: 'c',
            label: 'Aprobar pagos bancarios sin revisar los montos',
            explanation: 'Los pagos siempre deben verificarse con exactitud.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca el caso donde la IA ayuda a arrancar y tú revisas el resultado.',
          'Descarta firmar o pagar sin revisar.',
          'La primera opción es el uso ideal.',
        ],
        feedbackCorrect: '¡Listo! Ya tienes el criterio para el mini proyecto final.',
        feedbackWrong:
          'La IA brilla ordenando un primer borrador que luego tú revisas y ajustas con criterio.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U2): Audita 4 salidas reales de IA
  // =========================================================================
  {
    id: 'ia-u2-l6',
    courseId: 'ia-principiantes',
    unitId: 'ia-u2',
    order: 6,
    title: 'Mini proyecto: audita salidas de IA',
    subtitle: 'Pon a prueba todo lo aprendido evaluando 4 casos reales antes de aprobarlos.',
    gancho:
      'Tu equipo usó herramientas de IA para preparar 4 entregas hoy. Antes de publicarlas, tú harás la auditoría final.',
    paraQue:
      'Esto sirve para practicar juntos contexto, alucinaciones, temperatura, multimodalidad y verificación humana.',
    conceptAnalogy:
      'Auditar salidas de IA es como revisar un pedido antes de entregarlo. Verificas que no falte nada, que los precios cuadren y sea real.',
    dondeDejaDeParecerse:
      'Ojo: no necesitas ser programador para auditar bien. Basta aplicar las 4 preguntas clave que aprendiste en este curso.',
    analogiaAlternativa:
      'Eres el editor de un periódico: el asistente trae el borrador rápido, pero nada sale impreso sin tu visto bueno.',
    contextoLocal: 'Revisar 4 materiales hechos con IA para un negocio y una familia',
    ejemploComentado: {
      title: 'Checklist de auditoría en 3 pasos',
      language: 'pseudocode',
      lines: [
        {
          code: '1. ¿Es dato crítico o creativo? -> Nivel de riesgo',
          explanation: 'Salud, dinero y trámites exigen confirmación externa.',
        },
        {
          code: '2. ¿Tiene señales de alucinación o olvido de contexto?',
          explanation: 'Revisa teléfonos, fechas y si respetó tus reglas.',
        },
        {
          code: '3. ¿Aprobado, corregir o rechazar?',
          explanation: 'Tomas la decisión final con criterio humano.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Primero clasificas el riesgo de la salida antes de confiar.',
        output: 'Riesgo evaluado',
      },
      {
        lineIndex: 1,
        explanation: 'Buscas datos inventados o reglas olvidadas por contexto largo.',
        output: 'Revisión de exactitud hecha',
      },
      {
        lineIndex: 2,
        explanation: 'Decides si publicar, ajustar o descartar.',
        output: 'Auditoría completada',
      },
    ],
    erroresComunes: [
      'Aprobar una salida solo porque está bien redactada y suena profesional.',
      'Descartar toda la IA por un solo error en lugar de aprender a verificarla.',
    ],
    terminosGlosario: [
      {
        term: 'auditoría',
        simpleDefinition:
          'Revisión ordenada de un resultado para comprobar si cumple reglas de exactitud y seguridad.',
        example: 'Verificar precios y teléfonos de un folleto antes de imprimirlo',
      },
    ],
    resumen: {
      learnedPoints: [
        'Sabes distinguir cuándo usar reglas fijas y cuándo aprovechar la IA.',
        'Reconoces contexto, alucinaciones, temperatura y usos multimodales.',
        'Mantienes siempre la verificación humana como filtro final.',
      ],
      nextLessonTeaser:
        '¡Completaste IA para principiantes! Tu siguiente paso ideal es Prompts efectivos o Ética IA.',
    },
    estimatedMinutes: 5,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'ia-u2-l6-e1',
        type: 'multiple_choice',
        prompt: 'Caso 1: la IA redactó un folleto para tu bodega e incluyó un número de WhatsApp que nunca le diste. ¿Qué ocurrió?',
        options: [
          { id: 'a', label: 'Una alucinación: inventó un teléfono probable para completar el folleto', explanation: 'Correcto: debes reemplazarlo por tu número real antes de imprimir.' },
          { id: 'b', label: 'Adivinó tu número nuevo de la semana que viene', explanation: 'No puede adivinar números privados.' },
          { id: 'c', label: 'Aplicó una regla fija exacta', explanation: 'Inventar datos no es una regla fija.' },
        ],
        correctOptionId: 'a',
        hints: [
          'No le diste el dato y aun así escribió un número con aspecto real.',
          'Ese fenómeno tiene nombre propio en la Unidad 2.',
          'Es una alucinación.',
        ],
        feedbackCorrect: '¡Caso 1 auditado! Detectaste la alucinación antes de imprimir.',
        feedbackWrong:
          'Al no tener tu número, la IA alucinó un teléfono con formato creíble. Hay que corregirlo.',
        xp: 15,
      },
      {
        id: 'ia-u2-l6-e2',
        type: 'multiple_choice',
        prompt: 'Caso 2: tras 45 mensajes sobre varios temas, la IA olvidó que pediste el menú "sin azúcar". ¿Cómo lo solucionas rápido?',
        options: [
          {
            id: 'a',
            label: 'Abrir un chat nuevo indicando claramente "menú sin azúcar" desde el inicio',
            explanation: 'Correcto: despejas la ventana de contexto y fijas la regla clave.',
          },
          {
            id: 'b',
            label: 'Subir la temperatura al máximo',
            explanation: 'Subir la temperatura añade más desvío, no recupera contexto.',
          },
          {
            id: 'c',
            label: 'Escribir 45 mensajes más sobre deportes',
            explanation: 'Eso ensuciaría todavía más la mesa de trabajo.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'El problema fue que la ventana de contexto se llenó de otros temas.',
          'Recuerda cómo se despeja la mesa de trabajo.',
          'Abrir un chat nuevo con la regla clara al inicio.',
        ],
        feedbackCorrect: '¡Caso 2 auditado! Mesa limpia y regla visible desde el primer turno.',
        feedbackWrong:
          'Cuando el contexto se llena, la solución es abrir un chat nuevo con tu regla clave al principio.',
        xp: 15,
      },
      {
        id: 'ia-u2-l6-e3',
        type: 'multiple_choice',
        prompt: 'Caso 3: subiste una foto nítida de una boleta y la IA extrajo los montos, pero sumó mal el total final. ¿Qué herramienta debió sumar el total?',
        options: [
          {
            id: 'a',
            label: 'Una regla fija (calculadora o Excel) usando los montos revisados',
            explanation: 'Correcto: IA multimodal para leer la foto, regla fija para sumar exacto.',
          },
          {
            id: 'b',
            label: 'Un modelo de lenguaje con temperatura alta',
            explanation: 'Temperatura alta empeora todavía más las cuentas exactas.',
          },
          {
            id: 'c',
            label: 'Otra foto más oscura de la misma boleta',
            explanation: 'Oscurecer la foto solo empeora la lectura.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Combina la Unidad 1 (reglas fijas para sumar) con la Unidad 2 (multimodal).',
          'La suma exacta siempre va en calculadora o fórmula.',
          'La primera opción combina bien ambas herramientas.',
        ],
        feedbackCorrect: '¡Caso 3 auditado! Combinar IA para leer y fórmula fija para sumar es nivel experto.',
        feedbackWrong:
          'La IA sirve para extraer el texto de la foto, pero sumar dinero siempre corresponde a una regla fija.',
        xp: 15,
      },
      {
        id: 'ia-u2-l6-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Caso 4: revisa estas 4 decisiones de tu equipo y toca la única que debe rechazarse:',
        lines: [
          '1. Usar temperatura alta para proponer 8 nombres creativos de tienda.',
          '2. Confirmar horarios municipales en la web oficial tras consultar al chat.',
          '3. Subir la foto del DNI y tarjeta bancaria completa a un chat público.',
          '4. Revisar la ortografía y precios de un aviso antes de publicarlo.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Nunca subir documentos privados (DNI, tarjetas o claves) a chats públicos.',
        hints: [
          'Busca una acción que expone datos privados sensibles.',
          'Revisa la línea 3.',
          'Subir DNI y tarjeta bancaria completa es inseguro.',
        ],
        feedbackCorrect: '¡Caso 4 auditado! Protegiste la privacidad del equipo a tiempo.',
        feedbackWrong:
          'La línea 3 debe rechazarse: nunca se suben DNI ni tarjetas bancarias a chats públicos.',
        xp: 15,
      },
      {
        id: 'ia-u2-l6-e5',
        type: 'match_pairs',
        prompt: 'Une cada síntoma encontrado en la auditoría con su causa exacta:',
        pairs: [
          { id: 'p1', left: 'Inventó una fecha de ley', right: 'Alucinación' },
          { id: 'p2', left: 'Olvidó una regla del inicio', right: 'Ventana de contexto llena' },
          { id: 'p3', left: 'Cambió datos al resumir', right: 'Temperatura demasiado alta' },
          { id: 'p4', left: 'Leyó mal un número en foto', right: 'Imagen borrosa en entrada' },
        ],
        hints: [
          'Inventar = alucinación; olvidar = contexto; alterar al resumir = temperatura alta.',
          'Foto borrosa provoca mala lectura multimodal.',
          'Relaciona cada síntoma con su causa directa.',
        ],
        feedbackCorrect: '¡Impresionante! Tienes un diagnóstico claro para los 4 fallos principales de IA.',
        feedbackWrong:
          'Revisa: inventar es alucinación, olvidar es contexto, alterar resumen es temperatura y foto borrosa es entrada.',
        xp: 15,
      },
      {
        id: 'ia-u2-l6-e6',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la regla final de tu guía de auditoría:',
        codeTemplate: 'La IA actúa como ___ rápido, pero la ___ final siempre es humana.',
        options: ['copiloto', 'decisión', 'contraseña'],
        answer: ['copiloto', 'decisión'],
        hints: [
          'Recuerda la analogía del auto y el GPS.',
          'Quien tiene el volante toma la decisión final.',
          'Primero copiloto, luego decisión.',
        ],
        feedbackCorrect: '¡Perfecto! Esa frase vale oro en cualquier trabajo.',
        feedbackWrong:
          'La IA es un copiloto rápido, pero la decisión final siempre es humana.',
        xp: 15,
      },
      {
        id: 'ia-u2-l6-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los 3 pasos completos de tu auditoría antes de enviar un resultado con IA:',
        items: [
          '3. Aprobar y asumir responsabilidad al enviarlo',
          '1. Verificar si contiene datos críticos (dinero, salud, leyes)',
          '2. Comprobar cifras, contexto y ausencia de alucinaciones',
        ],
        correctOrder: [
          '1. Verificar si contiene datos críticos (dinero, salud, leyes)',
          '2. Comprobar cifras, contexto y ausencia de alucinaciones',
          '3. Aprobar y asumir responsabilidad al enviarlo',
        ],
        hints: [
          'Primero evalúas el riesgo del tema.',
          'Luego compruebas los datos exactos.',
          'Al final apruebas con tu firma.',
        ],
        feedbackCorrect: '¡Muy bien! Riesgo -> Comprobación -> Aprobación.',
        feedbackWrong:
          'El orden es: evaluar si hay datos críticos, comprobar cifras/alucinaciones y luego aprobar.',
        xp: 15,
      },
      {
        id: 'ia-u2-l6-e8',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Último reto: recibes un borrador bien escrito con 2 precios correctos y 1 horario inventado. ¿Qué dictamen das?',
        code: 'Auditoría:\n- Redacción: clara\n- Precios: correctos\n- Horario: inventado',
        options: [
          'Corregir el horario con el dato real y luego aprobar',
          'Publicarlo así porque solo es un detalle menor',
          'Desinstalar internet para siempre',
        ],
        correctOutput: 'Corregir el horario con el dato real y luego aprobar',
        hints: [
          'Un horario inventado hará que clientes vayan cuando estás cerrado.',
          'No hace falta tirar todo el borrador: corrige el dato falso.',
          'Corregir el horario y luego aprobar.',
        ],
        feedbackCorrect: '¡Curso completado! Ya dominas la inteligencia artificial con criterio práctico y real.',
        feedbackWrong:
          'La decisión correcta de auditoría es corregir el horario inventado con tu dato real y luego aprobar.',
        xp: 15,
      },
    ],
  },
];
