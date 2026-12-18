import { LessonSchema, type Lesson } from '@/features/exercises/schema';

export const PYTHON_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Tu primer mensaje con print()
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u1-l1',
    courseId: 'python',
    unitId: 'py-u1',
    order: 1,
    title: 'Tu primer mensaje con print()',
    subtitle: 'Haz que Python muestre textos claros en la consola usando paréntesis y comillas.',
    gancho:
      'Cuando entras a una bodega y ves un cartel que dice "Hay pan caliente", ese aviso te informa al instante. En Python, `print()` es tu cartel en pantalla.',
    conceptAnalogy:
      '`print()` funciona como el altavoz de tu programa: todo texto que pongas entre comillas dentro de los paréntesis aparece en la consola.',
    analogiaAlternativa:
      'Imagina escribir un aviso en el grupo de WhatsApp familiar: las comillas son tu mensaje exacto y `print()` es el botón de enviar para que todos lo lean.',
    contextoLocal: 'Carteles de bodega, avisos de pan caliente y mensajes en WhatsApp.',
    ejemploComentado: {
      title: 'Dos avisos en la pantalla de la bodega',
      language: 'python',
      lines: [
        {
          code: 'print("Hay pan caliente")',
          explanation: 'Muestra el primer aviso en pantalla. Las comillas indican que es texto.',
        },
        {
          code: 'print("Atendemos hasta las 9 pm")',
          explanation: 'Cada print() escribe en una línea nueva, justo debajo de la anterior.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar las comillas alrededor del texto (Python cree que buscas una variable).',
      'Olvidar cerrar el paréntesis al final o escribir Print con mayúscula.',
    ],
    terminosGlosario: [
      {
        term: 'Consola',
        simpleDefinition:
          'Ventana o área de texto donde tu programa muestra mensajes y resultados al ejecutarse.',
        example: 'Cuando corres print("Hola"), la consola muestra: Hola',
      },
      {
        term: 'Sintaxis',
        simpleDefinition:
          'Reglas de escritura de un lenguaje de programación, igual que la ortografía en español.',
        example: 'En Python, print() siempre va en minúsculas y con paréntesis.',
      },
      {
        term: 'String',
        simpleDefinition:
          'Cualquier texto escrito entre comillas, como un nombre, una dirección o un mensaje.',
        example: '"Bodega Don Pepe" es un string.',
      },
    ],
    resumen: {
      learnedPoints: [
        '`print()` muestra información en la consola, una línea por cada llamada.',
        'Todo texto (string) debe ir rodeado de comillas dobles o simples.',
        'La sintaxis importa: `print` siempre va en minúsculas y con paréntesis abiertos y cerrados.',
      ],
      nextLessonTeaser:
        'En la próxima lección guardarás precios y nombres en variables para reutilizarlos sin volver a escribirlos.',
    },
    estimatedMinutes: 4,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'py-u1-l1-ex1',
        type: 'multiple_choice',
        prompt: '¿Para qué sirve la instrucción `print()` en Python?',
        options: [
          {
            id: 'a',
            label: 'Para mostrar un mensaje o resultado en la consola.',
            explanation: 'Exacto: `print()` es la forma de hacer que tu programa hable en pantalla.',
          },
          {
            id: 'b',
            label: 'Para imprimir una hoja en papel desde una impresora.',
            explanation: 'Aunque en inglés "print" significa imprimir, en Python muestra texto en pantalla.',
          },
          {
            id: 'c',
            label: 'Para borrar todo lo que escribiste antes.',
            explanation: '`print()` solo muestra mensajes nuevos; nunca borra tu código.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del cartel de la bodega o el altavoz.',
          'No necesitas impresora: el mensaje aparece en la pantalla del programa.',
          'Elige la opción que dice "Para mostrar un mensaje o resultado en la consola".',
        ],
        feedbackCorrect: '¡Excelente inicio! `print()` siempre muestra mensajes en la consola.',
        feedbackWrong:
          'En Python, `print()` no usa impresora ni borra código: sirve para mostrar mensajes en la consola.',
        xp: 10,
      },
      {
        id: 'py-u1-l1-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa el código para mostrar el aviso `Hay pan caliente`.',
        codeTemplate: 'print(___)',
        options: ['"Hay pan caliente"', 'Hay pan caliente', '5', 'print'],
        answer: '"Hay pan caliente"',
        expectedOutput: 'Hay pan caliente',
        hints: [
          'El texto en Python siempre lleva comillas alrededor.',
          'Compara las dos primeras opciones: solo una tiene comillas.',
          'Elige `"Hay pan caliente"` con comillas dobles.',
        ],
        feedbackCorrect: 'Muy bien. Las comillas le avisan a Python que eso es un texto (string).',
        feedbackWrong:
          'Sin comillas, Python no entiende que es un texto. Elige `"Hay pan caliente"` con comillas.',
        xp: 10,
      },
      {
        id: 'py-u1-l1-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué mostrará la consola cuando corras estas dos líneas?',
        code: 'print("Bodega Don Pepe")\nprint("Pan fresco")',
        options: [
          'Bodega Don Pepe\nPan fresco',
          'Bodega Don Pepe Pan fresco',
          '"Bodega Don Pepe"\n"Pan fresco"',
        ],
        correctOutput: 'Bodega Don Pepe\nPan fresco',
        hints: [
          'Cada `print()` salta a una línea nueva automáticamente.',
          'Las comillas se usan en el código, pero no salen impresas en pantalla.',
          'La salida correcta tiene dos líneas limpias, sin comillas: Bodega Don Pepe / Pan fresco.',
        ],
        feedbackCorrect: 'Exacto. Cada `print()` escribe en su propia línea y oculta las comillas.',
        feedbackWrong:
          'Recuerda dos cosas: cada `print()` baja a una nueva línea y las comillas no aparecen en pantalla.',
        xp: 10,
      },
      {
        id: 'py-u1-l1-ex4',
        type: 'multiple_choice',
        prompt: '¿Cuál de estas líneas tiene la sintaxis correcta en Python?',
        options: [
          {
            id: 'a',
            label: 'print("Ya salió el mototaxi")',
            explanation: 'Perfecto: `print` en minúsculas, paréntesis completos y texto entre comillas.',
          },
          {
            id: 'b',
            label: 'Print("Ya salió el mototaxi")',
            explanation: 'Python distingue mayúsculas y minúsculas; `Print` con P grande da error.',
          },
          {
            id: 'c',
            label: 'print(Ya salió el mototaxi)',
            explanation: 'Faltan las comillas alrededor del texto.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa tres detalles: minúsculas, paréntesis y comillas.',
          'Python exige `print` todo en minúsculas.',
          'La única opción sin errores de sintaxis es `print("Ya salió el mototaxi")`.',
        ],
        feedbackCorrect: '¡Correcto! Ya reconoces una línea válida de Python a simple vista.',
        feedbackWrong:
          'Revisa la sintaxis: `print` debe ir en minúsculas y el texto siempre entre comillas.',
        xp: 10,
      },
      {
        id: 'py-u1-l1-ex5',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena los avisos para que el saludo salga primero y la despedida al final.',
        items: [
          'print("Gracias por su compra")',
          'print("Bienvenido a la bodega")',
          'print("Hoy hay oferta en arroz")',
        ],
        correctOrder: [
          'print("Bienvenido a la bodega")',
          'print("Hoy hay oferta en arroz")',
          'print("Gracias por su compra")',
        ],
        hints: [
          'Python ejecuta las líneas de arriba hacia abajo.',
          'Pon primero la bienvenida, al medio la oferta y al final las gracias.',
          'Orden: 1) Bienvenido, 2) Hoy hay oferta, 3) Gracias por su compra.',
        ],
        feedbackCorrect: 'Perfecto. Tu programa ahora sigue el orden natural de una atención.',
        feedbackWrong:
          'Python lee de arriba hacia abajo: coloca primero la bienvenida, luego la oferta y al final la despedida.',
        xp: 10,
      },
      {
        id: 'py-u1-l1-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Toca la línea que tiene un error de sintaxis en este aviso de delivery.',
        lines: [
          'print("Pedido confirmado")',
          'print("Llega en 20 minutos"',
          'print("Gracias por pedir")',
        ],
        bugLineIndex: 1,
        fixedLine: 'print("Llega en 20 minutos")',
        hints: [
          'Mira el final de cada línea con calma.',
          'Todo paréntesis que se abre `(` debe cerrarse con `)`.',
          'En la línea 2 falta el paréntesis de cierre `)` al final.',
        ],
        feedbackCorrect: 'Buen ojo. Cerrar cada paréntesis evita uno de los errores más comunes.',
        feedbackWrong:
          'Revisa el final de la línea 2: se abrió `(` después de `print`, pero nunca se cerró con `)`.',
        xp: 10,
      },
      {
        id: 'py-u1-l1-ex7',
        type: 'match_pairs',
        prompt: 'Une cada parte de `print("Hola")` con su papel.',
        pairs: [
          { id: 'p1', left: 'print', right: 'Orden para mostrar algo en pantalla' },
          { id: 'p2', left: '"Hola"', right: 'El texto (string) que quieres mostrar' },
          { id: 'p3', left: '( )', right: 'Paréntesis que encierran lo que vas a mostrar' },
        ],
        hints: [
          'Las comillas siempre rodean el texto.',
          '`print` es la acción; los paréntesis agrupan su contenido.',
          'Une `print` con la orden, `"Hola"` con el texto y `( )` con los paréntesis.',
        ],
        feedbackCorrect: 'Excelente. Ya dominas las tres piezas básicas de un `print()`.',
        feedbackWrong:
          'Recuerda: `print` da la orden, `( )` encierra el contenido y `"Hola"` es el texto.',
        xp: 10,
      },
      {
        id: 'py-u1-l1-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Escribe una línea de Python que muestre en pantalla `Ya llegué`.',
        starterCode: '',
        solutionCode: 'print("Ya llegué")',
        tests: [
          { id: 't1', description: 'Muestra Ya llegué en pantalla', expectedStdout: 'Ya llegué' },
        ],
        hints: [
          'Empieza escribiendo `print(` en minúsculas.',
          'Dentro de los paréntesis pon el texto entre comillas: `"Ya llegué"`.',
          'Escribe exactamente: `print("Ya llegué")`',
        ],
        feedbackCorrect: '¡Lo lograste! Acabas de escribir y ejecutar tu primer mensaje real en Python.',
        feedbackWrong:
          'Revisa las letras, las comillas y el paréntesis de cierre: debe ser `print("Ya llegué")`.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 2: Guardar datos en variables
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u1-l2',
    courseId: 'python',
    unitId: 'py-u1',
    order: 2,
    title: 'Guardar datos en variables',
    subtitle: 'Guarda precios, nombres y cantidades con una etiqueta clara para usarlos cuando quieras.',
    gancho:
      'Si el precio del pan sube o cambia el costo del pasaje, no quieres corregir diez cuadernos: cambias un solo dato y todo se actualiza.',
    conceptAnalogy:
      'Una variable en Python es como un frasco de cocina con etiqueta: la etiqueta es el nombre (`precio_pan`) y adentro guardas el valor (`2`).',
    analogiaAlternativa:
      'Piensa en un contacto guardado en tu celular: en vez de memorizar el número cada vez, buscas el nombre "Bodega" y el teléfono ya sabe qué número es.',
    contextoLocal: 'Precios en soles, vuelto de la bodega y pasaje de mototaxi.',
    ejemploComentado: {
      title: 'Calcular el vuelto del pan en Python',
      language: 'python',
      lines: [
        { code: 'pago = 10', explanation: 'Guardamos 10 soles en la variable llamada pago.' },
        { code: 'gasto = 4', explanation: 'Guardamos 4 soles en la variable llamada gasto.' },
        { code: 'vuelto = pago - gasto', explanation: 'Usamos el operador `-` para restar y guardar el vuelto.' },
        { code: 'print(vuelto)', explanation: 'Muestra 6 en pantalla. Sin comillas, porque es una variable.' },
      ],
    },
    erroresComunes: [
      'Poner comillas al nombre de una variable dentro de `print("vuelto")` y mostrar la palabra en vez del número.',
      'Usar espacios en el nombre de una variable (en Python se usa guion bajo `_`, como `precio_pan`).',
    ],
    terminosGlosario: [
      {
        term: 'Variable',
        simpleDefinition:
          'Nombre con etiqueta donde guardas un dato (número o texto) para usarlo y actualizarlo después.',
        example: 'pasaje = 3',
      },
      {
        term: 'Operador',
        simpleDefinition:
          'Símbolo que realiza una operación, como sumar (`+`), restar (`-`), multiplicar (`*`) o asignar (`=`).',
        example: 'total = 5 + 3 usa los operadores = y +.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Creas una variable poniendo `nombre = valor` (el signo `=` significa "guarda aquí").',
        'Los nombres de variables no llevan espacios; usa guion bajo como `precio_pan`.',
        'Para imprimir el valor guardado, escribe `print(nombre)` sin comillas.',
      ],
      nextLessonTeaser:
        'En la siguiente lección mezclarás tus variables dentro de frases bonitas usando f-strings.',
    },
    estimatedMinutes: 4,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'py-u1-l2-ex1',
        type: 'multiple_choice',
        prompt: 'Si escribes `pasaje = 3` en Python, ¿qué acabas de hacer?',
        options: [
          {
            id: 'a',
            label: 'Guardar el número 3 dentro de la variable llamada `pasaje`.',
            explanation: 'Exacto: ahora cada vez que uses `pasaje`, Python recuerda que vale 3.',
          },
          {
            id: 'b',
            label: 'Mostrar el número 3 inmediatamente en la consola.',
            explanation: 'Guardar en una variable no imprime nada hasta que uses `print()`.',
          },
          {
            id: 'c',
            label: 'Sumar 3 al precio anterior.',
            explanation: 'El signo `=` solo guarda el valor nuevo; no suma nada todavía.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el frasco con etiqueta: pones el 3 adentro.',
          'No hay ningún `print()` en esa línea, así que nada sale en pantalla aún.',
          'Elige la opción que dice "Guardar el número 3 dentro de la variable llamada `pasaje`".',
        ],
        feedbackCorrect: '¡Muy bien! El signo `=` guarda el valor de la derecha en el nombre de la izquierda.',
        feedbackWrong:
          'En Python, `pasaje = 3` solo guarda el número 3 en memoria; para verlo en pantalla hace falta `print(pasaje)`.',
        xp: 10,
      },
      {
        id: 'py-u1-l2-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa la línea para guardar el precio de 5 soles en `menu`.',
        codeTemplate: 'menu ___ 5',
        options: ['=', ':', '==', '->'],
        answer: '=',
        hints: [
          'En Python se usa un solo símbolo para guardar un dato en una variable.',
          'No uses dos signos iguales ni dos puntos.',
          'Elige el signo `=` simple.',
        ],
        feedbackCorrect: 'Correcto. Un solo `=` asigna el valor a la variable.',
        feedbackWrong:
          'Para guardar un valor en una variable de Python siempre se usa un solo signo `=`.',
        xp: 10,
      },
      {
        id: 'py-u1-l2-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué número aparecerá en la consola?',
        code: 'pan = 2\nleche = 4\ntotal = pan + leche\nprint(total)',
        options: ['6', 'total', '24'],
        correctOutput: '6',
        hints: [
          'Primero suma el valor de `pan` (2) y el de `leche` (4).',
          'Como `total` no tiene comillas en `print(total)`, muestra el número guardado.',
          '2 + 4 es 6, así que se imprime `6`.',
        ],
        feedbackCorrect: '¡Exacto! Python suma ambos valores y muestra el resultado `6`.',
        feedbackWrong:
          'Sin comillas, `print(total)` muestra el resultado de `2 + 4`, que es `6` (no la palabra `total`).',
        xp: 10,
      },
      {
        id: 'py-u1-l2-ex4',
        type: 'predict_output',
        language: 'python',
        prompt: 'Atención a las comillas: ¿qué imprime este código?',
        code: 'vuelto = 5\nprint("vuelto")',
        options: ['vuelto', '5', 'vuelto = 5'],
        correctOutput: 'vuelto',
        hints: [
          'Fíjate si la palabra dentro de `print(...)` tiene comillas o no.',
          'Cuando pones comillas, Python imprime el texto literal y no busca la variable.',
          'Imprime literalmente la palabra `vuelto`.',
        ],
        feedbackCorrect: '¡Muy atento! Con comillas imprime el texto literal; sin comillas imprime el 5.',
        feedbackWrong:
          'Al llevar comillas, `"vuelto"` es un texto literal, así que imprime `vuelto` y no el número `5`.',
        xp: 10,
      },
      {
        id: 'py-u1-l2-ex5',
        type: 'multiple_choice',
        prompt: '¿Cuál de estos nombres de variable es válido en Python?',
        options: [
          {
            id: 'a',
            label: 'precio_arroz',
            explanation: 'Correcto: usa letras en minúscula y guion bajo en lugar de espacio.',
          },
          {
            id: 'b',
            label: 'precio arroz',
            explanation: 'Los nombres de variables no pueden llevar espacios en blanco.',
          },
          {
            id: 'c',
            label: '1_arroz',
            explanation: 'En Python un nombre de variable no puede empezar con un número.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'En Python nunca pongas espacios dentro del nombre de una variable.',
          'Tampoco puedes empezar el nombre con un dígito.',
          'El nombre válido es `precio_arroz`.',
        ],
        feedbackCorrect: 'Exacto. El guion bajo `_` reemplaza al espacio para que el nombre sea claro.',
        feedbackWrong:
          'Los nombres de variables no pueden tener espacios ni empezar con número. Usa `precio_arroz`.',
        xp: 10,
      },
      {
        id: 'py-u1-l2-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Toca la línea que tiene un error al nombrar una variable.',
        lines: [
          'cliente = "Rosa"',
          'precio pan = 3',
          'print(cliente)',
        ],
        bugLineIndex: 1,
        fixedLine: 'precio_pan = 3',
        hints: [
          'Revisa el lado izquierdo del signo `=` en cada línea.',
          'Hay un nombre de variable partido por un espacio.',
          'Toca la línea 2 (`precio pan = 3`); debería ser `precio_pan = 3`.',
        ],
        feedbackCorrect: 'Buen ojo. Cambiar el espacio por `_` (`precio_pan`) corrige el error.',
        feedbackWrong:
          'En la línea 2, `precio pan` tiene un espacio. En Python debes unirlo con guion bajo: `precio_pan`.',
        xp: 10,
      },
      {
        id: 'py-u1-l2-ex7',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena las líneas para calcular y mostrar el vuelto de un pago de S/ 20.',
        items: [
          'print(vuelto)',
          'pago = 20',
          'vuelto = pago - compra',
          'compra = 14',
        ],
        correctOrder: [
          'pago = 20',
          'compra = 14',
          'vuelto = pago - compra',
          'print(vuelto)',
        ],
        hints: [
          'Antes de restar, Python debe conocer cuánto valen `pago` y `compra`.',
          '`print(vuelto)` siempre va al final, después de calcular `vuelto`.',
          'Orden: 1) `pago = 20`, 2) `compra = 14`, 3) `vuelto = pago - compra`, 4) `print(vuelto)`.',
        ],
        feedbackCorrect: 'Perfecto. Primero guardas los datos, luego operas y al final muestras.',
        feedbackWrong:
          'No puedes restar antes de crear las variables: define `pago` y `compra`, calcula `vuelto` y al final usa `print(vuelto)`.',
        xp: 10,
      },
      {
        id: 'py-u1-l2-ex8',
        type: 'type_code',
        language: 'python',
        prompt:
          'Crea la variable `vuelto` restando `pago - gasto` y muéstrala con `print(vuelto)`.',
        starterCode: 'pago = 20\ngasto = 13\n',
        solutionCode: 'pago = 20\ngasto = 13\nvuelto = pago - gasto\nprint(vuelto)',
        tests: [
          { id: 't1', description: 'Crea la variable vuelto', assertionCode: 'vuelto' },
          { id: 't2', description: 'Muestra 7 en pantalla', expectedStdout: '7' },
        ],
        hints: [
          'Escribe una línea que diga `vuelto = pago - gasto`.',
          'En la siguiente línea muestra el resultado con `print(vuelto)` sin comillas.',
          'Código completo debajo del inicio:\n`vuelto = pago - gasto`\n`print(vuelto)`',
        ],
        feedbackCorrect: '¡Genial! Calculaste el vuelto de S/ 7 usando variables reales de Python.',
        feedbackWrong:
          'Asegúrate de agregar `vuelto = pago - gasto` y luego `print(vuelto)` para mostrar `7`.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 3: Mensajes personalizados con f-strings
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u1-l3',
    courseId: 'python',
    unitId: 'py-u1',
    order: 3,
    title: 'Mensajes personalizados con f-strings',
    subtitle: 'Inserta tus variables dentro de una frase clara usando la letra `f` y llaves `{}`.',
    gancho:
      'Cuando pides delivery, la app no te manda un número suelto como "18"; te dice "Hola Carlos, tu total es S/ 18". Eso se hace con un f-string.',
    conceptAnalogy:
      'Un f-string es como un recibo impreso con espacios en blanco: pones una `f` antes de las comillas y cada `{variable}` se rellena sola con su valor.',
    analogiaAlternativa:
      'Piensa en un saludo de cumpleaños con plantilla: "Feliz día, {nombre}". Solo cambias el nombre guardado y el mensaje se arma automático.',
    contextoLocal: 'Recibos de bodega en soles y mensajes de confirmación de delivery.',
    ejemploComentado: {
      title: 'Armar un aviso de delivery en Python',
      language: 'python',
      lines: [
        { code: 'cliente = "Rosa"', explanation: 'Guardamos el nombre del cliente.' },
        { code: 'total = 18', explanation: 'Guardamos el monto a pagar en soles.' },
        {
          code: 'print(f"Hola {cliente}, tu total es S/ {total}")',
          explanation: 'La `f` antes de las comillas reemplaza `{cliente}` por Rosa y `{total}` por 18.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar la letra `f` delante de las comillas (Python imprime literalmente `{nombre}` en pantalla).',
      'Usar paréntesis `(nombre)` en vez de llaves `{nombre}` dentro del texto.',
    ],
    terminosGlosario: [
      {
        term: 'f-string',
        simpleDefinition:
          'Texto que lleva una `f` antes de las comillas para insertar variables dentro usando llaves `{}`.',
        example: 'f"Tu vuelto es S/ {vuelto}"',
      },
    ],
    resumen: {
      learnedPoints: [
        'Pon la letra `f` pegada antes de la primera comilla: `f"..."`.',
        'Cada variable que quieras insertar va dentro de llaves: `{variable}`.',
        'Si olvidas la `f`, Python mostrará las llaves literalmente en lugar del valor.',
      ],
      nextLessonTeaser:
        'En la siguiente lección enseñarás a Python a tomar decisiones según si alcanza o no el dinero.',
    },
    estimatedMinutes: 4,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'py-u1-l3-ex1',
        type: 'multiple_choice',
        prompt: '¿Para qué sirve poner la letra `f` antes de las comillas en `f"Hola {nombre}"`?',
        options: [
          {
            id: 'a',
            label: 'Para que Python reemplace `{nombre}` por el valor guardado en esa variable.',
            explanation: 'Exacto: la `f` activa el reemplazo automático dentro de las llaves.',
          },
          {
            id: 'b',
            label: 'Para que el mensaje salga en negrita.',
            explanation: 'La consola solo muestra texto simple; la `f` sirve para insertar variables.',
          },
          {
            id: 'c',
            label: 'Para borrar la variable después de usarla.',
            explanation: 'La variable sigue guardada intacta después de imprimir el mensaje.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recibo con espacios en blanco que se rellenan solos.',
          'La `f` hace que `{nombre}` se cambie por el dato guardado.',
          'Elige la primera opción: "Para que Python reemplace `{nombre}`...".',
        ],
        feedbackCorrect: '¡Así es! Con una sola letra `f` tus mensajes se vuelven claros y dinámicos.',
        feedbackWrong:
          'La letra `f` antes de las comillas le dice a Python que sustituya cada `{variable}` por su valor real.',
        xp: 10,
      },
      {
        id: 'py-u1-l3-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Agrega la letra necesaria delante de las comillas para que muestre `Hola Jorge`.',
        codeTemplate: 'cliente = "Jorge"\nprint(___"Hola {cliente}")',
        options: ['f', 'p', 'v', 's'],
        answer: 'f',
        expectedOutput: 'Hola Jorge',
        hints: [
          'Viene del nombre `f-string`.',
          'Va pegada justo antes de la primera comilla.',
          'Elige la letra `f`.',
        ],
        feedbackCorrect: 'Exacto. La `f` delante de las comillas hace que `{cliente}` se vuelva `Jorge`.',
        feedbackWrong:
          'Sin la letra `f` antes de las comillas, Python no reemplaza `{cliente}`. Elige `f`.',
        xp: 10,
      },
      {
        id: 'py-u1-l3-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué mostrará la consola al ejecutar estas líneas?',
        code: 'vuelto = 4\nprint(f"Tu vuelto es S/ {vuelto}")',
        options: [
          'Tu vuelto es S/ 4',
          'Tu vuelto es S/ {vuelto}',
          'f"Tu vuelto es S/ 4"',
        ],
        correctOutput: 'Tu vuelto es S/ 4',
        hints: [
          'La línea lleva `f` antes de las comillas, así que `{vuelto}` se reemplaza.',
          'Ni la letra `f` ni las comillas aparecen en el resultado final.',
          'El resultado limpio es: `Tu vuelto es S/ 4`.',
        ],
        feedbackCorrect: '¡Perfecto! Así se ven los mensajes claros en una app real.',
        feedbackWrong:
          'Con `f"..."`, `{vuelto}` se sustituye por `4` y la `f` y las comillas desaparecen en pantalla.',
        xp: 10,
      },
      {
        id: 'py-u1-l3-ex4',
        type: 'predict_output',
        language: 'python',
        prompt: 'Mira con cuidado: aquí faltó la `f`. ¿Qué saldrá en pantalla?',
        code: 'panes = 6\nprint("Llevas {panes} panes")',
        options: [
          'Llevas {panes} panes',
          'Llevas 6 panes',
          '6',
        ],
        correctOutput: 'Llevas {panes} panes',
        hints: [
          'Revisa si hay una `f` justo antes de la primera comilla.',
          'Sin la `f`, Python trata `{panes}` como texto común y corriente.',
          'Imprime literalmente `Llevas {panes} panes`.',
        ],
        feedbackCorrect: '¡Muy buen ojo! Si alguna vez ves llaves en tu pantalla, ya sabes que faltó la `f`.',
        feedbackWrong:
          'Como falta la `f` antes de las comillas, Python no reemplaza nada e imprime `Llevas {panes} panes`.',
        xp: 10,
      },
      {
        id: 'py-u1-l3-ex5',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa el espacio para insertar la variable `pasaje` en el aviso.',
        codeTemplate: 'pasaje = 5\nprint(f"Mototaxi: S/ ___")',
        options: ['{pasaje}', '(pasaje)', '[pasaje]', 'pasaje'],
        answer: '{pasaje}',
        expectedOutput: 'Mototaxi: S/ 5',
        hints: [
          'Dentro de un f-string se usan llaves, no paréntesis ni corchetes.',
          'Las llaves tienen esta forma: `{ }`.',
          'Elige `{pasaje}`.',
        ],
        feedbackCorrect: 'Correcto. Las llaves `{pasaje}` le indican a Python dónde va el valor.',
        feedbackWrong:
          'Dentro de un f-string siempre debes encerrar la variable entre llaves: `{pasaje}`.',
        xp: 10,
      },
      {
        id: 'py-u1-l3-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Toca la línea que tiene el error para que el recibo muestre el monto real.',
        lines: [
          'cliente = "Lucía"',
          'monto = 25',
          'print("Gracias {cliente}, pagaste S/ {monto}")',
        ],
        bugLineIndex: 2,
        fixedLine: 'print(f"Gracias {cliente}, pagaste S/ {monto}")',
        hints: [
          'Las dos primeras líneas guardan datos correctamente.',
          'Mira el `print(...)` de la línea 3: ¿qué falta antes de la comilla?',
          'Toca la línea 3: falta la letra `f` antes de las comillas.',
        ],
        feedbackCorrect: '¡Exacto! Agregar la `f` en la línea 3 activa el reemplazo de ambas variables.',
        feedbackWrong:
          'En la línea 3 faltó la `f` antes de `"Gracias..."`, por eso no reemplazaría `{cliente}` ni `{monto}`.',
        xp: 10,
      },
      {
        id: 'py-u1-l3-ex7',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena las líneas para armar el mensaje de WhatsApp de un pedido.',
        items: [
          'print(f"Pedido de {cliente}: S/ {total}")',
          'total = 15',
          'cliente = "Luis"',
        ],
        correctOrder: [
          'cliente = "Luis"',
          'total = 15',
          'print(f"Pedido de {cliente}: S/ {total}")',
        ],
        hints: [
          'Primero debes crear las variables que vas a usar en el mensaje.',
          'El `print(f"...")` va al final, cuando `cliente` y `total` ya existen.',
          'Orden: 1) `cliente = "Luis"`, 2) `total = 15`, 3) `print(f"...")`.',
        ],
        feedbackCorrect: 'Excelente. Primero preparas los datos y al final armas el mensaje.',
        feedbackWrong:
          'Antes de imprimir el f-string, Python necesita que `cliente` y `total` ya estén definidos arriba.',
        xp: 10,
      },
      {
        id: 'py-u1-l3-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Imprime `Hola Elena, tu vuelto es S/ 3` usando un f-string con `nombre` y `vuelto`.',
        starterCode: 'nombre = "Elena"\nvuelto = 3\n',
        solutionCode: 'nombre = "Elena"\nvuelto = 3\nprint(f"Hola {nombre}, tu vuelto es S/ {vuelto}")',
        tests: [
          { id: 't1', description: 'Usa un f-string', assertionCode: 'f"' },
          {
            id: 't2',
            description: 'Muestra Hola Elena, tu vuelto es S/ 3',
            expectedStdout: 'Hola Elena, tu vuelto es S/ 3',
          },
          { id: 't3', description: 'Usa {nombre}', hidden: true, assertionCode: '{nombre}' },
        ],
        hints: [
          'Usa `print(f"...")` con la `f` pegada a las comillas.',
          'Coloca `{nombre}` donde va Elena y `{vuelto}` donde va el 3.',
          'Escribe: `print(f"Hola {nombre}, tu vuelto es S/ {vuelto}")`',
        ],
        feedbackCorrect: '¡Impecable! Ya sabes crear mensajes personalizados como una app profesional.',
        feedbackWrong:
          'Revisa la `f`, las llaves y los espacios: `print(f"Hola {nombre}, tu vuelto es S/ {vuelto}")`.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 4: Decisiones en Python con if y else
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u1-l4',
    courseId: 'python',
    unitId: 'py-u1',
    order: 4,
    title: 'Decisiones en Python con if y else',
    subtitle: 'Usa `if`, `else`, dos puntos `:` y sangría para que tu programa elija un camino.',
    gancho:
      'Cuando miras tu billetera antes de pedir un delivery: si te alcanza la plata, haces el pedido; si no, cocinas en casa. En Python decides así con `if` y `else`.',
    conceptAnalogy:
      '`if` y `else` son un desvío con semáforo: si la condición es verdadera (`True`), sigues el primer camino; si es falsa (`False`), tomas el camino del `else`.',
    analogiaAlternativa:
      'Piensa en la bodega: si llevas bolsa propia, guardas tus compras ahí; si no (`else`), pides una bolsa al bodeguero.',
    contextoLocal: 'Revisar si alcanza el dinero para el menú, el pasaje o el delivery.',
    ejemploComentado: {
      title: 'Decidir si alcanza para el menú del día',
      language: 'python',
      lines: [
        { code: 'dinero = 15', explanation: 'Guardamos cuánto tienes en la billetera.' },
        {
          code: 'if dinero >= 12:',
          explanation: 'Pregunta si 15 es mayor o igual que 12. Siempre termina con dos puntos `:`.',
        },
        {
          code: '    print("Alcanza para el menú")',
          explanation: 'Los 4 espacios al inicio (sangría) indican que esta línea va dentro del `if`.',
        },
        { code: 'else:', explanation: 'Camino alternativo cuando la condición no se cumple. También lleva `:`. ' },
        {
          code: '    print("Falta un poco más")',
          explanation: 'Solo se ejecuta si `dinero >= 12` fuera falso.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar los dos puntos `:` al final de `if` o de `else`.',
      'Escribir el `print()` pegado al borde izquierdo sin sangría (los 4 espacios).',
    ],
    terminosGlosario: [
      {
        term: 'Condicional',
        simpleDefinition:
          'Estructura (`if` / `else`) que permite ejecutar distintas instrucciones según si algo se cumple o no.',
        example: 'if dinero >= 10: ... else: ...',
      },
      {
        term: 'Sangría',
        simpleDefinition:
          'Espacios al inicio de una línea (normalmente 4) que le indican a Python qué líneas pertenecen al `if` o al `else`.',
        example: '    print("Sí alcanza") lleva 4 espacios delante.',
      },
      {
        term: 'Booleano',
        simpleDefinition:
          'Valor que solo puede ser verdadero (`True`) o falso (`False`), como la respuesta a una pregunta de sí o no.',
        example: '15 >= 12 da como resultado True.',
      },
    ],
    resumen: {
      learnedPoints: [
        '`if` ejecuta su bloque solo cuando la condición es verdadera (`True`).',
        '`else` ofrece el plan B cuando la condición es falsa (`False`).',
        'En Python, `if` y `else` siempre terminan con `:` y las líneas de adentro llevan sangría.',
      ],
      nextLessonTeaser:
        'En la próxima lección aprenderás a guardar varios productos juntos dentro de una lista.',
    },
    estimatedMinutes: 5,
    xpReward: 35,
    isMiniProject: false,
    exercises: [
      {
        id: 'py-u1-l4-ex1',
        type: 'multiple_choice',
        prompt: 'Si `dinero` es `20` y preguntas `if dinero >= 12:`, ¿qué camino toma el programa?',
        options: [
          {
            id: 'a',
            label: 'El camino del `if`, porque 20 sí es mayor o igual que 12.',
            explanation: 'Exacto: como la condición es verdadera (`True`), entra al bloque `if`.',
          },
          {
            id: 'b',
            label: 'El camino del `else`, porque 20 no es igual a 12.',
            explanation: '`>=` significa "mayor O igual", así que 20 cumple la condición.',
          },
          {
            id: 'c',
            label: 'Ejecuta los dos caminos al mismo tiempo.',
            explanation: 'En un `if / else` siempre se elige un solo camino, nunca ambos.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Compara 20 con 12: ¿te alcanza para pagar S/ 12 si tienes S/ 20?',
          'Cuando la respuesta es "sí" (`True`), siempre entra al `if`.',
          'Elige la primera opción: "El camino del `if`, porque 20 sí es mayor o igual que 12".',
        ],
        feedbackCorrect: '¡Muy bien! Con S/ 20 te alcanza de sobra, así que entra al `if`.',
        feedbackWrong:
          'Como 20 es mayor o igual que 12 (`True`), Python toma el camino del `if` e ignora el `else`.',
        xp: 10,
      },
      {
        id: 'py-u1-l4-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa el símbolo obligatorio al final de la línea `if`.',
        codeTemplate: 'if pasaje <= 5___\n    print("Tomo mototaxi")',
        options: [':', ';', '.', '='],
        answer: ':',
        hints: [
          'En Python no se usa punto y coma `;` al final de un `if`.',
          'Es el mismo símbolo que usas antes de empezar una lista en español.',
          'Elige los dos puntos `:`.',
        ],
        feedbackCorrect: 'Exacto. Los dos puntos `:` le avisan a Python que empieza el bloque del `if`.',
        feedbackWrong:
          'En Python toda línea de `if` y `else` termina obligatoriamente con dos puntos `:`.',
        xp: 10,
      },
      {
        id: 'py-u1-l4-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué mensaje saldrá en la consola?',
        code: 'dinero = 8\nif dinero >= 12:\n    print("Pido delivery")\nelse:\n    print("Cocino en casa")',
        options: ['Cocino en casa', 'Pido delivery', 'Pido delivery\nCocino en casa'],
        correctOutput: 'Cocino en casa',
        hints: [
          'Reemplaza `dinero` por `8`: ¿8 es mayor o igual que 12?',
          'Como es falso (`False`), Python salta el `if` y va al `else`.',
          'El resultado en pantalla es `Cocino en casa`.',
        ],
        feedbackCorrect: '¡Correcto! Como 8 no alcanza para 12, se ejecuta solo el bloque `else`.',
        feedbackWrong:
          '8 es menor que 12, así que la condición es falsa y Python ejecuta el camino del `else`: `Cocino en casa`.',
        xp: 10,
      },
      {
        id: 'py-u1-l4-ex4',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa la palabra clave para el caso contrario (cuando no hay oferta).',
        codeTemplate: 'if hay_oferta:\n    print("Compro dos kilos")\n___:\n    print("Compro un kilo")',
        options: ['else', 'then', 'sino', 'end'],
        answer: 'else',
        hints: [
          'En Python las palabras clave van en inglés.',
          'Es la palabra de 4 letras que significa "si no".',
          'Elige `else`.',
        ],
        feedbackCorrect: 'Muy bien. `else:` siempre cubre el caso en que el `if` no se cumple.',
        feedbackWrong:
          'Python usa la palabra en inglés `else` (no `sino` ni `then`) para el camino alternativo.',
        xp: 10,
      },
      {
        id: 'py-u1-l4-ex5',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena este condicional para decidir si el envío es gratis en la bodega.',
        items: [
          '    print("Envío gratis")',
          'else:',
          'if compra >= 30:',
          '    print("Envío S/ 5")',
        ],
        correctOrder: [
          'if compra >= 30:',
          '    print("Envío gratis")',
          'else:',
          '    print("Envío S/ 5")',
        ],
        hints: [
          'Todo condicional empieza con la línea `if ...:`.',
          'Justo debajo del `if` va la acción cuando la compra sí llega a S/ 30.',
          'Orden: 1) `if compra >= 30:`, 2) `Envío gratis`, 3) `else:`, 4) `Envío S/ 5`.',
        ],
        feedbackCorrect: '¡Excelente estructura! Ya armas decisiones completas en Python.',
        feedbackWrong:
          'El orden es: `if compra >= 30:`, luego su acción (`Envío gratis`), después `else:` y su acción (`Envío S/ 5`).',
        xp: 10,
      },
      {
        id: 'py-u1-l4-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Toca la línea que tiene el error de sintaxis en esta decisión.',
        lines: [
          'hora = 21',
          'if hora >= 22',
          '    print("Bodega cerrada")',
          'else:',
          '    print("Bodega abierta")',
        ],
        bugLineIndex: 1,
        fixedLine: 'if hora >= 22:',
        hints: [
          'Compara el final de la línea `if` con el final de la línea `else:`.',
          'A una de las dos cabeceras le falta su símbolo final.',
          'Toca la línea 2 (`if hora >= 22`): le faltan los dos puntos `:`.',
        ],
        feedbackCorrect: 'Buen ojo. Sin los dos puntos `:` al final del `if`, Python detiene el programa.',
        feedbackWrong:
          'Revisa la línea 2: `if hora >= 22` necesita dos puntos `:` al final para abrir el bloque.',
        xp: 10,
      },
      {
        id: 'py-u1-l4-ex7',
        type: 'find_bug',
        language: 'python',
        prompt: 'Ahora encuentra el error de sangría en este bloque.',
        lines: [
          'saldo = 50',
          'if saldo >= 20:',
          'print("Puedes retirar efectivo")',
        ],
        bugLineIndex: 2,
        fixedLine: '    print("Puedes retirar efectivo")',
        hints: [
          'Mira el borde izquierdo de la línea 3.',
          'Las instrucciones dentro de un `if` deben ir corridas hacia la derecha.',
          'Toca la línea 3: le faltan los 4 espacios de sangría.',
        ],
        feedbackCorrect: '¡Exacto! La sangría es obligatoria en Python para saber qué va dentro del `if`.',
        feedbackWrong:
          'La línea 3 está pegada al borde izquierdo; necesita 4 espacios de sangría para pertenecer al `if`.',
        xp: 10,
      },
      {
        id: 'py-u1-l4-ex8',
        type: 'type_code',
        language: 'python',
        prompt:
          'Escribe un `if` que compruebe si `dinero >= 10` e imprima `Alcanza` (recuerda `:` y 4 espacios).',
        starterCode: 'dinero = 15\n',
        solutionCode: 'dinero = 15\nif dinero >= 10:\n    print("Alcanza")',
        tests: [
          { id: 't1', description: 'Usa if dinero >= 10:', assertionCode: 'if dinero >= 10:' },
          { id: 't2', description: 'Muestra Alcanza', expectedStdout: 'Alcanza' },
        ],
        hints: [
          'Debajo de `dinero = 15`, escribe `if dinero >= 10:` sin olvidar los dos puntos.',
          'En la siguiente línea pon 4 espacios y escribe `print("Alcanza")`.',
          'Agrega:\n`if dinero >= 10:`\n`    print("Alcanza")`',
        ],
        feedbackCorrect: '¡Excelente! Tu código ya toma decisiones reales usando `if`, `:` y sangría.',
        feedbackWrong:
          'Asegúrate de escribir `if dinero >= 10:` con dos puntos y debajo `    print("Alcanza")` con 4 espacios.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 5: Listas: guardar varios datos juntos
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u1-l5',
    courseId: 'python',
    unitId: 'py-u1',
    order: 5,
    title: 'Listas: guardar varios datos juntos',
    subtitle: 'Agrupa varios elementos en orden usando corchetes `[ ]` y comas.',
    gancho:
      'Cuando vas al mercado no llevas cinco papelitos sueltos en el bolsillo: apuntas todo en una sola lista de compras. En Python eso es una lista.',
    conceptAnalogy:
      'Una lista es como una caja organizadora con casilleros numerados: abres corchetes `[ ]`, separas cada elemento con coma y el primer casillero siempre es el `0`.',
    analogiaAlternativa:
      'Piensa en los asientos numerados de una fila: todos están en orden, cada uno guarda un dato y en Python la numeración arranca en 0 (planta baja).',
    contextoLocal: 'Lista de compras de la bodega y paradas de mototaxi.',
    ejemploComentado: {
      title: 'Lista de compras en la bodega',
      language: 'python',
      lines: [
        {
          code: 'compras = ["pan", "leche", "huevos"]',
          explanation: 'Creamos una lista con corchetes `[ ]` y separamos cada texto con coma.',
        },
        {
          code: 'print(compras[0])',
          explanation: 'Muestra "pan", porque en Python la primera posición siempre es 0.',
        },
        {
          code: 'print(compras[1])',
          explanation: 'Muestra "leche", que está en la segunda posición (índice 1).',
        },
      ],
    },
    erroresComunes: [
      'Creer que el primer elemento está en la posición `1` en vez de `0`.',
      'Olvidar la coma entre dos elementos de la lista o usar paréntesis en vez de corchetes.',
    ],
    terminosGlosario: [
      {
        term: 'Lista',
        simpleDefinition:
          'Colección ordenada de varios valores guardados en una sola variable, entre corchetes `[ ]` y separados por comas.',
        example: 'compras = ["pan", "leche", "arroz"]',
      },
    ],
    resumen: {
      learnedPoints: [
        'Una lista guarda varios datos en orden entre corchetes `[ ]`, separados por comas.',
        'Para leer un elemento específico usas su posición entre corchetes: `compras[0]`.',
        'En Python, las posiciones siempre empiezan a contarse desde `0`, no desde `1`.',
      ],
      nextLessonTeaser:
        'En la última lección de la unidad repasarás todo y construirás tu recibo de bodega en soles.',
    },
    estimatedMinutes: 4,
    xpReward: 35,
    isMiniProject: false,
    exercises: [
      {
        id: 'py-u1-l5-ex1',
        type: 'multiple_choice',
        prompt: '¿Qué símbolo usa Python para crear una lista de compras?',
        options: [
          {
            id: 'a',
            label: 'Corchetes `[ ]` con los elementos separados por comas.',
            explanation: 'Exacto: por ejemplo `["pan", "leche", "arroz"]`.',
          },
          {
            id: 'b',
            label: 'Signos de pregunta `¿ ?` alrededor de los productos.',
            explanation: 'Los signos de pregunta no existen en la sintaxis de Python.',
          },
          {
            id: 'c',
            label: 'Un punto y coma entre cada palabra sin corchetes.',
            explanation: 'Las listas siempre van encerradas entre corchetes `[ ]` y separadas por comas.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Mira el ejemplo comentado de `compras` arriba.',
          'Son los símbolos rectangulares que encierran los productos.',
          'Elige la opción de los corchetes `[ ]` con comas.',
        ],
        feedbackCorrect: '¡Correcto! Siempre que veas `[ ]` en Python, estás frente a una lista.',
        feedbackWrong:
          'En Python las listas se crean con corchetes `[ ]` y comas entre cada elemento.',
        xp: 10,
      },
      {
        id: 'py-u1-l5-ex2',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa la lista de compras con el separador correcto entre `"pan"` y `"queso"`.',
        codeTemplate: 'compras = ["pan"___ "queso"]',
        options: [',', ';', '+', ':'],
        answer: ',',
        hints: [
          'Es el mismo signo que usas al escribir una lista en español.',
          'No es punto y coma ni signo de suma.',
          'Elige la coma `,`.',
        ],
        feedbackCorrect: 'Muy bien. Cada elemento de una lista se separa del siguiente con una coma.',
        feedbackWrong:
          'Los elementos dentro de una lista siempre se separan con coma `,`.',
        xp: 10,
      },
      {
        id: 'py-u1-l5-ex3',
        type: 'predict_output',
        language: 'python',
        prompt: 'Recuerda que Python empieza a contar desde `0`. ¿Qué imprime este código?',
        code: 'frutas = ["plátano", "manzana", "naranja"]\nprint(frutas[0])',
        options: ['plátano', 'manzana', '0'],
        correctOutput: 'plátano',
        hints: [
          'La posición `0` es el primer elemento de la lista.',
          '¿Qué fruta está al comienzo de `frutas`?',
          'Imprime `plátano`.',
        ],
        feedbackCorrect: '¡Exacto! `frutas[0]` siempre trae el primer elemento de la lista.',
        feedbackWrong:
          'En Python se cuenta desde `0`: `0` es `"plátano"`, `1` es `"manzana"` y `2` es `"naranja"`.',
        xp: 10,
      },
      {
        id: 'py-u1-l5-ex4',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Y qué elemento imprime `precios[2]` en esta lista?',
        code: 'precios = [2, 5, 8]\nprint(precios[2])',
        options: ['8', '5', '2'],
        correctOutput: '8',
        hints: [
          'Cuenta desde cero: posición 0 es `2`, posición 1 es `5`...',
          'Entonces la posición 2 es el tercer número de la lista.',
          'Imprime `8`.',
        ],
        feedbackCorrect: '¡Muy bien! Ya cuentas posiciones como un programador de Python (0, 1, 2).',
        feedbackWrong:
          'Recuerda contar desde 0: `precios[0]` es 2, `precios[1]` es 5 y `precios[2]` es 8.',
        xp: 10,
      },
      {
        id: 'py-u1-l5-ex5',
        type: 'match_pairs',
        prompt: 'Une cada expresión con el producto que devuelve de `bolsa = ["pan", "leche", "café"]`.',
        pairs: [
          { id: 'p1', left: 'bolsa[0]', right: '"pan"' },
          { id: 'p2', left: 'bolsa[1]', right: '"leche"' },
          { id: 'p3', left: 'bolsa[2]', right: '"café"' },
        ],
        hints: [
          'Empieza asignando `"pan"` a la posición `0`.',
          'Luego `"leche"` va en la `1` y `"café"` en la `2`.',
          'Orden: 0 → pan, 1 → leche, 2 → café.',
        ],
        feedbackCorrect: 'Perfecto. Ya dominas cómo ubicar cualquier dato dentro de una lista.',
        feedbackWrong:
          'Recuerda que la primera posición es `0` (`pan`), la segunda es `1` (`leche`) y la tercera es `2` (`café`).',
        xp: 10,
      },
      {
        id: 'py-u1-l5-ex6',
        type: 'find_bug',
        language: 'python',
        prompt: 'Toca la línea donde falta una coma dentro de la lista.',
        lines: [
          'cliente = "Marta"',
          'pedido = ["arroz" "azúcar", "aceite"]',
          'print(cliente)',
        ],
        bugLineIndex: 1,
        fixedLine: 'pedido = ["arroz", "azúcar", "aceite"]',
        hints: [
          'Revisa los elementos entre corchetes en la línea 2.',
          'Entre `"arroz"` y `"azúcar"` falta algo.',
          'Toca la línea 2: falta una coma entre `"arroz"` y `"azúcar"`.',
        ],
        feedbackCorrect: 'Buen ojo. Sin esa coma, Python pegaría `"arroz"` y `"azúcar"` en un solo texto.',
        feedbackWrong:
          'Mira la línea 2: falta una coma `,` entre `"arroz"` y `"azúcar"`.',
        xp: 10,
      },
      {
        id: 'py-u1-l5-ex7',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena las líneas para crear una lista de paradas y mostrar la primera.',
        items: [
          'print("Primera parada:")',
          'print(paradas[0])',
          'paradas = ["Plaza", "Mercado", "Parque"]',
        ],
        correctOrder: [
          'paradas = ["Plaza", "Mercado", "Parque"]',
          'print("Primera parada:")',
          'print(paradas[0])',
        ],
        hints: [
          'Primero crea la lista `paradas`.',
          'Luego muestra el título `"Primera parada:"` y debajo `paradas[0]`.',
          'Orden: 1) `paradas = [...]`, 2) `print("Primera parada:")`, 3) `print(paradas[0])`.',
        ],
        feedbackCorrect: 'Excelente. Primero guardas la lista y después muestras el elemento que necesitas.',
        feedbackWrong:
          'Define primero `paradas = [...]`, luego imprime `"Primera parada:"` y al final `print(paradas[0])`.',
        xp: 10,
      },
      {
        id: 'py-u1-l5-ex8',
        type: 'type_code',
        language: 'python',
        prompt: 'Crea una lista `compras` con `"pan"` y `"leche"`, e imprime `"Lista lista"` en pantalla.',
        starterCode: '',
        solutionCode: 'compras = ["pan", "leche"]\nprint("Lista lista")',
        tests: [
          { id: 't1', description: 'Crea la lista con corchetes', assertionCode: 'compras = [' },
          { id: 't2', description: 'Incluye pan y leche', assertionCode: '"pan"' },
          { id: 't3', description: 'Muestra Lista lista', expectedStdout: 'Lista lista' },
        ],
        hints: [
          'En la línea 1 escribe `compras = ["pan", "leche"]`.',
          'En la línea 2 escribe `print("Lista lista")`.',
          'Código completo:\n`compras = ["pan", "leche"]`\n`print("Lista lista")`',
        ],
        feedbackCorrect: '¡Genial! Ya sabes crear listas en Python con su sintaxis exacta.',
        feedbackWrong:
          'Asegúrate de usar corchetes y coma en `compras = ["pan", "leche"]` y luego `print("Lista lista")`.',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 6: Repaso y mini proyecto — Recibo de bodega en soles
  // =========================================================================
  LessonSchema.parse({
    id: 'py-u1-l6',
    courseId: 'python',
    unitId: 'py-u1',
    order: 6,
    title: 'Repaso y mini proyecto: Recibo de bodega',
    subtitle: 'Integra `print()`, variables, f-strings, decisiones y listas en un recibo real en soles.',
    gancho:
      'Llegó el momento de juntar todo lo aprendido: vas a repasar tus herramientas de Python y armar un recibo que calcula el total y el vuelto de una compra en soles.',
    conceptAnalogy:
      'Un programa completo es como atender la caja de una bodega: anotas los precios (variables), sumas el total, calculas el vuelto y entregas un recibo claro (f-string).',
    analogiaAlternativa:
      'Es igual que preparar un almuerzo completo: ya practicaste cada paso por separado y ahora los juntas en orden para servir el plato.',
    contextoLocal: 'Caja de bodega: recibo personalizado en soles con total y vuelto.',
    ejemploComentado: {
      title: 'Estructura del recibo de bodega',
      language: 'python',
      lines: [
        { code: 'cliente = "Carlos"', explanation: 'Nombre del comprador.' },
        { code: 'total = 12 + 6', explanation: 'Sumamos los productos comprados.' },
        { code: 'vuelto = 20 - total', explanation: 'Calculamos el vuelto de un billete de S/ 20.' },
        {
          code: 'print(f"{cliente}, tu vuelto es S/ {vuelto}")',
          explanation: 'Mostramos el recibo limpio usando un f-string.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar la `f` en el `print` final del recibo.',
      'Escribir un nombre de variable distinto al que definiste arriba (por ejemplo `vueltos` en vez de `vuelto`).',
    ],
    terminosGlosario: [],
    resumen: {
      learnedPoints: [
        'Completaste la Unidad 1 de Python: `print()`, variables, `f-strings`, `if/else` y listas.',
        'Ya puedes leer código sencillo, detectar errores de sintaxis y escribir mini programas útiles.',
        'Construiste un recibo de bodega funcional en soles desde cero.',
      ],
      nextLessonTeaser:
        'En la Unidad 2 de Python aprenderás a recorrer listas automáticamente con bucles y a crear tus propias funciones.',
    },
    estimatedMinutes: 5,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'py-u1-l6-ex1',
        type: 'match_pairs',
        prompt: 'Repaso rápido: une cada herramienta de Python con su uso.',
        pairs: [
          { id: 'p1', left: 'print(...)', right: 'Mostrar un mensaje en la consola' },
          { id: 'p2', left: 'precio = 8', right: 'Guardar un dato en una variable' },
          { id: 'p3', left: 'f"S/ {precio}"', right: 'Insertar una variable dentro de un texto' },
          { id: 'p4', left: '["pan", "leche"]', right: 'Guardar varios productos en una lista' },
        ],
        hints: [
          'Empieza por `print(...)`, que siempre muestra mensajes.',
          'Recuerda que los corchetes `[ ]` siempre son una lista.',
          'Une `print` con mostrar, `=` con variable, `f"..."` con insertar texto y `[ ]` con lista.',
        ],
        feedbackCorrect: '¡Excelente memoria! Tienes claras todas las piezas de la Unidad 1.',
        feedbackWrong:
          'Repasa cada símbolo: `print` muestra, `=` guarda variable, `f"..."` inserta en texto y `[ ]` crea una lista.',
        xp: 10,
      },
      {
        id: 'py-u1-l6-ex2',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué total mostrará este recibo?',
        code: 'arroz = 9\naceite = 11\ntotal = arroz + aceite\nprint(f"Total: S/ {total}")',
        options: ['Total: S/ 20', 'Total: S/ {total}', 'Total: S/ 911'],
        correctOutput: 'Total: S/ 20',
        hints: [
          'Primero suma 9 + 11.',
          'Como hay una `f` delante de las comillas, `{total}` se reemplaza por el resultado.',
          'Muestra `Total: S/ 20`.',
        ],
        feedbackCorrect: '¡Correcto! `9 + 11` da `20` y el f-string arma `Total: S/ 20`.',
        feedbackWrong:
          'Al ser números, `9 + 11` se suma y da `20`. Con la `f`, el resultado es `Total: S/ 20`.',
        xp: 10,
      },
      {
        id: 'py-u1-l6-ex3',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa el cálculo del vuelto si pagas con S/ 50.',
        codeTemplate: 'pago = 50\ntotal = 32\nvuelto = pago ___ total',
        options: ['-', '+', '*', '=='],
        answer: '-',
        hints: [
          'El vuelto es lo que sobra después de descontar el total al pago.',
          '¿Qué operación descuenta una cantidad de otra?',
          'Elige el operador de resta `-`.',
        ],
        feedbackCorrect: 'Exacto. `50 - 32` deja `18` soles de vuelto.',
        feedbackWrong:
          'Para calcular el vuelto debes restar el total al pago usando el operador `-`.',
        xp: 10,
      },
      {
        id: 'py-u1-l6-ex4',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué imprime esta revisión de vuelto en caja?',
        code: 'pago = 20\ntotal = 25\nif pago >= total:\n    print("Compra lista")\nelse:\n    print("Falta dinero")',
        options: ['Falta dinero', 'Compra lista', '5'],
        correctOutput: 'Falta dinero',
        hints: [
          'Compara `pago` (20) con `total` (25).',
          'Como 20 no es mayor o igual que 25, la condición es falsa.',
          'Entra al `else` y muestra `Falta dinero`.',
        ],
        feedbackCorrect: '¡Muy bien! Tu programa detecta automáticamente cuando falta dinero.',
        feedbackWrong:
          '20 es menor que 25, así que `pago >= total` es falso y se imprime `Falta dinero`.',
        xp: 10,
      },
      {
        id: 'py-u1-l6-ex5',
        type: 'find_bug',
        language: 'python',
        prompt: 'Encuentra el error en este recibo antes de pasarlo a producción.',
        lines: [
          'cliente = "Pedro"',
          'vuelto = 6',
          'print(f"Gracias {cliente}, su vuelto es S/ {vuelto}"',
        ],
        bugLineIndex: 2,
        fixedLine: 'print(f"Gracias {cliente}, su vuelto es S/ {vuelto}")',
        hints: [
          'Las variables de las líneas 1 y 2 están bien escritas.',
          'Revisa el final de la línea 3.',
          'Toca la línea 3: falta cerrar el paréntesis `)` de `print(...)`.',
        ],
        feedbackCorrect: '¡Buen ojo! Ese paréntesis final es un clásico que ya detectas al instante.',
        feedbackWrong:
          'Mira el final de la línea 3: falta el paréntesis de cierre `)` después de las comillas.',
        xp: 10,
      },
      {
        id: 'py-u1-l6-ex6',
        type: 'reorder',
        language: 'python',
        prompt: 'Ordena los pasos del recibo de la bodega de principio a fin.',
        items: [
          'print(f"Vuelto: S/ {vuelto}")',
          'vuelto = pago - total',
          'pago = 20',
          'total = 14',
        ],
        correctOrder: [
          'pago = 20',
          'total = 14',
          'vuelto = pago - total',
          'print(f"Vuelto: S/ {vuelto}")',
        ],
        hints: [
          'Empieza guardando `pago` y `total`.',
          'Luego calcula `vuelto` y al final imprímelo con el f-string.',
          'Orden: 1) `pago = 20`, 2) `total = 14`, 3) `vuelto = pago - total`, 4) `print(...)`.',
        ],
        feedbackCorrect: 'Perfecto. Esa secuencia es la base de casi cualquier programa real.',
        feedbackWrong:
          'Primero defines `pago` y `total`, después calculas `vuelto` y por último muestras el f-string.',
        xp: 10,
      },
      {
        id: 'py-u1-l6-ex7',
        type: 'multiple_choice',
        prompt: 'Si tienes `productos = ["pan", "leche", "café"]`, ¿cómo muestras `"pan"` en el recibo?',
        options: [
          {
            id: 'a',
            label: 'print(productos[0])',
            explanation: 'Exacto: el primer elemento de una lista siempre está en la posición `0`.',
          },
          {
            id: 'b',
            label: 'print(productos[1])',
            explanation: 'La posición `1` corresponde a `"leche"`, no a `"pan"`.',
          },
          {
            id: 'c',
            label: 'print("productos[0]")',
            explanation: 'Con comillas imprimiría literalmente el texto `productos[0]`.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'En Python las listas empiezan en la posición `0`.',
          'No pongas comillas alrededor de `productos[0]`.',
          'La respuesta correcta es `print(productos[0])`.',
        ],
        feedbackCorrect: '¡Correcto! Ya combinas listas y `print()` sin caer en las trampas típicas.',
        feedbackWrong:
          'El primer elemento siempre está en `[0]` y sin comillas: `print(productos[0])`.',
        xp: 10,
      },
      {
        id: 'py-u1-l6-ex8',
        type: 'mini_project',
        language: 'python',
        prompt: 'Construye el recibo final de la bodega en soles.',
        title: 'Recibo de bodega con vuelto en soles',
        brief:
          'Con `cliente = "Rosa"`, `pago = 50` y `compra = 34`, calcula `vuelto = pago - compra` e imprime con un f-string: `Rosa, tu vuelto es S/ 16`.',
        starterCode: 'cliente = "Rosa"\npago = 50\ncompra = 34\n',
        solutionCode:
          'cliente = "Rosa"\npago = 50\ncompra = 34\nvuelto = pago - compra\nprint(f"{cliente}, tu vuelto es S/ {vuelto}")',
        checklist: [
          'Calcular la variable vuelto restando pago - compra',
          'Imprimir el recibo usando un f-string con {cliente} y {vuelto}',
        ],
        tests: [
          { id: 'tp1', description: 'Calcula vuelto = pago - compra', assertionCode: 'vuelto' },
          { id: 'tp2', description: 'Usa un f-string', assertionCode: 'f"' },
          {
            id: 'tp3',
            description: 'Muestra Rosa, tu vuelto es S/ 16',
            expectedStdout: 'Rosa, tu vuelto es S/ 16',
          },
        ],
        hints: [
          'Primero escribe `vuelto = pago - compra`.',
          'Luego usa `print(f"{cliente}, tu vuelto es S/ {vuelto}")`.',
          'Agrega debajo del código inicial:\n`vuelto = pago - compra`\n`print(f"{cliente}, tu vuelto es S/ {vuelto}")`',
        ],
        feedbackCorrect:
          '¡Felicidades! Terminaste la Unidad 1 de Python con un recibo real y funcionando.',
        feedbackWrong:
          'Revisa las dos líneas finales: calcula `vuelto = pago - compra` e imprime `f"{cliente}, tu vuelto es S/ {vuelto}"`.',
        xp: 35,
      },
    ],
  }),
];
