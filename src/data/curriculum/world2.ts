import { LevelNode } from '../../types/game';

export const WORLD2_LEVELS: LevelNode[] = [
  {
    id: 'w2-1',
    worldId: 2,
    order: 1,
    title: 'Tu primer mensaje con print()',
    kind: 'lesson',
    language: 'python',
    x: 10,
    y: 72,
    connectsTo: ['w2-2'],
    xpReward: 55,
    coinReward: 30,
    speaker: 'kael',
    story:
      '¡Bienvenido a Python! Es uno de los lenguajes más claros y fáciles de leer. Empezaremos por lo más sencillo: mostrar un mensaje en pantalla.',
    theory: {
      summary:
        'En Python, la orden `print(...)` sirve para mostrar un texto en la consola. Solo escribe las palabras que quieres mostrar dentro de comillas `"..."`.',
      exampleTitle: 'Ejemplo: mostrar un mensaje en Python',
      exampleCode: `print("Hola, estoy aprendiendo Python")`,
      keyTakeaways: [
        'En Python no hace falta escribir punto y coma `;` al final.',
        'Las palabras siempre van entre comillas `"..."`.',
      ],
    },
    objectives: [
      'Usa `print(...)` para mostrar un saludo que incluya la palabra `"Hola"`.',
    ],
    hints: [
      'Escribe tu texto dentro de las comillas, por ejemplo: `print("Hola, Python!")`',
    ],
    starterCode: `# Escribe un saludo dentro de las comillas y pulsa Ejecutar\nprint("")`,
    solutionCode: `print("Hola, Python!")`,
    tests: [
      {
        id: 't1',
        name: 'Mostraste un mensaje con la palabra "Hola"',
        assertion: `assert "hola" in __stdout__.lower(), "Todavía no aparece 'Hola' en la consola. Prueba escribir: print('Hola, Python!')"`,
      },
    ],
  },
  {
    id: 'w2-2',
    worldId: 2,
    order: 2,
    title: 'Variables simples en Python',
    kind: 'lesson',
    language: 'python',
    x: 20,
    y: 52,
    connectsTo: ['w2-3'],
    xpReward: 60,
    coinReward: 35,
    speaker: 'kael',
    story:
      'En Python crear variables (cajas con etiqueta) es súper limpio: solo escribes el nombre de la caja, el signo `=` y el valor.',
    theory: {
      summary:
        'Una **variable** guarda un dato con un nombre fácil de recordar. Los textos van entre comillas (`"Luna"`) y los números van sin comillas (`50`).',
      exampleTitle: 'Ejemplo: crear variables en Python',
      exampleCode: `ciudad = "Madrid"\nanio = 2026\nprint(ciudad, anio)`,
      keyTakeaways: [
        'En Python no se escribe `let` antes de la variable.',
        'Puedes mostrar una variable pasándola a `print(nombre)`.',
      ],
    },
    objectives: [
      'Guarda cualquier nombre entre comillas en la variable `nombre`.',
      'Guarda el número `50` en la variable `puntos`.',
    ],
    hints: [
      'Cambia las dos líneas así:\nnombre = "Ana"\npuntos = 50',
    ],
    starterCode: `# Guarda tu nombre (texto) y el número 50 en estas variables\nnombre = ""\npuntos = 0\n\nprint(nombre, puntos)`,
    solutionCode: `nombre = "Ana"\npuntos = 50\nprint(nombre, puntos)`,
    tests: [
      {
        id: 't1',
        name: 'nombre contiene un texto válido',
        assertion: `assert isinstance(nombre, str) and len(nombre.strip()) >= 2, "Escribe un nombre dentro de las comillas, por ejemplo: nombre = 'Ana'"`,
      },
      {
        id: 't2',
        name: 'puntos vale 50',
        assertion: `assert puntos == 50, "Cambia el 0 por el número 50 (sin comillas): puntos = 50"`,
      },
    ],
  },
  {
    id: 'w2-3',
    worldId: 2,
    order: 3,
    title: 'Tipos de datos (Texto, número y booleano)',
    kind: 'lesson',
    language: 'python',
    x: 30,
    y: 34,
    connectsTo: ['w2-4'],
    xpReward: 65,
    coinReward: 40,
    speaker: 'kael',
    story:
      'En Python los interruptores (booleanos) se escriben con la primera letra en mayúscula: `True` (sí / encendido) y `False` (no / apagado).',
    theory: {
      summary:
        'Los tipos de datos más usados en Python son: **texto** (`"Bitling"`), **entero** (`10`), **decimal** (`9.5`) y **booleano** (`True` o `False`, siempre con mayúscula inicial).',
      exampleTitle: 'Ejemplo: tipos básicos en Python',
      exampleCode: `producto = "Café"   # texto\nprecio = 3.5        # decimal\ndisponible = True   # booleano`,
      keyTakeaways: [
        'Recuerda: en Python es `True` y `False` (con T y F mayúsculas).',
        'Los números decimales usan punto `.` en vez de coma (por ejemplo `9.5`).',
      ],
    },
    objectives: [
      'Guarda el decimal `9.5` en la variable `calificacion`.',
      'Cambia `activo` de `False` a `True`.',
    ],
    hints: [
      'Escribe `calificacion = 9.5` y `activo = True`.',
    ],
    starterCode: `# Usa un número decimal (9.5) y un booleano (True)\ncalificacion = 0\nactivo = False\n\nprint(calificacion, activo)`,
    solutionCode: `calificacion = 9.5\nactivo = True\nprint(calificacion, activo)`,
    tests: [
      {
        id: 't1',
        name: 'calificacion vale 9.5',
        assertion: `assert calificacion == 9.5, "Cambia calificacion para que valga 9.5 (con punto)."`,
      },
      {
        id: 't2',
        name: 'activo es True',
        assertion: `assert activo is True, "Cambia False por True (con T mayúscula)."`,
      },
    ],
  },
  {
    id: 'w2-4',
    worldId: 2,
    order: 4,
    title: 'Cálculos simples en Python',
    kind: 'lesson',
    language: 'python',
    x: 40,
    y: 62,
    connectsTo: ['w2-5'],
    xpReward: 70,
    coinReward: 40,
    speaker: 'kael',
    story:
      'Puedes usar Python como una calculadora súper cómoda para sumar, restar, multiplicar (`*`) y dividir (`/`) usando tus variables.',
    theory: {
      summary:
        'Solo combina tus variables con `+`, `-`, `*` o `/` y guarda el resultado en otra variable. Por ejemplo, el promedio de dos notas se calcula sumándolas entre paréntesis y dividiendo entre 2.',
      exampleTitle: 'Ejemplo: calcular el promedio de dos notas',
      exampleCode: `a = 8\nb = 10\npromedio = (a + b) / 2\nprint(promedio)  # 9.0`,
      keyTakeaways: [
        'Los paréntesis `(a + b)` se calculan primero, igual que en matemáticas.',
      ],
    },
    objectives: [
      'Guarda en `total` la suma de `manzanas + naranjas`.',
      'Guarda en `mitad` el resultado de `total / 2`.',
    ],
    hints: [
      'Escribe `total = manzanas + naranjas` y `mitad = total / 2`.',
    ],
    starterCode: `# Calcula la suma total y luego divídela entre 2\nmanzanas = 12\nnaranjas = 8\n\ntotal = 0\nmitad = 0\n\nprint("Total:", total, "Mitad:", mitad)`,
    solutionCode: `manzanas = 12\nnaranjas = 8\ntotal = manzanas + naranjas\nmitad = total / 2\nprint("Total:", total, "Mitad:", mitad)`,
    tests: [
      {
        id: 't1',
        name: 'total equivale a 20',
        assertion: `assert total == 20, "Escribe total = manzanas + naranjas para obtener 20."`,
      },
      {
        id: 't2',
        name: 'mitad equivale a 10',
        assertion: `assert mitad == 10, "Escribe mitad = total / 2 para obtener 10."`,
      },
    ],
  },
  {
    id: 'w2-5',
    worldId: 2,
    order: 5,
    title: 'Combinar texto y variables (f-strings)',
    kind: 'lesson',
    language: 'python',
    x: 50,
    y: 34,
    connectsTo: ['w2-6'],
    xpReward: 80,
    coinReward: 45,
    speaker: 'kael',
    story:
      'Ahora que dominas variables y cálculos, vamos a meter tus variables dentro de una frase bonita usando una **f-string**.',
    theory: {
      summary:
        'Una **f-string** es un texto con la letra `f` pegada antes de las comillas: `f"Hola, {nombre}"`. Python reemplaza lo que está entre llaves `{}` por el valor de la variable.',
      exampleTitle: 'Ejemplo: armar una frase con f-string',
      exampleCode: `hero = "Bitling"\nnivel = 2\nfrase = f"{hero} está en nivel {nivel}"\nprint(frase)`,
      keyTakeaways: [
        'No olvides escribir la letra `f` justo antes de la primera comilla.',
        'Pon cada variable entre llaves `{nombre}`.',
      ],
    },
    objectives: [
      'Usa una f-string para guardar en `saludo` exactamente `"Hola Ana, tienes 10 puntos"` usando las variables `nombre` y `puntos`.',
    ],
    hints: [
      'Escribe: `saludo = f"Hola {nombre}, tienes {puntos} puntos"`',
    ],
    starterCode: `# Usa una f-string con las variables nombre y puntos\nnombre = "Ana"\npuntos = 10\nsaludo = ""\n\nprint(saludo)`,
    solutionCode: `nombre = "Ana"\npuntos = 10\nsaludo = f"Hola {nombre}, tienes {puntos} puntos"\nprint(saludo)`,
    tests: [
      {
        id: 't1',
        name: 'saludo dice "Hola Ana, tienes 10 puntos"',
        assertion: `assert saludo == "Hola Ana, tienes 10 puntos", f"Obtuvimos '{saludo}'. Debe decir exactamente 'Hola Ana, tienes 10 puntos'."`,
      },
      {
        id: 't2',
        name: 'Usa {nombre} y {puntos} en una f-string',
        hidden: true,
        assertion: `assert "{nombre}" in __code__ and "{puntos}" in __code__, "Usa f\\"Hola {nombre}, tienes {puntos} puntos\\"."`,
      },
    ],
  },
  {
    id: 'w2-6',
    worldId: 2,
    order: 6,
    title: 'Decisiones en Python (if / else)',
    kind: 'lesson',
    language: 'python',
    x: 60,
    y: 66,
    connectsTo: ['w2-7'],
    xpReward: 85,
    coinReward: 50,
    speaker: 'kael',
    story:
      'En Python las decisiones (`if` y `else`) usan dos puntos `:` y 4 espacios al inicio de cada línea de adentro (a eso se le llama **indentación**).',
    theory: {
      summary:
        'Un **condicional** revisa si una condición es verdadera. Si se cumple entra al bloque `if:`; si no se cumple entra al bloque `else:`.',
      exampleTitle: 'Ejemplo: revisar la temperatura',
      exampleCode: `clima = 30\nif clima >= 25:\n    ropa = "Camiseta"\nelse:\n    ropa = "Abrigo"`,
      keyTakeaways: [
        'Termina `if` y `else` con dos puntos `:`.',
        'Deja 4 espacios al inicio de la línea que va adentro.',
      ],
    },
    objectives: [
      'Si `nota >= 6`, guarda `"Aprobado"` en la variable `estado`.',
      'En el `else`, guarda `"Repasar"` en `estado`.',
    ],
    hints: [
      'Debajo de `if nota >= 6:` escribe `    estado = "Aprobado"` y debajo de `else:` escribe `    estado = "Repasar"`.',
    ],
    starterCode: `# Completa la decisión según la nota\nnota = 8\nestado = ""\n\nif nota >= 6:\n    estado = ""\nelse:\n    estado = ""\n\nprint(estado)`,
    solutionCode: `nota = 8\nestado = ""\nif nota >= 6:\n    estado = "Aprobado"\nelse:\n    estado = "Repasar"\nprint(estado)`,
    tests: [
      {
        id: 't1',
        name: 'estado es "Aprobado" cuando nota es 8',
        assertion: `assert estado == "Aprobado", "Cuando nota es 8 (>= 6), estado debe ser 'Aprobado'."`,
      },
      {
        id: 't2',
        name: 'El bloque else asigna "Repasar"',
        hidden: true,
        assertion: `assert "Repasar" in __code__, "No olvides poner estado = 'Repasar' dentro del bloque else."`,
      },
    ],
  },
  {
    id: 'w2-7',
    worldId: 2,
    order: 7,
    title: 'Listas del súper (.append y len)',
    kind: 'lesson',
    language: 'python',
    x: 70,
    y: 38,
    connectsTo: ['w2-8'],
    xpReward: 90,
    coinReward: 55,
    speaker: 'nova',
    story:
      'Cuando quieres guardar varios datos juntos —como tu lista del súper— en Python usas una **lista** entre corchetes `[ ]`.',
    theory: {
      summary:
        'Para agregar un elemento nuevo al final de una lista usamos `.append(dato)`. Para saber cuántos elementos tiene la lista usamos `len(lista)`.',
      exampleTitle: 'Ejemplo: agregar a una lista y contar',
      exampleCode: `frutas = ["Manzana", "Pera"]\nfrutas.append("Uva")\ncantidad = len(frutas)  # 3`,
      keyTakeaways: [
        '`.append(...)` añade un elemento al final.',
        '`len(...)` cuenta cuántos elementos hay en total.',
      ],
    },
    objectives: [
      'Agrega `"Leche"` a la lista `compras` usando `compras.append("Leche")`.',
      'Guarda en `cantidad` el número de elementos usando `len(compras)`.',
    ],
    hints: [
      'Agrega `compras.append("Leche")` y cambia `cantidad = 0` por `cantidad = len(compras)`.',
    ],
    starterCode: `# Agrega "Leche" a la lista y cuenta cuántos productos hay\ncompras = ["Pan", "Huevos"]\n\n# Agrega "Leche" aquí:\n\ncantidad = 0\nprint(compras, "Total:", cantidad)`,
    solutionCode: `compras = ["Pan", "Huevos"]\ncompras.append("Leche")\ncantidad = len(compras)\nprint(compras, "Total:", cantidad)`,
    tests: [
      {
        id: 't1',
        name: 'compras incluye "Leche" y tiene 3 elementos',
        assertion: `assert "Leche" in compras and len(compras) == 3, "Usa compras.append('Leche') para añadir el tercer elemento."`,
      },
      {
        id: 't2',
        name: 'cantidad vale 3',
        assertion: `assert cantidad == 3, "Asigna cantidad = len(compras) para guardar el total (3)."`,
      },
    ],
  },
  {
    id: 'w2-8',
    worldId: 2,
    order: 8,
    title: 'Recorrer listas (Bucle for)',
    kind: 'lesson',
    language: 'python',
    x: 78,
    y: 66,
    connectsTo: ['w2-9'],
    xpReward: 100,
    coinReward: 60,
    speaker: 'kael',
    story:
      'Ahora que ya sabes crear listas, vamos a recorrer cada número de una lista automáticamente con un bucle `for` para sumarlos todos.',
    theory: {
      summary:
        '`for p in puntos:` toma cada elemento de la lista uno por uno. En cada vuelta podemos sumarlo dentro de una variable `total`.',
      exampleTitle: 'Ejemplo: sumar los precios de una lista',
      exampleCode: `precios = [5, 10, 15]\ntotal = 0\nfor precio in precios:\n    total = total + precio\nprint(total)  # 30`,
      keyTakeaways: [
        'Empieza con `total = 0` antes del bucle.',
        'Recuerda los dos puntos `:` al final del `for` y los 4 espacios adentro.',
      ],
    },
    objectives: [
      'Completa el bucle `for` para sumar todos los números de `puntos = [10, 20, 30]` dentro de `total` (debe dar `60`).',
    ],
    hints: [
      'Reemplaza `pass` por `total = total + p`.',
    ],
    starterCode: `# Suma todos los números de la lista puntos dentro de total\npuntos = [10, 20, 30]\ntotal = 0\n\nfor p in puntos:\n    pass  # Reemplaza esta línea con: total = total + p\n\nprint("Total:", total)`,
    solutionCode: `puntos = [10, 20, 30]\ntotal = 0\nfor p in puntos:\n    total = total + p\nprint("Total:", total)`,
    tests: [
      {
        id: 't1',
        name: 'total equivale a 60',
        assertion: `assert total == 60, f"total vale {total}, pero debería valer 60. Escribe: total = total + p"`,
      },
    ],
  },
  {
    id: 'w2-9',
    worldId: 2,
    order: 9,
    title: 'Repetir mientras se cumpla (Bucle while)',
    kind: 'lesson',
    language: 'python',
    x: 86,
    y: 40,
    connectsTo: ['w2-10'],
    xpReward: 110,
    coinReward: 65,
    speaker: 'nova',
    story:
      'Además de `for`, existe el bucle `while` ("mientras..."). Sirve para repetir una acción mientras una condición siga siendo verdadera, como contar pasos hasta llegar a 5.',
    theory: {
      summary:
        '`while pasos < 5:` repite las líneas de adentro mientras `pasos` sea menor que 5. ¡Muy importante!: recuerda aumentar `pasos = pasos + 1` en cada vuelta para que el bucle termine.',
      exampleTitle: 'Ejemplo: contar hasta 3 con while',
      exampleCode: `contador = 0\nwhile contador < 3:\n    contador = contador + 1\nprint(contador)  # 3`,
      keyTakeaways: [
        '`while` se lee literalmente como "mientras se cumpla esto, repite".',
        'Aumenta tu contador dentro del bucle para evitar que se repita para siempre.',
      ],
    },
    objectives: [
      'Completa el bucle `while pasos < 5:` para que sume `1` a `pasos` en cada vuelta hasta que `pasos` llegue a `5`.',
    ],
    hints: [
      'Dentro del `while` escribe `    pasos = pasos + 1`.',
    ],
    starterCode: `# Aumenta pasos de 1 en 1 hasta llegar a 5\npasos = 0\n\nwhile pasos < 5:\n    break  # Reemplaza esta línea con: pasos = pasos + 1\n\nprint("Pasos dados:", pasos)`,
    solutionCode: `pasos = 0\nwhile pasos < 5:\n    pasos = pasos + 1\nprint("Pasos dados:", pasos)`,
    tests: [
      {
        id: 't1',
        name: 'pasos llega exactamente a 5',
        assertion: `assert pasos == 5, "Cambia el 0 por 1 dentro del while: pasos = pasos + 1"`,
      },
    ],
  },
  {
    id: 'w2-10',
    worldId: 2,
    order: 10,
    title: 'Proyecto Final: Tu primera función (def y return)',
    kind: 'boss',
    language: 'python',
    x: 92,
    y: 62,
    xpReward: 200,
    coinReward: 150,
    gemReward: 6,
    badgeId: 'badge_world_2',
    speaker: 'kael',
    story:
      '¡Proyecto final de Python! Ahora que ya dominas `print()`, variables, tipos, cálculos, f-strings, `if/else`, listas y bucles `for`/`while`, crea tu primera **función** con `def` y `return`.',
    theory: {
      summary:
        'En Python creamos una función (receta reutilizable) con la palabra `def`. Adentro usamos `return` para entregar el resultado listo cada vez que la llamamos.',
      exampleTitle: 'Ejemplo: función que arma un saludo',
      exampleCode: `def dar_bienvenida(persona):\n    return f"Bienvenido, {persona}"\n\nprint(dar_bienvenida("Sofía"))`,
      keyTakeaways: [
        '`def` significa "definir función".',
        'Todo lo que pertenece a la función lleva 4 espacios al inicio.',
      ],
    },
    objectives: [
      'Completa la función `saludar(nombre)` para que devuelva `"Hola, <nombre>!"` usando una f-string.',
    ],
    hints: [
      'Reemplaza `return ""` por `return f"Hola, {nombre}!"` (con la coma, el espacio y el signo `!`).',
    ],
    starterCode: `# Proyecto Final de Python: completa tu primera función\ndef saludar(nombre):\n    # Devuelve "Hola, <nombre>!"\n    return ""\n\nprint(saludar("Ana"))\nprint(saludar("Mateo"))`,
    solutionCode: `def saludar(nombre):\n    return f"Hola, {nombre}!"\n\nprint(saludar("Ana"))\nprint(saludar("Mateo"))`,
    tests: [
      {
        id: 't1',
        name: 'saludar("Ana") devuelve "Hola, Ana!"',
        assertion: `assert saludar("Ana") == "Hola, Ana!", "Debe devolver exactamente 'Hola, Ana!'."`,
      },
      {
        id: 't2',
        name: 'Funciona con cualquier otro nombre',
        hidden: true,
        assertion: `assert saludar("Mateo") == "Hola, Mateo!", "Usa f\\"Hola, {nombre}!\\" para que funcione con cualquier persona."`,
      },
    ],
  },
];
