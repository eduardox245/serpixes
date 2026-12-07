import { LevelNode } from '../../types/game';

export const WORLD4_LEVELS: LevelNode[] = [
  {
    id: 'w4-1',
    worldId: 4,
    order: 1,
    title: 'Cajas fijas y cambiantes (const y let)',
    kind: 'lesson',
    language: 'javascript',
    x: 12,
    y: 72,
    connectsTo: ['w4-2'],
    xpReward: 70,
    coinReward: 40,
    speaker: 'kael',
    story:
      '¡Bienvenido a JavaScript! Es el lenguaje que le da vida a las páginas web. Empecemos entendiendo la diferencia entre `const` (un dato fijo) y `let` (un dato que puede cambiar).',
    theory: {
      summary:
        'Usa `const` cuando un dato no va a cambiar (como el nombre del juego) y `let` cuando sí va a subir o bajar (como tus vidas o monedas).',
      exampleTitle: 'Ejemplo: actualizar un contador',
      exampleCode: `const juego = "NEONBYTE";\nlet monedas = 10;\nmonedas = monedas + 5; // Ahora vale 15`,
      keyTakeaways: [
        '`const` protege valores que no deberían cambiar por accidente.',
        'Con `let` puedes cambiar el valor después sin volver a escribir `let`.',
      ],
    },
    objectives: [
      'Suma `10` a la variable `vidas` (que empieza en `3`) para que termine valiendo `13`.',
    ],
    hints: [
      'Debajo de `let vidas = 3;` escribe `vidas = vidas + 10;`.',
    ],
    starterCode: `// Usa const para datos fijos y let para datos que cambian\nconst jugador = "Alex";\nlet vidas = 3;\n\n// Suma 10 a vidas aquí:\n\nconsole.log(jugador, "tiene", vidas, "vidas");`,
    solutionCode: `const jugador = "Alex";\nlet vidas = 3;\nvidas = vidas + 10;\nconsole.log(jugador, "tiene", vidas, "vidas");`,
    tests: [
      {
        id: 't1',
        name: 'vidas termina valiendo 13',
        assertion: `if (vidas !== 13) throw new Error('vidas vale ' + vidas + ', pero debería valer 13. Escribe: vidas = vidas + 10;'); return true;`,
      },
    ],
  },
  {
    id: 'w4-2',
    worldId: 4,
    order: 2,
    title: 'Plantillas de texto (Template strings)',
    kind: 'lesson',
    language: 'javascript',
    x: 24,
    y: 48,
    connectsTo: ['w4-3'],
    xpReward: 75,
    coinReward: 40,
    speaker: 'kael',
    story:
      'Igual que las f-strings en Python, JavaScript tiene una forma comodísima de meter variables dentro de un texto usando comillas invertidas `` ` ` ``.',
    theory: {
      summary:
        'En lugar de pegar textos con `+`, usa comillas invertidas `` `Hola ${nombre}` `` y coloca cada variable dentro de `${...}`.',
      exampleTitle: 'Ejemplo: armar un mensaje',
      exampleCode: `const nombre = "Luna";\nconst nivel = 3;\nconst texto = \`Hola \${nombre}, nivel \${nivel}\`;`,
      keyTakeaways: [
        'Usa comillas invertidas `` ` `` (no comillas normales) para que `${...}` funcione.',
      ],
    },
    objectives: [
      'Guarda en `mensaje` el texto `"Hola Alex, tienes 50 monedas"` usando una plantilla con `${nombre}` y `${monedas}`.',
    ],
    hints: [
      'Escribe: ``const mensaje = `Hola ${nombre}, tienes ${monedas} monedas`;``',
    ],
    starterCode: `// Arma la frase usando comillas invertidas y \${...}\nconst nombre = "Alex";\nconst monedas = 50;\nconst mensaje = "";\n\nconsole.log(mensaje);`,
    solutionCode: `const nombre = "Alex";\nconst monedas = 50;\nconst mensaje = \`Hola \${nombre}, tienes \${monedas} monedas\`;\nconsole.log(mensaje);`,
    tests: [
      {
        id: 't1',
        name: 'mensaje dice "Hola Alex, tienes 50 monedas"',
        assertion: `if (mensaje !== 'Hola Alex, tienes 50 monedas') throw new Error('Obtuvimos "' + mensaje + '". Debe decir exactamente "Hola Alex, tienes 50 monedas".'); return true;`,
      },
    ],
  },
  {
    id: 'w4-3',
    worldId: 4,
    order: 3,
    title: 'Combinar condiciones (&& y ||)',
    kind: 'lesson',
    language: 'javascript',
    x: 36,
    y: 68,
    connectsTo: ['w4-4'],
    xpReward: 85,
    coinReward: 45,
    speaker: 'kael',
    story:
      'Muchas veces necesitas comprobar dos cosas a la vez: por ejemplo, "tiene boleto **Y** es mayor de edad". Para eso existen `&&` y `||`.',
    theory: {
      summary:
        '`&&` significa **"Y"** (ambas condiciones deben ser verdaderas). `||` significa **"O"** (basta con que una sola sea verdadera).',
      exampleTitle: 'Ejemplo: comprobar dos requisitos',
      exampleCode: `const tieneEntrada = true;\nconst esMayor = true;\nconst puedePasar = tieneEntrada && esMayor; // true`,
      keyTakeaways: [
        '`true && true` es `true`; si una falla, el resultado es `false`.',
        '`true || false` es `true` porque al menos una se cumple.',
      ],
    },
    objectives: [
      'En `puedeJugar`, comprueba que `tieneInternet && bateriaAlta` sean ambos verdaderos.',
    ],
    hints: [
      'Cambia `const puedeJugar = false;` por `const puedeJugar = tieneInternet && bateriaAlta;`.',
    ],
    starterCode: `// Usa && para comprobar que ambos requisitos se cumplen\nconst tieneInternet = true;\nconst bateriaAlta = true;\n\nconst puedeJugar = false;\nconsole.log("¿Puede jugar?", puedeJugar);`,
    solutionCode: `const tieneInternet = true;\nconst bateriaAlta = true;\nconst puedeJugar = tieneInternet && bateriaAlta;\nconsole.log("¿Puede jugar?", puedeJugar);`,
    tests: [
      {
        id: 't1',
        name: 'puedeJugar usa && y resulta true',
        assertion: `if (puedeJugar !== true || !__code__.includes('&&')) throw new Error('Usa && para unir ambas variables: const puedeJugar = tieneInternet && bateriaAlta;'); return true;`,
      },
    ],
  },
  {
    id: 'w4-4',
    worldId: 4,
    order: 4,
    title: 'Listas y agregar elementos (.push)',
    kind: 'lesson',
    language: 'javascript',
    x: 48,
    y: 40,
    connectsTo: ['w4-5'],
    xpReward: 90,
    coinReward: 50,
    speaker: 'kael',
    story:
      'En JavaScript, una lista de elementos se llama **arreglo** y se escribe entre corchetes `[ ]`. Podemos agregar cosas nuevas al final con `.push(...)`.',
    theory: {
      summary:
        'Si tienes una lista como `const compras = ["Pan", "Leche"]`, escribir `compras.push("Fruta")` agrega `"Fruta"` al final. `.length` te dice cuántos elementos tiene.',
      exampleTitle: 'Ejemplo: agregar un elemento a una lista',
      exampleCode: `const colores = ["Azul", "Verde"];\ncolores.push("Amarillo");\nconsole.log(colores.length); // 3`,
      keyTakeaways: [
        '`.push(elemento)` agrega un dato al final de la lista.',
        '`.length` devuelve el total de elementos.',
      ],
    },
    objectives: [
      'Usa `tareas.push(...)` para agregar `"Practicar JS"` a la lista `tareas`.',
    ],
    hints: [
      'Agrega esta línea: `tareas.push("Practicar JS");`',
    ],
    starterCode: `// Agrega "Practicar JS" a la lista tareas usando .push()\nconst tareas = ["Leer", "Descansar"];\n\n// Escribe tu .push() aquí:\n\nconsole.log("Total de tareas:", tareas.length);`,
    solutionCode: `const tareas = ["Leer", "Descansar"];\ntareas.push("Practicar JS");\nconsole.log("Total de tareas:", tareas.length);`,
    tests: [
      {
        id: 't1',
        name: 'tareas contiene "Practicar JS" y ahora tiene 3 elementos',
        assertion: `if (tareas.length !== 3 || !tareas.includes('Practicar JS')) throw new Error('Usa tareas.push("Practicar JS"); para agregar el tercer elemento.'); return true;`,
      },
    ],
  },
  {
    id: 'w4-5',
    worldId: 4,
    order: 5,
    title: 'Fichas de datos (Objetos { })',
    kind: 'lesson',
    language: 'javascript',
    x: 60,
    y: 66,
    connectsTo: ['w4-6'],
    xpReward: 95,
    coinReward: 55,
    speaker: 'kael',
    story:
      'Si quieres guardar varios datos de una misma persona o personaje (su nombre, nivel y puntos) juntos en una sola ficha, en JavaScript usas un **objeto** entre llaves `{ }`.',
    theory: {
      summary:
        'Un **objeto** guarda parejas `propiedad: valor` (como una tarjeta de contacto). Para leer o cambiar una propiedad usas un punto: `jugador.nivel`.',
      exampleTitle: 'Ejemplo: crear y leer un objeto',
      exampleCode: `const mascota = {\n  nombre: "Bitling",\n  nivel: 2\n};\nconsole.log(mascota.nombre); // "Bitling"`,
      keyTakeaways: [
        'Cada propiedad dentro de `{ }` se separa con una coma `,`.',
        'Puedes cambiar una propiedad con `objeto.propiedad = nuevoValor;`.',
      ],
    },
    objectives: [
      'Cambia `perfil.nivel` para que valga `2` (sube de nivel al personaje).',
      'Guarda en `nombreJugador` el valor de `perfil.nombre`.',
    ],
    hints: [
      'Escribe `perfil.nivel = 2;` y `const nombreJugador = perfil.nombre;`.',
    ],
    starterCode: `// Actualiza el nivel del objeto perfil y lee su nombre\nconst perfil = {\n  nombre: "Nova",\n  nivel: 1\n};\n\n// Sube perfil.nivel a 2 aquí:\n\nconst nombreJugador = "";\nconsole.log(nombreJugador, "Nivel:", perfil.nivel);`,
    solutionCode: `const perfil = { nombre: "Nova", nivel: 1 };\nperfil.nivel = 2;\nconst nombreJugador = perfil.nombre;\nconsole.log(nombreJugador, "Nivel:", perfil.nivel);`,
    tests: [
      {
        id: 't1',
        name: 'perfil.nivel vale 2',
        assertion: `if (perfil.nivel !== 2) throw new Error('Cambia el nivel usando: perfil.nivel = 2;'); return true;`,
      },
      {
        id: 't2',
        name: 'nombreJugador guarda "Nova"',
        assertion: `if (nombreJugador !== 'Nova') throw new Error('Guarda el nombre del objeto: const nombreJugador = perfil.nombre;'); return true;`,
      },
    ],
  },
  {
    id: 'w4-6',
    worldId: 4,
    order: 6,
    title: 'Recorrer listas con for...of',
    kind: 'lesson',
    language: 'javascript',
    x: 72,
    y: 38,
    connectsTo: ['w4-7'],
    xpReward: 100,
    coinReward: 60,
    speaker: 'nova',
    story:
      'Cuando tienes una lista de números, `for (const n of lista)` te permite recorrerlos uno por uno de forma súper clara.',
    theory: {
      summary:
        '`for (const valor of lista)` pasa por cada elemento de la lista automáticamente, sin preocuparte por índices.',
      exampleTitle: 'Ejemplo: sumar todos los números de una lista',
      exampleCode: `const notas = [10, 20, 30];\nlet total = 0;\nfor (const n of notas) {\n  total = total + n;\n}`,
      keyTakeaways: [
        'Empieza tu acumulador `let total = 0;` antes del bucle.',
      ],
    },
    objectives: [
      'Completa el bucle `for (const p of precios)` para sumar todos los valores en `total` (debe dar `60`).',
    ],
    hints: [
      'Dentro del bucle escribe `total = total + p;`.',
    ],
    starterCode: `// Suma todos los precios de la lista en total\nconst precios = [15, 25, 20];\nlet total = 0;\n\nfor (const p of precios) {\n  // Suma p dentro de total\n}\n\nconsole.log("Total:", total);`,
    solutionCode: `const precios = [15, 25, 20];\nlet total = 0;\nfor (const p of precios) {\n  total = total + p;\n}\nconsole.log("Total:", total);`,
    tests: [
      {
        id: 't1',
        name: 'total equivale a 60',
        assertion: `if (total !== 60) throw new Error('total vale ' + total + ', pero debería valer 60. Escribe total = total + p; dentro del bucle.'); return true;`,
      },
    ],
  },
  {
    id: 'w4-7',
    worldId: 4,
    order: 7,
    title: 'Funciones flecha (=>)',
    kind: 'lesson',
    language: 'javascript',
    x: 82,
    y: 66,
    connectsTo: ['w4-8'],
    xpReward: 110,
    coinReward: 65,
    speaker: 'nova',
    story:
      'En JavaScript moderno hay una forma corta y elegante de escribir funciones usando una flecha `=>`.',
    theory: {
      summary:
        'En lugar de escribir `function doble(n) { return n * 2; }`, puedes escribir simplemente `const doble = (n) => n * 2;`. ¡Hace exactamente lo mismo en una línea!',
      exampleTitle: 'Ejemplo: función flecha corta',
      exampleCode: `const triple = (n) => n * 3;\nconsole.log(triple(4)); // 12`,
      keyTakeaways: [
        'Si es una sola operación, ni siquiera necesitas escribir llaves `{}` ni `return`.',
      ],
    },
    objectives: [
      'Completa la función flecha `doble` para que devuelva `n * 2`.',
    ],
    hints: [
      'Escribe: `const doble = (n) => n * 2;`',
    ],
    starterCode: `// Completa esta función flecha para devolver el doble de n\nconst doble = (n) => 0;\n\nconsole.log("Doble de 7:", doble(7));`,
    solutionCode: `const doble = (n) => n * 2;\nconsole.log("Doble de 7:", doble(7));`,
    tests: [
      {
        id: 't1',
        name: 'doble(7) devuelve 14 y doble(10) devuelve 20',
        assertion: `if (doble(7) !== 14 || doble(10) !== 20) throw new Error('Reemplaza 0 por n * 2: const doble = (n) => n * 2;'); return true;`,
      },
    ],
  },
  {
    id: 'w4-8',
    worldId: 4,
    order: 8,
    title: 'Proyecto Final: Filtrar listas (.filter)',
    kind: 'boss',
    language: 'javascript',
    x: 90,
    y: 44,
    xpReward: 180,
    coinReward: 130,
    gemReward: 5,
    speaker: 'nova',
    story:
      '¡Proyecto final de JavaScript! Combina listas y funciones flecha usando `.filter(...)` para quedarte solo con los números grandes de una lista.',
    theory: {
      summary:
        '`.filter(...)` funciona como un colador de cocina: revisa cada número de la lista y deja pasar solo los que cumplen tu condición.',
      exampleTitle: 'Ejemplo: quedarse solo con números mayores a 5',
      exampleCode: `const numeros = [2, 8, 4, 10];\nconst grandes = numeros.filter(n => n > 5);\n// Resultado: [8, 10]`,
      keyTakeaways: [
        '`n => n >= 10` significa: "deja pasar cada número que sea mayor o igual a 10".',
        '`.filter()` siempre devuelve una lista nueva.',
      ],
    },
    objectives: [
      'Completa `mayores` usando `numeros.filter(...)` para quedarte solo con los números `>= 10`.',
    ],
    hints: [
      'Escribe: `const mayores = numeros.filter(n => n >= 10);`',
    ],
    starterCode: `// Proyecto Final: filtra la lista para quedarte solo con los números >= 10\nconst numeros = [4, 12, 8, 25, 10];\nconst mayores = [];\n\nconsole.log("Mayores o iguales a 10:", mayores);`,
    solutionCode: `const numeros = [4, 12, 8, 25, 10];\nconst mayores = numeros.filter(n => n >= 10);\nconsole.log("Mayores o iguales a 10:", mayores);`,
    tests: [
      {
        id: 't1',
        name: 'mayores contiene exactamente [12, 25, 10]',
        assertion: `if (JSON.stringify(mayores) !== JSON.stringify([12, 25, 10])) throw new Error('Esperábamos [12, 25, 10]. Prueba escribir: const mayores = numeros.filter(n => n >= 10);'); return true;`,
      },
    ],
  },
];
