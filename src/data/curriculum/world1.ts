import { LevelNode } from '../../types/game';

export const WORLD1_LEVELS: LevelNode[] = [
  {
    id: 'w1-1',
    worldId: 1,
    order: 1,
    title: 'Tu primer mensaje en pantalla',
    kind: 'lesson',
    language: 'logic',
    x: 12,
    y: 74,
    connectsTo: ['w1-2'],
    xpReward: 50,
    coinReward: 30,
    badgeId: 'badge_first_code',
    speaker: 'kael',
    story:
      '¡Bienvenido! Antes de guardar datos o hacer cálculos, el primer paso en programación es pedirle a la computadora que muestre un mensaje en la consola.',
    theory: {
      summary:
        'Para mostrar un mensaje en pantalla usamos `console.log(...)`. Todo texto que quieras mostrar debe ir encerrado entre comillas `"..."` para que la computadora sepa que son palabras.',
      exampleTitle: 'Ejemplo: mostrar un saludo',
      exampleCode: `console.log("Hola, bienvenido");`,
      keyTakeaways: [
        'Escribe el texto siempre dentro de las comillas `"..."`.',
        'Cuando pulses **Ejecutar**, verás tu mensaje aparecer en la consola de abajo.',
      ],
    },
    objectives: [
      'Usa `console.log(...)` para mostrar un mensaje que contenga la palabra `"Hola"` (por ejemplo: `console.log("Hola, mundo");`).',
    ],
    hints: [
      'Escribe tu saludo dentro de las comillas, por ejemplo: `console.log("Hola, mundo");`',
    ],
    starterCode: `// Tu primer reto: escribe un saludo dentro de las comillas\nconsole.log("");`,
    solutionCode: `console.log("Hola, mundo");`,
    tests: [
      {
        id: 't1',
        name: 'Mostraste un mensaje con la palabra "Hola"',
        assertion: `if (!__stdout__ || !__stdout__.toLowerCase().includes('hola')) throw new Error('Todavía no aparece "Hola" en la consola. Prueba escribir: console.log("Hola, mundo");'); return true;`,
      },
    ],
  },
  {
    id: 'w1-2',
    worldId: 1,
    order: 2,
    title: 'Guardar datos en cajas (Variables)',
    kind: 'lesson',
    language: 'logic',
    x: 22,
    y: 54,
    connectsTo: ['w1-3'],
    xpReward: 55,
    coinReward: 35,
    speaker: 'kael',
    story:
      'Ahora que sabes mostrar mensajes, vamos a aprender a guardar información para usarla después, como tu nombre y tus puntos.',
    theory: {
      summary:
        'Una **variable** es como una caja con una etiqueta pegada afuera. Usamos `let` para crear la caja y `=` para guardar algo adentro: un **texto** (entre comillas) o un **número** (sin comillas).',
      exampleTitle: 'Ejemplo: guardar un nombre y un número',
      exampleCode: `let mascota = "Bitling";\nlet nivel = 1;\nconsole.log(mascota, nivel);`,
      keyTakeaways: [
        'Los textos van entre comillas (`"Alex"`).',
        'Los números van sin comillas (`100`).',
      ],
    },
    objectives: [
      'En la variable `miNombre`, guarda cualquier nombre entre comillas (por ejemplo `"Alex"`).',
      'En la variable `puntos`, guarda el número `100`.',
    ],
    hints: [
      'Cambia las dos líneas así:\nlet miNombre = "Alex";\nlet puntos = 100;',
    ],
    starterCode: `// Guarda tu nombre (entre comillas) y el número 100 (sin comillas)\nlet miNombre = "";\nlet puntos = 0;\n\nconsole.log(miNombre, puntos);`,
    solutionCode: `let miNombre = "Alex";\nlet puntos = 100;\nconsole.log(miNombre, puntos);`,
    tests: [
      {
        id: 't1',
        name: 'Guardaste un nombre en miNombre',
        assertion: `if (typeof miNombre !== 'string' || miNombre.trim().length < 2) throw new Error('Escribe un nombre dentro de las comillas de miNombre, por ejemplo: let miNombre = "Alex";'); return true;`,
      },
      {
        id: 't2',
        name: 'Guardaste el número 100 en puntos',
        assertion: `if (puntos !== 100) throw new Error('Cambia el 0 por 100 en la variable puntos: let puntos = 100;'); return true;`,
      },
    ],
  },
  {
    id: 'w1-3',
    worldId: 1,
    order: 3,
    title: 'Tipos de datos e interruptores (Booleanos)',
    kind: 'lesson',
    language: 'logic',
    x: 32,
    y: 34,
    connectsTo: ['w1-4'],
    xpReward: 60,
    coinReward: 35,
    speaker: 'kael',
    story:
      'Además de textos y números, las computadoras necesitan saber si algo está encendido o apagado, sí o no. Para eso existen los **booleanos**.',
    theory: {
      summary:
        'Un **booleano** es como un interruptor de luz: solo tiene dos posiciones posibles, `true` (sí / encendido) y `false` (no / apagado). Nunca llevan comillas.',
      exampleTitle: 'Ejemplo: los 3 tipos básicos juntos',
      exampleCode: `let ciudad = "Aldea";      // texto (string)\nlet monedas = 25;          // número (number)\nlet puertaAbierta = true;  // interruptor (boolean)`,
      keyTakeaways: [
        '`true` significa verdadero o encendido.',
        '`false` significa falso o apagado.',
        'No pongas comillas alrededor de `true` ni `false`.',
      ],
    },
    objectives: [
      'Cambia `luzEncendida` de `false` a `true`.',
      'Cambia `tieneLlave` de `false` a `true`.',
    ],
    hints: [
      'Escribe `let luzEncendida = true;` y `let tieneLlave = true;` sin comillas.',
    ],
    starterCode: `// Enciende ambos interruptores cambiando false por true\nlet luzEncendida = false;\nlet tieneLlave = false;\n\nconsole.log("Luz:", luzEncendida, "Llave:", tieneLlave);`,
    solutionCode: `let luzEncendida = true;\nlet tieneLlave = true;\nconsole.log("Luz:", luzEncendida, "Llave:", tieneLlave);`,
    tests: [
      {
        id: 't1',
        name: 'luzEncendida es true (booleano)',
        assertion: `if (luzEncendida !== true) throw new Error('Cambia luzEncendida para que sea true (sin comillas).'); return true;`,
      },
      {
        id: 't2',
        name: 'tieneLlave es true (booleano)',
        assertion: `if (tieneLlave !== true) throw new Error('Cambia tieneLlave para que sea true (sin comillas).'); return true;`,
      },
    ],
  },
  {
    id: 'w1-4',
    worldId: 1,
    order: 4,
    title: 'Hacer cuentas simples (Operadores)',
    kind: 'lesson',
    language: 'logic',
    x: 42,
    y: 60,
    connectsTo: ['w1-5'],
    xpReward: 70,
    coinReward: 40,
    speaker: 'kael',
    story:
      'Las computadoras son rapidísimas haciendo cuentas. Podemos usar las variables que ya sabemos crear para sumar, restar o multiplicar valores.',
    theory: {
      summary:
        'Para hacer operaciones usamos símbolos sencillos: `+` para sumar, `-` para restar y `*` para multiplicar. Puedes guardar el resultado en una variable nueva.',
      exampleTitle: 'Ejemplo: calcular el total de manzanas',
      exampleCode: `let precio = 5;\nlet cantidad = 4;\nlet total = precio * cantidad;\nconsole.log(total); // Muestra 20`,
      keyTakeaways: [
        'Usa los nombres de las variables (`precio * cantidad`) en lugar de escribir el resultado a mano.',
        'Así, si el precio cambia mañana, tu cálculo sigue funcionando.',
      ],
    },
    objectives: [
      'Sin borrar `precio` ni `cantidad`, guarda en `total` la multiplicación de `precio * cantidad`.',
    ],
    hints: [
      'Cambia `let total = 0;` por `let total = precio * cantidad;`.',
    ],
    starterCode: `// Calcula el total multiplicando precio por cantidad\nlet precio = 15;\nlet cantidad = 3;\nlet total = 0;\n\nconsole.log("Total a pagar:", total);`,
    solutionCode: `let precio = 15;\nlet cantidad = 3;\nlet total = precio * cantidad;\nconsole.log("Total a pagar:", total);`,
    tests: [
      {
        id: 't1',
        name: 'total equivale a precio * cantidad (45)',
        assertion: `if (total !== 45) throw new Error('total debe ser 45. Cambia la línea a: let total = precio * cantidad;'); return true;`,
      },
      {
        id: 't2',
        name: 'Usa los nombres de las variables para multiplicar',
        hidden: true,
        assertion: `if (!__code__.includes('precio') || !__code__.includes('*')) throw new Error('Usa el símbolo * para multiplicar precio * cantidad.'); return true;`,
      },
    ],
  },
  {
    id: 'w1-5',
    worldId: 1,
    order: 5,
    title: 'Comparar valores (>, < y ===)',
    kind: 'lesson',
    language: 'logic',
    x: 52,
    y: 36,
    connectsTo: ['w1-6'],
    xpReward: 75,
    coinReward: 45,
    speaker: 'nova',
    story:
      'Antes de tomar decisiones en un programa, la computadora necesita comparar números o textos para responder `true` (sí) o `false` (no).',
    theory: {
      summary:
        'Para comparar usamos signos muy parecidos a los de la escuela: `>` (mayor que), `<` (menor que), `>=` (mayor o igual) y `===` (exactamente igual a). El resultado siempre es `true` o `false`.',
      exampleTitle: 'Ejemplo: hacer preguntas con comparaciones',
      exampleCode: `let saldo = 50;\nlet alcanza = saldo >= 30;  // true\nlet esCero = saldo === 0;   // false`,
      keyTakeaways: [
        '`===` pregunta si dos cosas son exactamente iguales.',
        'Guardar una comparación en una variable te da `true` o `false`.',
      ],
    },
    objectives: [
      'En `esMayor`, compara si `edad >= 18`.',
      'En `claveCorrecta`, compara si `clave === "1234"`.',
    ],
    hints: [
      'Escribe `let esMayor = edad >= 18;` y `let claveCorrecta = clave === "1234";`.',
    ],
    starterCode: `// Completa estas dos comparaciones\nlet edad = 21;\nlet clave = "1234";\n\nlet esMayor = false;\nlet claveCorrecta = false;\n\nconsole.log("¿Es mayor?", esMayor, "¿Clave OK?", claveCorrecta);`,
    solutionCode: `let edad = 21;\nlet clave = "1234";\nlet esMayor = edad >= 18;\nlet claveCorrecta = clave === "1234";\nconsole.log("¿Es mayor?", esMayor, "¿Clave OK?", claveCorrecta);`,
    tests: [
      {
        id: 't1',
        name: 'esMayor compara edad >= 18 y resulta true',
        assertion: `if (esMayor !== true || !__code__.includes('edad')) throw new Error('Usa la comparación: let esMayor = edad >= 18;'); return true;`,
      },
      {
        id: 't2',
        name: 'claveCorrecta compara clave === "1234" y resulta true',
        assertion: `if (claveCorrecta !== true || !__code__.includes('===')) throw new Error('Usa === para comparar: let claveCorrecta = clave === "1234";'); return true;`,
      },
    ],
  },
  {
    id: 'w1-6',
    worldId: 1,
    order: 6,
    title: 'Tomar decisiones (if / else)',
    kind: 'lesson',
    language: 'logic',
    x: 62,
    y: 66,
    connectsTo: ['w1-7'],
    xpReward: 80,
    coinReward: 50,
    speaker: 'kael',
    story:
      'En la vida diaria decidimos todo el tiempo: "Si tengo 18 años o más, puedo entrar; si no, debo esperar". En programación usamos `if` y `else`.',
    theory: {
      summary:
        'Un **condicional** usa `if` ("si se cumple esto...") y `else` ("si no..."). Las instrucciones que deben ejecutarse van dentro de llaves `{ ... }`.',
      exampleTitle: 'Ejemplo: revisar si alguien aprobó',
      exampleCode: `let nota = 8;\nlet resultado = "";\n\nif (nota >= 6) {\n  resultado = "Aprobado";\n} else {\n  resultado = "Intenta de nuevo";\n}`,
      keyTakeaways: [
        'La pregunta va entre paréntesis: `if (edad >= 18)`.',
        'Si la pregunta es `true`, entra al `if`; si es `false`, entra al `else`.',
      ],
    },
    objectives: [
      'Si `edad >= 18`, guarda `"Puede entrar"` en la variable `acceso`.',
      'En el `else`, guarda `"No puede entrar"` en `acceso`.',
    ],
    hints: [
      'Dentro del `if` escribe `acceso = "Puede entrar";` y dentro del `else` escribe `acceso = "No puede entrar";`.',
    ],
    starterCode: `// Decide si la persona puede entrar según su edad\nlet edad = 20;\nlet acceso = "";\n\nif (edad >= 18) {\n  // Guarda "Puede entrar" en acceso\n} else {\n  // Guarda "No puede entrar" en acceso\n}\n\nconsole.log(acceso);`,
    solutionCode: `let edad = 20;\nlet acceso = "";\n\nif (edad >= 18) {\n  acceso = "Puede entrar";\n} else {\n  acceso = "No puede entrar";\n}\n\nconsole.log(acceso);`,
    tests: [
      {
        id: 't1',
        name: 'Guarda "Puede entrar" cuando edad es 20',
        assertion: `if (acceso !== 'Puede entrar') throw new Error('Como edad es 20 (mayor o igual a 18), acceso debe quedar con "Puede entrar".'); return true;`,
      },
      {
        id: 't2',
        name: 'Incluye "No puede entrar" en el else',
        hidden: true,
        assertion: `if (!__code__.includes('No puede entrar')) throw new Error('No olvides escribir acceso = "No puede entrar"; dentro del bloque else.'); return true;`,
      },
    ],
  },
  {
    id: 'w1-7',
    worldId: 1,
    order: 7,
    title: 'Elegir entre varias opciones (else if)',
    kind: 'lesson',
    language: 'logic',
    x: 72,
    y: 42,
    connectsTo: ['w1-8'],
    xpReward: 90,
    coinReward: 55,
    speaker: 'kael',
    story:
      'A veces hay más de dos caminos, como el indicador de batería de tu teléfono: llena, media o baja. Para eso añadimos `else if`.',
    theory: {
      summary:
        '`else if` te permite revisar una segunda condición si la primera no se cumplió. El programa lee de arriba hacia abajo y se queda con la primera opción verdadera.',
      exampleTitle: 'Ejemplo: clasificar el clima',
      exampleCode: `if (grados >= 30) {\n  clima = "Calor";\n} else if (grados >= 15) {\n  clima = "Agradable";\n} else {\n  clima = "Frio";\n}`,
      keyTakeaways: [
        'Empieza revisando el número más alto (`>= 80`), luego el intermedio (`>= 30`) y al final `else`.',
      ],
    },
    objectives: [
      'Completa el `if / else if / else` para clasificar `bateria = 55`:',
      'Si `bateria >= 80` -> `"LLENA"`, si `bateria >= 30` -> `"MEDIA"`, si no -> `"BAJA"`.',
    ],
    hints: [
      'En el `else if (bateria >= 30)` asigna `estado = "MEDIA";` y en el `else` asigna `estado = "BAJA";`.',
    ],
    starterCode: `// Clasifica el nivel de batería en "LLENA", "MEDIA" o "BAJA"\nlet bateria = 55;\nlet estado = "";\n\nif (bateria >= 80) {\n  estado = "LLENA";\n} else if (bateria >= 30) {\n  // Guarda "MEDIA"\n} else {\n  // Guarda "BAJA"\n}\n\nconsole.log("Batería:", estado);`,
    solutionCode: `let bateria = 55;\nlet estado = "";\nif (bateria >= 80) {\n  estado = "LLENA";\n} else if (bateria >= 30) {\n  estado = "MEDIA";\n} else {\n  estado = "BAJA";\n}\nconsole.log("Batería:", estado);`,
    tests: [
      {
        id: 't1',
        name: 'estado resulta "MEDIA" cuando bateria es 55',
        assertion: `if (estado !== 'MEDIA') throw new Error('Como bateria es 55 (entre 30 y 79), estado debe quedar en "MEDIA".'); return true;`,
      },
      {
        id: 't2',
        name: 'Incluye también la opción "BAJA" en el else',
        hidden: true,
        assertion: `if (!__code__.includes('BAJA')) throw new Error('Escribe estado = "BAJA"; dentro del bloque else.'); return true;`,
      },
    ],
  },
  {
    id: 'w1-8',
    worldId: 1,
    order: 8,
    title: 'Repetir una tarea (Bucle for)',
    kind: 'lesson',
    language: 'logic',
    x: 82,
    y: 66,
    connectsTo: ['w1-9'],
    xpReward: 100,
    coinReward: 65,
    speaker: 'nova',
    story:
      'Si quieres sumar los números del 1 al 5, en vez de escribir cinco sumas a mano puedes pedirle a la computadora que repita el paso en un ciclo.',
    theory: {
      summary:
        'Un **bucle** (`for`) repite un bloque de código varias veces seguidas. En cada vuelta, `i` avanza de uno en uno (`1, 2, 3, 4, 5`) y lo vamos acumulando en `suma`.',
      exampleTitle: 'Ejemplo: sumar del 1 al 3',
      exampleCode: `let suma = 0;\nfor (let i = 1; i <= 3; i++) {\n  suma = suma + i;\n}\n// Al final suma vale 6 (1 + 2 + 3)`,
      keyTakeaways: [
        '`let i = 1` indica dónde empezamos.',
        '`i <= 5` indica hasta dónde repetimos.',
        '`i++` suma 1 en cada vuelta.',
      ],
    },
    objectives: [
      'Completa el bucle `for` para sumar los números del `1` al `5` dentro de `suma` (debe dar `15`).',
    ],
    hints: [
      'Dentro de las llaves del `for`, escribe: `suma = suma + i;`',
    ],
    starterCode: `// Suma los números del 1 al 5 usando el bucle for\nlet suma = 0;\n\nfor (let i = 1; i <= 5; i++) {\n  // Suma i dentro de suma\n}\n\nconsole.log("La suma es:", suma);`,
    solutionCode: `let suma = 0;\nfor (let i = 1; i <= 5; i++) {\n  suma = suma + i;\n}\nconsole.log("La suma es:", suma);`,
    tests: [
      {
        id: 't1',
        name: 'suma vale 15 al terminar el bucle',
        assertion: `if (suma !== 15) throw new Error('suma vale ' + suma + ', pero debería valer 15 (1+2+3+4+5). Escribe suma = suma + i; dentro del bucle.'); return true;`,
      },
    ],
  },
  {
    id: 'w1-9',
    worldId: 1,
    order: 9,
    title: 'Proyecto Final: Tu primera receta (Funciones)',
    kind: 'boss',
    language: 'logic',
    x: 90,
    y: 44,
    xpReward: 170,
    coinReward: 120,
    gemReward: 5,
    badgeId: 'badge_world_1',
    speaker: 'kael',
    story:
      '¡Último paso de Fundamentos! Ahora que dominas mensajes, variables, tipos, cuentas, decisiones y bucles, vas a crear tu primera **función** reutilizable.',
    theory: {
      summary:
        'Una **función** es como una receta con nombre: recibe datos entre paréntesis, hace un trabajo con ellos y te entrega el resultado usando la palabra `return` (devolver).',
      exampleTitle: 'Ejemplo: receta que duplica un número',
      exampleCode: `function duplicar(numero) {\n  return numero * 2;\n}\n\nconsole.log(duplicar(5)); // Muestra 10`,
      keyTakeaways: [
        'Escribe `function nombre(dato)` para definir la receta.',
        'Usa `return` para entregar el resultado final.',
      ],
    },
    objectives: [
      'Completa la función `sumar(a, b)` para que devuelva la suma `a + b`.',
    ],
    hints: [
      'Reemplaza `return 0;` por `return a + b;`.',
    ],
    starterCode: `// Proyecto Final: completa esta función para sumar dos números\nfunction sumar(a, b) {\n  // Devuelve la suma de a + b\n  return 0;\n}\n\nconsole.log("4 + 6 =", sumar(4, 6));`,
    solutionCode: `function sumar(a, b) {\n  return a + b;\n}\nconsole.log("4 + 6 =", sumar(4, 6));`,
    tests: [
      {
        id: 't1',
        name: 'sumar(4, 6) devuelve 10',
        assertion: `if (sumar(4, 6) !== 10) throw new Error('sumar(4, 6) debería devolver 10. Prueba con: return a + b;'); return true;`,
      },
      {
        id: 't2',
        name: 'Funciona con otros números (12 + 8 = 20)',
        hidden: true,
        assertion: `if (sumar(12, 8) !== 20 || sumar(0, 5) !== 5) throw new Error('Usa los parámetros a + b para que funcione con cualquier pareja de números.'); return true;`,
      },
    ],
  },
];
