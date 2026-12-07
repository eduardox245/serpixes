import { LevelNode } from '../../types/game';

export const WORLD5_LEVELS: LevelNode[] = [
  {
    id: 'w5-1',
    worldId: 5,
    order: 1,
    title: 'Tu primer molde (class)',
    kind: 'lesson',
    language: 'python',
    x: 16,
    y: 68,
    connectsTo: ['w5-2'],
    xpReward: 80,
    coinReward: 45,
    speaker: 'kael',
    story:
      'Imagina que haces galletas: la **clase** es el molde y cada galleta que creas con ese molde es un **objeto**. Así funciona la Programación Orientada a Objetos.',
    theory: {
      summary:
        'En Python creamos un molde con `class Nombre:` (siempre con la primera letra mayúscula). Luego creamos un objeto llamando a `Nombre()`.',
      exampleTitle: 'Ejemplo: crear una clase simple y un objeto',
      exampleCode: `class Mascota:\n    especie = "Zorro"\n\nmi_pet = Mascota()\nprint(mi_pet.especie)  # "Zorro"`,
      keyTakeaways: [
        'Las clases agrupan datos relacionados en un molde reutilizable.',
        'Crea un objeto escribiendo `mi_hero = Heroe()`.',
      ],
    },
    objectives: [
      'Crea un objeto llamado `mi_robot` usando el molde `Robot()`.',
    ],
    hints: [
      'Escribe `mi_robot = Robot()` debajo de la clase.',
    ],
    starterCode: `# Crea un objeto llamado mi_robot usando la clase Robot\nclass Robot:\n    energia = 100\n\nmi_robot = None\nprint(mi_robot)`,
    solutionCode: `class Robot:\n    energia = 100\n\nmi_robot = Robot()\nprint(mi_robot.energia)`,
    tests: [
      {
        id: 't1',
        name: 'mi_robot es un objeto creado desde Robot',
        assertion: `assert isinstance(mi_robot, Robot), "Crea el objeto escribiendo: mi_robot = Robot()"`,
      },
    ],
  },
  {
    id: 'w5-2',
    worldId: 5,
    order: 2,
    title: 'Personalizar cada objeto (__init__)',
    kind: 'lesson',
    language: 'python',
    x: 34,
    y: 42,
    connectsTo: ['w5-3'],
    xpReward: 95,
    coinReward: 55,
    speaker: 'kael',
    story:
      'Para que cada personaje tenga su propio nombre y nivel al nacer, usamos una función especial llamada `__init__`.',
    theory: {
      summary:
        '`__init__(self, nombre)` se ejecuta automáticamente al crear el objeto. `self.nombre = nombre` guarda ese dato dentro de ese objeto en particular.',
      exampleTitle: 'Ejemplo: clase con __init__',
      exampleCode: `class Jugador:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nj1 = Jugador("Ana")\nprint(j1.nombre)  # "Ana"`,
      keyTakeaways: [
        '`self` significa "este objeto mismo".',
        'Puedes crear tantos objetos distintos como quieras con el mismo molde.',
      ],
    },
    objectives: [
      'Completa `__init__` en `Mascota` para guardar `self.nombre = nombre` y `self.nivel = nivel`.',
    ],
    hints: [
      'Dentro de `__init__` escribe:\n        self.nombre = nombre\n        self.nivel = nivel',
    ],
    starterCode: `# Guarda nombre y nivel dentro de self\nclass Mascota:\n    def __init__(self, nombre, nivel):\n        self.nombre = ""\n        self.nivel = 0\n\npet = Mascota("Bitling", 3)\nprint(pet.nombre, pet.nivel)`,
    solutionCode: `class Mascota:\n    def __init__(self, nombre, nivel):\n        self.nombre = nombre\n        self.nivel = nivel\n\npet = Mascota("Bitling", 3)\nprint(pet.nombre, pet.nivel)`,
    tests: [
      {
        id: 't1',
        name: 'Mascota("Bitling", 3) guarda nombre y nivel',
        assertion: `m = Mascota("Bitling", 3)\nassert m.nombre == "Bitling" and m.nivel == 3, "Guarda self.nombre = nombre y self.nivel = nivel dentro de __init__."`,
      },
    ],
  },
  {
    id: 'w5-3',
    worldId: 5,
    order: 3,
    title: 'Dar acciones a un objeto (Métodos)',
    kind: 'lesson',
    language: 'python',
    x: 52,
    y: 66,
    connectsTo: ['w5-4'],
    xpReward: 105,
    coinReward: 60,
    speaker: 'nova',
    story:
      'Además de guardar datos, un objeto puede realizar acciones (como saludar o subir de nivel). Una función dentro de una clase se llama **método**.',
    theory: {
      summary:
        'Un método siempre recibe `self` como primer parámetro para poder leer o cambiar los datos del propio objeto (`self.nivel = self.nivel + 1`).',
      exampleTitle: 'Ejemplo: método que aumenta puntos',
      exampleCode: `class Jugador:\n    def __init__(self, puntos):\n        self.puntos = puntos\n\n    def ganar(self):\n        self.puntos = self.puntos + 10`,
      keyTakeaways: [
        'Llamas un método usando un punto: `heroe.subir_nivel()`.',
      ],
    },
    objectives: [
      'Completa el método `subir_nivel(self)` para que aumente `self.nivel` en `1`.',
    ],
    hints: [
      'Dentro de `subir_nivel(self)` escribe `self.nivel = self.nivel + 1`.',
    ],
    starterCode: `# Haz que subir_nivel aumente self.nivel en 1\nclass Heroe:\n    def __init__(self, nombre, nivel):\n        self.nombre = nombre\n        self.nivel = nivel\n\n    def subir_nivel(self):\n        pass  # Reemplaza pass por: self.nivel = self.nivel + 1\n\nh = Heroe("Nova", 1)\nh.subir_nivel()\nprint(h.nombre, "Nivel:", h.nivel)`,
    solutionCode: `class Heroe:\n    def __init__(self, nombre, nivel):\n        self.nombre = nombre\n        self.nivel = nivel\n\n    def subir_nivel(self):\n        self.nivel = self.nivel + 1\n\nh = Heroe("Nova", 1)\nh.subir_nivel()\nprint(h.nombre, "Nivel:", h.nivel)`,
    tests: [
      {
        id: 't1',
        name: 'subir_nivel() aumenta el nivel de 1 a 2',
        assertion: `t = Heroe("Kael", 1)\nt.subir_nivel()\nassert t.nivel == 2, "Dentro de subir_nivel escribe: self.nivel = self.nivel + 1"`,
      },
    ],
  },
  {
    id: 'w5-4',
    worldId: 5,
    order: 4,
    title: 'Métodos que devuelven información',
    kind: 'lesson',
    language: 'python',
    x: 70,
    y: 40,
    connectsTo: ['w5-5'],
    xpReward: 115,
    coinReward: 65,
    speaker: 'kael',
    story:
      'Un método también puede usar `return` y una f-string para presentar al objeto con una frase clara.',
    theory: {
      summary:
        'Dentro de un método puedes usar `return f"{self.nombre} (Nivel {self.nivel})"` para devolver un texto ya formateado.',
      exampleTitle: 'Ejemplo: método presentarse',
      exampleCode: `class Persona:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\n    def saludar(self):\n        return f"Hola, soy {self.nombre}"`,
      keyTakeaways: [
        'Recuerda usar `self.nombre` (con `self.`) dentro de los métodos.',
      ],
    },
    objectives: [
      'Completa `presentar(self)` para que devuelva `f"Soy {self.nombre}"`.',
    ],
    hints: [
      'Reemplaza `return ""` por `return f"Soy {self.nombre}"`.',
    ],
    starterCode: `# Completa el método presentar para devolver "Soy <nombre>"\nclass Personaje:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\n    def presentar(self):\n        return ""\n\np = Personaje("Kael")\nprint(p.presentar())`,
    solutionCode: `class Personaje:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\n    def presentar(self):\n        return f"Soy {self.nombre}"\n\np = Personaje("Kael")\nprint(p.presentar())`,
    tests: [
      {
        id: 't1',
        name: 'presentar() devuelve "Soy Kael"',
        assertion: `assert Personaje("Kael").presentar() == "Soy Kael" and Personaje("Nova").presentar() == "Soy Nova", "Usa return f\\"Soy {self.nombre}\\""`,
      },
    ],
  },
  {
    id: 'w5-5',
    worldId: 5,
    order: 5,
    title: 'Proyecto Final: Reutilizar moldes (Herencia)',
    kind: 'boss',
    language: 'python',
    x: 88,
    y: 62,
    xpReward: 180,
    coinReward: 130,
    gemReward: 5,
    speaker: 'kael',
    story:
      '¡Proyecto final de POO! Si ya tienes una clase `Animal`, puedes crear una clase `Perro(Animal)` que **hereda** todo lo de `Animal` sin copiar código.',
    theory: {
      summary:
        'Poner el nombre de la clase padre entre paréntesis (`class Perro(Animal):`) hace que la clase hija herede automáticamente su `__init__` y sus métodos, y además pueda añadir los suyos propios.',
      exampleTitle: 'Ejemplo: herencia simple',
      exampleCode: `class Vehiculo:\n    def __init__(self, marca):\n        self.marca = marca\n\nclass Moto(Vehiculo):\n    def sonido(self):\n        return "Brum!"`,
      keyTakeaways: [
        'La herencia evita repetir código entre clases parecidas.',
      ],
    },
    objectives: [
      'Haz que `Mago` herede de `Personaje` escribiendo `class Mago(Personaje):`.',
      'Haz que el método `hechizo(self)` devuelva `"Rayo"`.',
    ],
    hints: [
      'Cambia `class Mago:` por `class Mago(Personaje):` y devuelve `"Rayo"` en `hechizo(self)`.',
    ],
    starterCode: `# Proyecto Final POO: haz que Mago herede de Personaje\nclass Personaje:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nclass Mago:\n    def hechizo(self):\n        return ""\n\nm = Mago("Lyra") if issubclass(Mago, Personaje) else None\nprint(m)`,
    solutionCode: `class Personaje:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nclass Mago(Personaje):\n    def hechizo(self):\n        return "Rayo"\n\nm = Mago("Lyra")\nprint(m.nombre, m.hechizo())`,
    tests: [
      {
        id: 't1',
        name: 'Mago hereda de Personaje y hechizo() devuelve "Rayo"',
        assertion: `assert issubclass(Mago, Personaje), "Escribe class Mago(Personaje): para heredar de Personaje."\nm = Mago("Lyra")\nassert m.nombre == "Lyra" and m.hechizo() == "Rayo", "Asegúrate de que hechizo(self) devuelva 'Rayo'."`,
      },
    ],
  },
];
