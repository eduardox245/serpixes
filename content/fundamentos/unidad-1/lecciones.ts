import { LessonSchema, type Lesson } from '@/features/exercises/schema';

export const FUNDAMENTOS_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Pensar paso a paso (Algoritmos — cero código intimidante)
  // =========================================================================
  LessonSchema.parse({
    id: 'fund-u1-l1',
    courseId: 'fundamentos',
    unitId: 'fund-u1',
    order: 1,
    title: 'Pensar paso a paso (Algoritmos)',
    subtitle: 'Descubre que ya sabes programar en tu vida diaria: solo es ordenar instrucciones.',
    gancho:
      'Le explicas a un vecino cómo llegar a la bodega. Le das pasos cortos y en orden.',
    paraQue:
      'Esto sirve para darle instrucciones claras a la computadora sin que se confunda.',
    conceptAnalogy:
      'Un algoritmo es una receta de cocina con pasos en orden. Si sigues cada paso, el plato siempre sale bien.',
    dondeDejaDeParecerse:
      'Una persona improvisa si falta un paso. La computadora no adivina: obedece al pie de la letra.',
    analogiaAlternativa:
      'Piensa en tomar un mototaxi. Primero levantas la mano, dices la dirección, subes y al llegar pagas.',
    contextoLocal: 'Instrucciones cotidianas en la bodega de la esquina.',
    ejemploComentado: {
      title: 'Algoritmo para comprar pan en la bodega',
      language: 'pseudocode',
      lines: [
        { code: '1. Pedir 6 panes al bodeguero', explanation: 'Indicas qué quieres comprar.' },
        { code: '2. Pagar con un billete de S/ 5', explanation: 'Entregas el dinero.' },
        { code: '3. Recibir los panes y el vuelto', explanation: 'Terminas con el resultado.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Paso 1: pides los 6 panes antes de sacar el dinero.',
        output: 'Pedido: 6 panes',
      },
      {
        lineIndex: 1,
        explanation: 'Paso 2: pagas con S/ 5 una vez que ya pediste.',
        output: 'Pedido: 6 panes\nPago: S/ 5',
      },
      {
        lineIndex: 2,
        explanation: 'Paso 3: recibes tus panes y tu vuelto completo.',
        output: 'Pedido: 6 panes\nPago: S/ 5\nListo: panes y vuelto',
      },
    ],
    erroresComunes: [
      'Cambiar el orden de los pasos: pagar antes de saber cuánto cuesta.',
      'Dejar pasos incompletos: la computadora no puede adivinar qué faltó.',
    ],
    terminosGlosario: [
      {
        term: 'Algoritmo',
        simpleDefinition: 'Lista ordenada de pasos claros para resolver una tarea.',
        example: '1. Calentar agua -> 2. Poner café -> 3. Servir.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Un algoritmo es una lista ordenada de pasos claros.',
        'El orden de los pasos cambia el resultado final.',
        'La computadora obedece cada paso sin adivinar.',
      ],
      nextLessonTeaser:
        'Sigue: mostrar tu primer mensaje en pantalla con print.',
    },
    estimatedMinutes: 4,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'fund-u1-l1-ex1',
        type: 'multiple_choice',
        prompt: 'Si le explicas a alguien cómo preparar un café pasado, ¿qué estás creando?',
        options: [
          {
            id: 'a',
            label: 'Un algoritmo: pasos claros y ordenados para lograr un resultado.',
            explanation: 'Exacto: eso mismo es un algoritmo en programación.',
          },
          {
            id: 'b',
            label: 'Una lista desordenada de ingredientes sin instrucciones.',
            explanation: 'Los ingredientes solos no dicen qué hacer primero ni después.',
          },
          {
            id: 'c',
            label: 'Un texto técnico que solo entienden los ingenieros.',
            explanation: 'Un buen algoritmo es claro y directo, pensado para no dejar dudas.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en la receta de cocina del inicio.',
          'Fíjate en la opción que menciona pasos claros y ordenados.',
          'La respuesta correcta es la primera: "Un algoritmo: pasos claros y ordenados...".',
        ],
        feedbackCorrect: '¡Buen comienzo! Ya usabas algoritmos todos los días sin saber que se llamaban así.',
        feedbackWrong: 'Un algoritmo siempre es una lista de pasos claros y en orden, como una receta.',
        xp: 10,
      },
      {
        id: 'fund-u1-l1-ex2',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para comprar pan en la bodega.',
        items: [
          'Recibir los panes y el vuelto',
          'Pedir 6 panes al bodeguero',
          'Pagar con una moneda de S/ 5',
        ],
        correctOrder: [
          'Pedir 6 panes al bodeguero',
          'Pagar con una moneda de S/ 5',
          'Recibir los panes y el vuelto',
        ],
        hints: [
          '¿Qué haces apenas llegas al mostrador?',
          'Primero pides el pan, luego pagas y al final recibes tu vuelto.',
          'Orden: 1) Pedir 6 panes, 2) Pagar con S/ 5, 3) Recibir panes y vuelto.',
        ],
        feedbackCorrect: 'Perfecto. Ese orden lógico es exactamente cómo piensa una computadora.',
        feedbackWrong: 'Revisa la secuencia: primero pides el pan, luego pagas y al final recibes el vuelto.',
        xp: 10,
      },
      {
        id: 'fund-u1-l1-ex3',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para enviar un aviso al grupo de WhatsApp familiar.',
        items: [
          'Presionar el botón Enviar',
          'Abrir el grupo de la familia',
          'Escribir "Ya llegué a casa"',
        ],
        correctOrder: [
          'Abrir el grupo de la familia',
          'Escribir "Ya llegué a casa"',
          'Presionar el botón Enviar',
        ],
        hints: [
          'Antes de escribir debes estar dentro del chat correcto.',
          'El botón Enviar siempre va al final.',
          'Orden: 1) Abrir el grupo, 2) Escribir el mensaje, 3) Presionar Enviar.',
        ],
        feedbackCorrect: 'Así es. Cada acción depende de que la anterior ya haya ocurrido.',
        feedbackWrong: 'Primero abres el grupo, luego escribes el mensaje y por último presionas Enviar.',
        xp: 10,
      },
      {
        id: 'fund-u1-l1-ex4',
        type: 'multiple_choice',
        prompt: '¿Qué pasa si a una computadora le das la instrucción "hazme un pedido" sin decir qué pedir ni a dónde?',
        options: [
          {
            id: 'a',
            label: 'No sabe qué hacer porque las instrucciones son demasiado vagas.',
            explanation: 'Correcto: la computadora no adivina, necesita detalles exactos.',
          },
          {
            id: 'b',
            label: 'Adivina automáticamente tu comida favorita.',
            explanation: 'Las computadoras solo hacen lo que les indicas con precisión.',
          },
          {
            id: 'c',
            label: 'Llama a la bodega por su cuenta.',
            explanation: 'Sin pasos concretos, el programa se detiene o produce un error.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en qué pasaría si le pides un favor a alguien sin dar detalles.',
          'Las computadoras necesitan instrucciones exactas, sin suposiciones.',
          'Elige la opción que dice que no sabe qué hacer por falta de precisión.',
        ],
        feedbackCorrect: 'Exacto. Programar es ser claro y específico, paso por paso.',
        feedbackWrong: 'Una computadora nunca adivina: si la instrucción es vaga, no puede completarla.',
        xp: 10,
      },
      {
        id: 'fund-u1-l1-ex5',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Encuentra el paso que está fuera de lugar en este algoritmo de delivery.',
        lines: [
          '1. Elegir el menú del restaurante',
          '2. Comer el almuerzo',
          '3. Confirmar la dirección y pagar',
          '4. Recibir al repartidor en la puerta',
        ],
        bugLineIndex: 1,
        fixedLine: '4. Comer el almuerzo (después de recibir al repartidor)',
        hints: [
          'Lee en voz alta los 4 pasos en orden.',
          '¿Puedes comer antes de que llegue el repartidor?',
          'Toca la línea 2 ("Comer el almuerzo"), porque debería ir al final.',
        ],
        feedbackCorrect: 'Buen ojo. En programación ese tipo de fallo se llama error de lógica.',
        feedbackWrong: 'Mira la línea 2: "Comer el almuerzo" aparece antes de pagar y recibir el pedido.',
        xp: 10,
      },
      {
        id: 'fund-u1-l1-ex6',
        type: 'match_pairs',
        prompt: 'Une cada situación cotidiana con la regla de programación que enseña.',
        pairs: [
          { id: 'p1', left: 'Receta de cocina', right: 'Seguir pasos en orden' },
          { id: 'p2', left: 'Dirección exacta para delivery', right: 'Instrucciones sin ambigüedad' },
          { id: 'p3', left: 'Revisar el vuelto', right: 'Comprobar que el resultado es correcto' },
        ],
        hints: [
          'La receta siempre se relaciona con el orden de los pasos.',
          'El delivery necesita una dirección exacta para no perderse.',
          'Receta -> orden, Dirección -> sin ambigüedad, Vuelto -> comprobar resultado.',
        ],
        feedbackCorrect: 'Excelente. Ya entiendes las tres bases del pensamiento lógico.',
        feedbackWrong: 'Asocia receta con orden, dirección con precisión y vuelto con comprobación.',
        xp: 10,
      },
      {
        id: 'fund-u1-l1-ex7',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el paso que falta para tomar un mototaxi.',
        codeTemplate: '1. Detener el mototaxi\n2. Indicar la ___\n3. Pagar al llegar',
        options: ['dirección', 'factura', 'contraseña', 'receta'],
        answer: 'dirección',
        hints: [
          '¿Qué necesita saber el conductor para llevarte?',
          'Es el dato que indica a dónde vas.',
          'Elige la ficha `dirección`.',
        ],
        feedbackCorrect: 'Claro y preciso. Sin ese dato de entrada, el algoritmo no puede avanzar.',
        feedbackWrong: 'Para que el mototaxi te lleve necesitas indicarle la `dirección`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l1-ex8',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Si una máquina sigue estas 3 instrucciones en orden, ¿qué hace al final?',
        code: '1. Poner pan en la bolsa\n2. Entregar la bolsa al cliente\n3. Decir "Gracias por su compra"',
        options: [
          'Entrega el pan y despide al cliente con "Gracias por su compra"',
          'Dice "Gracias por su compra" antes de poner el pan',
          'Solo pone el pan en la bolsa y se detiene',
        ],
        correctOutput: 'Entrega el pan y despide al cliente con "Gracias por su compra"',
        hints: [
          'Lee los pasos del 1 al 3 exactamente como están escritos.',
          'El paso 3 ocurre después de entregar la bolsa.',
          'Elige la primera opción: entrega el pan y despide al cliente.',
        ],
        feedbackCorrect: '¡Lección 1 superada! Ya piensas como programador sin haber escrito código todavía.',
        feedbackWrong: 'La máquina ejecuta del paso 1 al 3 en orden: embolsa, entrega y al final agradece.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 2: Mostrar un mensaje en pantalla (print)
  // =========================================================================
  LessonSchema.parse({
    id: 'fund-u1-l2',
    courseId: 'fundamentos',
    unitId: 'fund-u1',
    order: 2,
    title: 'Mostrar un mensaje en pantalla (print)',
    subtitle: 'Aprende tu primera instrucción real para que la computadora te hable.',
    gancho:
      'Tu bodega tiene un cartel afuera que dice "Pan caliente". En código, tú escribes ese cartel.',
    paraQue:
      'Esto sirve para que tu programa muestre avisos, precios o respuestas en pantalla.',
    conceptAnalogy:
      'print() es un letrero luminoso. Todo texto entre comillas dentro de sus paréntesis aparece en pantalla.',
    dondeDejaDeParecerse:
      'En un cartel real escribes como quieras. En código, si falta una comilla o usas mayúscula en Print, falla.',
    analogiaAlternativa:
      'Imagina un megáfono en la bodega. La palabra print lo enciende y las comillas dicen tu mensaje.',
    contextoLocal: 'Carteles y avisos de precios en la bodega del barrio.',
    ejemploComentado: {
      title: 'Mostrar dos avisos de tu bodega',
      language: 'python',
      lines: [
        { code: 'print("Pan caliente")', explanation: 'Muestra Pan caliente en la pantalla.' },
        { code: 'print("S/ 5 la bolsa")', explanation: 'Muestra el precio en la línea de abajo.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'La computadora lee print y escribe Pan caliente en la pantalla.',
        output: 'Pan caliente',
      },
      {
        lineIndex: 1,
        explanation: 'Ahora ejecuta la línea 2 y escribe el precio debajo.',
        output: 'Pan caliente\nS/ 5 la bolsa',
      },
    ],
    erroresComunes: [
      'Olvidar las comillas alrededor del texto: print(Hola) da error.',
      'Escribir Print con mayúscula: siempre va en minúsculas (print).',
      'Olvidar cerrar el paréntesis al final.',
    ],
    terminosGlosario: [
      {
        term: 'Consola',
        simpleDefinition: 'Pantalla donde el programa muestra los mensajes que escribe print.',
        example: 'print("Hola") muestra Hola en la consola.',
      },
      {
        term: 'Sintaxis',
        simpleDefinition: 'Reglas exactas de escritura del código: comillas, paréntesis y minúsculas.',
        example: 'print("Hola") cumple la sintaxis.',
      },
    ],
    resumen: {
      learnedPoints: [
        'print() muestra un mensaje en la consola.',
        'Todo texto va rodeado de comillas.',
        'Cada print() escribe en una línea nueva.',
      ],
      nextLessonTeaser:
        'Sigue: guardar precios en cajas con etiqueta (variables).',
    },
    estimatedMinutes: 4,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'fund-u1-l2-ex1',
        type: 'multiple_choice',
        prompt: 'Según el ejemplo `print("Pan caliente")`, ¿para qué sirve la palabra `print`?',
        options: [
          {
            id: 'a',
            label: 'Para mostrar un mensaje en la pantalla.',
            explanation: 'Exacto: `print` enciende el letrero y muestra lo que pongas adentro.',
          },
          {
            id: 'b',
            label: 'Para borrar un texto de la pantalla.',
            explanation: '`print` no borra; sirve para mostrar mensajes.',
          },
          {
            id: 'c',
            label: 'Para apagar la computadora.',
            explanation: 'Solo muestra texto en el panel de salida (consola).',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del letrero luminoso.',
          'En inglés, "print" significa imprimir o mostrar.',
          'Elige la primera opción: "Para mostrar un mensaje en la pantalla."',
        ],
        feedbackCorrect: '¡Muy bien! Esa es la instrucción que más vas a usar al empezar.',
        feedbackWrong: '`print` sirve siempre para mostrar mensajes en la pantalla.',
        xp: 10,
      },
      {
        id: 'fund-u1-l2-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa el cartel de la bodega para mostrar `"Abierto hoy"`.',
        codeTemplate: '___("Abierto hoy")',
        options: ['print', 'Print', 'mostrar', 'texto'],
        answer: 'print',
        expectedOutput: 'Abierto hoy',
        hints: [
          'La instrucción siempre se escribe en minúsculas.',
          'No es `Print` con mayúscula, sino todo en minúsculas.',
          'Elige la ficha `print`.',
        ],
        feedbackCorrect: 'Excelente. En Python las mayúsculas importan: siempre es `print` en minúsculas.',
        feedbackWrong: 'Asegúrate de elegir `print` todo en minúsculas antes de los paréntesis.',
        xp: 10,
      },
      {
        id: 'fund-u1-l2-ex3',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Recuerda poner comillas alrededor del texto. Completa el aviso de la panadería.',
        codeTemplate: 'print(___)',
        options: ['"Pan caliente"', 'Pan caliente', 'print', '5'],
        answer: '"Pan caliente"',
        expectedOutput: 'Pan caliente',
        hints: [
          'Todo texto necesita comillas al principio y al final.',
          'Sin comillas, la computadora se confunde y da error.',
          'Elige la ficha `"Pan caliente"` (la que tiene comillas).',
        ],
        feedbackCorrect: 'Muy bien. Las comillas avisan que es una frase literal.',
        feedbackWrong: 'Asegúrate de elegir `"Pan caliente"` con comillas para que sea texto válido.',
        xp: 10,
      },
      {
        id: 'fund-u1-l2-ex4',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué mostrará este programa en la consola?',
        code: 'print("Bodega Don Pepe")\nprint("Pan a S/ 0.50")',
        options: [
          'Bodega Don Pepe\nPan a S/ 0.50',
          'Bodega Don Pepe Pan a S/ 0.50',
          'Pan a S/ 0.50\nBodega Don Pepe',
        ],
        correctOutput: 'Bodega Don Pepe\nPan a S/ 0.50',
        hints: [
          'La computadora lee de arriba hacia abajo.',
          'Cada `print()` baja automáticamente a una línea nueva.',
          'Elige la primera opción: dos líneas en ese mismo orden.',
        ],
        feedbackCorrect: 'Exacto. Cada `print()` crea su propio renglón en orden.',
        feedbackWrong: 'El programa ejecuta primero la línea 1 y debajo, en un renglón nuevo, la línea 2.',
        xp: 10,
      },
      {
        id: 'fund-u1-l2-ex5',
        type: 'match_pairs',
        prompt: 'Une cada parte de `print("Buenos días")` con su papel.',
        pairs: [
          { id: 'p1', left: 'print', right: 'Ordena mostrar en pantalla' },
          { id: 'p2', left: '"Buenos días"', right: 'Texto entre comillas' },
          { id: 'p3', left: '( )', right: 'Paréntesis que encierran el mensaje' },
        ],
        hints: [
          'El texto siempre es la parte rodeada de comillas.',
          '`print` es la orden inicial.',
          'print -> ordena mostrar, "Buenos días" -> texto, ( ) -> paréntesis.',
        ],
        feedbackCorrect: 'Perfecto. Ya sabes leer las tres piezas de cualquier `print()`.',
        feedbackWrong: 'Asocia `print` con la orden, `"Buenos días"` con el texto y `( )` con los paréntesis.',
        xp: 10,
      },
      {
        id: 'fund-u1-l2-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Un principiante cometió un error clásico de sintaxis. Toca la línea con el error.',
        lines: [
          'print("Bienvenido")',
          'print("Su pedido está listo"',
          'print("Gracias")',
        ],
        bugLineIndex: 1,
        fixedLine: 'print("Su pedido está listo")',
        hints: [
          'Revisa el final de cada línea con calma.',
          'Todo paréntesis que se abre `(` debe cerrarse `)`.',
          'Toca la línea 2: le falta el paréntesis de cierre `)`.',
        ],
        feedbackCorrect: 'Buen ojo. Olvidar cerrar un paréntesis es el error más común al empezar.',
        feedbackWrong: 'Fíjate al final de la línea 2: falta el paréntesis de cierre `)`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l2-ex7',
        type: 'find_bug',
        language: 'python',
        prompt: 'Aquí hay otro error muy común: una palabra mal escrita. Toca la línea con el error.',
        lines: [
          'print("Turno 1")',
          'Print("Turno 2")',
          'print("Turno 3")',
        ],
        bugLineIndex: 1,
        fixedLine: 'print("Turno 2")',
        hints: [
          'Mira la primera letra de cada línea.',
          'Recuerda que `print` siempre va en minúsculas.',
          'Toca la línea 2: dice `Print` con P mayúscula.',
        ],
        feedbackCorrect: '¡Excelente! Para la computadora `Print` y `print` son dos cosas distintas.',
        feedbackWrong: 'En la línea 2 se escribió `Print` con mayúscula; debe ser `print` en minúsculas.',
        xp: 10,
      },
      {
        id: 'fund-u1-l2-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Ahora tú: escribe una línea que muestre `Pan caliente` en pantalla.',
        starterCode: '',
        solutionCode: 'print("Pan caliente")',
        tests: [
          { id: 't1', description: 'Muestra Pan caliente en pantalla', expectedStdout: 'Pan caliente' },
          { id: 't2', description: 'Usa print() en minúsculas', hidden: true, assertionCode: 'print(' },
        ],
        hints: [
          'Empieza escribiendo `print(` en minúsculas.',
          'Pon `"Pan caliente"` con comillas adentro y cierra el paréntesis.',
          'Escribe exactamente: `print("Pan caliente")`',
        ],
        feedbackCorrect: '¡Bravo! Acabas de escribir y ejecutar tu primera línea de código real.',
        feedbackWrong: 'Asegúrate de escribir `print("Pan caliente")` en minúsculas, con comillas y paréntesis.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 3: Guardar datos con nombre (Variables)
  // =========================================================================
  LessonSchema.parse({
    id: 'fund-u1-l3',
    courseId: 'fundamentos',
    unitId: 'fund-u1',
    order: 3,
    title: 'Guardar datos con nombre (Variables)',
    subtitle: 'Guarda un precio o un nombre para reutilizarlo y actualizarlo sin repetir trabajo.',
    gancho:
      'En tu bodega llevas la cuenta de lo que vendes. Necesitas anotar S/ 50 para no olvidarlo.',
    paraQue:
      'Esto sirve para guardar un dato con nombre y usarlo o cambiarlo después.',
    conceptAnalogy:
      'Una variable es una caja con etiqueta. La etiqueta dice qué hay dentro: pago. Dentro está el 50.',
    dondeDejaDeParecerse:
      'Una caja real guarda varias cosas. Una variable guarda una sola cosa. Si escribes pago = 80, el 50 se va y entra el 80.',
    analogiaAlternativa:
      'Piensa en tus contactos de WhatsApp. Guardas un número bajo la etiqueta "Mamá" para no memorizar 9 cifras.',
    contextoLocal: 'Anotar pagos y precios en tu bodega.',
    ejemploComentado: {
      title: 'Guardar y actualizar un pago en la bodega',
      language: 'python',
      lines: [
        { code: 'pago = 50', explanation: 'Guarda 50 en la caja llamada pago.' },
        { code: 'pago = 80', explanation: 'Saca el 50 y guarda 80 en la misma caja.' },
        { code: 'print(pago)', explanation: 'Abre la caja pago y muestra 80 en pantalla.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Guardé 50 en la caja llamada pago.',
        variables: { pago: 50 },
      },
      {
        lineIndex: 1,
        explanation: 'Reemplacé el 50 por 80 en la caja pago.',
        variables: { pago: 80 },
      },
      {
        lineIndex: 2,
        explanation: 'Abrí la caja pago y mostré 80 en pantalla.',
        variables: { pago: 80 },
        output: '80',
      },
    ],
    erroresComunes: [
      'Poner comillas al nombre en print("pago"): muestra la palabra pago en vez de abrir la caja.',
      'Usar una caja que todavía no existe: primero debes crearla con =.',
    ],
    terminosGlosario: [
      {
        term: 'Variable',
        simpleDefinition: 'Caja con etiqueta donde guardas un solo dato para usarlo después.',
        example: 'pago = 50 guarda 50 en la caja pago.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Una variable es una caja con etiqueta.',
        'El signo = guarda un valor dentro de la caja.',
        'Si guardas otro valor, reemplaza al anterior.',
      ],
      nextLessonTeaser:
        'Sigue: distinguir textos con comillas de números para sumar.',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'fund-u1-l3-ex1',
        type: 'multiple_choice',
        prompt: 'Si una variable es como un contacto en tu celular, ¿qué representa el nombre del contacto?',
        options: [
          {
            id: 'a',
            label: 'La etiqueta que te permite encontrar el dato guardado cuando lo necesites.',
            explanation: 'Exacto: el nombre identifica la caja para volver a usar su contenido.',
          },
          {
            id: 'b',
            label: 'Un texto decorativo que el programa ignora.',
            explanation: 'Al contrario, el programa usa ese nombre exacto para buscar el dato.',
          },
          {
            id: 'c',
            label: 'El modelo del celular.',
            explanation: 'Las variables guardan datos de tu programa, no información del aparato.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa para qué guardas "Bodega" o "Doctor" en tus contactos.',
          'Sirve para encontrar el dato rápidamente por su nombre.',
          'Elige la primera opción: "La etiqueta que te permite encontrar el dato guardado...".',
        ],
        feedbackCorrect: '¡Exacto! Elegir buenos nombres hace que tu código se lea casi como español.',
        feedbackWrong: 'El nombre de la variable es la etiqueta que identifica qué dato guardaste adentro.',
        xp: 10,
      },
      {
        id: 'fund-u1-l3-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Guarda el nombre `"Doña Rosa"` dentro de la variable `clienta`.',
        codeTemplate: 'clienta ___ "Doña Rosa"\nprint(clienta)',
        options: ['=', '==', ':', '+'],
        answer: '=',
        expectedOutput: 'Doña Rosa',
        hints: [
          'Para meter un valor en una caja usamos un solo signo igual.',
          'Dos iguales (`==`) sirven para comparar, no para guardar.',
          'Elige la ficha `=`.',
        ],
        feedbackCorrect: 'Muy bien. El signo `=` guarda `"Doña Rosa"` dentro de `clienta`.',
        feedbackWrong: 'Asegúrate de elegir `=` (un solo signo igual) para guardar el valor en la variable.',
        xp: 10,
      },
      {
        id: 'fund-u1-l3-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: 'Fíjate bien: `barrio` NO lleva comillas dentro de `print()`. ¿Qué aparece en pantalla?',
        code: 'barrio = "Miraflores"\nprint(barrio)',
        options: ['Miraflores', 'barrio', '"barrio"'],
        correctOutput: 'Miraflores',
        hints: [
          'Cuando escribes el nombre sin comillas, la computadora abre la caja.',
          '¿Qué guardamos dentro de la caja `barrio` en la línea 1?',
          'Elige `Miraflores`.',
        ],
        feedbackCorrect: 'Exacto. Sin comillas, `print(barrio)` muestra el contenido de la variable.',
        feedbackWrong: 'Como `barrio` no tiene comillas, muestra lo que guardaste dentro: `Miraflores`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l3-ex4',
        type: 'predict_output',
        language: 'python',
        prompt: 'El pasaje del mototaxi subió de 3 a 4 soles. ¿Qué imprime al final?',
        code: 'pasaje = 3\npasaje = 4\nprint(pasaje)',
        options: ['4', '3', '7'],
        correctOutput: '4',
        hints: [
          'Una variable solo guarda un valor a la vez.',
          'La línea 2 reemplaza el `3` anterior por `4`.',
          'Elige `4`.',
        ],
        feedbackCorrect: 'Correcto. Por eso se llaman "variables": su contenido puede variar.',
        feedbackWrong: 'Al asignar `pasaje = 4`, el valor `3` se reemplaza y se imprime `4`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l3-ex5',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena las líneas para guardar el nombre del repartidor y luego mostrarlo.',
        items: ['print(repartidor)', 'repartidor = "Carlos"'],
        correctOrder: ['repartidor = "Carlos"', 'print(repartidor)'],
        hints: [
          'No puedes leer una caja antes de haberla llenado.',
          'Primero va la línea con `=`.',
          'Orden: 1) `repartidor = "Carlos"`, 2) `print(repartidor)`.',
        ],
        feedbackCorrect: 'Perfecto. Siempre creamos la variable antes de imprimirla.',
        feedbackWrong: 'Primero crea `repartidor = "Carlos"` y después muéstralo con `print(repartidor)`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l3-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Un error muy común: el nombre de abajo no coincide con el de arriba. Toca la línea con el error.',
        lines: ['precio_pan = 2', 'print(precio_pans)'],
        bugLineIndex: 1,
        fixedLine: 'print(precio_pan)',
        hints: [
          'Compara letra por letra `precio_pan` arriba y abajo.',
          'En la línea 2 sobra una letra al final.',
          'Toca la línea 2: dice `precio_pans` en lugar de `precio_pan`.',
        ],
        feedbackCorrect: 'Buen ojo. Una sola letra de diferencia hace que Python no encuentre la variable.',
        feedbackWrong: 'Mira la línea 2: sobra la `s` al final de `precio_pan`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l3-ex7',
        type: 'match_pairs',
        prompt: 'Une cada parte de `pasaje = 5` con su papel.',
        pairs: [
          { id: 'p1', left: 'pasaje', right: 'Nombre de la variable' },
          { id: 'p2', left: '=', right: 'Guarda el dato en la caja' },
          { id: 'p3', left: '5', right: 'Valor guardado adentro' },
        ],
        hints: [
          'A la izquierda del `=` siempre va el nombre.',
          'A la derecha del `=` siempre va el valor.',
          'pasaje -> nombre, = -> guarda, 5 -> valor.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya lees cualquier asignación sin dudar.',
        feedbackWrong: 'Recuerda: izquierda es el nombre, `=` guarda y derecha es el valor.',
        xp: 10,
      },
      {
        id: 'fund-u1-l3-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Crea una variable `bodega` con `"Don Pepe"` y muéstrala con `print(bodega)`.',
        starterCode: '',
        solutionCode: 'bodega = "Don Pepe"\nprint(bodega)',
        tests: [
          { id: 't1', description: 'Crea la variable bodega', assertionCode: 'bodega' },
          { id: 't2', description: 'Muestra Don Pepe en pantalla', expectedStdout: 'Don Pepe' },
        ],
        hints: [
          'En la línea 1 escribe: `bodega = "Don Pepe"`.',
          'En la línea 2 escribe `print(bodega)` sin comillas alrededor de `bodega`.',
          'Solución completa:\n`bodega = "Don Pepe"`\n`print(bodega)`',
        ],
        feedbackCorrect: '¡Excelente! Ya creas y lees tus propias variables.',
        feedbackWrong: 'Asegúrate de escribir `bodega = "Don Pepe"` en la línea 1 y `print(bodega)` en la línea 2.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 4: Texto y números (cada dato en su lugar)
  // =========================================================================
  LessonSchema.parse({
    id: 'fund-u1-l4',
    courseId: 'fundamentos',
    unitId: 'fund-u1',
    order: 4,
    title: 'Texto y números: cada dato en su lugar',
    subtitle: 'Distingue cuándo usar comillas (texto) y cuándo escribir números puros para calcular.',
    gancho:
      'En una boleta de la bodega, "Leche" se lee y 5 se suma. No son iguales.',
    paraQue:
      'Esto sirve para que la computadora sepa qué datos puede sumar y cuáles solo debe leer.',
    conceptAnalogy:
      'Usas distintos recipientes en casa. Una libreta guarda texto con comillas (string). Una billetera guarda números libres para sumar.',
    dondeDejaDeParecerse:
      'En papel escribes "5" y entiendes que es un número. En código, "5" con comillas es texto y no se puede sumar con 2.',
    analogiaAlternativa:
      'El número "245" de tu puerta es solo texto. En cambio, 245 soles en tu bolsillo sí se pueden sumar.',
    contextoLocal: 'Boletas de bodega y precios en soles.',
    ejemploComentado: {
      title: 'Texto y número en una boleta',
      language: 'python',
      lines: [
        { code: 'producto = "Leche"', explanation: 'Guarda el texto "Leche" con comillas.' },
        { code: 'precio = 5', explanation: 'Guarda el número 5 sin comillas.' },
        { code: 'print(precio + 2)', explanation: 'Suma 5 + 2 y muestra 7.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Guardé el texto "Leche" en la caja producto.',
        variables: { producto: '"Leche"' },
      },
      {
        lineIndex: 1,
        explanation: 'Guardé el número 5 en la caja precio.',
        variables: { producto: '"Leche"', precio: 5 },
      },
      {
        lineIndex: 2,
        explanation: 'Sumé 5 + 2 porque precio es un número, y mostré 7.',
        variables: { producto: '"Leche"', precio: 5 },
        output: '7',
      },
    ],
    erroresComunes: [
      'Poner comillas a un número ("5") y luego intentar sumarlo.',
      'Olvidar cerrar las comillas al final de un texto.',
    ],
    terminosGlosario: [
      {
        term: 'String',
        simpleDefinition: 'Dato de texto (palabras o frases) rodeado siempre de comillas.',
        example: '"Pan" y "Leche" son strings.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Los textos (strings) siempre llevan comillas.',
        'Los números para calcular van sin comillas.',
        'Los decimales usan punto (3.50), no coma.',
      ],
      nextLessonTeaser:
        'Sigue: calcular totales y vueltos en soles con +, - y *.',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'fund-u1-l4-ex1',
        type: 'multiple_choice',
        prompt: 'Si quieres guardar el precio de una gaseosa (3 soles) para luego sumarlo en la cuenta, ¿cómo debes escribirlo?',
        options: [
          {
            id: 'a',
            label: 'Sin comillas: `precio = 3`',
            explanation: 'Exacto: sin comillas la computadora sabe que es un número para calcular.',
          },
          {
            id: 'b',
            label: 'Con comillas: `precio = "3"`',
            explanation: 'Con comillas se vuelve texto y no servirá para sumar con números.',
          },
          {
            id: 'c',
            label: 'Con letras: `precio = tres`',
            explanation: 'Para hacer cuentas la computadora necesita dígitos numéricos como `3`.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la regla: texto con comillas, números para calcular sin comillas.',
          '¿Cuál opción escribe el número 3 sin comillas?',
          'Elige la primera opción: `precio = 3`.',
        ],
        feedbackCorrect: '¡Muy bien! Así la computadora sabe que puede sumar o restar ese valor.',
        feedbackWrong: 'Para hacer cuentas, los números siempre van sin comillas: `precio = 3`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l4-ex2',
        type: 'match_pairs',
        prompt: 'Une cada dato de un pedido de delivery con su tipo correcto.',
        pairs: [
          { id: 'p1', left: '"Pollo a la brasa"', right: 'Texto (string)' },
          { id: 'p2', left: '25', right: 'Número entero' },
          { id: 'p3', left: '4.50', right: 'Número decimal (con punto)' },
        ],
        hints: [
          'El texto siempre lleva comillas.',
          'Los decimales llevan punto en lugar de coma.',
          '"Pollo a la brasa" -> texto, 25 -> entero, 4.50 -> decimal.',
        ],
        feedbackCorrect: 'Excelente. Ya distingues los tipos de datos de cualquier boleta.',
        feedbackWrong: 'Recuerda: comillas = texto, sin punto = entero, con punto = decimal.',
        xp: 10,
      },
      {
        id: 'fund-u1-l4-ex3',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Guarda el precio del arroz (4 soles) como un número.',
        codeTemplate: 'precio_arroz = ___\nprint(precio_arroz)',
        options: ['4', '"4"', 'cuatro', 'soles'],
        answer: '4',
        expectedOutput: '4',
        hints: [
          'Es un número para hacer cuentas, así que va sin comillas.',
          'No uses palabras ni comillas alrededor del 4.',
          'Elige la ficha `4`.',
        ],
        feedbackCorrect: 'Correcto. `4` sin comillas está listo para sumar o multiplicar.',
        feedbackWrong: 'Asegúrate de elegir `4` sin comillas para que sea un número.',
        xp: 10,
      },
      {
        id: 'fund-u1-l4-ex4',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Guarda el nombre del producto `"Azúcar"` como texto (string).',
        codeTemplate: 'producto = ___\nprint(producto)',
        options: ['"Azúcar"', 'Azúcar', '10', 'producto'],
        answer: '"Azúcar"',
        expectedOutput: 'Azúcar',
        hints: [
          'Como es una palabra, necesita comillas alrededor.',
          'Sin comillas, Python pensaría que buscas otra variable.',
          'Elige la ficha `"Azúcar"`.',
        ],
        feedbackCorrect: 'Muy bien. Las comillas convierten `"Azúcar"` en un string válido.',
        feedbackWrong: 'Asegúrate de elegir `"Azúcar"` con comillas alrededor.',
        xp: 10,
      },
      {
        id: 'fund-u1-l4-ex5',
        type: 'predict_output',
        language: 'python',
        prompt: 'Si compras pan por 3 soles y queso por 6 soles, ¿qué muestra este programa?',
        code: 'pan = 3\nqueso = 6\nprint(pan + queso)',
        options: ['9', '36', 'pan + queso'],
        correctOutput: '9',
        hints: [
          'Ni `3` ni `6` tienen comillas, así que son números.',
          'El signo `+` suma ambos valores.',
          '3 + 6 da `9`.',
        ],
        feedbackCorrect: 'Exacto. Como son números puros, Python suma `3 + 6` y muestra `9`.',
        feedbackWrong: 'Como no tienen comillas, Python suma `3 + 6` y muestra `9`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l4-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Falta cerrar las comillas en una línea. Toca la línea que tiene el error.',
        lines: ['cliente = "Señor Luis', 'total = 15', 'print(total)'],
        bugLineIndex: 0,
        fixedLine: 'cliente = "Señor Luis"',
        hints: [
          'Revisa la línea que guarda texto.',
          'Toda comilla que abre `"` debe tener su pareja al final.',
          'Toca la línea 1: falta `"` después de `Luis`.',
        ],
        feedbackCorrect: 'Buen ojo. Cerrar siempre las comillas evita errores de sintaxis.',
        feedbackWrong: 'Mira el final de la línea 1: falta la comilla `"` después de `Luis`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l4-ex7',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena las líneas para guardar un precio con decimales y mostrarlo.',
        items: ['print(kilo_papa)', 'kilo_papa = 2.5'],
        correctOrder: ['kilo_papa = 2.5', 'print(kilo_papa)'],
        hints: [
          'Primero guardas el valor con `=`.',
          'Nota que los decimales usan punto (`2.5`), no coma.',
          'Orden: 1) `kilo_papa = 2.5`, 2) `print(kilo_papa)`.',
        ],
        feedbackCorrect: 'Perfecto. Recuerda siempre usar punto para los céntimos (`2.5`).',
        feedbackWrong: 'Primero define `kilo_papa = 2.5` y luego imprímelo con `print(kilo_papa)`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l4-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Guarda `precio_huevo = 8` (sin comillas) y muéstralo con `print(precio_huevo)`.',
        starterCode: '',
        solutionCode: 'precio_huevo = 8\nprint(precio_huevo)',
        tests: [
          { id: 't1', description: 'Define precio_huevo = 8', assertionCode: 'precio_huevo' },
          { id: 't2', description: 'Imprime 8 en pantalla', expectedStdout: '8' },
        ],
        hints: [
          'Línea 1: `precio_huevo = 8` (sin comillas).',
          'Línea 2: `print(precio_huevo)`.',
          'Solución:\n`precio_huevo = 8`\n`print(precio_huevo)`',
        ],
        feedbackCorrect: '¡Muy bien! Ya sabes guardar textos y números en su formato correcto.',
        feedbackWrong: 'Escribe `precio_huevo = 8` en la línea 1 y `print(precio_huevo)` en la línea 2.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 5: Hacer cuentas reales (+, -, *)
  // =========================================================================
  LessonSchema.parse({
    id: 'fund-u1-l5',
    courseId: 'fundamentos',
    unitId: 'fund-u1',
    order: 5,
    title: 'Hacer cuentas reales (+, -, *)',
    subtitle: 'Calcula totales y vueltos en soles automáticamente con operadores.',
    gancho:
      'Compras 4 panes de S/ 3 y pagas con S/ 20. Haces dos cuentas: multiplicar y restar.',
    paraQue:
      'Esto sirve para calcular totales y vueltos solos, sin equivocarte al sumar a mano.',
    conceptAnalogy:
      'Los operadores son los botones de una calculadora (+, -, *). Trabajan directo con los números de tus cajas.',
    dondeDejaDeParecerse:
      'En una calculadora común presionas "x" para multiplicar. En código, la "x" es una letra: para multiplicar usas el asterisco (*).',
    analogiaAlternativa:
      'Es como una hoja de Excel de la bodega. Escribes total = precio * cantidad y la cuenta se calcula sola.',
    contextoLocal: 'Compras y vueltos de billetes de S/ 20 en la bodega.',
    ejemploComentado: {
      title: 'Calcular el vuelto en soles',
      language: 'python',
      lines: [
        { code: 'pago = 20', explanation: 'Guarda 20 en la caja pago.' },
        { code: 'compra = 14', explanation: 'Guarda 14 en la caja compra.' },
        { code: 'vuelto = pago - compra', explanation: 'Resta 20 - 14 y guarda 6 en vuelto.' },
        { code: 'print(vuelto)', explanation: 'Muestra 6 en pantalla.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Guardé el billete de S/ 20 en la caja pago.',
        variables: { pago: 20 },
      },
      {
        lineIndex: 1,
        explanation: 'Guardé el gasto de S/ 14 en la caja compra.',
        variables: { pago: 20, compra: 14 },
      },
      {
        lineIndex: 2,
        explanation: 'Resté 20 - 14 y guardé 6 en la caja vuelto.',
        variables: { pago: 20, compra: 14, vuelto: 6 },
      },
      {
        lineIndex: 3,
        explanation: 'Abrí la caja vuelto y mostré 6 en pantalla.',
        variables: { pago: 20, compra: 14, vuelto: 6 },
        output: '6',
      },
    ],
    erroresComunes: [
      'Usar la letra x en vez del asterisco * para multiplicar.',
      'Invertir la resta (compra - pago) y sacar un vuelto negativo.',
    ],
    terminosGlosario: [
      {
        term: 'Operador',
        simpleDefinition: 'Símbolo que hace una cuenta entre dos datos: sumar (+), restar (-) o multiplicar (*).',
        example: 'En precio * 3, el * es el operador de multiplicación.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Usamos + para sumar, - para restar y * para multiplicar.',
        'Nunca usamos la letra x para multiplicar.',
        'Puedes guardar el resultado en una caja nueva como vuelto.',
      ],
      nextLessonTeaser:
        'Sigue: tu mini proyecto de caja registradora para la bodega.',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'fund-u1-l5-ex1',
        type: 'multiple_choice',
        prompt: 'Si pagas con S/ 20 una compra de S/ 14, ¿qué operación te da el vuelto?',
        options: [
          {
            id: 'a',
            label: 'Restar: `pago - compra`',
            explanation: 'Exacto: a lo que entregas le restas lo que costó la compra.',
          },
          {
            id: 'b',
            label: 'Sumar: `pago + compra`',
            explanation: 'Sumar te daría 34 soles en vez del vuelto.',
          },
          {
            id: 'c',
            label: 'Multiplicar: `pago * compra`',
            explanation: 'Multiplicar te daría 280 soles, no el vuelto.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa qué cuenta haces cuando recibes vuelto en la bodega.',
          'Al billete de 20 le quitas los 14 de la compra.',
          'Elige la primera opción: `pago - compra`.',
        ],
        feedbackCorrect: '¡Claro y directo! El código refleja exactamente la cuenta que ya sabes hacer.',
        feedbackWrong: 'Para calcular el vuelto restamos el gasto al billete entregado: `pago - compra`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l5-ex2',
        type: 'match_pairs',
        prompt: 'Une cada operador con la cuenta que realiza.',
        pairs: [
          { id: 'p1', left: '+', right: 'Sumar precios' },
          { id: 'p2', left: '-', right: 'Restar para calcular vuelto' },
          { id: 'p3', left: '*', right: 'Multiplicar precio por cantidad' },
        ],
        hints: [
          'El asterisco `*` reemplaza a la "x" de la escuela.',
          '`+` suma y `-` resta igual que en una calculadora.',
          '+ -> sumar, - -> restar, * -> multiplicar.',
        ],
        feedbackCorrect: 'Exacto. Con esos tres operadores resuelves la mayoría de cuentas cotidianas.',
        feedbackWrong: 'Recuerda: `+` suma, `-` resta y `*` multiplica.',
        xp: 10,
      },
      {
        id: 'fund-u1-l5-ex3',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Compras 4 gaseosas a S/ 3 cada una. Completa la multiplicación.',
        codeTemplate: 'precio = 3\ncantidad = 4\ntotal = precio ___ cantidad\nprint(total)',
        options: ['*', 'x', '+', '-'],
        answer: '*',
        expectedOutput: '12',
        hints: [
          'En programación no usamos `x` para multiplicar.',
          'Usa el asterisco.',
          'Elige la ficha `*`.',
        ],
        feedbackCorrect: 'Muy bien. `3 * 4` guarda `12` soles en `total`.',
        feedbackWrong: 'Asegúrate de elegir `*` (asterisco), no la letra `x`, para multiplicar.',
        xp: 10,
      },
      {
        id: 'fund-u1-l5-ex4',
        type: 'predict_output',
        language: 'python',
        prompt: 'Pagas un pasaje de mototaxi de S/ 4 con una moneda de S/ 5. ¿Qué imprime?',
        code: 'moneda = 5\npasaje = 4\nprint(moneda - pasaje)',
        options: ['1', '9', '20'],
        correctOutput: '1',
        hints: [
          'El operador `-` resta `pasaje` a `moneda`.',
          '5 menos 4 es 1.',
          'Elige `1`.',
        ],
        feedbackCorrect: 'Exacto: 1 sol de vuelto.',
        feedbackWrong: 'Al restar `5 - 4`, el programa muestra `1`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l5-ex5',
        type: 'predict_output',
        language: 'python',
        prompt: 'Compras un pan (S/ 2) y un café (S/ 4). ¿Qué imprime este código?',
        code: 'pan = 2\ncafe = 4\ntotal = pan + cafe\nprint(total)',
        options: ['6', '24', '8'],
        correctOutput: '6',
        hints: [
          'Ambos son números sin comillas.',
          'El operador `+` los suma: 2 + 4.',
          'Elige `6`.',
        ],
        feedbackCorrect: 'Correcto. El desayuno sale S/ 6.',
        feedbackWrong: '`2 + 4` se guarda en `total` y al imprimir muestra `6`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l5-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Alguien escribió la multiplicación como en un cuaderno escolar. Toca la línea con el error.',
        lines: [
          'empanada = 5',
          'cantidad = 3',
          'total = empanada x cantidad',
          'print(total)',
        ],
        bugLineIndex: 2,
        fixedLine: 'total = empanada * cantidad',
        hints: [
          'Revisa el símbolo que une `empanada` y `cantidad`.',
          'En código, multiplicar se escribe con `*`, no con `x`.',
          'Toca la línea 3 (`total = empanada x cantidad`).',
        ],
        feedbackCorrect: 'Buen ojo. Al cambiar `x` por `*`, Python calcula los 15 soles sin error.',
        feedbackWrong: 'En la línea 3 se usó la letra `x` en lugar del operador `*`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l5-ex7',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena los pasos para calcular cuánto cuestan 2 menús de S/ 12.',
        items: ['print(total)', 'total = menu * 2', 'menu = 12'],
        correctOrder: ['menu = 12', 'total = menu * 2', 'print(total)'],
        hints: [
          'Primero guardas el precio de un menú.',
          'Luego multiplicas y al final muestras el resultado.',
          'Orden: 1) `menu = 12`, 2) `total = menu * 2`, 3) `print(total)`.',
        ],
        feedbackCorrect: 'Excelente orden. Paso a paso y sin saltarse nada.',
        feedbackWrong: 'Primero `menu = 12`, luego `total = menu * 2` y al final `print(total)`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l5-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Con `billete = 20` y `gasto = 13`, guarda `vuelto = billete - gasto` e imprime `vuelto`.',
        starterCode: 'billete = 20\ngasto = 13\n',
        solutionCode: 'billete = 20\ngasto = 13\nvuelto = billete - gasto\nprint(vuelto)',
        tests: [
          { id: 't1', description: 'Define la variable vuelto', assertionCode: 'vuelto' },
          { id: 't2', description: 'Muestra 7 soles de vuelto', expectedStdout: '7' },
        ],
        hints: [
          'En la línea 3 escribe `vuelto = billete - gasto`.',
          'En la línea 4 escribe `print(vuelto)`.',
          'Solución:\n`vuelto = billete - gasto`\n`print(vuelto)`',
        ],
        feedbackCorrect: '¡Perfecto! 7 soles de vuelto exactos.',
        feedbackWrong: 'Asegúrate de agregar `vuelto = billete - gasto` y `print(vuelto)` para mostrar `7`.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 6: Repaso y Mini Proyecto — Calculadora de vuelto en la bodega
  // =========================================================================
  LessonSchema.parse({
    id: 'fund-u1-l6',
    courseId: 'fundamentos',
    unitId: 'fund-u1',
    order: 6,
    title: 'Repaso y mini proyecto: Caja de la bodega',
    subtitle: 'Repasa toda la Unidad 1 y arma una calculadora real de compra y vuelto en soles.',
    gancho:
      'Un cliente paga S/ 50 por una compra de S/ 32. Vamos a calcular su vuelto exacto.',
    paraQue:
      'Esto sirve para unir todo lo aprendido en un programa real que cobra y devuelve vuelto.',
    conceptAnalogy:
      'En la caja de la bodega sigues siempre tres pasos: anotas los datos, restas y muestras el vuelto.',
    dondeDejaDeParecerse:
      'Un cajero humano recuerda el vuelto en su cabeza. Tu programa no muestra nada hasta que escribes print(vuelto).',
    analogiaAlternativa:
      'Es tu propia caja registradora de bolsillo. Solo recibe el pago, resta el gasto y muestra el vuelto.',
    contextoLocal: 'Caja registradora de bodega en soles (S/).',
    ejemploComentado: {
      title: 'Mini caja registradora completa',
      language: 'python',
      lines: [
        { code: 'pago = 50', explanation: 'Guarda el billete de S/ 50.' },
        { code: 'compra = 32', explanation: 'Guarda el total de S/ 32.' },
        { code: 'vuelto = pago - compra', explanation: 'Resta 50 - 32 y guarda 18 en vuelto.' },
        { code: 'print(vuelto)', explanation: 'Muestra 18 en la pantalla.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Guardé 50 en la caja pago.',
        variables: { pago: 50 },
      },
      {
        lineIndex: 1,
        explanation: 'Guardé 32 en la caja compra.',
        variables: { pago: 50, compra: 32 },
      },
      {
        lineIndex: 2,
        explanation: 'Calculé 50 - 32 y guardé 18 en vuelto.',
        variables: { pago: 50, compra: 32, vuelto: 18 },
      },
      {
        lineIndex: 3,
        explanation: 'Mostré el vuelto final (18) en pantalla.',
        variables: { pago: 50, compra: 32, vuelto: 18 },
        output: '18',
      },
    ],
    erroresComunes: [
      'Olvidar mostrar el resultado final con print(vuelto).',
      'Escribir mal una letra en el nombre de una caja.',
    ],
    terminosGlosario: [],
    resumen: {
      learnedPoints: [
        'Uniste pasos, print(), variables, números y operadores.',
        'Ya lees código línea por línea y encuentras errores.',
        'Armaste tu primera calculadora real de vuelto.',
      ],
      nextLessonTeaser:
        'Sigue: Unidad 2, donde tu programa tomará decisiones solo.',
    },
    estimatedMinutes: 6,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'fund-u1-l6-ex1',
        type: 'multiple_choice',
        prompt: 'Repaso rápido: ¿cuál es el orden lógico correcto para cualquier programa de cálculo?',
        options: [
          {
            id: 'a',
            label: 'Guardar los datos → Hacer la cuenta → Mostrar el resultado.',
            explanation: 'Exacto: entrada, proceso y salida.',
          },
          {
            id: 'b',
            label: 'Mostrar el resultado → Guardar los datos → Hacer la cuenta.',
            explanation: 'No puedes mostrar un resultado antes de haberlo calculado.',
          },
          {
            id: 'c',
            label: 'El orden no importa, la computadora lo adivina.',
            explanation: 'La computadora siempre ejecuta estrictamente de arriba hacia abajo.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda cómo funciona un algoritmo: primero necesitas los datos.',
          'Imprimir el resultado siempre va al final.',
          'Elige la primera opción: Guardar -> Calcular -> Mostrar.',
        ],
        feedbackCorrect: '¡Excelente! Ese patrón (datos -> cálculo -> salida) sirve para casi cualquier programa.',
        feedbackWrong: 'Siempre seguimos este orden: guardar datos, calcular y al final mostrar.',
        xp: 10,
      },
      {
        id: 'fund-u1-l6-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Repaso de variables: guarda el nombre `"Bodega Central"` en `tienda`.',
        codeTemplate: 'tienda ___ "Bodega Central"\nprint(tienda)',
        options: ['=', '==', '*', '-'],
        answer: '=',
        expectedOutput: 'Bodega Central',
        hints: [
          'Usa el signo para guardar datos en una variable.',
          'Es un solo signo igual.',
          'Elige la ficha `=`.',
        ],
        feedbackCorrect: '¡Al instante! Ya dominas la asignación de variables.',
        feedbackWrong: 'Asegúrate de elegir `=` para guardar `"Bodega Central"` en `tienda`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l6-ex3',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Repaso de cuentas: 5 empanadas a S/ 4 cada una. Completa el operador.',
        codeTemplate: 'precio = 4\ncantidad = 5\ntotal = precio ___ cantidad\nprint(total)',
        options: ['*', 'x', '+', '-'],
        answer: '*',
        expectedOutput: '20',
        hints: [
          'Necesitas multiplicar precio por cantidad.',
          'En código multiplicar es un asterisco, nunca `x`.',
          'Elige la ficha `*`.',
        ],
        feedbackCorrect: 'Correcto: S/ 20 en total.',
        feedbackWrong: 'Elige `*` para multiplicar `precio` por `cantidad`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l6-ex4',
        type: 'predict_output',
        language: 'python',
        prompt: 'Un cliente paga S/ 10 por un pan con chicharrón de S/ 8. ¿Qué imprime?',
        code: 'pago = 10\nprecio = 8\nprint(pago - precio)',
        options: ['2', '18', '80'],
        correctOutput: '2',
        hints: [
          'Fíjate en el operador `-` dentro de `print()`.',
          '10 menos 8 es 2.',
          'Elige `2`.',
        ],
        feedbackCorrect: 'Exacto: S/ 2 de vuelto.',
        feedbackWrong: 'Al restar `10 - 8` el programa imprime `2`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l6-ex5',
        type: 'find_bug',
        language: 'python',
        prompt: 'Antes de abrir la caja, encuentra el error en este pequeño ticket.',
        lines: [
          'pago = 50',
          'compra = 35',
          'vuelto = pago - compra',
          'prnt(vuelto)',
        ],
        bugLineIndex: 3,
        fixedLine: 'print(vuelto)',
        hints: [
          'Revisa las letras de la última línea.',
          'Falta una vocal en la instrucción para mostrar en pantalla.',
          'Toca la línea 4: dice `prnt(vuelto)` en lugar de `print(vuelto)`.',
        ],
        feedbackCorrect: '¡Buen ojo! Ya detectas errores de escritura en segundos.',
        feedbackWrong: 'Mira la línea 4: le falta la `i` a `print(vuelto)`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l6-ex6',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena los pasos del ticket de la bodega.',
        items: ['print(vuelto)', 'vuelto = pago - compra', 'pago = 20', 'compra = 11'],
        correctOrder: ['pago = 20', 'compra = 11', 'vuelto = pago - compra', 'print(vuelto)'],
        hints: [
          'Primero define `pago` y `compra`.',
          'Después calcula `vuelto` y al final imprímelo.',
          'Orden: `pago = 20`, `compra = 11`, `vuelto = pago - compra`, `print(vuelto)`.',
        ],
        feedbackCorrect: 'Impecable. Ya estás listo para tu mini proyecto.',
        feedbackWrong: 'Primero crea `pago` y `compra`, luego calcula `vuelto` y al final usa `print(vuelto)`.',
        xp: 10,
      },
      {
        id: 'fund-u1-l6-ex7',
        type: 'match_pairs',
        prompt: 'Último repaso de vocabulario de la Unidad 1.',
        pairs: [
          { id: 'p1', left: 'Algoritmo', right: 'Pasos ordenados para resolver una tarea' },
          { id: 'p2', left: 'Variable', right: 'Caja con etiqueta que guarda un dato' },
          { id: 'p3', left: 'String', right: 'Dato de texto rodeado de comillas' },
        ],
        hints: [
          'Piensa en la receta, la caja y el texto entre comillas.',
          'String siempre es texto.',
          'Algoritmo -> pasos, Variable -> caja con etiqueta, String -> texto con comillas.',
        ],
        feedbackCorrect: '¡Vocabulario dominado sin jerga confusa!',
        feedbackWrong: 'Asocia algoritmo con pasos, variable con caja con etiqueta y string con texto.',
        xp: 10,
      },
      {
        id: 'fund-u1-l6-ex8',
        type: 'mini_project',
        language: 'python',
        prompt: 'Mini proyecto final: calcula y muestra el vuelto de un cliente que paga S/ 50 por una compra de S/ 32.',
        title: 'Calculadora de vuelto en la bodega',
        brief:
          'Tienes `pago = 50` y `compra = 32`. Crea la variable `vuelto = pago - compra` y muéstrala con `print(vuelto)` (debe mostrar `18`). Luego marca la lista.',
        starterCode: 'pago = 50\ncompra = 32\n',
        solutionCode: 'pago = 50\ncompra = 32\nvuelto = pago - compra\nprint(vuelto)',
        checklist: [
          'Calcular vuelto restando pago - compra',
          'Mostrar el vuelto en pantalla usando print(vuelto)',
        ],
        tests: [
          { id: 'p1', description: 'Define la variable vuelto', assertionCode: 'vuelto' },
          { id: 'p2', description: 'Muestra 18 soles de vuelto', expectedStdout: '18' },
        ],
        hints: [
          'En la línea 3 escribe `vuelto = pago - compra`.',
          'En la línea 4 escribe `print(vuelto)`.',
          'No olvides marcar las dos casillas de la lista de verificación antes de comprobar.',
        ],
        feedbackCorrect: '¡Felicidades! Terminaste la Unidad 1 con tu propia calculadora de vuelto en soles.',
        feedbackWrong: 'Verifica que escribiste `vuelto = pago - compra`, `print(vuelto)` y marcaste ambas casillas.',
        xp: 35,
      },
    ],
  }),
];
