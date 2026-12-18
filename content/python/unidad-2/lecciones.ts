import { LessonSchema, type Lesson } from '@/features/exercises/schema';

export const PYTHON_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Varios caminos con elif
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u2-l1',
    courseId: 'python',
    unitId: 'py-u2',
    order: 1,
    title: 'Varios caminos con elif',
    subtitle: 'Elige entre tres o más opciones en orden usando `if`, `elif` y `else`.',
    gancho:
      'En una app de delivery no siempre hay solo dos tarifas: si compras mucho el envío es gratis; si compras regular cuesta S/ 3; si es poco, S/ 6.',
    conceptAnalogy:
      '`elif` (abreviatura de "si no, si...") es como una escalera de preguntas: Python prueba la primera y, apenas encuentra una verdadera, entra ahí y salta las demás.',
    analogiaAlternativa:
      'Piensa en elegir cómo ir al mercado: si llueve fuerte tomas mototaxi; si no, si está lejos tomas bus; y si no, vas caminando.',
    contextoLocal: 'Tarifas de delivery por monto de compra y promociones de bodega en soles.',
    ejemploComentado: {
      title: 'Calcular el costo de envío según tu compra',
      language: 'python',
      lines: [
        { code: 'compra = 25', explanation: 'Guardamos el total de la compra en soles.' },
        { code: 'if compra >= 40:', explanation: 'Primera pregunta: ¿llega a S/ 40? Aquí es falso.' },
        { code: '    print("Envío gratis")', explanation: 'Se salta porque 25 no es mayor o igual que 40.' },
        { code: 'elif compra >= 20:', explanation: 'Segunda pregunta: ¿llega a S/ 20? ¡Sí, es verdadero!' },
        { code: '    print("Envío S/ 3")', explanation: 'Imprime este mensaje y termina la decisión.' },
        { code: 'else:', explanation: 'Plan final solo si ninguna pregunta anterior se cumplió.' },
        { code: '    print("Envío S/ 6")', explanation: 'No se ejecuta porque ya entró al `elif`.' },
      ],
    },
    erroresComunes: [
      'Escribir `else if` en dos palabras (en Python siempre se escribe junto: `elif`).',
      'Olvidar la condición o los dos puntos `:` al final de la línea `elif`.',
    ],
    terminosGlosario: [
      {
        term: 'elif',
        simpleDefinition:
          'Palabra clave de Python que significa "si no se cumplió lo anterior, prueba esta otra condición".',
        example: 'elif compra >= 20:',
      },
    ],
    resumen: {
      learnedPoints: [
        'Usa `elif` cuando necesites evaluar más de dos caminos posibles.',
        'Python evalúa de arriba hacia abajo y ejecuta solo el primer bloque que se cumpla.',
        'Recuerda: `elif` lleva condición y dos puntos `:`; `else:` nunca lleva condición.',
      ],
      nextLessonTeaser:
        'En la próxima lección recorrerás todos los productos de una lista automáticamente con un bucle `for`.',
    },
    estimatedMinutes: 4,
    xpReward: 35,
    isMiniProject: false,
    exercises: [
      {
        id: 'py-u2-l1-ex1',
        type: 'multiple_choice',
        prompt: '¿Cuándo conviene usar `elif` en lugar de solo `if` y `else`?',
        options: [
          {
            id: 'a',
            label: 'Cuando tienes tres o más caminos posibles para elegir.',
            explanation: 'Exacto: `if` y `else` cubren dos caminos; `elif` agrega opciones intermedias.',
          },
          {
            id: 'b',
            label: 'Cuando quieres repetir un mensaje diez veces seguidas.',
            explanation: 'Para repetir tareas se usan bucles, no `elif`.',
          },
          {
            id: 'c',
            label: 'Cuando quieres guardar una lista de precios.',
            explanation: 'Las listas usan corchetes `[ ]`; `elif` sirve para tomar decisiones.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el ejemplo de las tres tarifas de delivery.',
          'Con solo `if` y `else` únicamente puedes separar en dos casos.',
          'Elige la opción que menciona tres o más caminos posibles.',
        ],
        feedbackCorrect: '¡Muy bien! `elif` te permite manejar tantos casos como necesites de forma ordenada.',
        feedbackWrong:
          '`elif` sirve específicamente para evaluar caminos adicionales cuando tienes tres o más opciones.',
        xp: 10,
      },
      {
        id: 'py-u2-l1-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa la palabra clave de Python para probar una segunda condición.',
        codeTemplate: 'if compra >= 50:\n    print("Descuento grande")\n___ compra >= 20:\n    print("Descuento pequeño")',
        options: ['elif', 'else if', 'else', 'when'],
        answer: 'elif',
        hints: [
          'En Python es una sola palabra corta de 4 letras.',
          'Une el inicio de `else` con `if`.',
          'Elige `elif`.',
        ],
        feedbackCorrect: 'Exacto. En Python siempre se escribe junto: `elif`.',
        feedbackWrong:
          'Python no acepta `else if` separado ni `else` con condición: usa `elif`.',
        xp: 10,
      },
      {
        id: 'py-u2-l1-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: 'Si `compra = 12`, ¿qué tarifa de delivery saldrá en pantalla?',
        code: 'compra = 12\nif compra >= 40:\n    print("Gratis")\nelif compra >= 20:\n    print("S/ 3")\nelse:\n    print("S/ 6")',
        options: ['S/ 6', 'S/ 3', 'Gratis'],
        correctOutput: 'S/ 6',
        hints: [
          'Prueba en orden: ¿12 es mayor o igual que 40? No. ¿12 es mayor o igual que 20? Tampoco.',
          'Cuando ninguna condición se cumple, Python entra al `else:`.',
          'Muestra `S/ 6`.',
        ],
        feedbackCorrect: '¡Correcto! Al no cumplirse `if` ni `elif`, cae en el `else` y muestra `S/ 6`.',
        feedbackWrong:
          '12 no llega ni a 40 ni a 20, así que Python salta ambos y ejecuta el `else`: `S/ 6`.',
        xp: 10,
      },
      {
        id: 'py-u2-l1-ex4',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué imprime si `compra = 45`? Recuerda que Python entra solo al primer camino verdadero.',
        code: 'compra = 45\nif compra >= 40:\n    print("Gratis")\nelif compra >= 20:\n    print("S/ 3")\nelse:\n    print("S/ 6")',
        options: ['Gratis', 'Gratis\nS/ 3', 'S/ 3'],
        correctOutput: 'Gratis',
        hints: [
          '45 cumple `compra >= 40` desde la primera pregunta.',
          'Una vez que entra al `if`, Python ignora todos los `elif` y el `else` que siguen.',
          'Solo imprime `Gratis`.',
        ],
        feedbackCorrect: '¡Excelente! En una cadena `if / elif / else` siempre se ejecuta un único camino.',
        feedbackWrong:
          'Aunque 45 también es mayor que 20, Python se detiene en el primer bloque verdadero (`Gratis`).',
        xp: 10,
      },
      {
        id: 'py-u2-l1-ex5',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena el código para clasificar el pasaje según la distancia.',
        items: [
          'else:',
          'if cuadras <= 5:',
          '    print("Pasaje S/ 3")',
          'elif cuadras <= 12:',
          '    print("Pasaje S/ 5")',
          '    print("Pasaje S/ 8")',
        ],
        correctOrder: [
          'if cuadras <= 5:',
          '    print("Pasaje S/ 3")',
          'elif cuadras <= 12:',
          '    print("Pasaje S/ 5")',
          'else:',
          '    print("Pasaje S/ 8")',
        ],
        hints: [
          'Empieza por `if cuadras <= 5:` seguido de `"Pasaje S/ 3"`.',
          'Luego va `elif cuadras <= 12:` con `"Pasaje S/ 5"`.',
          'Termina con `else:` y `"Pasaje S/ 8"`.',
        ],
        feedbackCorrect: '¡Muy bien! El orden de menor a mayor distancia deja la lógica clarísima.',
        feedbackWrong:
          'Coloca primero `if` (S/ 3), luego `elif` (S/ 5) y al final `else:` (S/ 8).',
        xp: 10,
      },
      {
        id: 'py-u2-l1-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Toca la línea que tiene un error de sintaxis en esta promo de bodega.',
        lines: [
          'puntos = 60',
          'if puntos >= 100:',
          '    print("Bolsa gratis")',
          'else if puntos >= 50:',
          '    print("Pan de regalo")',
        ],
        bugLineIndex: 3,
        fixedLine: 'elif puntos >= 50:',
        hints: [
          'Revisa cómo está escrita la segunda condición.',
          'Python no usa dos palabras separadas para "si no, si".',
          'Toca la línea 4 (`else if puntos >= 50:`): debe ser `elif puntos >= 50:`.',
        ],
        feedbackCorrect: 'Buen ojo. En Python siempre va junto: `elif`.',
        feedbackWrong:
          'En la línea 4 se escribió `else if` separado; en Python la sintaxis correcta es `elif`.',
        xp: 10,
      },
      {
        id: 'py-u2-l1-ex7',
        type: 'match_pairs',
        prompt: 'Une cada bloque de una decisión con su papel.',
        pairs: [
          { id: 'p1', left: 'if', right: 'Primera condición que se evalúa' },
          { id: 'p2', left: 'elif', right: 'Condición adicional si las anteriores fallaron' },
          { id: 'p3', left: 'else', right: 'Último camino cuando nada anterior se cumplió' },
        ],
        hints: [
          '`if` siempre abre la decisión.',
          '`else` siempre cierra al final sin condición.',
          'Une `if` con primera, `elif` con adicional y `else` con último camino.',
        ],
        feedbackCorrect: '¡Perfecto! Ya distingues con claridad cuándo usar cada pieza.',
        feedbackWrong:
          'Recuerda el orden: `if` evalúa primero, `elif` prueba alternativas y `else` cubre el resto.',
        xp: 10,
      },
      {
        id: 'py-u2-l1-ex8',
        type: 'type_code',
        language: 'python',
        prompt:
          'Agrega una rama `elif compra >= 20:` debajo del `if` que imprima `"Envío S/ 3"`.',
        starterCode: 'compra = 25\nif compra >= 40:\n    print("Gratis")\n',
        solutionCode:
          'compra = 25\nif compra >= 40:\n    print("Gratis")\nelif compra >= 20:\n    print("Envío S/ 3")',
        tests: [
          { id: 't1', description: 'Usa elif compra >= 20:', assertionCode: 'elif compra >= 20:' },
          { id: 't2', description: 'Imprime Envío S/ 3', assertionCode: 'print("Envío S/ 3")' },
        ],
        hints: [
          'En la línea 4, pegado al borde izquierdo, escribe `elif compra >= 20:`.',
          'En la línea 5, con 4 espacios de sangría, escribe `print("Envío S/ 3")`.',
          'Agrega:\n`elif compra >= 20:`\n`    print("Envío S/ 3")`',
        ],
        feedbackCorrect: '¡Excelente! Acabas de escribir tu primera decisión de varios caminos con `elif`.',
        feedbackWrong:
          'Verifica que escribiste `elif compra >= 20:` con dos puntos y `    print("Envío S/ 3")` con sangría.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 2: Recorrer una lista con for
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u2-l2',
    courseId: 'python',
    unitId: 'py-u2',
    order: 2,
    title: 'Recorrer una lista con for',
    subtitle: 'Visita automáticamente cada elemento de una lista sin repetir el mismo código.',
    gancho:
      'Si tu lista de compras tiene 15 productos, no escribirías 15 veces `print(...)`. Con un bucle `for`, Python revisa cada producto uno por uno por ti.',
    conceptAnalogy:
      'Un bucle `for` es como pasar por la caja de la bodega: el cajero toma un producto de la canasta, lo registra y pasa al siguiente hasta vaciar la lista.',
    analogiaAlternativa:
      'Piensa en saludar a cada persona de un grupo de WhatsApp: haces la misma acción ("Hola...") con cada nombre de la lista, en orden.',
    contextoLocal: 'Revisar productos de la canasta de compras y cobrar pasajes en orden.',
    ejemploComentado: {
      title: 'Mostrar cada producto de la bolsa',
      language: 'python',
      lines: [
        { code: 'compras = ["pan", "leche", "arroz"]', explanation: 'Lista con tres productos.' },
        {
          code: 'for producto in compras:',
          explanation: 'Toma cada elemento de `compras`, uno por vez, y lo guarda en `producto`.',
        },
        {
          code: '    print(f"Falta comprar: {producto}")',
          explanation: 'Con sangría: se ejecuta una vez por cada producto de la lista.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar los dos puntos `:` al final de `for producto in compras:`.',
      'Olvidar la sangría de 4 espacios en las líneas que van dentro del bucle.',
    ],
    terminosGlosario: [
      {
        term: 'Bucle',
        simpleDefinition:
          'Instrucción que repite un bloque de código varias veces de forma automática.',
        example: 'for producto in compras: print(producto)',
      },
      {
        term: 'Iteración',
        simpleDefinition: 'Cada una de las vueltas o pasos individuales que da un bucle.',
        example: 'En una lista de 3 productos, el bucle hace 3 iteraciones.',
      },
    ],
    resumen: {
      learnedPoints: [
        '`for elemento in lista:` recorre todos los datos de la lista de principio a fin.',
        'El bloque repetido siempre va debajo con sangría de 4 espacios.',
        'Si la lista crece a 100 productos, tu bucle `for` sigue teniendo solo 2 líneas.',
      ],
      nextLessonTeaser:
        'En la siguiente lección aprenderás a repetir una acción mientras se cumpla una condición usando `while`.',
    },
    estimatedMinutes: 4,
    xpReward: 35,
    isMiniProject: false,
    exercises: [
      {
        id: 'py-u2-l2-ex1',
        type: 'multiple_choice',
        prompt: 'Si `compras` tiene 4 productos, ¿cuántas veces se ejecutará un `print()` dentro de `for item in compras:`?',
        options: [
          {
            id: 'a',
            label: '4 veces, una por cada producto de la lista.',
            explanation: 'Exacto: el bucle `for` da una vuelta por cada elemento.',
          },
          {
            id: 'b',
            label: 'Solo 1 vez, con el primer producto.',
            explanation: 'El bucle recorre toda la lista hasta el final, no solo el primero.',
          },
          {
            id: 'c',
            label: 'Infinitas veces hasta que apagues la computadora.',
            explanation: 'El bucle `for` termina solo apenas llega al último producto de la lista.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el cajero pasando 4 productos por la caja.',
          'Cada producto de la lista genera una vuelta del bucle.',
          'Elige la opción "4 veces, una por cada producto de la lista".',
        ],
        feedbackCorrect: '¡Correcto! El bucle `for` sabe exactamente cuándo parar: al terminar la lista.',
        feedbackWrong:
          'Un bucle `for` ejecuta su bloque exactamente una vez por cada elemento de la lista (4 veces).',
        xp: 10,
      },
      {
        id: 'py-u2-l2-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa la palabra clave para recorrer cada producto de `bolsa`.',
        codeTemplate: 'bolsa = ["pan", "queso"]\n___ item in bolsa:\n    print(item)',
        options: ['for', 'if', 'loop', 'each'],
        answer: 'for',
        expectedOutput: 'pan\nqueso',
        hints: [
          'En Python este bucle siempre empieza con una palabra de 3 letras.',
          'Se lee casi como inglés: "para cada item en bolsa".',
          'Elige `for`.',
        ],
        feedbackCorrect: 'Exacto. `for item in bolsa:` visita `"pan"` y luego `"queso"`.',
        feedbackWrong:
          'En Python el bucle que recorre listas empieza con `for` (no `loop` ni `each`).',
        xp: 10,
      },
      {
        id: 'py-u2-l2-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué mostrará la consola al recorrer esta lista de paradas?',
        code: 'paradas = ["Plaza", "Mercado"]\nfor p in paradas:\n    print(p)',
        options: ['Plaza\nMercado', 'p\np', 'Plaza Mercado'],
        correctOutput: 'Plaza\nMercado',
        hints: [
          'En la primera vuelta `p` vale `"Plaza"` y en la segunda vale `"Mercado"`.',
          'Cada `print(p)` escribe en una línea nueva.',
          'Muestra `Plaza` arriba y `Mercado` abajo.',
        ],
        feedbackCorrect: '¡Muy bien! La variable `p` cambia de valor automáticamente en cada vuelta.',
        feedbackWrong:
          'En la vuelta 1 imprime `Plaza` y en la vuelta 2 imprime `Mercado`, cada uno en su línea.',
        xp: 10,
      },
      {
        id: 'py-u2-l2-ex4',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa la palabra que conecta el elemento con la lista.',
        codeTemplate: 'precios = [3, 5, 8]\nfor precio ___ precios:\n    print(f"S/ {precio}")',
        options: ['in', 'of', 'from', 'to'],
        answer: 'in',
        hints: [
          'En inglés significa "en" o "dentro de".',
          'La frase queda: `for precio ... precios:`.',
          'Elige `in`.',
        ],
        feedbackCorrect: 'Correcto. La fórmula fija siempre es `for elemento in lista:`.',
        feedbackWrong:
          'En Python siempre se escribe `in` entre el nombre del elemento y el nombre de la lista.',
        xp: 10,
      },
      {
        id: 'py-u2-l2-ex5',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué imprime este bucle usando un f-string?',
        code: 'menus = ["Lomo", "Aji"]\nfor plato in menus:\n    print(f"Hoy: {plato}")',
        options: ['Hoy: Lomo\nHoy: Aji', 'Hoy: plato\nHoy: plato', 'Lomo\nAji'],
        correctOutput: 'Hoy: Lomo\nHoy: Aji',
        hints: [
          'El f-string reemplaza `{plato}` por el valor de cada vuelta.',
          'Primera vuelta: `"Lomo"`. Segunda vuelta: `"Aji"`.',
          'Imprime `Hoy: Lomo` y debajo `Hoy: Aji`.',
        ],
        feedbackCorrect: '¡Excelente! Combinar `for` con `f-strings` ahorra muchísimo trabajo.',
        feedbackWrong:
          'En cada vuelta `{plato}` toma un nombre de la lista: primero `Hoy: Lomo` y luego `Hoy: Aji`.',
        xp: 10,
      },
      {
        id: 'py-u2-l2-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Toca la línea que tiene el error en este bucle `for`.',
        lines: [
          'clientes = ["Rosa", "Luis"]',
          'for cliente in clientes',
          '    print(f"Hola {cliente}")',
        ],
        bugLineIndex: 1,
        fixedLine: 'for cliente in clientes:',
        hints: [
          'Igual que `if`, el bucle `for` necesita un símbolo obligatorio al final de su cabecera.',
          'Mira el final de la línea 2.',
          'Toca la línea 2: le faltan los dos puntos `:`.',
        ],
        feedbackCorrect: 'Buen ojo. Todo bloque en Python (`if`, `elif`, `else`, `for`) termina con `:`.',
        feedbackWrong:
          'En la línea 2 faltan los dos puntos `:` al final de `for cliente in clientes`.',
        xp: 10,
      },
      {
        id: 'py-u2-l2-ex7',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena las líneas para recorrer una lista de monedas y mostrar un cierre al final.',
        items: [
          '    print(f"Moneda de S/ {m}")',
          'monedas = [1, 2, 5]',
          'print("Fin del conteo")',
          'for m in monedas:',
        ],
        correctOrder: [
          'monedas = [1, 2, 5]',
          'for m in monedas:',
          '    print(f"Moneda de S/ {m}")',
          'print("Fin del conteo")',
        ],
        hints: [
          'Primero creas la lista `monedas`.',
          'Luego abres el `for` y debajo va la línea con sangría.',
          'Al final, sin sangría, va `print("Fin del conteo")` para que salga una sola vez.',
        ],
        feedbackCorrect: '¡Muy bien! Como `"Fin del conteo"` no tiene sangría, se muestra una sola vez al final.',
        feedbackWrong:
          'Orden: 1) crear `monedas`, 2) `for m in monedas:`, 3) línea con sangría, 4) `print("Fin del conteo")` al final.',
        xp: 10,
      },
      {
        id: 'py-u2-l2-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Escribe un bucle `for` que recorra `compras` e imprima cada `item`.',
        starterCode: 'compras = ["pan", "leche"]\n',
        solutionCode: 'compras = ["pan", "leche"]\nfor item in compras:\n    print(item)',
        tests: [
          { id: 't1', description: 'Usa for item in compras:', assertionCode: 'for item in compras:' },
          { id: 't2', description: 'Imprime item dentro del bucle', assertionCode: 'print(item)' },
        ],
        hints: [
          'Debajo de `compras`, escribe `for item in compras:` con dos puntos al final.',
          'En la siguiente línea pon 4 espacios y escribe `print(item)`.',
          'Agrega:\n`for item in compras:`\n`    print(item)`',
        ],
        feedbackCorrect: '¡Genial! Ya sabes automatizar recorridos de listas con `for`.',
        feedbackWrong:
          'Revisa que escribiste `for item in compras:` con dos puntos y `    print(item)` con sangría.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 3: Repetir mientras algo se cumpla (while)
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u2-l3',
    courseId: 'python',
    unitId: 'py-u2',
    order: 3,
    title: 'Repetir mientras se cumpla (while)',
    subtitle: 'Usa `while` para repetir pasos hasta alcanzar una meta, actualizando siempre el contador.',
    gancho:
      'Imagina juntar monedas en una alcancía hasta llegar a S/ 10 para el menú: mientras todavía te falte dinero, sigues echando monedas.',
    conceptAnalogy:
      '`while` (que significa "mientras") es como un vigilante en la puerta: revisa la condición antes de cada vuelta y sigue repitiendo mientras sea verdadera.',
    analogiaAlternativa:
      'Piensa en llenar una jarra con agua: mientras no llegue a la marca, sigues sirviendo. Apenas llega, cierras el caño para que no se rebalse.',
    contextoLocal: 'Ahorrar soles en una alcancía y contar entregas pendientes de mototaxi.',
    ejemploComentado: {
      title: 'Contar 3 entregas pendientes de delivery',
      language: 'python',
      lines: [
        { code: 'pendientes = 3', explanation: 'Empezamos con 3 entregas por hacer.' },
        { code: 'while pendientes > 0:', explanation: 'Mientras quede al menos 1 entrega, repite el bloque.' },
        { code: '    print(f"Faltan {pendientes} entregas")', explanation: 'Muestra cuántas faltan.' },
        {
          code: '    pendientes = pendientes - 1',
          explanation: 'Paso clave: resta 1 en cada vuelta para que el bucle termine al llegar a 0.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar cambiar la variable dentro del `while`, creando un bucle infinito que nunca termina.',
      'Escribir una condición que nunca se cumple desde el inicio (el bucle da 0 vueltas).',
    ],
    terminosGlosario: [
      {
        term: 'Bucle infinito',
        simpleDefinition:
          'Bucle `while` cuya condición nunca se vuelve falsa porque la variable de control no cambia.',
        example: 'Si pendientes sigue siempre en 3, while pendientes > 0: nunca se detiene.',
      },
    ],
    resumen: {
      learnedPoints: [
        '`while condicion:` repite su bloque mientras la condición siga siendo verdadera.',
        'Siempre actualiza la variable dentro del `while` para evitar un bucle infinito.',
        'Usa `for` cuando recorres una lista; usa `while` cuando repites hasta cumplir una meta.',
      ],
      nextLessonTeaser:
        'En la próxima lección aprenderás a empaquetar pasos repetidos en tus propias funciones con `def`.',
    },
    estimatedMinutes: 4,
    xpReward: 35,
    isMiniProject: false,
    exercises: [
      {
        id: 'py-u2-l3-ex1',
        type: 'multiple_choice',
        prompt: '¿Qué significa la palabra `while` en un programa de Python?',
        options: [
          {
            id: 'a',
            label: '"Mientras": repite el bloque mientras la condición siga siendo verdadera.',
            explanation: 'Exacto: apenas la condición se vuelve falsa, el bucle se detiene.',
          },
          {
            id: 'b',
            label: '"Una sola vez": ejecuta el código una vez y nunca más.',
            explanation: 'Para una sola decisión se usa `if`; `while` repite varias veces.',
          },
          {
            id: 'c',
            label: '"Ordenar": ordena alfabéticamente una lista.',
            explanation: '`while` controla repeticiones, no ordena listas.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el ejemplo de llenar la alcancía o la jarra de agua.',
          'Sigue repitiendo mientras falte cumplir la meta.',
          'Elige la opción que dice `"Mientras": repite el bloque...`.',
        ],
        feedbackCorrect: '¡Correcto! `while` revisa su condición en cada vuelta antes de repetir.',
        feedbackWrong:
          '`while` significa "mientras": repite el bloque indentado mientras su condición sea verdadera.',
        xp: 10,
      },
      {
        id: 'py-u2-l3-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa la palabra clave para ahorrar mientras `ahorro` sea menor que `10`.',
        codeTemplate: 'ahorro = 0\n___ ahorro < 10:\n    ahorro = ahorro + 5',
        options: ['while', 'for', 'if', 'until'],
        answer: 'while',
        hints: [
          'No estás recorriendo una lista, sino repitiendo hasta llegar a S/ 10.',
          'Es la palabra en inglés para "mientras".',
          'Elige `while`.',
        ],
        feedbackCorrect: 'Muy bien. `while ahorro < 10:` repetirá hasta alcanzar los 10 soles.',
        feedbackWrong:
          'Para repetir mientras una condición se cumpla, Python usa `while` (no `for` ni `until`).',
        xp: 10,
      },
      {
        id: 'py-u2-l3-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué números mostrará este conteo de entregas?',
        code: 'pendientes = 2\nwhile pendientes > 0:\n    print(pendientes)\n    pendientes = pendientes - 1',
        options: ['2\n1', '2\n1\n0', '1\n2'],
        correctOutput: '2\n1',
        hints: [
          'Empieza en 2: imprime `2` y baja a 1. Como 1 > 0, imprime `1` y baja a 0.',
          'Al llegar a `0`, ¿0 es mayor que 0? No, así que el bucle se detiene.',
          'Muestra `2` y debajo `1`.',
        ],
        feedbackCorrect: '¡Exacto! Cuando `pendientes` llega a 0, `0 > 0` es falso y el bucle para.',
        feedbackWrong:
          'Con `pendientes > 0`, el `0` ya no entra: solo imprime `2` y luego `1`.',
        xp: 10,
      },
      {
        id: 'py-u2-l3-ex4',
        type: 'multiple_choice',
        prompt: '¿Qué pasa si borras la línea `pendientes = pendientes - 1` dentro de ese `while`?',
        options: [
          {
            id: 'a',
            label: 'Se crea un bucle infinito porque `pendientes` siempre vale 2.',
            explanation: 'Exacto: `2 > 0` nunca deja de ser verdadero, así que nunca termina.',
          },
          {
            id: 'b',
            label: 'Python resta 1 automáticamente por ti.',
            explanation: 'Python nunca adivina que quieres restar; debes escribirlo explícitamente.',
          },
          {
            id: 'c',
            label: 'El programa no imprime nada.',
            explanation: 'Al contrario, imprimiría `2` sin parar.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Si nadie resta 1, ¿qué valor tendrá `pendientes` en la vuelta 100?',
          'Seguirá valiendo 2 para siempre.',
          'Elige la opción del bucle infinito.',
        ],
        feedbackCorrect: '¡Muy atento! Actualizar el contador es la regla de oro de todo `while`.',
        feedbackWrong:
          'Sin actualizar `pendientes`, la condición `pendientes > 0` queda verdadera para siempre (bucle infinito).',
        xp: 10,
      },
      {
        id: 'py-u2-l3-ex5',
        type: 'find_bug',
        language: 'python',
        prompt: 'Toca la línea que provoca un bucle infinito en este ahorro en soles.',
        lines: [
          'ahorro = 5',
          'while ahorro < 15:',
          '    print(ahorro)',
          '    ahorro = ahorro - 5',
        ],
        bugLineIndex: 3,
        fixedLine: '    ahorro = ahorro + 5',
        hints: [
          'Queremos llegar a 15 empezando desde 5.',
          'Mira si la línea 4 acerca `ahorro` a 15 o lo aleja.',
          'Toca la línea 4: está restando 5 en vez de sumar 5 (`ahorro = ahorro + 5`).',
        ],
        feedbackCorrect: '¡Buen ojo! Restar 5 lo aleja de 15 para siempre; debe sumar `+ 5`.',
        feedbackWrong:
          'En la línea 4 se restó 5 (`5 -> 0 -> -5`), por lo que nunca llega a 15. Debe ser `ahorro = ahorro + 5`.',
        xp: 10,
      },
      {
        id: 'py-u2-l3-ex6',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena el bucle `while` para contar de S/ 5 en S/ 5 hasta S/ 15.',
        items: [
          '    ahorro = ahorro + 5',
          'while ahorro < 15:',
          'ahorro = 5',
          '    print(f"Llevo S/ {ahorro}")',
        ],
        correctOrder: [
          'ahorro = 5',
          'while ahorro < 15:',
          '    print(f"Llevo S/ {ahorro}")',
          '    ahorro = ahorro + 5',
        ],
        hints: [
          'Primero define el valor inicial `ahorro = 5`.',
          'Luego abre `while ahorro < 15:`.',
          'Dentro del bloque primero imprime y luego suma 5 a `ahorro`.',
        ],
        feedbackCorrect: 'Perfecto. Primero inicializas, luego compruebas, imprimes y actualizas.',
        feedbackWrong:
          'El orden es: 1) `ahorro = 5`, 2) `while ahorro < 15:`, 3) `print(...)`, 4) `ahorro = ahorro + 5`.',
        xp: 10,
      },
      {
        id: 'py-u2-l3-ex7',
        type: 'match_pairs',
        prompt: 'Elige cuándo conviene usar `for` y cuándo conviene usar `while`.',
        pairs: [
          { id: 'p1', left: 'Recorrer cada producto de una lista', right: 'Usar bucle for' },
          { id: 'p2', left: 'Ahorrar hasta llegar a una meta en soles', right: 'Usar bucle while' },
          { id: 'p3', left: 'Elegir una tarifa según el monto', right: 'Usar if / elif / else' },
        ],
        hints: [
          'Si tienes una lista fija de cosas, `for` es lo más limpio.',
          'Si repites "mientras falte dinero", usa `while`.',
          'Une lista → `for`, meta → `while`, elegir tarifa → `if / elif / else`.',
        ],
        feedbackCorrect: '¡Excelente criterio! Saber qué herramienta elegir es media programación.',
        feedbackWrong:
          'Recuerda: listas van con `for`, metas repetitivas con `while` y decisiones con `if / elif / else`.',
        xp: 10,
      },
      {
        id: 'py-u2-l3-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Completa el bucle `while turnos > 0:` para imprimir `turnos` y restarle 1 en cada vuelta.',
        starterCode: 'turnos = 3\n',
        solutionCode: 'turnos = 3\nwhile turnos > 0:\n    print(turnos)\n    turnos = turnos - 1',
        tests: [
          { id: 't1', description: 'Usa while turnos > 0:', assertionCode: 'while turnos > 0:' },
          { id: 't2', description: 'Actualiza turnos restando 1', assertionCode: 'turnos - 1' },
        ],
        hints: [
          'Escribe `while turnos > 0:` debajo de `turnos = 3`.',
          'Dentro (con 4 espacios) pon `print(turnos)` y debajo `turnos = turnos - 1`.',
          'Agrega:\n`while turnos > 0:`\n`    print(turnos)`\n`    turnos = turnos - 1`',
        ],
        feedbackCorrect: '¡Muy bien! Tu `while` cuenta y se detiene limpiamente sin quedarse atrapado.',
        feedbackWrong:
          'Asegúrate de incluir `while turnos > 0:`, `    print(turnos)` y `    turnos = turnos - 1`.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 4: Crear tus propias funciones con def
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u2-l4',
    courseId: 'python',
    unitId: 'py-u2',
    order: 4,
    title: 'Crear tus propias funciones con def',
    subtitle: 'Guarda un grupo de pasos bajo un nombre corto para reutilizarlo cuando quieras.',
    gancho:
      'Si tu bodega imprime siempre el mismo encabezado en cada recibo, no conviene copiar y pegar las mismas 3 líneas diez veces: lo guardas una vez en una función.',
    conceptAnalogy:
      'Una función es como un botón de acceso rápido en un horno microondas: programas los pasos una sola vez con `def` y luego los activas con solo llamarla por su nombre.',
    analogiaAlternativa:
      'Piensa en una receta anotada en una tarjeta con título "Salsa criolla": cuando la necesitas, dices "prepara la salsa criolla" sin repetir cada paso.',
    contextoLocal: 'Encabezado de recibos de bodega y saludos automáticos de atención.',
    ejemploComentado: {
      title: 'Definir y llamar una función en Python',
      language: 'python',
      lines: [
        {
          code: 'def mostrar_encabezado():',
          explanation: '`def` define una nueva función llamada `mostrar_encabezado`. Lleva `():`.',
        },
        {
          code: '    print("=== BODEGA DON PEPE ===")',
          explanation: 'Con sangría: todo lo que va adentro se guarda para cuando la llamemos.',
        },
        {
          code: 'mostrar_encabezado()',
          explanation: 'Aquí la llamamos (sin `def` ni `:`) para que se ejecute en pantalla.',
        },
      ],
    },
    erroresComunes: [
      'Definir la función con `def` pero olvidar llamarla después (no imprime nada).',
      'Olvidar los paréntesis `()` o los dos puntos `:` al final de `def nombre():`.',
    ],
    terminosGlosario: [
      {
        term: 'Función',
        simpleDefinition:
          'Bloque de código con nombre propio creado con `def` que puedes llamar cuantas veces quieras sin repetir código.',
        example: 'def saludar(): print("Hola")',
      },
    ],
    resumen: {
      learnedPoints: [
        'Creas una función con `def nombre():` y su código adentro con sangría.',
        'Definir una función solo la guarda; para ejecutarla debes llamarla con `nombre()`.',
        'Las funciones mantienen tu código limpio, corto y fácil de corregir en un solo lugar.',
      ],
      nextLessonTeaser:
        'En la próxima lección le pasarás datos a tus funciones (parámetros) y harás que devuelvan resultados con `return`.',
    },
    estimatedMinutes: 4,
    xpReward: 35,
    isMiniProject: false,
    exercises: [
      {
        id: 'py-u2-l4-ex1',
        type: 'multiple_choice',
        prompt: '¿Para qué sirve crear una función con `def` en Python?',
        options: [
          {
            id: 'a',
            label: 'Para guardar un bloque de pasos con un nombre y reutilizarlo sin repetir código.',
            explanation: 'Exacto: escribes los pasos una vez y los llamas cuando los necesites.',
          },
          {
            id: 'b',
            label: 'Para borrar variables viejas de la memoria.',
            explanation: 'Las funciones organizan y reutilizan tareas; no borran variables.',
          },
          {
            id: 'c',
            label: 'Para cambiar el color del texto en la consola.',
            explanation: '`def` crea bloques reutilizables de código, no cambia colores.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del botón rápido o la receta con título.',
          'Te ahorra copiar y pegar las mismas líneas varias veces.',
          'Elige la opción "Para guardar un bloque de pasos con un nombre y reutilizarlo...".',
        ],
        feedbackCorrect: '¡Exacto! Las funciones evitan repetir código y facilitan los cambios.',
        feedbackWrong:
          'Una función creada con `def` guarda pasos bajo un nombre para llamarlos cuando haga falta.',
        xp: 10,
      },
      {
        id: 'py-u2-l4-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa la palabra clave para crear la función `saludar_cliente`.',
        codeTemplate: '___ saludar_cliente():\n    print("Bienvenido a la bodega")',
        options: ['def', 'func', 'crear', 'for'],
        answer: 'def',
        hints: [
          'Es una abreviatura de 3 letras de "definir".',
          'Python no usa `func` ni `crear`.',
          'Elige `def`.',
        ],
        feedbackCorrect: 'Muy bien. En Python toda función nueva empieza con `def`.',
        feedbackWrong:
          'Python siempre usa la palabra clave `def` (de "define") para crear funciones.',
        xp: 10,
      },
      {
        id: 'py-u2-l4-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: 'Si llamamos dos veces a `avisar()`, ¿qué saldrá en la consola?',
        code: 'def avisar():\n    print("Pedido listo")\n\navisar()\navisar()',
        options: ['Pedido listo\nPedido listo', 'Pedido listo', 'avisar\navisar'],
        correctOutput: 'Pedido listo\nPedido listo',
        hints: [
          'La definición `def avisar():` solo guarda la receta.',
          'Cada vez que escribes `avisar()` se ejecuta el `print()` de adentro.',
          'Como se llama dos veces, imprime `Pedido listo` dos veces.',
        ],
        feedbackCorrect: '¡Correcto! Escribiste la receta una vez y la usaste dos veces.',
        feedbackWrong:
          'Cada llamada `avisar()` ejecuta el código de la función, así que muestra `Pedido listo` dos veces.',
        xp: 10,
      },
      {
        id: 'py-u2-l4-ex4',
        type: 'multiple_choice',
        prompt: 'Si escribes `def despedir():` con su `print()`, pero nunca escribes `despedir()`, ¿qué imprime el programa?',
        options: [
          {
            id: 'a',
            label: 'Nada, porque definiste la función pero nunca la llamaste.',
            explanation: 'Exacto: definir guarda los pasos; llamar con `despedir()` los ejecuta.',
          },
          {
            id: 'b',
            label: 'Imprime el mensaje una sola vez automáticamente.',
            explanation: 'Python no ejecuta el interior de un `def` hasta que llamas la función.',
          },
          {
            id: 'c',
            label: 'Muestra un error de sintaxis.',
            explanation: 'El código es válido, simplemente no muestra nada en pantalla.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Anotar una receta en un cuaderno no cocina el plato hasta que decides prepararla.',
          'Hace falta llamar a `despedir()` para que corra.',
          'Elige la opción "Nada, porque definiste la función pero nunca la llamaste".',
        ],
        feedbackCorrect: '¡Muy bien! Es uno de los despistes más comunes al empezar y ya lo conoces.',
        feedbackWrong:
          'Definir una función solo la guarda en memoria; no imprime nada hasta que escribes `despedir()`.',
        xp: 10,
      },
      {
        id: 'py-u2-l4-ex5',
        type: 'find_bug',
        language: 'python',
        prompt: 'Toca la línea que tiene un error de sintaxis al definir la función.',
        lines: [
          'def mostrar_horario',
          '    print("Abierto de 7 am a 9 pm")',
          'mostrar_horario()',
        ],
        bugLineIndex: 0,
        fixedLine: 'def mostrar_horario():',
        hints: [
          'Mira el final de la primera línea.',
          'A toda definición de función le faltan dos cosas al final: paréntesis y dos puntos.',
          'Toca la línea 1: debe terminar con `():` (`def mostrar_horario():`).',
        ],
        feedbackCorrect: 'Buen ojo. Una definición siempre termina con paréntesis y dos puntos: `():`.',
        feedbackWrong:
          'En la línea 1 faltan `():` al final de `def mostrar_horario`.',
        xp: 10,
      },
      {
        id: 'py-u2-l4-ex6',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena las líneas para crear y luego llamar la función `pie_recibo`.',
        items: [
          'pie_recibo()',
          '    print("Gracias por su compra")',
          'def pie_recibo():',
        ],
        correctOrder: [
          'def pie_recibo():',
          '    print("Gracias por su compra")',
          'pie_recibo()',
        ],
        hints: [
          'En Python debes definir la función antes de llamarla.',
          'La línea con sangría siempre va justo debajo de `def`.',
          'Orden: 1) `def pie_recibo():`, 2) `    print(...)`, 3) `pie_recibo()`.',
        ],
        feedbackCorrect: '¡Perfecto! Primero creas la función y después la llamas.',
        feedbackWrong:
          'Primero va `def pie_recibo():`, luego su línea indentada y al final la llamada `pie_recibo()`.',
        xp: 10,
      },
      {
        id: 'py-u2-l4-ex7',
        type: 'match_pairs',
        prompt: 'Une cada línea con lo que hace en Python.',
        pairs: [
          { id: 'p1', left: 'def saludar():', right: 'Crea y nombra una función nueva' },
          { id: 'p2', left: '    print("Hola")', right: 'Instrucción guardada dentro de la función' },
          { id: 'p3', left: 'saludar()', right: 'Ejecuta (llama) la función' },
        ],
        hints: [
          '`def` siempre crea la función.',
          'Sin `def` y sin `:`, solo el nombre con `()` la ejecuta.',
          'Une `def` con crear, la línea con sangría con instrucción interna y `saludar()` con ejecutar.',
        ],
        feedbackCorrect: 'Excelente. Ya dominas la diferencia entre definir y llamar una función.',
        feedbackWrong:
          'Recuerda: `def` define, la sangría indica el interior y `saludar()` ejecuta la función.',
        xp: 10,
      },
      {
        id: 'py-u2-l4-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Define una función `saludar()` que imprima `"Hola vecino"` y luego llámala.',
        starterCode: '',
        solutionCode: 'def saludar():\n    print("Hola vecino")\nsaludar()',
        tests: [
          { id: 't1', description: 'Define def saludar():', assertionCode: 'def saludar():' },
          { id: 't2', description: 'Imprime Hola vecino', expectedStdout: 'Hola vecino' },
          { id: 't3', description: 'Llama a saludar()', assertionCode: 'saludar()' },
        ],
        hints: [
          'Línea 1: `def saludar():`',
          'Línea 2 (con 4 espacios): `    print("Hola vecino")`',
          'Línea 3 (sin espacios): `saludar()`',
        ],
        feedbackCorrect: '¡Genial! Acabas de crear y ejecutar tu primera función propia en Python.',
        feedbackWrong:
          'Revisa las 3 líneas: `def saludar():`, debajo con 4 espacios `print("Hola vecino")`, y al final `saludar()`.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 5: Pasar datos y devolver resultados (parámetros y return)
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u2-l5',
    courseId: 'python',
    unitId: 'py-u2',
    order: 5,
    title: 'Parámetros y return en funciones',
    subtitle: 'Dale datos de entrada a una función y recibe el resultado calculado con `return`.',
    gancho:
      'Una calculadora de vuelto no sirve si siempre resta 20 menos 14. Necesita recibir cualquier pago y cualquier gasto, y devolverte el vuelto exacto.',
    conceptAnalogy:
      'Piensa en una licuadora: las frutas que metes arriba son los parámetros (entradas) y el jugo que sale en el vaso es el `return` (resultado).',
    analogiaAlternativa:
      'Es como pedirle el vuelto al bodeguero: le das tu billete y el monto de compra (parámetros), y él te devuelve las monedas (return).',
    contextoLocal: 'Calcular vueltos, totales de pan y descuentos de bodega con cualquier monto.',
    ejemploComentado: {
      title: 'Función reutilizable para calcular el vuelto',
      language: 'python',
      lines: [
        {
          code: 'def calcular_vuelto(pago, gasto):',
          explanation: '`pago` y `gasto` son los parámetros: los datos que recibe la función.',
        },
        {
          code: '    return pago - gasto',
          explanation: '`return` devuelve el resultado para poder guardarlo o imprimirlo.',
        },
        {
          code: 'vuelto = calcular_vuelto(50, 32)',
          explanation: 'Pasamos 50 y 32; la función devuelve 18 y lo guardamos en `vuelto`.',
        },
        { code: 'print(vuelto)', explanation: 'Muestra 18 en pantalla.' },
      ],
    },
    erroresComunes: [
      'Confundir `print()` con `return` (`print` solo muestra en pantalla; `return` entrega el dato para seguir usándolo).',
      'Pasar menos datos de los parámetros que pide la función.',
    ],
    terminosGlosario: [
      {
        term: 'Parámetro',
        simpleDefinition:
          'Dato de entrada que va dentro de los paréntesis de una función para que trabaje con valores distintos cada vez.',
        example: 'En def calcular_vuelto(pago, gasto):, pago y gasto son parámetros.',
      },
      {
        term: 'Retorno',
        simpleDefinition:
          'Resultado que una función entrega de vuelta al programa mediante la palabra clave `return`.',
        example: 'return pago - gasto',
      },
    ],
    resumen: {
      learnedPoints: [
        'Los parámetros van entre paréntesis en `def nombre(dato1, dato2):`.',
        '`return` devuelve el resultado calculado para guardarlo en una variable o imprimirlo.',
        'Con parámetros y `return`, una sola función resuelve cientos de casos distintos.',
      ],
      nextLessonTeaser:
        'En la última lección harás un repaso general y construirás tu mini proyecto de presupuesto de compras.',
    },
    estimatedMinutes: 5,
    xpReward: 40,
    isMiniProject: false,
    exercises: [
      {
        id: 'py-u2-l5-ex1',
        type: 'multiple_choice',
        prompt: 'En `def calcular_vuelto(pago, gasto):`, ¿qué son `pago` y `gasto`?',
        options: [
          {
            id: 'a',
            label: 'Parámetros: los datos de entrada que le pasarás a la función.',
            explanation: 'Exacto: así puedes llamar la función con distintos precios cada vez.',
          },
          {
            id: 'b',
            label: 'Dos mensajes que se imprimen automáticamente.',
            explanation: 'Los parámetros son datos de entrada, no mensajes en pantalla.',
          },
          {
            id: 'c',
            label: 'Palabras fijas de Python que no se pueden cambiar de nombre.',
            explanation: 'Tú eliges los nombres de tus parámetros para que sean claros.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de las frutas que entran a la licuadora.',
          'Van dentro de los paréntesis para recibir datos distintos.',
          'Elige la opción "Parámetros: los datos de entrada...".',
        ],
        feedbackCorrect: '¡Correcto! Los parámetros hacen que una función sea flexible y reutilizable.',
        feedbackWrong:
          '`pago` y `gasto` son parámetros: entradas que cambian cada vez que llamas a la función.',
        xp: 10,
      },
      {
        id: 'py-u2-l5-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa la palabra clave para devolver el resultado de la suma.',
        codeTemplate: 'def sumar_envio(pedido, envio):\n    ___ pedido + envio',
        options: ['return', 'print', 'send', 'back'],
        answer: 'return',
        hints: [
          'En inglés significa "devolver".',
          'No queremos solo mostrarlo en pantalla, sino entregarlo como resultado.',
          'Elige `return`.',
        ],
        feedbackCorrect: 'Exacto. `return` entrega el resultado para que puedas guardarlo en una variable.',
        feedbackWrong:
          'Para que una función devuelva un valor utilizable, Python siempre usa `return`.',
        xp: 10,
      },
      {
        id: 'py-u2-l5-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué número se imprimirá al llamar `doble_pasaje(4)`?',
        code: 'def doble_pasaje(ida):\n    return ida * 2\n\nprint(doble_pasaje(4))',
        options: ['8', '4', 'ida * 2'],
        correctOutput: '8',
        hints: [
          'El parámetro `ida` recibe el valor `4`.',
          'La función calcula `4 * 2` y devuelve ese número.',
          'Se imprime `8`.',
        ],
        feedbackCorrect: '¡Muy bien! Ida y vuelta de S/ 4 salen S/ 8, calculado por tu función.',
        feedbackWrong:
          'Al pasar `4`, `ida` vale `4`, `return 4 * 2` devuelve `8` y `print(...)` muestra `8`.',
        xp: 10,
      },
      {
        id: 'py-u2-l5-ex4',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué mensaje imprimirá esta función de saludo personalizado?',
        code: 'def saludar(nombre):\n    print(f"Hola {nombre}, bienvenido")\n\nsaludar("Carmen")',
        options: ['Hola Carmen, bienvenido', 'Hola nombre, bienvenido', 'Carmen'],
        correctOutput: 'Hola Carmen, bienvenido',
        hints: [
          '`nombre` recibe `"Carmen"`.',
          'El f-string reemplaza `{nombre}` por `Carmen`.',
          'Muestra `Hola Carmen, bienvenido`.',
        ],
        feedbackCorrect: '¡Excelente! Ahora la misma función puede saludar a cualquier cliente.',
        feedbackWrong:
          'Al llamar `saludar("Carmen")`, `{nombre}` se sustituye por `Carmen` y muestra `Hola Carmen, bienvenido`.',
        xp: 10,
      },
      {
        id: 'py-u2-l5-ex5',
        type: 'find_bug',
        language: 'python',
        prompt: 'Toca la línea que tiene el error al pasar los parámetros.',
        lines: [
          'def calcular_vuelto(pago, gasto):',
          '    return pago - gasto',
          'resultado = calcular_vuelto(20)',
          'print(resultado)',
        ],
        bugLineIndex: 2,
        fixedLine: 'resultado = calcular_vuelto(20, 14)',
        hints: [
          'Cuenta cuántos parámetros pide `calcular_vuelto` en la línea 1.',
          'Pide 2 (`pago` y `gasto`), pero mira cuántos le pasaron en la línea 3.',
          'Toca la línea 3: solo pasó `20` y falta el segundo número (`gasto`).',
        ],
        feedbackCorrect: '¡Buen ojo! Si la función pide 2 parámetros, debes enviarle 2 valores.',
        feedbackWrong:
          'En la línea 3 solo se envió un número (`20`), pero `calcular_vuelto(pago, gasto)` requiere dos.',
        xp: 10,
      },
      {
        id: 'py-u2-l5-ex6',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena las líneas para definir `total_panes`, llamarla y mostrar el resultado.',
        items: [
          'print(costo)',
          'def total_panes(cantidad):',
          'costo = total_panes(6)',
          '    return cantidad * 0.5',
        ],
        correctOrder: [
          'def total_panes(cantidad):',
          '    return cantidad * 0.5',
          'costo = total_panes(6)',
          'print(costo)',
        ],
        hints: [
          'Empieza definiendo `def total_panes(cantidad):` y su `return` con sangría.',
          'Luego guarda el resultado en `costo = total_panes(6)`.',
          'Al final imprime `print(costo)`.',
        ],
        feedbackCorrect: '¡Impecable! Así se conectan funciones con variables en proyectos reales.',
        feedbackWrong:
          'Orden: 1) `def total_panes`, 2) `    return ...`, 3) `costo = total_panes(6)`, 4) `print(costo)`.',
        xp: 10,
      },
      {
        id: 'py-u2-l5-ex7',
        type: 'match_pairs',
        prompt: 'Une cada concepto con su papel en `def calcular_vuelto(pago, gasto):`.',
        pairs: [
          { id: 'p1', left: 'pago, gasto', right: 'Parámetros (datos de entrada)' },
          { id: 'p2', left: 'return pago - gasto', right: 'Retorno (resultado que devuelve)' },
          { id: 'p3', left: 'calcular_vuelto(50, 32)', right: 'Llamada con valores reales' },
        ],
        hints: [
          '`pago, gasto` son las entradas entre paréntesis.',
          '`return` siempre entrega el resultado.',
          'Une `pago, gasto` con parámetros, `return` con retorno y `(50, 32)` con llamada.',
        ],
        feedbackCorrect: 'Perfecto. Ya entiendes la anatomía completa de una función.',
        feedbackWrong:
          'Recuerda: `pago, gasto` son parámetros, `return` entrega el resultado y `(50, 32)` es la llamada.',
        xp: 10,
      },
      {
        id: 'py-u2-l5-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Define `def calcular_vuelto(pago, gasto):` que devuelva `pago - gasto` usando `return`.',
        starterCode: '',
        solutionCode: 'def calcular_vuelto(pago, gasto):\n    return pago - gasto',
        tests: [
          {
            id: 't1',
            description: 'Define calcular_vuelto(pago, gasto):',
            assertionCode: 'def calcular_vuelto(pago, gasto):',
          },
          { id: 't2', description: 'Devuelve pago - gasto con return', assertionCode: 'return pago - gasto' },
        ],
        hints: [
          'Primera línea: `def calcular_vuelto(pago, gasto):`',
          'Segunda línea (con 4 espacios): `    return pago - gasto`',
          'Código completo:\n`def calcular_vuelto(pago, gasto):`\n`    return pago - gasto`',
        ],
        feedbackCorrect: '¡Excelente! Ya sabes escribir funciones completas con entradas y salida.',
        feedbackWrong:
          'Verifica la definición y la sangría: `def calcular_vuelto(pago, gasto):` y debajo `    return pago - gasto`.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 6: Repaso y mini proyecto — Presupuesto de compras en soles
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u2-l6',
    courseId: 'python',
    unitId: 'py-u2',
    order: 6,
    title: 'Repaso y mini proyecto: Presupuesto de compras',
    subtitle: 'Combina `elif`, bucles, funciones y variables para controlar un presupuesto real en soles.',
    gancho:
      'Antes de salir al mercado con S/ 50, puedes revisar tus compras, sumar el gasto y saber al instante cuánto te queda. Eso harás en tu proyecto final de Python.',
    conceptAnalogy:
      'Un programa real une piezas pequeñas que ya dominas: listas para los productos, bucles para revisarlos, decisiones para avisar y funciones para no repetir cuentas.',
    analogiaAlternativa:
      'Es como armar un presupuesto familiar en una hoja limpia: anotas cuánto tienes, sumas lo que gastas y ves claramente cuánto te sobra.',
    contextoLocal: 'Presupuesto del mercado semanal en soles con cálculo de saldo restante.',
    ejemploComentado: {
      title: 'Resumen de presupuesto semanal',
      language: 'python',
      lines: [
        { code: 'presupuesto = 50', explanation: 'Dinero disponible en soles para el mercado.' },
        { code: 'gasto = 18 + 14 + 9', explanation: 'Sumamos tres compras: arroz, pollo y verduras.' },
        { code: 'saldo = presupuesto - gasto', explanation: 'Calculamos cuánto dinero queda libre.' },
        {
          code: 'print(f"Saldo restante: S/ {saldo}")',
          explanation: 'Mostramos el resultado final de forma clara en pantalla.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar la `f` en el `print` final o escribir mal el nombre de la variable `saldo`.',
      'Sumar en vez de restar al calcular el saldo que queda.',
    ],
    terminosGlosario: [],
    resumen: {
      learnedPoints: [
        'Completaste la Unidad 2 de Python: `elif`, bucles `for` y `while`, y funciones con `def`, parámetros y `return`.',
        'Ya puedes leer, depurar y escribir pequeños programas completos para tareas cotidianas.',
        'Construiste tu calculadora de presupuesto semanal en soles desde cero.',
      ],
      nextLessonTeaser:
        '¡Dominaste Fundamentos y Python desde cero! Ya estás listo para explorar el modo Sandbox o nuevos cursos.',
    },
    estimatedMinutes: 5,
    xpReward: 60,
    isMiniProject: true,
    exercises: [
      {
        id: 'py-u2-l6-ex1',
        type: 'match_pairs',
        prompt: 'Repaso rápido de la Unidad 2: une cada palabra clave con su utilidad.',
        pairs: [
          { id: 'p1', left: 'elif', right: 'Evaluar una condición adicional' },
          { id: 'p2', left: 'for', right: 'Recorrer cada elemento de una lista' },
          { id: 'p3', left: 'while', right: 'Repetir mientras una condición sea verdadera' },
          { id: 'p4', left: 'def', right: 'Crear una función reutilizable' },
        ],
        hints: [
          'Empieza por `def`, que siempre crea funciones.',
          '`for` recorre listas y `while` repite mientras se cumpla una condición.',
          'Une `elif` → condición adicional, `for` → lista, `while` → mientras, `def` → función.',
        ],
        feedbackCorrect: '¡Excelente repaso! Tienes las 4 herramientas clave de Python bien claras.',
        feedbackWrong:
          'Repasa: `elif` decide entre más opciones, `for` recorre listas, `while` repite por condición y `def` crea funciones.',
        xp: 10,
      },
      {
        id: 'py-u2-l6-ex2',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué aviso mostrará este control de presupuesto?',
        code: 'saldo = 12\nif saldo >= 20:\n    print("Sobra bastante")\nelif saldo >= 5:\n    print("Presupuesto justo")\nelse:\n    print("Sin saldo")',
        options: ['Presupuesto justo', 'Sobra bastante', 'Sin saldo'],
        correctOutput: 'Presupuesto justo',
        hints: [
          '¿12 >= 20? Falso. Pasa al `elif`.',
          '¿12 >= 5? ¡Verdadero!',
          'Muestra `Presupuesto justo`.',
        ],
        feedbackCorrect: '¡Correcto! Entra exactamente al `elif` porque 12 está entre 5 y 19.',
        feedbackWrong:
          '12 no llega a 20, pero sí es mayor o igual que 5, así que imprime `Presupuesto justo`.',
        xp: 10,
      },
      {
        id: 'py-u2-l6-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué imprime este bucle `for` con dos productos?',
        code: 'lista = ["arroz", "pollo"]\nfor p in lista:\n    print(f"Comprar: {p}")',
        options: ['Comprar: arroz\nComprar: pollo', 'Comprar: p', 'arroz pollo'],
        correctOutput: 'Comprar: arroz\nComprar: pollo',
        hints: [
          'El bucle da 2 vueltas: primero `arroz` y luego `pollo`.',
          'En cada vuelta reemplaza `{p}` dentro del f-string.',
          'Imprime `Comprar: arroz` y debajo `Comprar: pollo`.',
        ],
        feedbackCorrect: '¡Muy bien! Así de limpio es mostrar toda tu lista de compras.',
        feedbackWrong:
          'Cada vuelta imprime una línea nueva con el producto: `Comprar: arroz` y luego `Comprar: pollo`.',
        xp: 10,
      },
      {
        id: 'py-u2-l6-ex4',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa la función para que devuelva cuánto dinero queda libre.',
        codeTemplate: 'def saldo_libre(presupuesto, gasto):\n    ___ presupuesto - gasto',
        options: ['return', 'print', 'elif', 'for'],
        answer: 'return',
        hints: [
          'Queremos que la función devuelva el resultado del cálculo.',
          'Es la palabra clave de retorno en Python.',
          'Elige `return`.',
        ],
        feedbackCorrect: 'Exacto. Con `return`, el resultado puede usarse en cualquier parte del programa.',
        feedbackWrong:
          'Para devolver el valor calculado desde una función debes usar `return`.',
        xp: 10,
      },
      {
        id: 'py-u2-l6-ex5',
        type: 'find_bug',
        language: 'python',
        prompt: 'Encuentra el error que impediría correr esta función de presupuesto.',
        lines: [
          'def avisar_saldo(monto):',
          'print(f"Te quedan S/ {monto}")',
          'avisar_saldo(15)',
        ],
        bugLineIndex: 1,
        fixedLine: '    print(f"Te quedan S/ {monto}")',
        hints: [
          'Mira el borde izquierdo de la línea 2.',
          'El `print` debe estar adentro de la función `avisar_saldo`.',
          'Toca la línea 2: le faltan los 4 espacios de sangría.',
        ],
        feedbackCorrect: '¡Buen ojo! La sangría siempre marca qué líneas viven dentro del `def`.',
        feedbackWrong:
          'En la línea 2 faltan 4 espacios de sangría para que `print(...)` pertenezca a la función.',
        xp: 10,
      },
      {
        id: 'py-u2-l6-ex6',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena este programa para calcular y mostrar el saldo del mercado.',
        items: [
          'print(f"Quedan S/ {saldo}")',
          'saldo = presupuesto - gasto',
          'presupuesto = 60',
          'gasto = 42',
        ],
        correctOrder: [
          'presupuesto = 60',
          'gasto = 42',
          'saldo = presupuesto - gasto',
          'print(f"Quedan S/ {saldo}")',
        ],
        hints: [
          'Primero define `presupuesto` y `gasto`.',
          'Luego calcula `saldo = presupuesto - gasto`.',
          'Al final imprime `Quedan S/ {saldo}`.',
        ],
        feedbackCorrect: '¡Perfecto! Tu flujo de entrada → cálculo → salida está impecable.',
        feedbackWrong:
          'Define primero `presupuesto` y `gasto`, luego calcula `saldo` y al final imprime el resultado.',
        xp: 10,
      },
      {
        id: 'py-u2-l6-ex7',
        type: 'multiple_choice',
        prompt: 'En un bucle `while cuotas > 0:`, ¿qué línea evita un bucle infinito?',
        options: [
          {
            id: 'a',
            label: 'cuotas = cuotas - 1',
            explanation: 'Exacto: reduce `cuotas` en cada vuelta hasta llegar a 0 y detenerse.',
          },
          {
            id: 'b',
            label: 'cuotas = cuotas + 1',
            explanation: 'Sumar 1 haría que `cuotas` creciera sin parar y nunca llegue a 0.',
          },
          {
            id: 'c',
            label: 'print(cuotas)',
            explanation: 'Imprimir solo muestra el número, pero no cambia el valor de `cuotas`.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Para que `cuotas > 0` deje de cumplirse, `cuotas` debe bajar hasta 0.',
          '¿Qué operación hace que un número disminuya?',
          'Elige `cuotas = cuotas - 1`.',
        ],
        feedbackCorrect: '¡Correcto! Restar 1 garantiza que el bucle siempre llegue a su fin.',
        feedbackWrong:
          'Para detener `while cuotas > 0:`, el valor de `cuotas` debe disminuir en cada vuelta (`cuotas = cuotas - 1`).',
        xp: 10,
      },
      {
        id: 'py-u2-l6-ex8',
        type: 'mini_project',
        language: 'python',
        prompt: 'Proyecto final de Python: calcula el gasto total y el saldo restante de tu presupuesto.',
        title: 'Calculadora de presupuesto semanal en soles',
        brief:
          'Con `presupuesto = 50`, `arroz = 12` y `pollo = 18`, calcula `gasto = arroz + pollo`, luego `saldo = presupuesto - gasto` e imprime con un f-string: `Saldo restante: S/ 20`.',
        starterCode: 'presupuesto = 50\narroz = 12\npollo = 18\n',
        solutionCode:
          'presupuesto = 50\narroz = 12\npollo = 18\ngasto = arroz + pollo\nsaldo = presupuesto - gasto\nprint(f"Saldo restante: S/ {saldo}")',
        checklist: [
          'Calcular gasto sumando arroz + pollo',
          'Calcular saldo restando presupuesto - gasto',
          'Imprimir Saldo restante: S/ 20 usando un f-string',
        ],
        tests: [
          { id: 'tp1', description: 'Calcula gasto = arroz + pollo', assertionCode: 'gasto' },
          { id: 'tp2', description: 'Calcula saldo = presupuesto - gasto', assertionCode: 'saldo' },
          { id: 'tp3', description: 'Usa un f-string', assertionCode: 'f"' },
          {
            id: 'tp4',
            description: 'Muestra Saldo restante: S/ 20',
            expectedStdout: 'Saldo restante: S/ 20',
          },
        ],
        hints: [
          'Agrega `gasto = arroz + pollo` y debajo `saldo = presupuesto - gasto`.',
          'En la última línea imprime `print(f"Saldo restante: S/ {saldo}")`.',
          'Agrega:\n`gasto = arroz + pollo`\n`saldo = presupuesto - gasto`\n`print(f"Saldo restante: S/ {saldo}")`',
        ],
        feedbackCorrect:
          '¡Felicidades! Completaste todo el bloque de Python con un presupuesto real funcionando.',
        feedbackWrong:
          'Revisa las 3 líneas finales: `gasto = arroz + pollo`, `saldo = presupuesto - gasto` y `print(f"Saldo restante: S/ {saldo}")`.',
        xp: 40,
      },
    ],
  }),
];
