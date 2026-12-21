import type { Lesson } from '@/features/exercises/schema';

export const PROMPTS_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Por qué un pedido vago da una respuesta vaga
  // =========================================================================
  {
    id: 'prm-u1-l1',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u1',
    order: 1,
    title: 'Del pedido vago al pedido claro',
    subtitle: 'Comprende por qué dar instrucciones precisas cambia por completo la calidad de la respuesta.',
    gancho:
      'Le dices a un ayudante: "Prepara algo para comer". Puede traer sopa fría cuando tú querías un sándwich caliente.',
    paraQue:
      'Esto sirve para escribir instrucciones claras (prompts) que entreguen justo lo que necesitas al primer intento.',
    conceptAnalogy:
      'Un prompt es como hacer un pedido en una cafetería. Si solo dices "café", adivinan. Si dices "café pasado sin azúcar en vaso chico", aciertan.',
    dondeDejaDeParecerse:
      'Ojo: un mesero humano suele hacerte preguntas si algo no queda claro. Un chat de IA casi siempre adivina y completa los huecos por su cuenta.',
    analogiaAlternativa:
      'Es como pedir una foto por WhatsApp. "Manda la foto" confunde; "Manda la foto del recibo de mayo" es exacto.',
    contextoLocal: 'Pedir un desayuno exacto en una juguería del mercado',
    ejemploComentado: {
      title: 'Pedido vago vs pedido claro',
      language: 'pseudocode',
      lines: [
        {
          code: 'Vago:  "Escribe un aviso para mi tienda."',
          explanation: 'No dice qué vendes, ni el precio, ni para quién es.',
        },
        {
          code: 'Claro: "Redacta un aviso de 30 palabras para mi panadería."',
          explanation: 'Indica tarea exacta, extensión máxima y tipo de negocio.',
        },
        {
          code: 'Claro: "Anuncia pan francés a S/ 0.40 desde las 7 a. m."',
          explanation: 'Incluye los datos reales para evitar inventos.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Con el pedido vago, el asistente inventa un negocio y precios genéricos.',
        output: 'Resultado genérico y poco útil',
      },
      {
        lineIndex: 1,
        explanation: 'Al fijar longitud y tipo de negocio, acotas el resultado.',
        output: 'Extensión controlada: 30 palabras',
      },
      {
        lineIndex: 2,
        explanation: 'Al incluir tus precios y horario reales, el borrador sale listo.',
        output: 'Aviso exacto y usable',
      },
    ],
    erroresComunes: [
      'Escribir dos palabras sueltas y esperar que el asistente adivine tu negocio y tus precios.',
      'Culpar a la herramienta cuando faltaba decir qué necesitabas exactamente.',
    ],
    terminosGlosario: [
      {
        term: 'prompt',
        simpleDefinition:
          'Instrucción o pedido que escribes a un asistente de IA para indicarle qué tarea realizar.',
        example: '"Resume este texto en 3 puntos cortos para un principiante."',
      },
    ],
    resumen: {
      learnedPoints: [
        'Un prompt es la instrucción que guía al asistente de IA.',
        'Cuando faltan datos, el asistente rellena los huecos adivinando.',
        'Agregar detalles concretos evita respuestas genéricas y ahorra tiempo.',
      ],
      nextLessonTeaser:
        'En la próxima lección aprenderás los dos primeros bloques: objetivo claro y contexto real.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'prm-u1-l1-e1',
        type: 'multiple_choice',
        prompt: '¿Qué es un "prompt" al trabajar con un asistente de IA?',
        options: [
          { id: 'a', label: 'La instrucción o pedido escrito que le das para guiar su respuesta', explanation: 'Correcto: es el pedido que orienta todo el resultado.' },
          { id: 'b', label: 'El cable de corriente de tu computadora', explanation: 'No es hardware físico.' },
          { id: 'c', label: 'Una contraseña bancaria secreta', explanation: 'Un prompt es una instrucción, nunca una clave.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del pedido en la cafetería.',
          'Es el texto con el que le pides una tarea al asistente.',
          'La primera opción lo define exactamente.',
        ],
        feedbackCorrect: '¡Exacto! Un buen prompt empieza por saber qué quieres pedir.',
        feedbackWrong:
          'Un prompt es la instrucción o pedido que le escribes al asistente de IA.',
        xp: 10,
      },
      {
        id: 'prm-u1-l1-e2',
        type: 'multiple_choice',
        prompt: '¿Cuál de estos prompts incluye datos concretos (negocio, precio y extensión)?',
        options: [
          {
            id: 'a',
            label: '"Escribe un aviso de 25 palabras para mi bodega: leche a S/ 5.50."',
            explanation: 'Correcto: indica negocio, precio real y límite de palabras.',
          },
          { id: 'b', label: '"Haz un aviso."', explanation: 'No indica negocio, producto ni extensión.' },
          { id: 'c', label: '"Algo para vender."', explanation: 'Es completamente vago y obliga a adivinar.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca la opción que menciona negocio, precio y cantidad de palabras.',
          'Descarta las frases de dos o tres palabras.',
          'La opción A cumple los tres criterios.',
        ],
        feedbackCorrect: '¡Muy bien! Negocio, precio y extensión evitan respuestas genéricas.',
        feedbackWrong:
          'Solo la opción A incluye los tres criterios objetivos: negocio, precio y límite de 25 palabras.',
        xp: 10,
      },
      {
        id: 'prm-u1-l1-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa qué sucede cuando dejas huecos en tu pedido a un asistente de IA:',
        codeTemplate: 'Si tu ___ es vago, el asistente ___ los datos que faltan.',
        options: ['prompt', 'adivina', 'borra'],
        answer: ['prompt', 'adivina'],
        hints: [
          'La instrucción escrita se llama prompt.',
          'Recuerda el recuadro "Ojo": en vez de preguntar, suele completar adivinando.',
          'Primero prompt, luego adivina.',
        ],
        feedbackCorrect: '¡Exacto! Por eso conviene incluir tus datos reales.',
        feedbackWrong:
          'Si el prompt es vago, el asistente adivina los datos faltantes en vez de preguntarte.',
        xp: 10,
      },
      {
        id: 'prm-u1-l1-e4',
        type: 'match_pairs',
        prompt: 'Une cada pedido vago con el dato clave que le falta:',
        pairs: [
          { id: 'p1', left: '"Escribe un aviso de oferta"', right: 'Falta producto y precio real' },
          { id: 'p2', left: '"Explica qué es un banco"', right: 'Falta indicar para qué edad o nivel' },
          { id: 'p3', left: '"Resume esta carta"', right: 'Falta extensión o número de puntos' },
        ],
        hints: [
          'Un aviso de oferta necesita producto y precio.',
          'Un resumen necesita saber qué tan corto lo quieres.',
          'Aviso = producto/precio, Explicar = nivel, Resumen = extensión.',
        ],
        feedbackCorrect: '¡Clarísimo! Detectar qué falta es el primer paso para escribir bien.',
        feedbackWrong:
          'Revisa: al aviso le falta producto/precio, a la explicación el nivel y al resumen la extensión.',
        xp: 15,
      },
      {
        id: 'prm-u1-l1-e5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que contiene un prompt demasiado vago sin ningún dato concreto:',
        lines: [
          '1. "Resume este recibo en 3 viñetas cortas."',
          '2. "Escribe algo bueno."',
          '3. "Propón 4 nombres cortos para una juguería familiar."',
          '4. "Corrige la ortografía de este correo sin cambiar el tono."',
        ],
        bugLineIndex: 1,
        fixedLine: '2. "Redacta un saludo de bienvenida de 20 palabras para clientes nuevos."',
        hints: [
          'Busca una frase que no indica tarea, tema ni extensión.',
          'Mira la línea 2.',
          '"Escribe algo bueno" no especifica absolutamente nada.',
        ],
        feedbackCorrect: '¡Bien visto! "Algo bueno" deja todo al azar.',
        feedbackWrong:
          'La línea 2 ("Escribe algo bueno") carece de tema, objetivo y formato.',
        xp: 15,
      },
      {
        id: 'prm-u1-l1-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Escribes solo: "Hazme un menú semanal" sin decir presupuesto ni alergias. ¿Qué devolverá el asistente?',
        code: 'Prompt: "Hazme un menú semanal"',
        options: [
          'Un menú genérico que puede incluir ingredientes caros o que no consumes',
          'Un menú exacto adaptado a tu refrigeradora sin decírselo',
          'Error: imposible responder sin foto',
        ],
        correctOutput: 'Un menú genérico que puede incluir ingredientes caros o que no consumes',
        hints: [
          'El asistente no conoce tu presupuesto ni tus gustos si no los escribes.',
          'Rellenará los huecos con opciones comunes genéricas.',
          'La primera opción describe el resultado real.',
        ],
        feedbackCorrect: '¡Exacto! Agregar presupuesto y gustos transforma el menú.',
        feedbackWrong:
          'Sin presupuesto ni preferencias, el asistente genera un menú genérico adivinando ingredientes.',
        xp: 10,
      },
      {
        id: 'prm-u1-l1-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para mejorar un pedido vago antes de enviarlo:',
        items: [
          '3. Enviar el pedido completo y revisar el borrador',
          '1. Definir exactamente qué quieres lograr',
          '2. Agregar tus datos reales (precios, público o extensión)',
        ],
        correctOrder: [
          '1. Definir exactamente qué quieres lograr',
          '2. Agregar tus datos reales (precios, público o extensión)',
          '3. Enviar el pedido completo y revisar el borrador',
        ],
        hints: [
          'Primero aclaras tu objetivo.',
          'Luego sumas los datos concretos.',
          'Al final envías y revisas.',
        ],
        feedbackCorrect: '¡Perfecto! Objetivo -> Datos reales -> Enviar y revisar.',
        feedbackWrong:
          'El orden es: definir objetivo, agregar datos reales y luego enviar para revisar.',
        xp: 15,
      },
      {
        id: 'prm-u1-l1-e8',
        type: 'multiple_choice',
        prompt: '¿En qué se diferencia un chat de IA de un mesero humano cuando haces un pedido incompleto?',
        options: [
          {
            id: 'a',
            label: 'El chat suele adivinar y llenar los huecos solo en vez de preguntarte primero',
            explanation: 'Correcto: por eso conviene darle detalles desde el inicio.',
          },
          {
            id: 'b',
            label: 'El chat siempre te llama por teléfono para confirmar',
            explanation: 'Un chat de texto no realiza llamadas.',
          },
          {
            id: 'c',
            label: 'El chat lee tu mente y siempre acierta sin detalles',
            explanation: 'Solo trabaja con el texto que tú le escribes.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Un humano pregunta; el chat suele adivinar.',
          'La opción A explica esa diferencia.',
        ],
        feedbackCorrect: '¡Dominado! Primera lección completa.',
        feedbackWrong:
          'A diferencia de un mesero que pregunta, el chat suele adivinar los datos que faltan.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2: Bloque 1 y 2 (Objetivo claro y Contexto real)
  // =========================================================================
  {
    id: 'prm-u1-l2',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u1',
    order: 2,
    title: 'Bloques 1 y 2: objetivo y contexto',
    subtitle: 'Domina las dos primeras piezas de todo pedido sólido: qué quieres y para quién es.',
    gancho:
      'Explicar qué es una hipoteca a un niño de 10 años no es igual que explicarlo a un contador.',
    paraQue:
      'Esto sirve para que el asistente adapte su vocabulario y enfoque exactamente a tu situación.',
    conceptAnalogy:
      'Objetivo y contexto son como pedir una receta. El objetivo es "arroz con pollo". El contexto es "para 4 personas, sin ají".',
    dondeDejaDeParecerse:
      'Ojo: dar contexto no significa contar tu vida entera ni pegar datos privados. Bastan 1 o 2 frases con lo relevante para esa tarea.',
    analogiaAlternativa:
      'Objetivo = verbo de acción (resume, redacta, compara). Contexto = quién lo leerá y en qué situación se usará.',
    contextoLocal: 'Pedir un comunicado para el grupo de WhatsApp de vecinos del edificio',
    ejemploComentado: {
      title: 'Objetivo + contexto en dos líneas',
      language: 'pseudocode',
      lines: [
        {
          code: 'Objetivo: "Redacta un aviso sobre el corte de agua del martes."',
          explanation: 'Empieza con un verbo de acción claro: Redacta.',
        },
        {
          code: 'Contexto: "Es para el WhatsApp de vecinos de un edificio familiar."',
          explanation: 'Define el canal (WhatsApp) y el público (vecinos), ajustando el tono.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'El verbo "Redacta" fija exactamente qué acción debe hacer el asistente.',
        output: 'Objetivo definido',
      },
      {
        lineIndex: 1,
        explanation: 'El contexto ajusta el tono a cercano y claro para WhatsApp.',
        output: 'Tono adaptado a vecinos',
      },
    ],
    erroresComunes: [
      'Omitir a quién va dirigido el texto: el resultado puede salir demasiado técnico o demasiado informal.',
      'Incluir datos privados innecesarios (DNI, dirección exacta) al dar contexto.',
    ],
    terminosGlosario: [
      {
        term: 'contexto',
        simpleDefinition:
          'Información breve sobre el público, situación o propósito que ayuda al asistente a adaptar su respuesta.',
        example: '"Es para el WhatsApp de padres de familia del colegio."',
      },
    ],
    resumen: {
      learnedPoints: [
        'El objetivo siempre empieza con un verbo claro: redacta, resume, compara, corrige.',
        'El contexto indica quién leerá el resultado y dónde se usará.',
        'Un buen contexto es breve y nunca incluye datos personales sensibles.',
      ],
      nextLessonTeaser:
        'En la próxima lección sumarás los bloques 3 y 4: formato de salida y límites.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'prm-u1-l2-e1',
        type: 'match_pairs',
        prompt: 'Une cada parte del prompt con su bloque:',
        pairs: [
          { id: 'p1', left: '"Resume este comunicado"', right: 'Objetivo (acción)' },
          { id: 'p2', left: '"Para el WhatsApp de adultos mayores"', right: 'Contexto (público y canal)' },
          { id: 'p3', left: '"Compara estas dos tarifas de luz"', right: 'Objetivo (acción)' },
        ],
        hints: [
          'Verbos de acción (Resume, Compara) = Objetivo.',
          'Público y canal = Contexto.',
          'Resume y Compara son objetivo; WhatsApp de adultos mayores es contexto.',
        ],
        feedbackCorrect: '¡Exacto! Objetivo es la acción; contexto es el escenario.',
        feedbackWrong:
          'Los verbos de acción (Resume, Compara) son el objetivo; el público y canal son el contexto.',
        xp: 15,
      },
      {
        id: 'prm-u1-l2-e2',
        type: 'multiple_choice',
        prompt: 'Lee este prompt: "Explica qué es un presupuesto mensual." ¿Qué bloque falta?',
        options: [
          { id: 'a', label: 'Falta el contexto (para quién es o en qué situación se usará)', explanation: 'Correcto: tiene objetivo ("Explica"), pero no dice a qué público va dirigido.' },
          { id: 'b', label: 'Falta el verbo de acción', explanation: '"Explica" ya es un verbo de acción claro.' },
          { id: 'c', label: 'No falta nada, ya incluye público y canal', explanation: 'No menciona quién lo leerá.' },
        ],
        correctOptionId: 'a',
        hints: [
          '"Explica" ya define el objetivo.',
          '¿Dice si es para un estudiante, una familia o una empresa?',
          'Falta el contexto.',
        ],
        feedbackCorrect: '¡Muy bien! Identificaste el bloque faltante con precisión.',
        feedbackWrong:
          'El objetivo ("Explica") sí está; falta el contexto (para quién es esa explicación).',
        xp: 10,
      },
      {
        id: 'prm-u1-l2-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa los dos bloques en este pedido para una reunión vecinal:',
        codeTemplate: 'Objetivo: ___ una invitación corta. Contexto: es para los ___ del edificio.',
        options: ['Redacta', 'vecinos', 'contraseña'],
        answer: ['Redacta', 'vecinos'],
        hints: [
          'El objetivo empieza por un verbo de acción.',
          'El contexto define el público lector.',
          'Primero Redacta, luego vecinos.',
        ],
        feedbackCorrect: '¡Perfecto! Verbo de acción + público concreto.',
        feedbackWrong:
          'El objetivo lleva el verbo Redacta y el contexto especifica el público: vecinos.',
        xp: 10,
      },
      {
        id: 'prm-u1-l2-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que incluye un dato privado innecesario dentro del contexto:',
        lines: [
          '1. Objetivo: Redacta un reclamo educado por cobro doble.',
          '2. Contexto: Soy cliente de internet residencial hace 3 años.',
          '3. Contexto extra: Mi DNI es 44556677 y mi clave de banco es sol2026.',
          '4. Tono: Formal, claro y directo.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Contexto extra: El cobro doble ocurrió en la factura del mes pasado.',
        hints: [
          'Recuerda el recuadro "Ojo": el contexto nunca debe incluir datos privados sensibles.',
          'Mira la línea 3.',
          'DNI y clave bancaria nunca se pegan en un prompt.',
        ],
        feedbackCorrect: '¡Gran reflejo de seguridad! Contexto útil, jamás datos secretos.',
        feedbackWrong:
          'La línea 3 expone DNI y clave bancaria sin ninguna necesidad para redactar el reclamo.',
        xp: 15,
      },
      {
        id: 'prm-u1-l2-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Cambias el contexto de "para un médico" a "para un paciente sin conocimientos médicos". ¿Cómo cambia la respuesta?',
        code: 'Objetivo: Explica qué es la presión arterial\nContexto: paciente sin base médica',
        options: [
          'Usa palabras cotidianas y evita términos médicos difíciles',
          'Usa más latín y fórmulas complejas',
          'Entrega exactamente el mismo texto técnico',
        ],
        correctOutput: 'Usa palabras cotidianas y evita términos médicos difíciles',
        hints: [
          'El contexto moldea el nivel de vocabulario.',
          'Sin base médica = lenguaje sencillo y claro.',
          'La primera opción describe el cambio.',
        ],
        feedbackCorrect: '¡Exacto! Dos palabras de contexto cambian toda la claridad.',
        feedbackWrong:
          'Al indicar que es para un paciente sin base médica, el asistente simplifica el vocabulario.',
        xp: 10,
      },
      {
        id: 'prm-u1-l2-e6',
        type: 'multiple_choice',
        prompt: '¿Cuál de estos prompts tiene TANTO objetivo claro COMO contexto definido?',
        options: [
          {
            id: 'a',
            label: '"Corrige la ortografía de este mensaje para enviarlo al grupo de padres del colegio."',
            explanation: 'Correcto: objetivo ("Corrige la ortografía") + contexto ("grupo de padres del colegio").',
          },
          { id: 'b', label: '"Grupo de padres del colegio."', explanation: 'Tiene contexto, pero falta el objetivo (qué hacer).' },
          { id: 'c', label: '"Corrige esto."', explanation: 'Tiene objetivo vago, pero cero contexto.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Verifica que estén los dos bloques: verbo de acción + público/canal.',
          'Descarta las opciones a las que les falta uno de los dos.',
          'La opción A tiene ambos.',
        ],
        feedbackCorrect: '¡Muy bien! Objetivo + contexto completos.',
        feedbackWrong:
          'Solo la opción A reúne verbo de acción claro y público/canal concreto.',
        xp: 10,
      },
      {
        id: 'prm-u1-l2-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena las piezas de un pedido claro para comparar planes de celular:',
        items: [
          '3. Contexto: uso principalmente WhatsApp y llamadas locales',
          '1. Objetivo: Compara estos dos planes de celular',
          '2. Datos: Plan A S/ 30 (5 GB) y Plan B S/ 45 (15 GB)',
        ],
        correctOrder: [
          '1. Objetivo: Compara estos dos planes de celular',
          '2. Datos: Plan A S/ 30 (5 GB) y Plan B S/ 45 (15 GB)',
          '3. Contexto: uso principalmente WhatsApp y llamadas locales',
        ],
        hints: [
          'Empieza por el verbo de acción (Objetivo).',
          'Luego entrega los datos a comparar.',
          'Al final agrega tu contexto de uso.',
        ],
        feedbackCorrect: '¡Excelente estructura! Clara, ordenada y directa.',
        feedbackWrong:
          'El orden natural es: Objetivo, Datos a comparar y Contexto de uso.',
        xp: 15,
      },
      {
        id: 'prm-u1-l2-e8',
        type: 'multiple_choice',
        prompt: '¿Cuál de estos verbos define un objetivo concreto y verificable?',
        options: [
          { id: 'a', label: '"Resume en 3 puntos"', explanation: 'Correcto: puedes verificar exactamente si devolvió 3 puntos.' },
          { id: 'b', label: '"Piensa algo"', explanation: 'No define una acción concreta ni verificable.' },
          { id: 'c', label: '"Haz magia"', explanation: 'No indica qué tarea realizar.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca la acción que puedes comprobar objetivamente al leer la salida.',
          '3 puntos se pueden contar.',
          'La primera opción es concreta y verificable.',
        ],
        feedbackCorrect: '¡Listo! Ya dominas los bloques 1 y 2.',
        feedbackWrong:
          '"Resume en 3 puntos" es concreto y verificable; las otras dos frases no indican acción clara.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3: Bloque 3 y 4 (Formato de salida y Límites)
  // =========================================================================
  {
    id: 'prm-u1-l3',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u1',
    order: 3,
    title: 'Bloques 3 y 4: formato y límites',
    subtitle: 'Controla cómo se presenta la respuesta y qué cosas NO debe incluir.',
    gancho:
      'Pides ideas para un evento y te responde un muro de 600 palabras cuando solo querías 5 viñetas cortas.',
    paraQue:
      'Esto sirve para recibir respuestas ordenadas, breves y listas para usar sin tener que recortarlas.',
    conceptAnalogy:
      'El formato es el plato donde te sirven la comida (tabla, viñetas, párrafo). Los límites son las reglas de la cocina ("máximo 50 palabras, sin tecnicismos").',
    dondeDejaDeParecerse:
      'Ojo: los asistentes no siempre cuentan palabras con exactitud matemática. Pedir "máximo 40 palabras" te dará un texto corto cercano a 40.',
    analogiaAlternativa:
      'Es como pedir una cotización: "Envíamela en tabla con 3 columnas (formato) y sin productos mayores a S/ 50 (límite)".',
    contextoLocal: 'Pedir una tabla corta de compras semanales sin pasarse del presupuesto',
    ejemploComentado: {
      title: 'Sumar formato y límites al pedido',
      language: 'pseudocode',
      lines: [
        {
          code: 'Formato: "Entrega el resultado en una tabla de 3 columnas."',
          explanation: 'Evita muros largos de texto y ordena la información.',
        },
        {
          code: 'Límites: "Máximo 5 filas, sin jerga técnica y no inventes precios."',
          explanation: 'Marca fronteras claras de tamaño, vocabulario y rigor.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Al fijar el formato en tabla, puedes leer todo de un vistazo.',
        output: 'Estructura: tabla 3 columnas',
      },
      {
        lineIndex: 1,
        explanation: 'Al agregar límites, evitas textos eternos y datos inventados.',
        output: 'Respuesta corta y controlada',
      },
    ],
    erroresComunes: [
      'No pedir formato y recibir un texto larguísimo difícil de leer en el celular.',
      'Olvidar decir "si falta un dato, pregúntame en vez de inventarlo".',
    ],
    terminosGlosario: [
      {
        term: 'formato de salida',
        simpleDefinition:
          'Forma visual en que pides la respuesta: viñetas, pasos numerados, tabla o párrafo corto.',
        example: '"Responde en 4 viñetas de una sola línea cada una."',
      },
    ],
    resumen: {
      learnedPoints: [
        'El formato define la presentación: tabla, viñetas, pasos o párrafo corto.',
        'Los límites fijan extensión, vocabulario y la regla de no inventar datos.',
        'Juntando objetivo, contexto, formato y límites obtienes los 4 bloques completos.',
      ],
      nextLessonTeaser:
        'En la próxima lección aprenderás a mostrar 1 o 2 ejemplos para que el asistente copie tu estilo.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'prm-u1-l3-e1',
        type: 'match_pairs',
        prompt: 'Une cada frase del prompt con su bloque exacto (los 4 bloques):',
        pairs: [
          { id: 'p1', left: '"Redacta un aviso de corte de luz"', right: 'Objetivo' },
          { id: 'p2', left: '"Para vecinos de un condominio"', right: 'Contexto' },
          { id: 'p3', left: '"En 3 viñetas cortas"', right: 'Formato' },
          { id: 'p4', left: '"Sin palabras técnicas y máximo 50 palabras"', right: 'Límites' },
        ],
        hints: [
          '3 viñetas = cómo se presenta (Formato).',
          'Sin técnicas y máximo 50 palabras = fronteras (Límites).',
          'Relaciona cada frase con su bloque.',
        ],
        feedbackCorrect: '¡Impecable! Dominas los 4 bloques fundamentales.',
        feedbackWrong:
          'Aviso = Objetivo, Vecinos = Contexto, 3 viñetas = Formato, Sin técnicas/50 palabras = Límites.',
        xp: 15,
      },
      {
        id: 'prm-u1-l3-e2',
        type: 'multiple_choice',
        prompt: 'Lee este prompt: "Redacta un mensaje para clientes de mi bodega anunciando horario nuevo: 7 a. m. a 9 p. m." ¿Qué bloque falta para evitar un texto de 400 palabras?',
        options: [
          { id: 'a', label: 'Faltan formato y límites de extensión (ej. máximo 40 palabras)', explanation: 'Correcto: sin límite ni formato puede extenderse demasiado.' },
          { id: 'b', label: 'Falta el horario nuevo', explanation: 'El horario ya está indicado (7 a. m. a 9 p. m.).' },
          { id: 'c', label: 'Falta el tipo de negocio', explanation: 'Ya dice que es una bodega.' },
        ],
        correctOptionId: 'a',
        hints: [
          'El objetivo, el negocio y el horario ya están escritos.',
          '¿Dice qué tan largo debe ser o si va en párrafo/viñetas?',
          'Faltan formato y límites de extensión.',
        ],
        feedbackCorrect: '¡Exacto! Fijar extensión evita muros de texto.',
        feedbackWrong:
          'El horario y el negocio ya están; faltan el formato y un límite de extensión.',
        xp: 10,
      },
      {
        id: 'prm-u1-l3-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el límite clave para reducir alucinaciones en tus prompts:',
        codeTemplate: 'Límite: si te falta algún dato real, ___ en vez de ___.',
        options: ['pregúntame', 'inventarlo', 'borrarlo'],
        answer: ['pregúntame', 'inventarlo'],
        hints: [
          'Quieres que el asistente actúe como un buen mesero.',
          'Evita que rellene huecos con datos falsos.',
          'Primero pregúntame, luego inventarlo.',
        ],
        feedbackCorrect: '¡Truco de oro! Esa sola línea evita muchísimos datos falsos.',
        feedbackWrong:
          'El límite correcto es pedirle: "si falta algún dato real, pregúntame en vez de inventarlo".',
        xp: 10,
      },
      {
        id: 'prm-u1-l3-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que contradice los límites pedidos en este prompt:',
        lines: [
          '1. Objetivo: Explica qué es un código 404.',
          '2. Contexto: Para un adulto principiante.',
          '3. Formato: En un párrafo de máximo 40 palabras.',
          '4. Límite extra: Incluye 5 páginas de historia técnica avanzada.',
        ],
        bugLineIndex: 3,
        fixedLine: '4. Límite extra: Sin jerga técnica y con un ejemplo cotidiano.',
        hints: [
          'Compara la línea 3 (máximo 40 palabras) con la línea 4.',
          '5 páginas de historia técnica contradice el público y el límite.',
          'El error está en la línea 4.',
        ],
        feedbackCorrect: '¡Atrapado! Nunca pongas límites contradictorios en el mismo prompt.',
        feedbackWrong:
          'La línea 4 pide 5 páginas técnicas, lo cual contradice el público principiante y el límite de 40 palabras.',
        xp: 15,
      },
      {
        id: 'prm-u1-l3-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Pides: "Organiza estos 4 gastos en una tabla con columnas: Concepto y Monto (S/)." ¿Qué formato recibirás?',
        code: 'Formato pedido: tabla con columnas Concepto | Monto (S/)',
        options: [
          'Una tabla ordenada de 2 columnas lista para leer rápido',
          'Un poema largo de diez estrofas',
          'Un archivo de audio grabado',
        ],
        correctOutput: 'Una tabla ordenada de 2 columnas lista para leer rápido',
        hints: [
          'Especificaste exactamente tabla y el nombre de las 2 columnas.',
          'El asistente sigue ese formato visual.',
          'La primera opción describe el resultado.',
        ],
        feedbackCorrect: '¡Exacto! Pedir columnas exactas ordena cualquier información.',
        feedbackWrong:
          'Al especificar tabla y las dos columnas, recibes una tabla ordenada de 2 columnas.',
        xp: 10,
      },
      {
        id: 'prm-u1-l3-e6',
        type: 'multiple_choice',
        prompt: '¿Qué cuidado debes recordar al pedir "exactamente 35 palabras" a un chat de IA?',
        options: [
          {
            id: 'a',
            label: 'Te dará un texto corto cercano a 35 palabras, pero puede variar en algunas palabras',
            explanation: 'Correcto: conviene revisar si necesitas un conteo exacto.',
          },
          {
            id: 'b',
            label: 'Nunca falla ni por una sola letra',
            explanation: 'Los modelos de texto no cuentan palabras como una calculadora exacta.',
          },
          {
            id: 'c',
            label: 'Siempre responde con 35 números en vez de palabras',
            explanation: 'Entrega palabras, solo con un pequeño margen de variación.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Sirve muy bien para controlar el largo aproximado.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Muy bien! Por eso solemos pedir "máximo 40 palabras" o "3 líneas".',
        feedbackWrong:
          'El asistente entregará un texto corto cercano al límite, aunque no cuente palabras con exactitud matemática.',
        xp: 10,
      },
      {
        id: 'prm-u1-l3-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los 4 bloques de un prompt completo de arriba hacia abajo:',
        items: [
          '4. Límites: máximo 40 palabras, sin inventar precios',
          '2. Contexto: clientes del barrio por WhatsApp',
          '1. Objetivo: Redacta un aviso de fruta fresca',
          '3. Formato: 3 viñetas cortas',
        ],
        correctOrder: [
          '1. Objetivo: Redacta un aviso de fruta fresca',
          '2. Contexto: clientes del barrio por WhatsApp',
          '3. Formato: 3 viñetas cortas',
          '4. Límites: máximo 40 palabras, sin inventar precios',
        ],
        hints: [
          'Recuerda el orden de los 4 bloques: Objetivo -> Contexto -> Formato -> Límites.',
          'Empieza por el 1 y termina en el 4.',
          '1, 2, 3, 4 en secuencia.',
        ],
        feedbackCorrect: '¡Perfecto! Esa estructura de 4 bloques funciona en cualquier tema.',
        feedbackWrong:
          'El orden estándar es: Objetivo, Contexto, Formato y Límites.',
        xp: 15,
      },
      {
        id: 'prm-u1-l3-e8',
        type: 'multiple_choice',
        prompt: '¿Cuál de estos pedidos incluye los 4 bloques completos (objetivo, contexto, formato y límites)?',
        options: [
          {
            id: 'a',
            label: '"Resume esta nota para vecinos (contexto) en 3 viñetas (formato) de máximo 12 palabras cada una (límite)."',
            explanation: 'Correcto: contiene acción, público, formato y límite.',
          },
          { id: 'b', label: '"Resume esta nota para vecinos."', explanation: 'Faltan formato y límites.' },
          { id: 'c', label: '"Dame 3 viñetas."', explanation: 'Faltan objetivo concreto y contexto.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Cuenta los 4 bloques en cada opción.',
          'Solo una tiene acción, público, formato y límite.',
          'La opción A está completa.',
        ],
        feedbackCorrect: '¡Excelente! Ya armas prompts de 4 bloques sin esfuerzo.',
        feedbackWrong:
          'Solo la opción A incluye objetivo (Resume), contexto (vecinos), formato (3 viñetas) y límite (máximo 12 palabras).',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4: Mostrar ejemplos concretos (few-shot)
  // =========================================================================
  {
    id: 'prm-u1-l4',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u1',
    order: 4,
    title: 'Mostrar el ejemplo antes de pedir',
    subtitle: 'Usa 1 o 2 ejemplos concretos para que el asistente imite tu formato exacto.',
    gancho:
      'Explicarle con palabras a alguien cómo doblar una caja toma cinco minutos. Mostrárselo una vez toma diez segundos.',
    paraQue:
      'Esto sirve para lograr respuestas con un estilo y formato idénticos al tuyo sin escribir reglas eternas.',
    conceptAnalogy:
      'Dar ejemplos (few-shot) es llevar una foto al peluquero. En vez de describir el corte, muestras el resultado exacto.',
    dondeDejaDeParecerse:
      'Ojo: si tus ejemplos traen errores o desorden, el asistente los copiará. Revisa cada muestra antes.',
    analogiaAlternativa:
      'Es como dar un examen resuelto de muestra antes de pedir que resuelvan el siguiente ejercicio igual.',
    contextoLocal: 'Ordenar mensajes de pedidos de WhatsApp en el mismo formato de ficha',
    ejemploComentado: {
      title: 'Enseñar con 1 ejemplo resuelto',
      language: 'pseudocode',
      lines: [
        {
          code: 'Ejemplo -> Entrada: "quiero 2 panes y 1 leche"',
          explanation: 'Muestras un mensaje real tal como lo escribe un cliente.',
        },
        {
          code: 'Ejemplo -> Salida:  "Pedido: 2 panes | 1 leche"',
          explanation: 'Muestras el formato exacto que deseas recibir.',
        },
        {
          code: 'Ahora haz lo mismo con: "manda 3 huevos y 1 queso"',
          explanation: 'El asistente imita el formato exacto: "Pedido: 3 huevos | 1 queso".',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'El asistente observa el mensaje desordenado de entrada.',
        output: 'Leyendo entrada de muestra...',
      },
      {
        lineIndex: 1,
        explanation: 'Aprende tu formato exacto con "Pedido:" y barra "|".',
        output: 'Patrón de salida captado',
      },
      {
        lineIndex: 2,
        explanation: 'Aplica el mismo molde al mensaje nuevo del cliente.',
        output: 'Pedido: 3 huevos | 1 queso',
      },
    ],
    erroresComunes: [
      'Dar ejemplos contradictorios entre sí (uno en tabla y otro en párrafo): confunde el patrón.',
      'Olvidar revisar que tus ejemplos de muestra estén limpios y correctos.',
    ],
    terminosGlosario: [
      {
        term: 'few-shot',
        simpleDefinition:
          'Técnica de incluir uno o pocos ejemplos resueltos dentro del prompt para mostrar el formato exacto esperado.',
        example: 'Mostrar 1 entrada y 1 salida modelo antes del caso nuevo',
      },
    ],
    resumen: {
      learnedPoints: [
        'Un ejemplo concreto comunica el estilo más rápido que diez reglas escritas.',
        'La técnica de dar pocos ejemplos resueltos se llama few-shot.',
        'Todos los ejemplos de muestra deben ser limpios y coherentes entre sí.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cómo pulir respuestas en rondas cortas en vez de borrar todo.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'prm-u1-l4-e1',
        type: 'multiple_choice',
        prompt: '¿En qué consiste la técnica "few-shot" al escribir un prompt?',
        options: [
          {
            id: 'a',
            label: 'Incluir 1 o pocos ejemplos resueltos para mostrar el formato y estilo exacto',
            explanation: 'Correcto: enseñar con muestra es más preciso que explicar solo en teoría.',
          },
          { id: 'b', label: 'Escribir el prompt en letras mayúsculas gritando', explanation: 'Las mayúsculas no son ejemplos resueltos.' },
          { id: 'c', label: 'Enviar el mismo pedido diez veces vacías', explanation: 'No consiste en repetir pedidos vacíos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de llevar una foto al peluquero.',
          '"Few" significa pocos en inglés.',
          'La primera opción lo define exactamente.',
        ],
        feedbackCorrect: '¡Exacto! Pocos ejemplos limpios valen oro.',
        feedbackWrong:
          'Few-shot consiste en incluir 1 o pocos ejemplos resueltos para mostrar el estilo y formato esperado.',
        xp: 10,
      },
      {
        id: 'prm-u1-l4-e2',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Das este ejemplo: `"pan 2" -> "Producto: Pan | Cant: 2"`. Luego envías `"leche 3"`. ¿Qué salida sigue exactamente tu patrón?',
        code: 'Ejemplo: "pan 2" -> "Producto: Pan | Cant: 2"\nNuevo:   "leche 3"',
        options: [
          'Producto: Leche | Cant: 3',
          'Tres botellas de leche por favor',
          'leche = tres',
        ],
        correctOutput: 'Producto: Leche | Cant: 3',
        hints: [
          'Imita exactamente las etiquetas "Producto:", barra "|" y "Cant:".',
          'Cambia Pan por Leche y 2 por 3.',
          'La salida exacta es Producto: Leche | Cant: 3.',
        ],
        feedbackCorrect: '¡Perfecto! Así funciona la imitación de formato few-shot.',
        feedbackWrong:
          'Siguiendo el molde "Producto: X | Cant: N", el resultado exacto es Producto: Leche | Cant: 3.',
        xp: 15,
      },
      {
        id: 'prm-u1-l4-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la regla clave sobre la calidad de los ejemplos que incluyes:',
        codeTemplate: 'Si tus ejemplos de muestra tienen ___, el asistente también los ___.',
        options: ['errores', 'copiará', 'corregirá'],
        answer: ['errores', 'copiará'],
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'El asistente imita fielmente lo que le muestras.',
          'Primero errores, luego copiará.',
        ],
        feedbackCorrect: '¡Muy bien! Siempre muestra ejemplos impecables.',
        feedbackWrong:
          'Si tus ejemplos llevan errores, el asistente imitará y copiará esos errores.',
        xp: 10,
      },
      {
        id: 'prm-u1-l4-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que rompe la coherencia entre los ejemplos de muestra:',
        lines: [
          '1. Ejemplo 1: "pan 0.40" -> "Pan — S/ 0.40"',
          '2. Ejemplo 2: "leche 5.50" -> "Leche — S/ 5.50"',
          '3. Ejemplo 3: "queso 8.00" -> "QUESO CUESTA OCHO SOLES!!!"',
          '4. Ahora convierte: "huevo 1.00"',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Ejemplo 3: "queso 8.00" -> "Queso — S/ 8.00"',
        hints: [
          'Los ejemplos 1 y 2 siguen el mismo molde limpio.',
          '¿Cuál ejemplo rompe ese molde?',
          'La línea 3 usa mayúsculas y cambia el formato.',
        ],
        feedbackCorrect: '¡Buen ojo! Todos los ejemplos deben seguir el mismo patrón.',
        feedbackWrong:
          'La línea 3 rompe el molde "Nombre — S/ precio" de los otros dos ejemplos.',
        xp: 15,
      },
      {
        id: 'prm-u1-l4-e5',
        type: 'match_pairs',
        prompt: 'Une cada técnica con su descripción:',
        pairs: [
          { id: 'p1', left: 'Sin ejemplos (zero-shot)', right: 'Solo das la instrucción escrita' },
          { id: 'p2', left: 'Con 1-2 ejemplos (few-shot)', right: 'Muestras entrada y salida modelo' },
          { id: 'p3', left: 'Ejemplos contradictorios', right: 'Confunden el patrón esperado' },
        ],
        hints: [
          'Zero = cero ejemplos; Few = pocos ejemplos.',
          'Contradictorios = confunden.',
          'Relaciona cada técnica con su efecto.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya distingues zero-shot y few-shot.',
        feedbackWrong:
          'Zero-shot es sin ejemplos, few-shot incluye 1-2 muestras y ejemplos contradictorios confunden.',
        xp: 15,
      },
      {
        id: 'prm-u1-l4-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena las partes de un prompt few-shot para clasificar mensajes de clientes:',
        items: [
          '3. Caso nuevo: "Se atrasó mi pedido" ->',
          '1. Instrucción: Clasifica cada mensaje en Consulta o Reclamo.',
          '2. Ejemplo: "¿A qué hora abren?" -> Consulta',
        ],
        correctOrder: [
          '1. Instrucción: Clasifica cada mensaje en Consulta o Reclamo.',
          '2. Ejemplo: "¿A qué hora abren?" -> Consulta',
          '3. Caso nuevo: "Se atrasó mi pedido" ->',
        ],
        hints: [
          'Primero das la instrucción breve.',
          'Luego muestras el ejemplo resuelto.',
          'Al final pones el caso nuevo a resolver.',
        ],
        feedbackCorrect: '¡Perfecto! Instrucción -> Ejemplo -> Caso nuevo.',
        feedbackWrong:
          'El orden es: instrucción, ejemplo resuelto y al final el caso nuevo.',
        xp: 15,
      },
      {
        id: 'prm-u1-l4-e7',
        type: 'multiple_choice',
        prompt: 'Necesitas transformar 15 notas desordenadas al mismo formato exacto de ficha. ¿Qué técnica fija el patrón mostrando un ejemplo resuelto?',
        options: [
          { id: 'a', label: 'Mostrar 1 o 2 fichas ya convertidas como ejemplo (few-shot)', explanation: 'Correcto: el asistente replica el formato al instante.' },
          { id: 'b', label: 'Escribir 3 páginas explicando reglas de puntuación sin ningún ejemplo', explanation: 'Un solo ejemplo es más claro y corto.' },
          { id: 'c', label: 'No indicar ningún formato y arreglar las 15 a mano', explanation: 'Pierdes el ahorro de tiempo.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Mostrar una vez ahorra cinco minutos de explicación.',
          'La técnica few-shot está hecha justo para esto.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Mostrar la ficha modelo resuelve todo en segundos.',
        feedbackWrong:
          'Mostrar 1 o 2 fichas modelo (few-shot) logra el formato exacto mucho más rápido.',
        xp: 10,
      },
      {
        id: 'prm-u1-l4-e8',
        type: 'multiple_choice',
        prompt: '¿Cuántos ejemplos limpios suelen bastar en un prompt few-shot cotidiano?',
        options: [
          { id: 'a', label: 'Entre 1 y 3 ejemplos claros y coherentes', explanation: 'Correcto: pocos ejemplos bien elegidos bastan para fijar el patrón.' },
          { id: 'b', label: 'Al menos 500 ejemplos copiados a mano', explanation: 'Eso saturaría tu ventana de contexto sin necesidad.' },
          { id: 'c', label: 'Ninguno, porque few-shot significa cero ejemplos', explanation: 'Few-shot significa pocos ejemplos.' },
        ],
        correctOptionId: 'a',
        hints: [
          '"Few" significa pocos.',
          '1 a 3 ejemplos limpios bastan sin llenar el contexto.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Pocos ejemplos limpios y consistentes.',
        feedbackWrong:
          'En un prompt few-shot cotidiano bastan entre 1 y 3 ejemplos claros y coherentes.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5: Iterar en rondas cortas
  // =========================================================================
  {
    id: 'prm-u1-l5',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u1',
    order: 5,
    title: 'Iterar en rondas cortas',
    subtitle: 'Aprende a corregir y afinar una respuesta paso a paso en vez de rendirte al primer intento.',
    gancho:
      'Pruebas una sopa y le falta un poco de sal. No tiras la olla entera: solo agregas una pizca y vuelves a probar.',
    paraQue:
      'Esto sirve para mejorar cualquier borrador en 2 o 3 ajustes puntuales hasta dejarlo exacto.',
    conceptAnalogy:
      'Iterar es ajustar una receta probando a cucharadas. Pides mantener los precios, acortar el saludo y usar tono cercano.',
    dondeDejaDeParecerse:
      'Ojo: si tras 4 o 5 rondas el texto se enreda, no insistas en el mismo chat. Toma lo bueno y abre un chat limpio.',
    analogiaAlternativa:
      'Es como trabajar con un diseñador: primero ves el boceto, luego pides "sube el título y cambia este color".',
    contextoLocal: 'Afinar un mensaje importante para clientes en dos rondas rápidas',
    ejemploComentado: {
      title: 'Dos rondas de ajuste preciso',
      language: 'pseudocode',
      lines: [
        {
          code: 'Ronda 1: "Redacta un aviso de delivery para mi bodega."',
          explanation: 'Obtienes un primer borrador útil pero un poco largo.',
        },
        {
          code: 'Ronda 2: "Conserva los precios, pero redúcelo a 30 palabras."',
          explanation: 'Indicas qué conservar y qué cambiar en concreto.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'El primer borrador trae buena estructura pero sobra texto.',
        output: 'Borrador v1 (85 palabras)',
      },
      {
        lineIndex: 1,
        explanation: 'Con una indicación precisa conservas lo bueno y recortas lo sobrante.',
        output: 'Borrador v2 (30 palabras, listo)',
      },
    ],
    erroresComunes: [
      'Responder solo "está mal, hazlo mejor" sin decir qué parte cambiar.',
      'Seguir corrigiendo 15 veces en un chat enredado en vez de reiniciar limpio con lo aprendido.',
    ],
    terminosGlosario: [
      {
        term: 'iterar',
        simpleDefinition:
          'Mejorar una respuesta en rondas cortas indicando qué conservar y qué ajustar específicamente.',
        example: '"Mantén la tabla, pero cambia el tono a más sencillo."',
      },
    ],
    resumen: {
      learnedPoints: [
        'Rara vez el primer borrador es perfecto: iterar en 2 o 3 rondas es lo normal.',
        'Indica siempre qué conservar y qué cambiar con precisión.',
        'Si el chat se enreda tras varias rondas, abre uno nuevo con tu prompt mejorado.',
      ],
      nextLessonTeaser:
        'Llegó el mini proyecto de la Unidad 1: arma el prompt perfecto para tu bodega.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'prm-u1-l5-e1',
        type: 'multiple_choice',
        prompt: 'El borrador está bien, pero salió demasiado largo y formal. ¿Cuál respuesta de iteración es concreta y accionable?',
        options: [
          {
            id: 'a',
            label: '"Conserva los horarios, pero redúcelo a 35 palabras y usa tono cercano."',
            explanation: 'Correcto: dice exactamente qué mantener y qué cambiar.',
          },
          { id: 'b', label: '"No me gustó, hazlo otra vez."', explanation: 'No dice qué estuvo mal ni qué conservar.' },
          { id: 'c', label: '"Mal."', explanation: 'No da ninguna pista de ajuste.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en probar la sopa: pides exactamente "una pizca de sal".',
          'Busca la opción que indica qué conservar y qué cambiar.',
          'La opción A es precisa y accionable.',
        ],
        feedbackCorrect: '¡Exacto! Conservar lo bueno + ajustar lo concreto funciona al instante.',
        feedbackWrong:
          'Una buena iteración indica exactamente qué conservar y qué cambiar, como en la opción A.',
        xp: 10,
      },
      {
        id: 'prm-u1-l5-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la fórmula de una buena ronda de corrección:',
        codeTemplate: 'En cada ronda indica qué ___ y qué ___ en concreto.',
        options: ['conservar', 'cambiar', 'borrar todo'],
        answer: ['conservar', 'cambiar'],
        hints: [
          'No tiras la olla entera: guardas lo que salió bien.',
          'Y señalas el ajuste puntual.',
          'Primero conservar, luego cambiar.',
        ],
        feedbackCorrect: '¡Muy bien! Esa fórmula ahorra múltiples intentos.',
        feedbackWrong:
          'Al iterar siempre indicas qué conservar y qué cambiar en concreto.',
        xp: 10,
      },
      {
        id: 'prm-u1-l5-e3',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la respuesta de iteración que NO da ninguna indicación útil:',
        lines: [
          '1. "Mantén los 3 pasos, pero cambia las palabras difíciles por cotidianas."',
          '2. "Hazlo mejor."',
          '3. "Conserva el primer párrafo y convierte el segundo en viñetas."',
          '4. "Quita la frase final y agrega el horario de 8 a. m. a 6 p. m."',
        ],
        bugLineIndex: 1,
        fixedLine: '2. "Acorta el texto a la mitad y agrega el precio de S/ 12."',
        hints: [
          'Busca la frase completamente vaga.',
          'Mira la línea 2.',
          '"Hazlo mejor" no explica qué cambiar.',
        ],
        feedbackCorrect: '¡Bien visto! "Hazlo mejor" obliga al asistente a adivinar otra vez.',
        feedbackWrong:
          'La línea 2 ("Hazlo mejor") no especifica qué conservar ni qué modificar.',
        xp: 15,
      },
      {
        id: 'prm-u1-l5-e4',
        type: 'multiple_choice',
        prompt: 'Llevas 6 rondas corrigiendo en el mismo chat y el contexto ya se enredó. ¿Qué acción despeja el historial y reinicia con tus reglas limpias?',
        options: [
          {
            id: 'a',
            label: 'Abrir un chat nuevo con un solo prompt limpio que reúna todas tus reglas',
            explanation: 'Correcto: despejas el contexto enredado y arrancas nítido.',
          },
          { id: 'b', label: 'Hacer 20 rondas más en el mismo chat', explanation: 'Solo ensucia más la ventana de contexto.' },
          { id: 'c', label: 'Dejar de usar formato y límites', explanation: 'Quitar estructura empeora la salida.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Un chat muy enredado confunde al asistente.',
          'Abrir un chat nuevo con las reglas claras resuelve el bloqueo.',
        ],
        feedbackCorrect: '¡Excelente criterio! Saber cuándo reiniciar limpio ahorra mucho tiempo.',
        feedbackWrong:
          'Cuando un chat se enreda tras muchas rondas, abre un chat nuevo con tu prompt limpio.',
        xp: 15,
      },
      {
        id: 'prm-u1-l5-e5',
        type: 'match_pairs',
        prompt: 'Une cada problema del primer borrador con el ajuste exacto de ronda 2:',
        pairs: [
          { id: 'p1', left: 'Salió muy largo', right: '"Redúcelo a máximo 40 palabras"' },
          { id: 'p2', left: 'Usa palabras muy técnicas', right: '"Explícalo sin jerga, con ejemplo diario"' },
          { id: 'p3', left: 'Es un bloque difícil de leer', right: '"Ordénalo en 4 viñetas cortas"' },
        ],
        hints: [
          'Largo -> reducir palabras.',
          'Bloque denso -> convertir a viñetas.',
          'Largo = 40 palabras, Técnico = sin jerga, Bloque = viñetas.',
        ],
        feedbackCorrect: '¡Clarísimo! Cada problema tiene su ajuste puntual.',
        feedbackWrong:
          'Largo -> limitar palabras, Técnico -> sin jerga, Bloque denso -> viñetas cortas.',
        xp: 15,
      },
      {
        id: 'prm-u1-l5-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena un ciclo sano de iteración en 3 pasos:',
        items: [
          '3. Aprobar y revisar datos reales antes de usar el texto',
          '1. Enviar un prompt inicial claro con los 4 bloques',
          '2. Pedir 1 o 2 ajustes puntuales conservando lo bueno',
        ],
        correctOrder: [
          '1. Enviar un prompt inicial claro con los 4 bloques',
          '2. Pedir 1 o 2 ajustes puntuales conservando lo bueno',
          '3. Aprobar y revisar datos reales antes de usar el texto',
        ],
        hints: [
          'Primero envías el prompt inicial.',
          'Luego haces ajustes puntuales.',
          'Al final verificas y apruebas.',
        ],
        feedbackCorrect: '¡Perfecto! Prompt inicial -> Ajustes -> Verificación final.',
        feedbackWrong:
          'El orden es: prompt inicial, ajustes puntuales y verificación final.',
        xp: 10,
      },
      {
        id: 'prm-u1-l5-e7',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Pides: "Conserva la tabla de 3 columnas, pero traduce los encabezados al español y quita la fila 4." ¿Qué cambia?',
        code: 'Ronda 2: mantener tabla | traducir encabezados | quitar fila 4',
        options: [
          'Mantiene la misma tabla, traduce encabezados y deja 3 filas',
          'Borra la tabla y escribe un cuento largo',
          'Agrega diez filas nuevas en otro idioma',
        ],
        correctOutput: 'Mantiene la misma tabla, traduce encabezados y deja 3 filas',
        hints: [
          'Especificaste exactamente qué conservar y los dos cambios puntuales.',
          'El asistente aplica esos cambios sin destruir el resto.',
          'La primera opción describe el resultado.',
        ],
        feedbackCorrect: '¡Exacto! Instrucciones quirúrgicas producen cambios exactos.',
        feedbackWrong:
          'Al decir qué conservar y qué cambiar, mantiene la tabla, traduce encabezados y quita la fila 4.',
        xp: 10,
      },
      {
        id: 'prm-u1-l5-e8',
        type: 'multiple_choice',
        prompt: '¿Por qué es normal necesitar 2 o 3 rondas al redactar algo importante con IA?',
        options: [
          {
            id: 'a',
            label: 'Porque el primer borrador sirve de base para afinar tono, largo y detalles exactos',
            explanation: 'Correcto: iterar es parte natural del proceso.',
          },
          { id: 'b', label: 'Porque los chats nunca entienden la primera ronda', explanation: 'La primera ronda ya da un borrador útil si el prompt es claro.' },
          { id: 'c', label: 'Porque es obligatorio escribir siempre diez veces lo mismo', explanation: 'Solo ajustas lo necesario.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el boceto del diseñador o probar la sopa.',
          'El primer intento te muestra qué ajustar.',
          'La primera opción explica el proceso real.',
        ],
        feedbackCorrect: '¡Listo! Ya dominas la iteración en rondas cortas.',
        feedbackWrong:
          'Iterar es normal porque el primer borrador sirve de base para afinar tono, extensión y detalles.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U1): Diseña el prompt para tu bodega
  // =========================================================================
  {
    id: 'prm-u1-l6',
    courseId: 'prompts-efectivos',
    unitId: 'prm-u1',
    order: 6,
    title: 'Mini proyecto: prompt para tu bodega',
    subtitle: 'Integra los 4 bloques, ejemplos few-shot e iteración en un aviso real de negocio.',
    gancho:
      'Mañana lanzas servicio de delivery en tu bodega y quieres un aviso impecable para enviar por WhatsApp.',
    paraQue:
      'Esto sirve para juntar todas las piezas de la Unidad 1 en un pedido profesional de principio a fin.',
    conceptAnalogy:
      'Armar tu prompt es llenar una orden clara. Indicas qué hacer, para quién, el formato, los límites y una muestra.',
    dondeDejaDeParecerse:
      'Ojo: aunque el prompt sea perfecto, verifica siempre el resultado. Comprueba precios, horarios y teléfono antes de enviarlo.',
    analogiaAlternativa:
      'Cuatro bloques + una muestra + una ronda de ajuste = aviso listo en dos minutos.',
    contextoLocal: 'Crear el aviso oficial de delivery por WhatsApp para una bodega de barrio',
    ejemploComentado: {
      title: 'Prompt completo de 4 bloques + muestra',
      language: 'pseudocode',
      lines: [
        {
          code: 'Objetivo: Redacta un aviso de delivery para mi bodega.',
          explanation: 'Acción concreta desde la primera palabra.',
        },
        {
          code: 'Contexto: Vecinos del barrio en WhatsApp. Horario: 8 a. m. a 8 p. m.',
          explanation: 'Público, canal y dato real sin inventos.',
        },
        {
          code: 'Formato y límites: 3 viñetas, máximo 40 palabras, sin inventar precios.',
          explanation: 'Control visual, extensión corta y regla anti-alucinación.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Fijas el objetivo: redactar el aviso de delivery.',
        output: 'Bloque 1 listo',
      },
      {
        lineIndex: 1,
        explanation: 'Aportas canal WhatsApp y horario real de atención.',
        output: 'Bloque 2 listo',
      },
      {
        lineIndex: 2,
        explanation: 'Cierras con formato en viñetas y límite de 40 palabras.',
        output: 'Prompt completo y verificable',
      },
    ],
    erroresComunes: [
      'Enviar el aviso sin revisar que el horario coincida con el tuyo.',
      'Pedir "haz un anuncio bonito" sin incluir tus datos reales.',
    ],
    terminosGlosario: [
      {
        term: 'estructura de 4 bloques',
        simpleDefinition:
          'Método ordenado de escribir prompts combinando Objetivo, Contexto, Formato y Límites.',
        example: 'Objetivo + Contexto + Formato + Límites',
      },
    ],
    resumen: {
      learnedPoints: [
        'Combinaste Objetivo, Contexto, Formato y Límites en un solo pedido real.',
        'Sabes añadir un ejemplo few-shot y pedir ajustes quirúrgicos en ronda 2.',
        'Verificas siempre datos reales antes de compartir el borrador final.',
      ],
      nextLessonTeaser:
        '¡Unidad 1 lista! En la Unidad 2 usarás prompts para estudiar, depurar errores y crear plantillas.',
    },
    estimatedMinutes: 5,
    xpReward: 45,
    isMiniProject: true,
    exercises: [
      {
        id: 'prm-u1-l6-e1',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Paso 1 del proyecto: ordena las 4 partes del prompt para el aviso de delivery:',
        items: [
          '4. Límites: máximo 40 palabras y no inventes tarifas',
          '2. Contexto: para vecinos del barrio por WhatsApp',
          '1. Objetivo: Redacta un aviso de delivery de mi bodega',
          '3. Formato: 3 viñetas cortas con horario 8 a. m. a 8 p. m.',
        ],
        correctOrder: [
          '1. Objetivo: Redacta un aviso de delivery de mi bodega',
          '2. Contexto: para vecinos del barrio por WhatsApp',
          '3. Formato: 3 viñetas cortas con horario 8 a. m. a 8 p. m.',
          '4. Límites: máximo 40 palabras y no inventes tarifas',
        ],
        hints: [
          'Sigue el orden de los 4 bloques: Objetivo, Contexto, Formato, Límites.',
          'Empieza por el 1 y termina en el 4.',
          '1 -> 2 -> 3 -> 4.',
        ],
        feedbackCorrect: '¡Gran arranque! Tu prompt tiene los 4 bloques en orden.',
        feedbackWrong:
          'El orden estándar es: Objetivo, Contexto, Formato y Límites.',
        xp: 15,
      },
      {
        id: 'prm-u1-l6-e2',
        type: 'multiple_choice',
        prompt: 'Paso 2: revisas el borrador del prompt y notas que dice "Redacta un aviso en 3 viñetas, máximo 40 palabras". ¿Qué bloque falta?',
        options: [
          { id: 'a', label: 'Falta el contexto (público, canal y horario real)', explanation: 'Correcto: tiene objetivo, formato y límite, pero falta el contexto.' },
          { id: 'b', label: 'Falta el formato', explanation: '3 viñetas ya define el formato.' },
          { id: 'c', label: 'Falta el límite de extensión', explanation: 'Máximo 40 palabras ya fija el límite.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Comprueba uno por uno los 4 bloques.',
          'Redacta = objetivo; 3 viñetas = formato; 40 palabras = límite.',
          'Falta el contexto.',
        ],
        feedbackCorrect: '¡Exacto! Detectar el bloque que falta ya es automático en ti.',
        feedbackWrong:
          'Ya tiene objetivo, formato y límite; el único bloque faltante es el contexto.',
        xp: 15,
      },
      {
        id: 'prm-u1-l6-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Paso 3: añade un ejemplo few-shot de una línea de precios limpia:',
        codeTemplate: 'Ejemplo: "Pan francés — S/ 0.40". Ahora aplica ese mismo ___ a mis 4 ___.',
        options: ['formato', 'productos', 'errores'],
        answer: ['formato', 'productos'],
        hints: [
          'Quieres que copie la misma presentación visual.',
          'Lo aplicará a tus artículos de bodega.',
          'Primero formato, luego productos.',
        ],
        feedbackCorrect: '¡Muy bien! Así salen todos los precios uniformes.',
        feedbackWrong:
          'Le pides aplicar ese mismo formato a tus 4 productos.',
        xp: 15,
      },
      {
        id: 'prm-u1-l6-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Paso 4: toca la línea que arruina el prompt agregando un dato privado innecesario:',
        lines: [
          '1. Objetivo: Redacta un aviso de delivery para mi bodega.',
          '2. Contexto: Vecinos del barrio por WhatsApp. Horario 8 a. m. a 8 p. m.',
          '3. Dato extra: Mi clave secreta de billetera digital es 482910.',
          '4. Formato: 3 viñetas cortas, máximo 40 palabras.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Dato extra: Aceptamos efectivo y pagos por billetera digital.',
        hints: [
          'Nunca incluyas claves secretas en un prompt.',
          'Mira la línea 3.',
          'El PIN de tu billetera digital es privado.',
        ],
        feedbackCorrect: '¡Protegido! Nunca metas claves en ningún prompt.',
        feedbackWrong:
          'La línea 3 expone tu clave secreta de billetera digital, que nunca debe ir en un prompt.',
        xp: 15,
      },
      {
        id: 'prm-u1-l6-e5',
        type: 'multiple_choice',
        prompt: 'Paso 5: recibes el primer borrador; los horarios están bien, pero el tono salió muy frío y formal. ¿Qué escribes en la ronda 2?',
        options: [
          {
            id: 'a',
            label: '"Conserva las 3 viñetas y el horario, pero cambia el tono a cercano y amable de barrio."',
            explanation: 'Correcto: dice exactamente qué mantener y qué ajustar.',
          },
          { id: 'b', label: '"Está mal."', explanation: 'No indica qué conservar ni qué cambiar.' },
          { id: 'c', label: '"Borra el horario y escribe 500 palabras."', explanation: 'Arruinaría el formato y los datos correctos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la fórmula de iteración: conservar lo bueno + cambiar lo concreto.',
          'El horario y las viñetas ya estaban bien.',
          'La opción A aplica la fórmula exacta.',
        ],
        feedbackCorrect: '¡Iteración de manual! En un solo ajuste queda perfecto.',
        feedbackWrong:
          'La opción A conserva lo bueno (viñetas y horario) y ajusta solo el tono.',
        xp: 15,
      },
      {
        id: 'prm-u1-l6-e6',
        type: 'match_pairs',
        prompt: 'Paso 6: une cada mejora del proyecto con la técnica que usaste:',
        pairs: [
          { id: 'p1', left: 'Añadir público y horario real', right: 'Contexto' },
          { id: 'p2', left: 'Pedir 3 viñetas de 40 palabras', right: 'Formato y límites' },
          { id: 'p3', left: 'Mostrar "Pan francés — S/ 0.40"', right: 'Ejemplo few-shot' },
          { id: 'p4', left: 'Ajustar tono en ronda 2', right: 'Iteración' },
        ],
        hints: [
          'Mostrar una muestra = few-shot.',
          'Ajustar en ronda 2 = iteración.',
          'Relaciona cada mejora con su técnica.',
        ],
        feedbackCorrect: '¡Impecable! Integraste las cuatro técnicas de la unidad.',
        feedbackWrong:
          'Público = Contexto, Viñetas/palabras = Formato y límites, Muestra = few-shot, Ronda 2 = Iteración.',
        xp: 15,
      },
      {
        id: 'prm-u1-l6-e7',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Paso 7: el borrador v2 quedó claro y cercano, pero el asistente escribió "Envío gratis a todo el país" sin que tú lo pidieras. ¿Qué haces antes de enviarlo?',
        code: 'Borrador v2: "...Envío gratis a todo el país..."',
        options: [
          'Corriges esa línea poniendo tu zona real de reparto (solo el barrio) y luego envías',
          'Lo envías igual porque suena atractivo',
          'Cierras tu bodega',
        ],
        correctOutput: 'Corriges esa línea poniendo tu zona real de reparto (solo el barrio) y luego envías',
        hints: [
          'Nunca publiques una promesa falsa que inventó el asistente.',
          'Solo corrige el dato falso por tu zona real.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Verificación humana siempre antes de publicar.',
        feedbackWrong:
          'Debes corregir la promesa inventada por tu zona real de reparto antes de compartir el aviso.',
        xp: 15,
      },
      {
        id: 'prm-u1-l6-e8',
        type: 'multiple_choice',
        prompt: 'Cierre de proyecto: ¿qué combinación garantiza prompts claros y reutilizables?',
        options: [
          {
            id: 'a',
            label: 'Objetivo, contexto, formato, límites, un ejemplo limpio e iteración breve',
            explanation: 'Correcto: resume toda la caja de herramientas de la Unidad 1.',
          },
          { id: 'b', label: 'Dos palabras sueltas y enviar sin leer', explanation: 'Genera respuestas vagas y riesgos de datos inventados.' },
          { id: 'c', label: 'Pegar contraseñas privadas para dar más contexto', explanation: 'Nunca se comparten datos secretos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Reúne todas las piezas practicadas en esta unidad.',
          'Descarta pedidos vagos o compartir claves.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Felicidades! Mini proyecto de la Unidad 1 completado.',
        feedbackWrong:
          'La opción A integra los 4 bloques, ejemplos limpios e iteración breve.',
        xp: 15,
      },
    ],
  },
];
