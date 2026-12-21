import type { Lesson } from '@/features/exercises/schema';

export const TYPESCRIPT_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Cajas etiquetadas (string, number, boolean)
  // =========================================================================
  {
    id: 'ts-u1-l1',
    courseId: 'typescript',
    unitId: 'ts-u1',
    order: 1,
    title: 'Tipos básicos: cajas etiquetadas',
    subtitle: 'Atrapa errores de tipo antes de ejecutar tu código usando string, number y boolean.',
    gancho:
      'En JavaScript puedes guardar "veinte" donde esperabas un número y el fallo recién aparece cuando el cliente usa tu app.',
    paraQue:
      'Esto sirve para detectar mezclas incorrectas de texto, números o booleanos antes de correr el programa.',
    conceptAnalogy:
      'Un tipo en TypeScript es la etiqueta fija de una caja de mudanza. Si dice "solo números", no deja meter texto.',
    dondeDejaDeParecerse:
      'Ojo: las etiquetas de tipo solo existen mientras revisas y compilas. Al ejecutarse en el navegador, el código se convierte en JavaScript normal.',
    analogiaAlternativa:
      'Es como un corrector ortográfico mientras escribes: subraya el fallo antes de enviar el correo.',
    contextoLocal: 'Etiquetar nombre, precio y disponibilidad de un producto en tu bodega',
    ejemploComentado: {
      title: 'Tres tipos básicos en acción',
      language: 'typescript',
      lines: [
        {
          code: 'const producto: string = "Pan francés";',
          explanation: '`: string` exige que el valor sea texto entre comillas.',
        },
        {
          code: 'const precio: number = 0.4;',
          explanation: '`: number` acepta enteros y decimales, nunca texto.',
        },
        {
          code: 'const disponible: boolean = true;',
          explanation: '`: boolean` solo acepta `true` o `false`.',
        },
        {
          code: 'console.log(producto, precio, disponible);',
          explanation: 'Muestra los tres valores en la consola sin errores.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'TypeScript comprueba que "Pan francés" sea texto (string).',
        output: 'producto: string ✓',
      },
      {
        lineIndex: 1,
        explanation: 'Comprueba que 0.4 sea un número válido (number).',
        output: 'precio: number ✓',
      },
      {
        lineIndex: 2,
        explanation: 'Comprueba que true sea un valor booleano (boolean).',
        output: 'disponible: boolean ✓',
      },
      {
        lineIndex: 3,
        explanation: 'Con cero errores de tipo, transpila y muestra el resultado.',
        output: 'Pan francés 0.4 true',
      },
    ],
    erroresComunes: [
      'Escribir `const edad: number = "20"` con comillas: el compilador avisa que texto no entra en una caja de número.',
      'Escribir `String` o `Number` con mayúscula inicial: en TypeScript los tipos básicos van en minúscula.',
    ],
    terminosGlosario: [
      {
        term: 'variable',
        simpleDefinition:
          'Caja con nombre donde guardas un dato para usarlo más adelante en tu programa.',
        example: 'const precio: number = 5;',
      },
      {
        term: 'string',
        simpleDefinition:
          'Tipo de dato que representa texto rodeado de comillas.',
        example: 'const ciudad: string = "Cusco";',
      },
      {
        term: 'booleano',
        simpleDefinition:
          'Tipo de dato (`boolean`) que solo admite verdadero (`true`) o falso (`false`).',
        example: 'const activo: boolean = true;',
      },
      {
        term: 'consola',
        simpleDefinition:
          'Área donde `console.log(...)` imprime resultados de texto para verificar tu programa.',
        example: 'console.log("Listo");',
      },
    ],
    resumen: {
      learnedPoints: [
        'TypeScript revisa los tipos antes de ejecutar el código.',
        'Los tres tipos básicos son `string` (texto), `number` (número) y `boolean` (verdadero/falso).',
        'El tipo se escribe después de dos puntos `:`, siempre en minúscula.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cuándo TypeScript deduce el tipo solo y cómo protege `const`.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ts-u1-l1-e1',
        type: 'multiple_choice',
        prompt: '¿Qué ventaja concreta te da TypeScript frente a JavaScript al escribir código?',
        options: [
          {
            id: 'a',
            label: 'Detecta errores de tipos antes de ejecutar el programa',
            explanation: 'Correcto: revisa tus etiquetas de tipo antes de correr el código.',
          },
          { id: 'b', label: 'Elimina la necesidad de usar variables', explanation: 'Sigues usando variables, ahora más seguras.' },
          { id: 'c', label: 'Solo sirve para dibujar imágenes', explanation: 'Sirve para cualquier proyecto JavaScript.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del corrector ortográfico antes de enviar.',
          'Revisa tipos antes de ejecutar.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Atrapar errores antes de ejecutar ahorra horas de depuración.',
        feedbackWrong:
          'TypeScript revisa los tipos antes de ejecutar para atrapar errores temprano.',
        xp: 10,
      },
      {
        id: 'ts-u1-l1-e2',
        type: 'match_pairs',
        prompt: 'Une cada dato con su etiqueta de tipo exacta en TypeScript:',
        pairs: [
          { id: 'p1', left: '"Jugo de papaya"', right: 'string' },
          { id: 'p2', left: '12.5', right: 'number' },
          { id: 'p3', left: 'false', right: 'boolean' },
        ],
        hints: [
          'Texto entre comillas = string.',
          'Decimales y enteros = number.',
          'false = boolean.',
        ],
        feedbackCorrect: '¡Perfecto! Dominas los tres tipos básicos.',
        feedbackWrong:
          'Texto es string, 12.5 es number y false es boolean.',
        xp: 15,
      },
      {
        id: 'ts-u1-l1-e3',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Completa los tipos para guardar el nombre y precio de una empanada:',
        codeTemplate: 'const nombre: ___ = "Empanada";\nconst precio: ___ = 6;',
        options: ['string', 'number', 'boolean'],
        answer: ['string', 'number'],
        hints: [
          '"Empanada" es texto.',
          '6 es un número.',
          'Primero string, luego number.',
        ],
        feedbackCorrect: '¡Muy bien! Dos cajas etiquetadas sin errores.',
        feedbackWrong:
          '"Empanada" lleva tipo string y 6 lleva tipo number.',
        xp: 10,
      },
      {
        id: 'ts-u1-l1-e4',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea que provocará un error del compilador de TypeScript:',
        lines: [
          'const tienda: string = "Bodega Sol";',
          'const stock: number = "15";',
          'const abierto: boolean = true;',
          'console.log(tienda, stock, abierto);',
        ],
        bugLineIndex: 1,
        fixedLine: 'const stock: number = 15;',
        hints: [
          'Mira las etiquetas de tipo y los valores asignados.',
          '¿"15" con comillas es un número o un texto?',
          'El fallo está en la línea 2: stock pide number, pero recibe texto.',
        ],
        feedbackCorrect: '¡Bien detectado! TS2322 atrapa `"15"` en una caja `number`.',
        feedbackWrong:
          'En la línea 2, `"15"` es texto (string) y no entra en una caja etiquetada como `number`.',
        xp: 15,
      },
      {
        id: 'ts-u1-l1-e5',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Declara `const cafe: string = "Americano";` y `const precio: number = 8;`, luego imprime `"Americano - 8"` con `console.log`.',
        starterCode: 'const cafe: string = "Americano";\n// Declara precio y muestra el resultado\n',
        solutionCode:
          'const cafe: string = "Americano";\nconst precio: number = 8;\nconsole.log(`${cafe} - ${precio}`);',
        tests: [
          {
            id: 't1',
            description: 'Imprime "Americano - 8"',
            expectedStdout: 'Americano - 8',
          },
          {
            id: 't2',
            description: 'Usa anotación de tipo `: number`',
            assertionCode: ': number',
          },
        ],
        hints: [
          'Declara `const precio: number = 8;`.',
          'Usa `console.log(`${cafe} - ${precio}`);` o concatenación.',
          'Solución: `const precio: number = 8; console.log(`${cafe} - ${precio}`);`.',
        ],
        feedbackCorrect: '¡Compilado y ejecutado sin un solo error de tipos!',
        feedbackWrong:
          'Asegúrate de declarar `precio: number = 8` e imprimir exactamente `Americano - 8`.',
        xp: 20,
      },
      {
        id: 'ts-u1-l1-e6',
        type: 'predict_output',
        language: 'typescript',
        prompt: '¿Qué imprime este código TypeScript válido?',
        code: 'const panes: number = 4;\nconst precio: number = 0.5;\nconsole.log(panes * precio);',
        options: ['2', '"4 * 0.5"', 'Error de tipos'],
        correctOutput: '2',
        hints: [
          'Ambos son `number`, así que compila limpio.',
          '4 multiplicado por 0.5 da 2.',
          'La salida es 2.',
        ],
        feedbackCorrect: '¡Exacto! Ambos son números y la cuenta da 2.',
        feedbackWrong:
          '4 * 0.5 produce el número 2.',
        xp: 10,
      },
      {
        id: 'ts-u1-l1-e7',
        type: 'reorder',
        language: 'typescript',
        prompt: 'Ordena las líneas para declarar dos variables tipadas y mostrar su total:',
        items: [
          'console.log(subtotal + envio);',
          'const subtotal: number = 25;',
          'const envio: number = 5;',
        ],
        correctOrder: [
          'const subtotal: number = 25;',
          'const envio: number = 5;',
          'console.log(subtotal + envio);',
        ],
        hints: [
          'Primero declaras `subtotal`.',
          'Luego declaras `envio`.',
          'Al final imprimes la suma.',
        ],
        feedbackCorrect: '¡Orden perfecto! Declarar antes de usar.',
        feedbackWrong:
          'Declara primero `subtotal` y `envio`, y al final llama a `console.log`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l1-e8',
        type: 'multiple_choice',
        prompt: '¿Qué ocurre con las anotaciones `: string` y `: number` cuando TypeScript genera el JavaScript final?',
        options: [
          {
            id: 'a',
            label: 'Se eliminan al compilar: solo se usan para verificar tu código antes de correrlo',
            explanation: 'Correcto: el navegador ejecuta JavaScript limpio.',
          },
          { id: 'b', label: 'Se imprimen automáticamente en la pantalla del usuario', explanation: 'Nunca se muestran al usuario.' },
          { id: 'c', label: 'Hacen que el código no funcione en navegadores', explanation: 'Al compilarse a JS funciona en cualquier navegador.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Las etiquetas existen al compilar y luego desaparecen.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Primera lección de TypeScript lista.',
        feedbackWrong:
          'Las anotaciones de tipo se verifican al compilar y se eliminan al generar JavaScript.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2: Inferencia de tipos y const vs let
  // =========================================================================
  {
    id: 'ts-u1-l2',
    courseId: 'typescript',
    unitId: 'ts-u1',
    order: 2,
    title: 'Inferencia de tipos y const vs let',
    subtitle: 'Descubre cuándo TypeScript deduce el tipo solo y cómo protege tus cajas selladas.',
    gancho:
      'Si guardas `let puntos = 10`, no hace falta repetir `: number`. TypeScript ya vio que metiste un número.',
    paraQue:
      'Esto sirve para escribir código más limpio sin perder la protección del compilador.',
    conceptAnalogy:
      'La inferencia es una caja transparente. Si metes manzanas al crearla, TypeScript le pega la etiqueta "manzanas" por ti.',
    dondeDejaDeParecerse:
      'Ojo: la inferencia solo funciona cuando das un valor inicial. Si escribes `let dato;` sin valor ni tipo, TypeScript no sabrá qué esperar.',
    analogiaAlternativa:
      '`const` es una caja sellada con cinta: no puedes cambiar su contenido. `let` es una caja con tapa: cambia el valor, pero no el tipo.',
    contextoLocal: 'Llevar la cuenta de puntos de un cliente frecuente en tu cafetería',
    ejemploComentado: {
      title: 'Inferencia automática y protección de const',
      language: 'typescript',
      lines: [
        {
          code: 'let puntos = 10;',
          explanation: 'TypeScript deduce automáticamente que `puntos` es `number`.',
        },
        {
          code: 'puntos = 25;',
          explanation: 'Válido: `let` permite cambiar el valor por otro `number`.',
        },
        {
          code: 'const moneda = "PEN";',
          explanation: '`const` sella la caja: su valor no puede reasignarse.',
        },
        {
          code: 'console.log(puntos, moneda);',
          explanation: 'Imprime `25 PEN` limpiamente.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Al ver `10`, TypeScript asigna en silencio el tipo `number`.',
        output: 'puntos inferido como number',
      },
      {
        lineIndex: 1,
        explanation: 'Cambiar `10` por `25` cumple la regla del tipo `number`.',
        output: 'puntos = 25 ✓',
      },
      {
        lineIndex: 2,
        explanation: '`moneda` queda sellada con `const`.',
        output: 'moneda = "PEN" (fija)',
      },
      {
        lineIndex: 3,
        explanation: 'Se ejecuta y muestra ambos valores.',
        output: '25 PEN',
      },
    ],
    erroresComunes: [
      'Intentar reasignar una variable `const` (error TS2588): cámbiala a `let` si necesita variar.',
      'Creer que por no escribir `: number` ahora puedes guardar texto en `let puntos = 10`.',
    ],
    terminosGlosario: [
      {
        term: 'inferencia de tipos',
        simpleDefinition:
          'Capacidad de TypeScript de deducir automáticamente el tipo de una variable a partir de su valor inicial.',
        example: 'let edad = 22; // TypeScript deduce number',
      },
    ],
    resumen: {
      learnedPoints: [
        'Cuando das un valor inicial, TypeScript infiere el tipo automáticamente.',
        'Aunque no escribas `: number`, el tipo inferido se respeta siempre.',
        'Usa `const` por defecto (caja sellada) y `let` solo cuando el valor deba cambiar.',
      ],
      nextLessonTeaser:
        'En la próxima lección guardarás colecciones ordenadas con arreglos tipados.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ts-u1-l2-e1',
        type: 'multiple_choice',
        prompt: 'Escribes `let tasa = 0.18;`. ¿Qué tipo deduce TypeScript automáticamente?',
        options: [
          { id: 'a', label: 'number', explanation: 'Correcto: 0.18 es un número decimal.' },
          { id: 'b', label: 'string', explanation: 'No tiene comillas.' },
          { id: 'c', label: 'boolean', explanation: 'No es true ni false.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Mira el valor inicial `0.18`.',
          'Enteros y decimales son `number`.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! TypeScript deduce `number` sin que tengas que escribirlo.',
        feedbackWrong:
          'A partir de `0.18`, TypeScript infiere el tipo `number`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l2-e2',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea donde el compilador marcará error por intentar cambiar una caja sellada (`const`):',
        lines: [
          'const igv = 0.18;',
          'let total = 100;',
          'igv = 0.2;',
          'console.log(total + total * igv);',
        ],
        bugLineIndex: 2,
        fixedLine: 'total = 120;',
        hints: [
          '`const` no permite cambiar su valor después.',
          'Mira la línea 3.',
          '`igv` fue declarada con `const` en la línea 1.',
        ],
        feedbackCorrect: '¡Atrapado! TS2588 protege tus constantes contra cambios accidentales.',
        feedbackWrong:
          'En la línea 3 se intenta reasignar `igv`, que fue declarada con `const`.',
        xp: 15,
      },
      {
        id: 'ts-u1-l2-e3',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Completa con `let` o `const` según corresponda (el contador cambia, el título no):',
        codeTemplate: '___ titulo = "Caja 1";\n___ ventas = 0;\nventas = 3;',
        options: ['const', 'let', 'number'],
        answer: ['const', 'let'],
        hints: [
          '`titulo` no cambia -> caja sellada.',
          '`ventas` cambia de 0 a 3 -> caja con tapa.',
          'Primero const, luego let.',
        ],
        feedbackCorrect: '¡Muy bien! `const` por defecto, `let` cuando cambia.',
        feedbackWrong:
          '`titulo` es fijo (`const`) y `ventas` cambia (`let`).',
        xp: 10,
      },
      {
        id: 'ts-u1-l2-e4',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea donde se rompe el tipo inferido automáticamente:',
        lines: [
          'let ciudad = "Arequipa";',
          'ciudad = "Trujillo";',
          'ciudad = 404;',
          'console.log(ciudad);',
        ],
        bugLineIndex: 2,
        fixedLine: 'ciudad = "Piura";',
        hints: [
          'En la línea 1, `ciudad` se infirió como `string`.',
          '¿Qué tipo es `404` en la línea 3?',
          'No puedes guardar un número en una caja inferida como texto.',
        ],
        feedbackCorrect: '¡Exacto! La inferencia protege igual de fuerte que una etiqueta escrita.',
        feedbackWrong:
          'En la línea 3 se asigna `404` (number) a `ciudad`, que fue inferida como `string`.',
        xp: 15,
      },
      {
        id: 'ts-u1-l2-e5',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Usa `let puntos = 10;`, súmale 15 (`puntos = puntos + 15;`) y muestra el resultado en consola.',
        starterCode: 'let puntos = 10;\n// Suma 15 y muestra puntos\n',
        solutionCode: 'let puntos = 10;\npuntos = puntos + 15;\nconsole.log(puntos);',
        tests: [
          {
            id: 't1',
            description: 'Muestra 25 en consola',
            expectedStdout: '25',
          },
          {
            id: 't2',
            description: 'Declara con let',
            assertionCode: 'let puntos',
          },
        ],
        hints: [
          'Cambia `puntos` con `puntos = puntos + 15;` (o `puntos += 15;`).',
          'Muestra el valor con `console.log(puntos);`.',
          'Solución: `let puntos = 10; puntos = puntos + 15; console.log(puntos);`.',
        ],
        feedbackCorrect: '¡Compilado y limpio! Obtuviste 25.',
        feedbackWrong:
          'Suma 15 a `puntos` e imprime `25` con `console.log(puntos);`.',
        xp: 20,
      },
      {
        id: 'ts-u1-l2-e6',
        type: 'match_pairs',
        prompt: 'Une cada caso con su comportamiento en TypeScript:',
        pairs: [
          { id: 'p1', left: 'const clave = "A1"', right: 'Caja sellada: no cambia valor ni tipo' },
          { id: 'p2', left: 'let turno = 1', right: 'Cambia de número, pero sigue siendo number' },
          { id: 'p3', left: 'let nota: number;', right: 'Sin valor inicial: requiere etiqueta manual' },
        ],
        hints: [
          '`const` sella valor y tipo.',
          'Sin valor inicial no hay inferencia.',
          'Relaciona cada declaración con su regla.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya sabes cuándo escribir el tipo y cuándo dejarlo inferir.',
        feedbackWrong:
          '`const` sella, `let` permite cambiar dentro del mismo tipo y sin valor inicial exige etiqueta.',
        xp: 15,
      },
      {
        id: 'ts-u1-l2-e7',
        type: 'predict_output',
        language: 'typescript',
        prompt: '¿Qué muestra este programa en consola?',
        code: 'const prefijo = "Pedido #";\nlet numero = 7;\nnumero = numero + 1;\nconsole.log(prefijo + numero);',
        options: ['Pedido #8', 'Pedido #7', 'Error de tipos'],
        correctOutput: 'Pedido #8',
        hints: [
          '`numero` cambia de 7 a 8.',
          'Luego se une `"Pedido #"` con `8`.',
          'Imprime `Pedido #8`.',
        ],
        feedbackCorrect: '¡Exacto! `Pedido #8`.',
        feedbackWrong:
          '`numero` pasa a 8 y se concatena con `"Pedido #"`, dando `Pedido #8`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l2-e8',
        type: 'multiple_choice',
        prompt: '¿Cuándo SÍ conviene escribir el tipo a mano al declarar una variable?',
        options: [
          { id: 'a', label: 'Cuando la declaras sin valor inicial (ej. `let total: number;`)', explanation: 'Correcto: sin valor inicial TypeScript no puede inferir el tipo.' },
          { id: 'b', label: 'Nunca, porque TypeScript ignora los tipos escritos a mano', explanation: 'TypeScript siempre respeta los tipos explícitos.' },
          { id: 'c', label: 'Solo cuando usas `console.log`', explanation: '`console.log` no obliga a tipar variables.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Sin valor inicial, la caja está vacía.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Listo! Ya dominas la inferencia de tipos.',
        feedbackWrong:
          'Sin valor inicial debes escribir el tipo a mano para que TypeScript sepa qué aceptar.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3: Arreglos tipados (string[] y number[])
  // =========================================================================
  {
    id: 'ts-u1-l3',
    courseId: 'typescript',
    unitId: 'ts-u1',
    order: 3,
    title: 'Arreglos tipados: estantes uniformes',
    subtitle: 'Guarda colecciones del mismo tipo con string[] y number[] sin mezclar elementos por error.',
    gancho:
      'Si un arreglo de precios recibe por accidente el texto `"gratis"`, la suma total se rompe y muestra `NaN`.',
    paraQue:
      'Esto sirve para asegurar que todos los elementos de un arreglo compartan el mismo tipo.',
    conceptAnalogy:
      'Un arreglo tipado (`number[]`) es una bandeja de huevos. Cada espacio solo acepta huevos, nunca un tornillo.',
    dondeDejaDeParecerse:
      'Ojo: TypeScript vigila el tipo de cada elemento al agregarlo, pero no impide que un arreglo esté vacío (`[]`).',
    analogiaAlternativa:
      'Los corchetes `[]` pegados al tipo significan "varios de estos": `string[]` = varios textos, `number[]` = varios números.',
    contextoLocal: 'Sumar precios de los productos en el carrito de compras',
    ejemploComentado: {
      title: 'Arreglos de texto y números',
      language: 'typescript',
      lines: [
        {
          code: 'const frutas: string[] = ["mango", "fresa"];',
          explanation: '`string[]` solo permite guardar textos.',
        },
        {
          code: 'const precios: number[] = [4, 6, 5];',
          explanation: '`number[]` garantiza que todos los precios son números.',
        },
        {
          code: 'precios.push(10);',
          explanation: 'Válido: `10` es `number`. `precios.push("10")` daría error.',
        },
        {
          code: 'console.log(frutas.length, precios.length);',
          explanation: 'Imprime la cantidad de elementos de cada arreglo.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Crea un arreglo que solo acepta textos (`string[]`).',
        output: 'frutas: ["mango", "fresa"]',
      },
      {
        lineIndex: 1,
        explanation: 'Crea un arreglo de 3 números (`number[]`).',
        output: 'precios: [4, 6, 5]',
      },
      {
        lineIndex: 2,
        explanation: 'Agrega `10` porque cumple la etiqueta `number`.',
        output: 'precios: [4, 6, 5, 10]',
      },
      {
        lineIndex: 3,
        explanation: 'Muestra las longitudes: 2 y 4.',
        output: '2 4',
      },
    ],
    erroresComunes: [
      'Escribir `const precios: number = [4, 6]` olvidando los corchetes `[]` después del tipo.',
      'Crear `const vacio = []` sin tipo: conviene escribir `const vacio: string[] = []`.',
    ],
    terminosGlosario: [
      {
        term: 'arreglo tipado',
        simpleDefinition:
          'Colección ordenada que solo acepta elementos de un tipo concreto, escrita como `string[]` o `number[]`.',
        example: 'const notas: number[] = [16, 18, 20];',
      },
    ],
    resumen: {
      learnedPoints: [
        'Agrega `[]` al tipo para declarar arreglos: `string[]`, `number[]`, `boolean[]`.',
        'Métodos como `.push(...)` también se revisan: no puedes meter texto en un `number[]`.',
        'Al declarar un arreglo vacío, escribe su tipo explícito (`const items: string[] = []`).',
      ],
      nextLessonTeaser:
        'En la próxima lección protegerás las entradas y salidas de tus funciones.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ts-u1-l3-e1',
        type: 'multiple_choice',
        prompt: '¿Cómo se declara un arreglo que solo acepta números en TypeScript?',
        options: [
          { id: 'a', label: 'const precios: number[] = [10, 20];', explanation: 'Correcto: `number[]` indica arreglo de números.' },
          { id: 'b', label: 'const precios: number = [10, 20];', explanation: 'Faltan los corchetes `[]`.' },
          { id: 'c', label: 'const precios: string[] = [10, 20];', explanation: '`string[]` solo acepta textos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Los corchetes `[]` van pegados al tipo.',
          '10 y 20 son `number`.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! `number[]` = colección de números.',
        feedbackWrong:
          'Para un arreglo de números debes escribir `number[]`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l3-e2',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Completa el tipo de un arreglo vacío que guardará nombres de clientes:',
        codeTemplate: 'const clientes: ___ = [];\nclientes.push("___");',
        options: ['string[]', 'Lucía', 'number[]'],
        answer: ['string[]', 'Lucía'],
        hints: [
          'Guardará nombres (textos).',
          'El arreglo necesita `[]` al final del tipo.',
          'Primero `string[]`, luego `Lucía`.',
        ],
        feedbackCorrect: '¡Muy bien! Tipar arreglos vacíos evita confusiones.',
        feedbackWrong:
          'El tipo es `string[]` y el nombre agregado es `"Lucía"`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l3-e3',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea que el compilador rechazará por mezclar tipos en el arreglo:',
        lines: [
          'const precios: number[] = [5, 10, 15];',
          'precios.push(20);',
          'precios.push("25");',
          'console.log(precios.length);',
        ],
        bugLineIndex: 2,
        fixedLine: 'precios.push(25);',
        hints: [
          '`precios` es `number[]`.',
          'Mira qué tipo se intenta empujar en la línea 3.',
          '`"25"` tiene comillas (es `string`).',
        ],
        feedbackCorrect: '¡Atrapado! TS2345 impide meter texto dentro de `number[]`.',
        feedbackWrong:
          'En la línea 3, `"25"` es texto y `precios.push` solo acepta `number`.',
        xp: 15,
      },
      {
        id: 'ts-u1-l3-e4',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Crea `const notas: number[] = [14, 18, 16];`, suma las tres notas con un ciclo o índices e imprime `48`.',
        starterCode: 'const notas: number[] = [14, 18, 16];\n// Calcula la suma e imprime 48\n',
        solutionCode:
          'const notas: number[] = [14, 18, 16];\nlet total = 0;\nfor (const n of notas) {\n  total += n;\n}\nconsole.log(total);',
        tests: [
          {
            id: 't1',
            description: 'Imprime 48 en consola',
            expectedStdout: '48',
          },
          {
            id: 't2',
            description: 'Usa el tipo `number[]`',
            assertionCode: 'number[]',
          },
        ],
        hints: [
          'Puedes usar `let total = 0; for (const n of notas) { total += n; }` o `notas[0] + notas[1] + notas[2]`.',
          'Muestra el total con `console.log(total);`.',
          'Solución: `let total = notas[0] + notas[1] + notas[2]; console.log(total);`.',
        ],
        feedbackCorrect: '¡Excelente! Compilación limpia y suma exacta: 48.',
        feedbackWrong:
          'Suma los tres elementos de `notas` e imprime `48`.',
        xp: 20,
      },
      {
        id: 'ts-u1-l3-e5',
        type: 'predict_output',
        language: 'typescript',
        prompt: '¿Qué imprime este código TypeScript?',
        code: 'const dias: string[] = ["Lun", "Mar"];\ndias.push("Mie");\nconsole.log(dias.join("-"));',
        options: ['Lun-Mar-Mie', 'LunMarMie', 'Error de tipos'],
        correctOutput: 'Lun-Mar-Mie',
        hints: [
          'Se agrega `"Mie"` al final del arreglo.',
          '`.join("-")` une los textos con un guion.',
          'Resultado: `Lun-Mar-Mie`.',
        ],
        feedbackCorrect: '¡Exacto! `Lun-Mar-Mie`.',
        feedbackWrong:
          'Tras agregar `"Mie"`, `.join("-")` produce `Lun-Mar-Mie`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l3-e6',
        type: 'match_pairs',
        prompt: 'Une cada arreglo con su tipo correcto:',
        pairs: [
          { id: 'p1', left: '["Pan", "Leche"]', right: 'string[]' },
          { id: 'p2', left: '[3.5, 7, 12]', right: 'number[]' },
          { id: 'p3', left: '[true, false]', right: 'boolean[]' },
        ],
        hints: [
          'Observa el tipo de los elementos dentro de `[ ]`.',
          'Textos = `string[]`, números = `number[]`, booleanos = `boolean[]`.',
          'Relaciona cada uno.',
        ],
        feedbackCorrect: '¡Impecable! Patrón dominado.',
        feedbackWrong:
          'Textos -> `string[]`, números -> `number[]`, booleanos -> `boolean[]`.',
        xp: 15,
      },
      {
        id: 'ts-u1-l3-e7',
        type: 'reorder',
        language: 'typescript',
        prompt: 'Ordena las líneas para crear un arreglo de productos, agregar uno y mostrar el total:',
        items: [
          'console.log(items.length);',
          'const items: string[] = ["Arroz"];',
          'items.push("Azúcar");',
        ],
        correctOrder: [
          'const items: string[] = ["Arroz"];',
          'items.push("Azúcar");',
          'console.log(items.length);',
        ],
        hints: [
          'Primero declaras `items`.',
          'Luego agregas `"Azúcar"`.',
          'Al final muestras la longitud.',
        ],
        feedbackCorrect: '¡Perfecto! Crea -> agrega -> imprime.',
        feedbackWrong:
          'Declara `items`, luego llama a `push` y al final imprime `items.length`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l3-e8',
        type: 'multiple_choice',
        prompt: '¿Qué detalle sigue siendo tu responsabilidad vigilar al usar un arreglo `number[]`?',
        options: [
          { id: 'a', label: 'Que el arreglo pueda estar vacío (`length === 0`) antes de dividir o leer el primer ítem', explanation: 'Correcto: `number[]` permite 0 elementos.' },
          { id: 'b', label: 'Que se convierta solo en texto', explanation: 'TypeScript impide meter texto en `number[]`.' },
          { id: 'c', label: 'Que nunca acepte `.push()`', explanation: '`.push()` funciona normalmente con números.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Un arreglo tipado puede tener cero elementos.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Excelente criterio! Arreglos tipados dominados.',
        feedbackWrong:
          'TypeScript garantiza el tipo de los elementos, pero un `number[]` puede venir vacío.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4: Funciones tipadas (parámetros y retorno)
  // =========================================================================
  {
    id: 'ts-u1-l4',
    courseId: 'typescript',
    unitId: 'ts-u1',
    order: 4,
    title: 'Funciones con entrada y salida seguras',
    subtitle: 'Tipa los parámetros y el valor de retorno para evitar llamadas incorrectas.',
    gancho:
      'Llamas `calcularTotal("10", 2)` y JavaScript responde `"1010"` en vez de `20`. Con tipos en la función eso se frena al instante.',
    paraQue:
      'Esto sirve para que cada función exija datos válidos al entrar y garantice qué tipo devuelve al salir.',
    conceptAnalogy:
      'Una función tipada es una aduana. Revisa el tipo en la puerta de entrada (parámetros) y sella el recibo de salida (retorno).',
    dondeDejaDeParecerse:
      'Ojo: en modo estricto (`strict`), olvidar el tipo de un parámetro da error TS7006. Además, si prometes devolver `number`, todo camino debe tener `return`.',
    analogiaAlternativa:
      'Si una función solo imprime y no devuelve nada, su tipo de retorno es `void` (vacío).',
    contextoLocal: 'Calcular el precio final con descuento en tu tienda sin mezclar texto y números',
    ejemploComentado: {
      title: 'Entrada y salida etiquetadas',
      language: 'typescript',
      lines: [
        {
          code: 'function calcularTotal(precio: number, cant: number): number {',
          explanation: 'Cada parámetro lleva tipo y `: number` fija el retorno.',
        },
        {
          code: '  return precio * cant;',
          explanation: 'Devuelve un número, cumpliendo el contrato de salida.',
        },
        {
          code: '}',
          explanation: 'Cierra el bloque de la función.',
        },
        {
          code: 'console.log(calcularTotal(12, 3));',
          explanation: 'Pasa dos números válidos e imprime `36`.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Aduana lista: pide dos `number` y promete devolver `number`.',
        output: 'Firma registrada ✓',
      },
      {
        lineIndex: 1,
        explanation: 'Multiplica ambos números y retorna `number`.',
        output: 'Retorno validado ✓',
      },
      {
        lineIndex: 3,
        explanation: 'Comprueba que 12 y 3 sean `number` y muestra 36.',
        output: '36',
      },
    ],
    erroresComunes: [
      'Dejar un parámetro sin tipo (`function doble(n)`) en modo estricto: dispara TS7006.',
      'Prometer `: number` y olvidar escribir `return` (dispara TS2355).',
    ],
    terminosGlosario: [
      {
        term: 'función',
        simpleDefinition:
          'Bloque reutilizable de código que recibe datos de entrada y puede devolver un resultado.',
        example: 'function doble(n: number): number { return n * 2; }',
      },
      {
        term: 'parámetro',
        simpleDefinition:
          'Dato de entrada que una función declara entre paréntesis con su tipo obligatorio.',
        example: '(precio: number, cant: number)',
      },
      {
        term: 'void',
        simpleDefinition:
          'Tipo de retorno que indica que una función realiza una acción (como imprimir) sin devolver valor.',
        example: 'function saludar(n: string): void { console.log(n); }',
      },
    ],
    resumen: {
      learnedPoints: [
        'En modo estricto, todo parámetro necesita su etiqueta de tipo (`n: number`).',
        'El tipo de retorno va después del paréntesis de cierre: `): number`.',
        'Usa `: void` cuando la función solo ejecuta acciones y no devuelve nada.',
      ],
      nextLessonTeaser:
        'En la próxima lección crearás parámetros opcionales (`?`) y valores por defecto.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ts-u1-l4-e1',
        type: 'multiple_choice',
        prompt: '¿Qué indica `: string` después de los paréntesis en `function saludar(nombre: string): string`?',
        options: [
          { id: 'a', label: 'Que la función promete devolver un valor de tipo texto (string)', explanation: 'Correcto: fija el tipo del retorno.' },
          { id: 'b', label: 'Que la función no recibe parámetros', explanation: 'Recibe `nombre: string`.' },
          { id: 'c', label: 'Que la función no puede usar `return`', explanation: 'Al contrario, exige devolver un `string`.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Lo de adentro del paréntesis es la entrada.',
          'Lo que va después del paréntesis es el recibo de salida.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Fija el tipo de salida de la función.',
        feedbackWrong:
          '`: string` después de los paréntesis indica que la función debe devolver un texto.',
        xp: 10,
      },
      {
        id: 'ts-u1-l4-e2',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea que genera un error del compilador al llamar la función:',
        lines: [
          'function triple(n: number): number {',
          '  return n * 3;',
          '}',
          'console.log(triple("4"));',
        ],
        bugLineIndex: 3,
        fixedLine: 'console.log(triple(4));',
        hints: [
          '`triple` exige un `number` en su puerta de entrada.',
          'Mira qué se le pasa en la línea 4.',
          '`"4"` es texto, no número.',
        ],
        feedbackCorrect: '¡Atrapado! TS2345 frena `"4"` antes de ejecutar.',
        feedbackWrong:
          'En la línea 4 se envía `"4"` (string) cuando `triple` exige `number`.',
        xp: 15,
      },
      {
        id: 'ts-u1-l4-e3',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Completa la firma para que reciba un `number` y devuelva un `boolean`:',
        codeTemplate: 'function esMayor(edad: ___): ___ {\n  return edad >= 18;\n}',
        options: ['number', 'boolean', 'string'],
        answer: ['number', 'boolean'],
        hints: [
          'La edad es numérica.',
          '`edad >= 18` devuelve `true` o `false`.',
          'Primero `number`, luego `boolean`.',
        ],
        feedbackCorrect: '¡Muy bien! Entrada numérica y salida booleana.',
        feedbackWrong:
          '`edad` es `number` y `edad >= 18` devuelve `boolean`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l4-e4',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea donde falta la etiqueta de tipo obligatoria en modo estricto:',
        lines: [
          'function sumarUno(x) {',
          '  return x + 1;',
          '}',
          'console.log(sumarUno(9));',
        ],
        bugLineIndex: 0,
        fixedLine: 'function sumarUno(x: number): number {',
        hints: [
          'En modo estricto, todo parámetro debe tener tipo.',
          'Mira la línea 1.',
          '`x` no tiene `: number`.',
        ],
        feedbackCorrect: '¡Exacto! TS7006 exige etiquetar el parámetro `x`.',
        feedbackWrong:
          'En la línea 1 falta declarar el tipo del parámetro `x` (`x: number`).',
        xp: 15,
      },
      {
        id: 'ts-u1-l4-e5',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Escribe `function aplicarDescuento(precio: number, desc: number): number` que devuelva `precio - desc` e imprime `aplicarDescuento(50, 8)`.',
        starterCode: 'function aplicarDescuento(precio: number, desc: number): number {\n  // Devuelve precio menos desc\n}\nconsole.log(aplicarDescuento(50, 8));\n',
        solutionCode:
          'function aplicarDescuento(precio: number, desc: number): number {\n  return precio - desc;\n}\nconsole.log(aplicarDescuento(50, 8));',
        tests: [
          {
            id: 't1',
            description: 'Imprime 42',
            expectedStdout: '42',
          },
          {
            id: 't2',
            description: 'Incluye tipo de retorno `: number`',
            assertionCode: '): number',
          },
        ],
        hints: [
          'Usa `return precio - desc;` dentro de la función.',
          '50 - 8 dará 42.',
          'Solución: `return precio - desc;`.',
        ],
        feedbackCorrect: '¡Compilado y ejecutado! Resultado: 42.',
        feedbackWrong:
          'Devuelve `precio - desc` para que `aplicarDescuento(50, 8)` imprima `42`.',
        xp: 20,
      },
      {
        id: 'ts-u1-l4-e6',
        type: 'match_pairs',
        prompt: 'Une cada tipo de retorno con su significado:',
        pairs: [
          { id: 'p1', left: '): number', right: 'Devuelve un número' },
          { id: 'p2', left: '): boolean', right: 'Devuelve true o false' },
          { id: 'p3', left: '): void', right: 'No devuelve ningún valor' },
        ],
        hints: [
          '`void` significa vacío.',
          '`boolean` es verdadero o falso.',
          'Relaciona cada retorno.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya manejas retornos tipados y `void`.',
        feedbackWrong:
          '`number` devuelve número, `boolean` true/false y `void` ningún valor.',
        xp: 15,
      },
      {
        id: 'ts-u1-l4-e7',
        type: 'predict_output',
        language: 'typescript',
        prompt: '¿Qué imprime esta función tipada?',
        code: 'function etiqueta(nombre: string, precio: number): string {\n  return `${nombre}: S/ ${precio}`;\n}\nconsole.log(etiqueta("Café", 7));',
        options: ['Café: S/ 7', '7: S/ Café', 'Error de tipos'],
        correctOutput: 'Café: S/ 7',
        hints: [
          'El primer dato es `"Café"` (`string`) y el segundo `7` (`number`).',
          'Devuelve el texto armado con ambos.',
          'Resultado: `Café: S/ 7`.',
        ],
        feedbackCorrect: '¡Exacto! `Café: S/ 7`.',
        feedbackWrong:
          'La función devuelve `"Café: S/ 7"`, que se imprime en consola.',
        xp: 10,
      },
      {
        id: 'ts-u1-l4-e8',
        type: 'multiple_choice',
        prompt: 'Si una función pide 2 parámetros (`precio: number, cant: number`) y la llamas con solo 1 (`calcularTotal(10)`), ¿qué hace TypeScript?',
        options: [
          { id: 'a', label: 'Marca error antes de ejecutar avisando que faltan datos (TS2554)', explanation: 'Correcto: impide llamadas incompletas.' },
          { id: 'b', label: 'Inventa un número al azar', explanation: 'TypeScript nunca inventa parámetros.' },
          { id: 'c', label: 'Ignora el segundo parámetro siempre', explanation: 'Solo es opcional si lleva `?` o valor por defecto.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Por defecto todos los parámetros son obligatorios.',
          'El compilador avisa cuántos espera y cuántos enviaste.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para parámetros opcionales.',
        feedbackWrong:
          'TypeScript avisa antes de ejecutar (TS2554) que faltó enviar el segundo parámetro.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5: Parámetros opcionales (?) y valores por defecto
  // =========================================================================
  {
    id: 'ts-u1-l5',
    courseId: 'typescript',
    unitId: 'ts-u1',
    order: 5,
    title: 'Parámetros opcionales y por defecto',
    subtitle: 'Haz funciones flexibles usando `?` o valores iniciales seguros sin romper el tipado.',
    gancho:
      'Al cobrar un pedido, a veces hay propina y a veces no. No quieres escribir dos funciones distintas para lo mismo.',
    paraQue:
      'Esto sirve para permitir que un dato sea opcional o tome un valor automático cuando no se envía.',
    conceptAnalogy:
      'Un parámetro por defecto es el menú del día: si no pides bebida especial, viene con chicha automáticamente.',
    dondeDejaDeParecerse:
      'Ojo: un parámetro opcional (`?`) siempre debe ir DESPUÉS de los obligatorios. Además, si usas `?` sin valor por defecto, puede llegar como `undefined`.',
    analogiaAlternativa:
      '`propina: number = 0` ya tiene plan B automático. `nota?: string` puede venir vacía y debes comprobarla.',
    contextoLocal: 'Calcular una cuenta con propina opcional o envío por defecto',
    ejemploComentado: {
      title: 'Valor por defecto vs opcional con ?',
      language: 'typescript',
      lines: [
        {
          code: 'function cobrar(monto: number, propina: number = 0): number {',
          explanation: 'Si no envías `propina`, toma `0` automáticamente.',
        },
        {
          code: '  return monto + propina;',
          explanation: 'Siempre es seguro sumar porque `propina` nunca es `undefined`.',
        },
        {
          code: '}',
          explanation: 'Cierra la función.',
        },
        {
          code: 'console.log(cobrar(20), cobrar(20, 3));',
          explanation: 'Funciona con 1 o 2 argumentos: imprime `20 23`.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Registra `monto` obligatorio y `propina` con valor inicial `0`.',
        output: 'Firma flexible lista',
      },
      {
        lineIndex: 3,
        explanation: '`cobrar(20)` usa propina 0 -> 20. `cobrar(20, 3)` suma 3 -> 23.',
        output: '20 23',
      },
    ],
    erroresComunes: [
      'Poner un parámetro opcional ANTES de uno obligatorio (`(a?: number, b: number)`).',
      'Usar `nota?: string` y leer `nota.length` sin comprobar antes si vino definida.',
    ],
    terminosGlosario: [
      {
        term: 'parámetro opcional',
        simpleDefinition:
          'Parámetro marcado con `?` que puede omitirse al llamar a la función, llegando como `undefined` si no se envía.',
        example: 'function saludar(nombre: string, titulo?: string)',
      },
    ],
    resumen: {
      learnedPoints: [
        'Agrega `= valor` para dar un valor por defecto limpio y seguro.',
        'Agrega `?` después del nombre para marcar un parámetro opcional.',
        'Los parámetros opcionales siempre van al final, después de los obligatorios.',
      ],
      nextLessonTeaser:
        'Llegó el mini proyecto de la Unidad 1: construye tu calculadora de ticket tipada.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ts-u1-l5-e1',
        type: 'multiple_choice',
        prompt: '¿Qué ventaja tiene `propina: number = 0` frente a `propina?: number` cuando vas a sumar?',
        options: [
          {
            id: 'a',
            label: 'Garantiza que `propina` siempre es un número (nunca `undefined`) al hacer la suma',
            explanation: 'Correcto: con valor por defecto evitas comprobar `undefined`.',
          },
          { id: 'b', label: 'Impide enviar una propina distinta de 0', explanation: 'Sí puedes enviar otro número cuando quieras.' },
          { id: 'c', label: 'Convierte el número en texto', explanation: 'Sigue siendo `number`.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Si usas `?` sin valor por defecto, podría llegar `undefined`.',
          'Con `= 0`, siempre hay un número listo para sumar.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! El valor por defecto te ahorra comprobaciones extra.',
        feedbackWrong:
          'Con `= 0`, `propina` siempre será `number` incluso si quien llama no la envía.',
        xp: 10,
      },
      {
        id: 'ts-u1-l5-e2',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Completa la función para que `envio` sea `5` por defecto:',
        codeTemplate: 'function totalPedido(monto: number, envio: ___ = ___): number {\n  return monto + envio;\n}',
        options: ['number', '5', 'string'],
        answer: ['number', '5'],
        hints: [
          'El costo de envío es un número.',
          'El valor por defecto pedido es 5.',
          'Primero `number`, luego `5`.',
        ],
        feedbackCorrect: '¡Muy bien! Función limpia y flexible.',
        feedbackWrong:
          'Escribe `envio: number = 5` para dar tipo numérico y valor inicial 5.',
        xp: 10,
      },
      {
        id: 'ts-u1-l5-e3',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea donde el parámetro opcional está en una posición prohibida:',
        lines: [
          'function crearSaludo(titulo?: string, nombre: string): string {',
          '  return (titulo ?? "Hola") + " " + nombre;',
          '}',
          'console.log(crearSaludo("Sra.", "Rosa"));',
        ],
        bugLineIndex: 0,
        fixedLine: 'function crearSaludo(nombre: string, titulo?: string): string {',
        hints: [
          'Recuerda el recuadro "Ojo": ¿dónde deben ir los parámetros opcionales?',
          'Mira el orden de `titulo?` y `nombre` en la línea 1.',
          'El parámetro obligatorio debe ir antes del opcional.',
        ],
        feedbackCorrect: '¡Bien detectado! Los opcionales siempre van después de los obligatorios.',
        feedbackWrong:
          'En la línea 1, `titulo?: string` va antes del parámetro obligatorio `nombre: string`.',
        xp: 15,
      },
      {
        id: 'ts-u1-l5-e4',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Escribe `function sumarEnvio(monto: number, envio: number = 4): number` que devuelva `monto + envio` e imprime `sumarEnvio(30)` y `sumarEnvio(30, 10)` separados por espacio.',
        starterCode: 'function sumarEnvio(monto: number, envio: number = 4): number {\n  return monto + envio;\n}\n// Imprime sumarEnvio(30) y sumarEnvio(30, 10)\n',
        solutionCode:
          'function sumarEnvio(monto: number, envio: number = 4): number {\n  return monto + envio;\n}\nconsole.log(sumarEnvio(30), sumarEnvio(30, 10));',
        tests: [
          {
            id: 't1',
            description: 'Imprime "34 40"',
            expectedStdout: '34 40',
          },
          {
            id: 't2',
            description: 'Usa valor por defecto `= 4`',
            assertionCode: '= 4',
          },
        ],
        hints: [
          'Llama `console.log(sumarEnvio(30), sumarEnvio(30, 10));`.',
          '30 + 4 = 34 y 30 + 10 = 40.',
          'Solución: `console.log(sumarEnvio(30), sumarEnvio(30, 10));`.',
        ],
        feedbackCorrect: '¡Perfecto! 34 con envío por defecto y 40 con envío personalizado.',
        feedbackWrong:
          'Imprime `sumarEnvio(30)` y `sumarEnvio(30, 10)` para obtener `34 40`.',
        xp: 20,
      },
      {
        id: 'ts-u1-l5-e5',
        type: 'predict_output',
        language: 'typescript',
        prompt: '¿Qué imprime esta función con parámetro opcional?',
        code: 'function avisar(msg: string, urgente?: boolean): string {\n  return urgente ? "URGENTE: " + msg : msg;\n}\nconsole.log(avisar("Pan listo"));',
        options: ['Pan listo', 'URGENTE: Pan listo', 'Error de tipos'],
        correctOutput: 'Pan listo',
        hints: [
          'No se envió `urgente`, así que vale `undefined`.',
          'Como `undefined` es falso, devuelve `msg` tal cual.',
          'Imprime `Pan listo`.',
        ],
        feedbackCorrect: '¡Exacto! Devuelve `Pan listo`.',
        feedbackWrong:
          'Al omitir `urgente`, es `undefined` y se devuelve `"Pan listo"`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l5-e6',
        type: 'match_pairs',
        prompt: 'Une cada parámetro con su comportamiento:',
        pairs: [
          { id: 'p1', left: 'precio: number', right: 'Obligatorio siempre' },
          { id: 'p2', left: 'envio: number = 5', right: 'Opcional con respaldo automático' },
          { id: 'p3', left: 'nota?: string', right: 'Opcional que puede llegar undefined' },
        ],
        hints: [
          'Sin signo ni `=` = obligatorio.',
          '`=` da valor automático; `?` puede llegar `undefined`.',
          'Relaciona cada firma.',
        ],
        feedbackCorrect: '¡Clarísimo! Conoces las tres formas de declarar parámetros.',
        feedbackWrong:
          '`precio` obligatorio, `= 5` valor automático y `nota?` puede ser `undefined`.',
        xp: 15,
      },
      {
        id: 'ts-u1-l5-e7',
        type: 'reorder',
        language: 'typescript',
        prompt: 'Ordena las líneas para definir una función con propina por defecto y probarla:',
        items: [
          'console.log(pagar(15));',
          'function pagar(monto: number, propina: number = 2): number {',
          '  return monto + propina;',
          '}',
        ],
        correctOrder: [
          'function pagar(monto: number, propina: number = 2): number {',
          '  return monto + propina;',
          '}',
          'console.log(pagar(15));',
        ],
        hints: [
          'Empieza con `function pagar(...)`.',
          'Luego el `return` y la llave de cierre.',
          'Al final la llamada en `console.log`.',
        ],
        feedbackCorrect: '¡Orden impecable!',
        feedbackWrong:
          'Primero abre la función, luego `return`, cierra llave y al final `console.log`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l5-e8',
        type: 'multiple_choice',
        prompt: 'Si escribes `function saludar(nombre: string, apodo?: string)`, ¿cuál llamada es válida?',
        options: [
          { id: 'a', label: 'Tanto `saludar("Ana")` como `saludar("Ana", "Ani")`', explanation: 'Correcto: `apodo` es opcional.' },
          { id: 'b', label: 'Solo `saludar()` sin ningún dato', explanation: '`nombre` es obligatorio.' },
          { id: 'c', label: 'Solo `saludar("Ana", 123)`', explanation: '`apodo` debe ser `string`, no `number`.' },
        ],
        correctOptionId: 'a',
        hints: [
          '`nombre` es obligatorio; `apodo` es opcional de tipo `string`.',
          'Ambas llamadas con 1 o 2 textos son válidas.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para el mini proyecto de la Unidad 1.',
        feedbackWrong:
          '`nombre` es obligatorio y `apodo` opcional de tipo `string`, así que valen 1 o 2 textos.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U1): Calculadora de ticket tipada
  // =========================================================================
  {
    id: 'ts-u1-l6',
    courseId: 'typescript',
    unitId: 'ts-u1',
    order: 6,
    title: 'Mini proyecto: ticket de compra tipado',
    subtitle: 'Integra tipos básicos, arreglos number[] y funciones con valor por defecto en un ticket real.',
    gancho:
      'Tu tienda suma precios de un arreglo y aplica un descuento opcional. Nunca debe mezclar textos.',
    paraQue:
      'Esto sirve para juntar toda la Unidad 1 en un programa real verificado por el compilador.',
    conceptAnalogy:
      'Tu ticket es una línea segura. Entran números (`number[]`), pasan por la función y sale un total exacto.',
    dondeDejaDeParecerse:
      'Ojo: el compilador garantiza los tipos. Tú sigues verificando la lógica (como restar y no sumar el descuento).',
    analogiaAlternativa:
      'Tipos + arreglos + función con valor por defecto = código fácil de leer y difícil de romper.',
    contextoLocal: 'Emitir el total de un pedido de bodega con descuento opcional',
    ejemploComentado: {
      title: 'Sumar arreglo y aplicar descuento opcional',
      language: 'typescript',
      lines: [
        {
          code: 'function calcularTicket(precios: number[], descuento: number = 0): number {',
          explanation: 'Recibe un arreglo de números y un descuento opcional.',
        },
        {
          code: '  let suma = 0;',
          explanation: 'Infiere `number` automáticamente desde `0`.',
        },
        {
          code: '  for (const p of precios) { suma += p; }',
          explanation: 'Suma cada precio con seguridad numérica.',
        },
        {
          code: '  return suma - descuento;',
          explanation: 'Devuelve el total final con el descuento aplicado.',
        },
        {
          code: '}',
          explanation: 'Cierra la función.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Aduana lista: espera `number[]` y un descuento numérico opcional.',
        output: 'Firma validada ✓',
      },
      {
        lineIndex: 2,
        explanation: 'Recorre cada número del arreglo y lo acumula en `suma`.',
        output: 'Subtotal acumulado',
      },
      {
        lineIndex: 3,
        explanation: 'Resta el descuento y entrega el total numérico exacto.',
        output: 'Total del ticket listo',
      },
    ],
    erroresComunes: [
      'Sumar el descuento en vez de restarlo (error de lógica, no de tipos).',
      'Pasar `["10", "20"]` al llamar la función: TypeScript lo bloqueará de inmediato.',
    ],
    terminosGlosario: [
      {
        term: 'compilación limpia',
        simpleDefinition:
          'Estado en el que TypeScript verifica todo tu archivo sin encontrar ningún error de tipos ni escritura.',
        example: '0 errores de tipos -> listo para ejecutarse',
      },
    ],
    resumen: {
      learnedPoints: [
        'Combinaste tipos básicos, inferencia, `number[]` y funciones con valores por defecto.',
        'El compilador real validó tanto tus tipos como la salida de tu ticket.',
        'Ya tienes la base para pasar a interfaces, uniones, nulos seguros y genéricos.',
      ],
      nextLessonTeaser:
        '¡Unidad 1 lista! En la Unidad 2 diseñarás contratos de objetos con interfaces.',
    },
    estimatedMinutes: 6,
    xpReward: 45,
    isMiniProject: true,
    exercises: [
      {
        id: 'ts-u1-l6-e1',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Paso 1: completa la firma de la función del ticket:',
        codeTemplate: 'function calcularTicket(precios: ___, desc: number = 0): ___ {',
        options: ['number[]', 'number', 'string[]'],
        answer: ['number[]', 'number'],
        hints: [
          '`precios` es una colección de números.',
          'El total devuelto es un solo número.',
          'Primero `number[]`, luego `number`.',
        ],
        feedbackCorrect: '¡Excelente firma!',
        feedbackWrong:
          '`precios` es `number[]` y el retorno es `number`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l6-e2',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Paso 2: toca la línea que contiene un error de tipos en este ticket:',
        lines: [
          'const precios: number[] = [12, 8, 5];',
          'const cliente: string = "Mateo";',
          'const descuento: number = "5";',
          'console.log(cliente, precios.length, descuento);',
        ],
        bugLineIndex: 2,
        fixedLine: 'const descuento: number = 5;',
        hints: [
          'Revisa las comillas en cada línea.',
          'Mira la línea 3.',
          '`descuento` es `number`, pero recibió `"5"`.',
        ],
        feedbackCorrect: '¡Atrapado! Sin comillas compila limpio.',
        feedbackWrong:
          'En la línea 3, `"5"` es texto y debe ser el número `5`.',
        xp: 15,
      },
      {
        id: 'ts-u1-l6-e3',
        type: 'predict_output',
        language: 'typescript',
        prompt: 'Paso 3: ¿qué imprime este ticket con descuento por defecto?',
        code: 'function calcularTicket(precios: number[], desc: number = 0): number {\n  let s = 0;\n  for (const p of precios) { s += p; }\n  return s - desc;\n}\nconsole.log(calcularTicket([10, 15, 5]));',
        options: ['30', '25', 'Error de tipos'],
        correctOutput: '30',
        hints: [
          '10 + 15 + 5 = 30.',
          'Como no se envió `desc`, vale 0.',
          'Resultado: 30.',
        ],
        feedbackCorrect: '¡Exacto! 30.',
        feedbackWrong:
          'La suma es 30 y el descuento por defecto es 0, así que devuelve 30.',
        xp: 10,
      },
      {
        id: 'ts-u1-l6-e4',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Paso 4: completa `calcularTicket` para sumar `precios`, restar `desc` y mostrar `Total: S/ 25` llamando `calcularTicket([12, 18], 5)`.',
        starterCode:
          'function calcularTicket(precios: number[], desc: number = 0): number {\n  let suma = 0;\n  for (const p of precios) {\n    suma += p;\n  }\n  return suma - desc;\n}\n// Imprime "Total: S/ 25" usando calcularTicket([12, 18], 5)\n',
        solutionCode:
          'function calcularTicket(precios: number[], desc: number = 0): number {\n  let suma = 0;\n  for (const p of precios) {\n    suma += p;\n  }\n  return suma - desc;\n}\nconsole.log(`Total: S/ ${calcularTicket([12, 18], 5)}`);',
        tests: [
          {
            id: 't1',
            description: 'Imprime "Total: S/ 25"',
            expectedStdout: 'Total: S/ 25',
          },
          {
            id: 't2',
            description: 'Usa `number[]` en el parámetro',
            assertionCode: 'number[]',
          },
        ],
        hints: [
          '12 + 18 - 5 = 25.',
          'Usa `console.log(`Total: S/ ${calcularTicket([12, 18], 5)}`);`.',
          'Solución: `console.log(\`Total: S/ \${calcularTicket([12, 18], 5)}\`);`.',
        ],
        feedbackCorrect: '¡Ticket compilado y exacto: `Total: S/ 25`!',
        feedbackWrong:
          'Llama a `calcularTicket([12, 18], 5)` dentro de `console.log` para imprimir `Total: S/ 25`.',
        xp: 20,
      },
      {
        id: 'ts-u1-l6-e5',
        type: 'match_pairs',
        prompt: 'Paso 5: une cada concepto de la Unidad 1 con su papel en el ticket:',
        pairs: [
          { id: 'p1', left: 'number[]', right: 'Asegura que todos los precios son números' },
          { id: 'p2', left: 'desc: number = 0', right: 'Permite omitir el descuento' },
          { id: 'p3', left: 'let suma = 0', right: 'Infiere tipo numérico automáticamente' },
        ],
        hints: [
          '`= 0` da respaldo automático.',
          '`let suma = 0` usa inferencia.',
          'Relaciona cada pieza.',
        ],
        feedbackCorrect: '¡Mapa completo de la Unidad 1!',
        feedbackWrong:
          '`number[]` valida precios, `= 0` hace opcional el descuento y `let suma = 0` usa inferencia.',
        xp: 15,
      },
      {
        id: 'ts-u1-l6-e6',
        type: 'reorder',
        language: 'typescript',
        prompt: 'Paso 6: ordena los pasos internos de `calcularTicket`:',
        items: [
          'return suma - desc;',
          'let suma = 0;',
          'for (const p of precios) { suma += p; }',
        ],
        correctOrder: [
          'let suma = 0;',
          'for (const p of precios) { suma += p; }',
          'return suma - desc;',
        ],
        hints: [
          'Primero inicializas `suma` en 0.',
          'Luego recorres y sumas.',
          'Al final devuelves la resta.',
        ],
        feedbackCorrect: '¡Orden exacto!',
        feedbackWrong:
          'Inicializa `suma`, recorre `precios` y finalmente retorna `suma - desc`.',
        xp: 10,
      },
      {
        id: 'ts-u1-l6-e7',
        type: 'multiple_choice',
        prompt: 'Si tu ticket compila con 0 errores, pero escribiste `suma + desc` en lugar de `suma - desc`, ¿qué ocurre?',
        options: [
          { id: 'a', label: 'Compila sin error porque los tipos coinciden, pero la lógica del descuento está mal', explanation: 'Correcto: los tipos protegen contra mezclas, pero tú verificas la lógica.' },
          { id: 'b', label: 'TypeScript corrige automáticamente `+` por `-`', explanation: 'El compilador no sabe tu regla comercial.' },
          { id: 'c', label: 'El programa no se puede ejecutar', explanation: 'Se ejecuta, pero cobra de más.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Tipos correctos != lógica de negocio automática.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Gran criterio! Por eso siempre combinamos tipos y pruebas.',
        feedbackWrong:
          'Los tipos validan que sean números, pero verificar que se reste el descuento es lógica tuya.',
        xp: 10,
      },
      {
        id: 'ts-u1-l6-e8',
        type: 'mini_project',
        language: 'typescript',
        title: 'Ticket final de la bodega',
        brief:
          'Crea `function resumen(cliente: string, precios: number[], desc: number = 0): string` que calcule el total y devuelva `"<cliente>: S/ <total>"`. Imprime el resultado para `"Ana"`, `[10, 20, 5]` y descuento `5`.',
        prompt:
          'Implementa la función `resumen` tipada e imprime `"Ana: S/ 30"` en consola.',
        starterCode:
          'function resumen(cliente: string, precios: number[], desc: number = 0): string {\n  // Suma precios, resta desc y devuelve el texto\n}\nconsole.log(resumen("Ana", [10, 20, 5], 5));\n',
        solutionCode:
          'function resumen(cliente: string, precios: number[], desc: number = 0): string {\n  let total = 0;\n  for (const p of precios) {\n    total += p;\n  }\n  return `${cliente}: S/ ${total - desc}`;\n}\nconsole.log(resumen("Ana", [10, 20, 5], 5));',
        checklist: [
          'La función recibe `cliente: string`, `precios: number[]` y `desc: number = 0`',
          'Suma todos los precios y resta el descuento',
          'Devuelve exactamente `"Ana: S/ 30"` y compila sin errores',
        ],
        tests: [
          {
            id: 't1',
            description: 'Imprime "Ana: S/ 30"',
            expectedStdout: 'Ana: S/ 30',
          },
          {
            id: 't2',
            description: 'Usa tipo de retorno `: string`',
            assertionCode: '): string',
          },
        ],
        hints: [
          'Suma los precios del arreglo: 10 + 20 + 5 = 35.',
          'Resta el descuento (5) para obtener 30.',
          'Devuelve `` `${cliente}: S/ ${total - desc}` ``.',
        ],
        feedbackCorrect: '¡Unidad 1 completada! Tu ticket tipado compiló y pasó todas las pruebas.',
        feedbackWrong:
          'Suma los precios, resta `desc` y devuelve `"Ana: S/ 30"`.',
        xp: 35,
      },
    ],
  },
];
