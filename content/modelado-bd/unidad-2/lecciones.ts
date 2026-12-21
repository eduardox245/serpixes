import type { Lesson } from '@/features/exercises/schema';

export const MODELADO_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U2): Claves foráneas (FOREIGN KEY)
  // =========================================================================
  {
    id: 'mod-u2-l1',
    courseId: 'modelado-bd',
    unitId: 'mod-u2',
    order: 1,
    title: 'FOREIGN KEY: el hilo entre tablas',
    subtitle: 'Impide registrar pedidos de clientes que no existen usando claves foráneas reales.',
    gancho:
      'Alguien anota un pedido para el "cliente 999", pero solo tienes 10 clientes. Ese pedido queda huérfano y sin dueño.',
    paraQue:
      'Esto sirve para que la base de datos garantice que cada conexión entre tablas apunte a una fila real.',
    conceptAnalogy:
      'Una clave foránea (FOREIGN KEY) es un hilo que ata un pedido al DNI real de un cliente. Si ese DNI no existe, el hilo no se puede atar.',
    dondeDejaDeParecerse:
      'Ojo: en SQLite debes activar `PRAGMA foreign_keys = ON;` al inicio. Sin eso, el motor no vigila los hilos.',
    analogiaAlternativa:
      'Es como pedir el carné de socio en una biblioteca. Primero comprueban que el socio existe; luego anotan el préstamo.',
    contextoLocal: 'Evitar pedidos fantasma de clientes inexistentes en un delivery',
    ejemploComentado: {
      title: 'Conectar pedidos con clientes usando FOREIGN KEY',
      language: 'sql',
      lines: [
        {
          code: 'PRAGMA foreign_keys = ON;',
          explanation: 'Activa el vigilante de claves foráneas en SQLite.',
        },
        {
          code: 'cliente_id INTEGER NOT NULL,',
          explanation: 'Columna en pedidos que guardará el id del cliente.',
        },
        {
          code: 'FOREIGN KEY (cliente_id) REFERENCES clientes(id)',
          explanation: 'Exige que cliente_id exista de verdad en la tabla clientes.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Encendemos la comprobación de claves foráneas.',
        output: 'Vigilante activo',
      },
      {
        lineIndex: 1,
        explanation: 'Cada pedido guarda el número de cliente.',
        output: 'Columna cliente_id definida',
      },
      {
        lineIndex: 2,
        explanation: 'Si llega cliente_id = 999 y no existe, SQL rechaza el pedido.',
        output: 'Pedidos huérfanos bloqueados',
      },
    ],
    erroresComunes: [
      'Olvidar PRAGMA foreign_keys = ON; en SQLite: sin esa línea, dejaría pasar ids inexistentes.',
      'Intentar insertar el pedido antes de crear al cliente en la tabla clientes.',
    ],
    terminosGlosario: [
      {
        term: 'clave foránea',
        simpleDefinition:
          'Columna (FOREIGN KEY) que enlaza una fila con la clave primaria de otra tabla y exige que exista.',
        example: 'FOREIGN KEY (cliente_id) REFERENCES clientes(id)',
      },
    ],
    resumen: {
      learnedPoints: [
        'FOREIGN KEY asegura que cada enlace apunte a una fila que sí existe.',
        'En SQLite se activa con PRAGMA foreign_keys = ON;.',
        'Siempre se inserta primero el registro padre (cliente) y luego el hijo (pedido).',
      ],
      nextLessonTeaser:
        'En la próxima lección verás la relación más usada en toda aplicación: uno a muchos (1:N).',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'mod-u2-l1-e1',
        type: 'multiple_choice',
        prompt: '¿Qué impide una clave foránea (FOREIGN KEY) en la tabla `pedidos`?',
        options: [
          { id: 'a', label: 'Guardar un pedido apuntando a un cliente que no existe', explanation: 'Correcto: bloquea registros huérfanos.' },
          { id: 'b', label: 'Guardar más de un pedido por día', explanation: 'Puedes guardar todos los pedidos que quieras.' },
          { id: 'c', label: 'Usar números decimales en el total', explanation: 'No limita el tipo de precio.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del hilo atado al DNI real de un cliente.',
          'Si el cliente 999 no existe, el pedido se rechaza.',
          'La primera opción lo explica exactamente.',
        ],
        feedbackCorrect: '¡Exacto! Cero pedidos fantasma en tu base de datos.',
        feedbackWrong:
          'FOREIGN KEY impide guardar un pedido con un cliente_id que no exista en la tabla clientes.',
        xp: 10,
      },
      {
        id: 'mod-u2-l1-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa la sentencia para enlazar `cliente_id` con `clientes(id)`:',
        codeTemplate: 'FOREIGN KEY (cliente_id) ___ clientes(id)',
        options: ['REFERENCES', 'SELECT', 'UNIQUE'],
        answer: 'REFERENCES',
        hints: [
          'En inglés significa "hace referencia a".',
          'Va justo antes del nombre de la tabla destino.',
          'Toca REFERENCES.',
        ],
        feedbackCorrect: '¡Muy bien! FOREIGN KEY (...) REFERENCES tabla(id).',
        feedbackWrong:
          'La palabra clave de SQL que apunta a la otra tabla es REFERENCES.',
        xp: 10,
      },
      {
        id: 'mod-u2-l1-e3',
        type: 'predict_output',
        language: 'sql',
        prompt: 'Solo existe el cliente `id = 1`. Con `PRAGMA foreign_keys = ON;`, insertas un pedido con `cliente_id = 99`. ¿Qué hace SQL?',
        code: 'INSERT INTO pedidos (id, cliente_id, total) VALUES (1, 99, 25.0);',
        options: [
          'Rechaza el pedido porque el cliente 99 no existe',
          'Crea un cliente 99 vacío automáticamente',
          'Guarda el pedido sin error',
        ],
        correctOutput: 'Rechaza el pedido porque el cliente 99 no existe',
        hints: [
          'El vigilante de claves foráneas está encendido.',
          'Busca al cliente 99 en clientes y no lo encuentra.',
          'Rechaza el pedido.',
        ],
        feedbackCorrect: '¡Exacto! La clave foránea detiene el error al instante.',
        feedbackWrong:
          'Con las claves foráneas activas, SQL rechaza cualquier pedido cuyo cliente_id no exista.',
        xp: 15,
      },
      {
        id: 'mod-u2-l1-e4',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena los pasos para registrar un pedido con clave foránea sin errores:',
        items: [
          '3. Insertar el pedido con cliente_id = 1',
          '1. Activar PRAGMA foreign_keys = ON;',
          '2. Insertar primero al cliente id = 1 en clientes',
        ],
        correctOrder: [
          '1. Activar PRAGMA foreign_keys = ON;',
          '2. Insertar primero al cliente id = 1 en clientes',
          '3. Insertar el pedido con cliente_id = 1',
        ],
        hints: [
          'Primero enciendes el vigilante.',
          'El cliente debe existir antes de crear su pedido.',
          'Al final insertas el pedido.',
        ],
        feedbackCorrect: '¡Perfecto! Activar -> Crear padre -> Crear hijo.',
        feedbackWrong:
          'Siempre se activa PRAGMA, luego se inserta el cliente y al final su pedido.',
        xp: 15,
      },
      {
        id: 'mod-u2-l1-e5',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Toca la línea que intenta insertar un pedido antes de que exista el cliente:',
        lines: [
          'PRAGMA foreign_keys = ON;',
          'CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT);',
          'CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER REFERENCES clientes(id));',
          'INSERT INTO pedidos (id, cliente_id) VALUES (1, 1);',
          "INSERT INTO clientes (id, nombre) VALUES (1, 'Rosa');",
        ],
        bugLineIndex: 3,
        fixedLine: "-- Primero inserta a Rosa en clientes y después el pedido en pedidos",
        hints: [
          'Mira el orden de los dos INSERT al final.',
          'En la línea 4 todavía no existe el cliente 1.',
          'El error está en la línea 4.',
        ],
        feedbackCorrect: '¡Buen ojo! Siempre se inserta primero al cliente y luego su pedido.',
        feedbackWrong:
          'La línea 4 falla porque intenta crear un pedido del cliente 1 antes de insertar a Rosa.',
        xp: 15,
      },
      {
        id: 'mod-u2-l1-e6',
        type: 'type_code',
        language: 'sql',
        prompt: 'Activa `PRAGMA foreign_keys = ON;`, crea `clientes` y `pedidos` con `FOREIGN KEY`, inserta a `Ana` y su pedido de `S/ 30`, y muestra `total`:',
        starterCode:
          "PRAGMA foreign_keys = ON;\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);\nCREATE TABLE pedidos (\n  id INTEGER PRIMARY KEY,\n  cliente_id INTEGER NOT NULL,\n  total REAL NOT NULL,\n  FOREIGN KEY (cliente_id) REFERENCES clientes(id)\n);\nINSERT INTO clientes (id, nombre) VALUES (1, 'Ana');\nINSERT INTO pedidos (id, cliente_id, total) VALUES (1, 1, 30.0);\nSELECT total FROM pedidos;",
        solutionCode:
          "PRAGMA foreign_keys = ON;\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);\nCREATE TABLE pedidos (\n  id INTEGER PRIMARY KEY,\n  cliente_id INTEGER NOT NULL,\n  total REAL NOT NULL,\n  FOREIGN KEY (cliente_id) REFERENCES clientes(id)\n);\nINSERT INTO clientes (id, nombre) VALUES (1, 'Ana');\nINSERT INTO pedidos (id, cliente_id, total) VALUES (1, 1, 30.0);\nSELECT total FROM pedidos;",
        tests: [
          { id: 't1', description: 'Activa foreign_keys', assertionCode: 'PRAGMA foreign_keys' },
          { id: 't2', description: 'Usa FOREIGN KEY', assertionCode: 'FOREIGN KEY' },
          { id: 't3', description: 'Devuelve 30', expectedStdout: '30' },
        ],
        hints: [
          'Mantén PRAGMA foreign_keys = ON; en la primera línea.',
          'Asegúrate de insertar a Ana antes de insertar el pedido.',
          'Consulta SELECT total FROM pedidos; al final.',
        ],
        feedbackCorrect: '¡Ejecutado con éxito! Tus tablas ya están enlazadas con clave foránea real.',
        feedbackWrong:
          'Revisa PRAGMA foreign_keys = ON;, la definición FOREIGN KEY y que el SELECT devuelva 30.',
        xp: 20,
      },
      {
        id: 'mod-u2-l1-e7',
        type: 'match_pairs',
        prompt: 'Une cada pieza del enlace con su rol:',
        pairs: [
          { id: 'p1', left: 'clientes.id', right: 'Clave primaria (destino del hilo)' },
          { id: 'p2', left: 'pedidos.cliente_id', right: 'Clave foránea (origen del hilo)' },
          { id: 'p3', left: 'PRAGMA foreign_keys = ON', right: 'Enciende el vigilante en SQLite' },
        ],
        hints: [
          'clientes.id es el DNI original (clave primaria).',
          'pedidos.cliente_id apunta hacia allá (clave foránea).',
          'Relaciona cada pieza con su papel.',
        ],
        feedbackCorrect: '¡Clarísimo! Clave primaria y clave foránea trabajan en pareja.',
        feedbackWrong:
          'clientes.id es la clave primaria, pedidos.cliente_id es la clave foránea y PRAGMA enciende la vigilancia.',
        xp: 15,
      },
      {
        id: 'mod-u2-l1-e8',
        type: 'multiple_choice',
        prompt: '¿Qué comando debes incluir al inicio en SQLite para que haga cumplir tus FOREIGN KEY?',
        options: [
          { id: 'a', label: 'PRAGMA foreign_keys = ON;', explanation: 'Correcto: activa la validación de claves foráneas en SQLite.' },
          { id: 'b', label: 'SELECT ALL KEYS;', explanation: 'Ese comando no existe en SQL.' },
          { id: 'c', label: 'DELETE FOREIGN KEYS;', explanation: 'Eso no activa claves foráneas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Empieza por la palabra PRAGMA.',
          'Termina en = ON;.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Ya dominas las claves foráneas en SQLite.',
        feedbackWrong:
          'En SQLite siempre se activa con PRAGMA foreign_keys = ON;.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U2): Relación uno a muchos (1:N)
  // =========================================================================
  {
    id: 'mod-u2-l2',
    courseId: 'modelado-bd',
    unitId: 'mod-u2',
    order: 2,
    title: 'Relación uno a muchos (1:N)',
    subtitle: 'Aprende dónde colocar siempre la clave foránea cuando un registro tiene varios hijos.',
    gancho:
      'Un solo cliente hace diez pedidos en el mes, pero cada pedido pertenece a un solo cliente. ¿En qué tabla va la clave foránea?',
    paraQue:
      'Esto sirve para decidir en segundos dónde colocar el `_id` sin dudar ni repetir columnas.',
    conceptAnalogy:
      'En una relación 1:N (uno a muchos), la clave foránea va siempre en el lado "muchos". Como en una familia: cada hijo lleva el apellido del padre.',
    dondeDejaDeParecerse:
      'Ojo: nunca pongas columnas `pedido1_id`, `pedido2_id`, `pedido3_id` en la tabla clientes. Si el cliente hace 4 pedidos, tu tabla se queda corta.',
    analogiaAlternativa:
      'Piensa en un cuaderno de boletas: cada boleta anota el número del cliente, no al revés.',
    contextoLocal: 'Un cliente con muchos pedidos de delivery o un chofer con varios viajes',
    ejemploComentado: {
      title: 'Dónde va la clave foránea en 1:N',
      language: 'sql',
      lines: [
        {
          code: '-- Lado 1 (padre): clientes(id, nombre)',
          explanation: 'Un cliente puede aparecer en muchos pedidos.',
        },
        {
          code: '-- Lado N (muchos): pedidos(id, cliente_id, total)',
          explanation: 'La clave foránea cliente_id SIEMPRE va en el lado "muchos" (pedidos).',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Identificas cuál entidad es el "1": un cliente.',
        output: 'Lado 1: clientes',
      },
      {
        lineIndex: 1,
        explanation: 'Identificas cuál entidad es el "muchos": muchos pedidos. Ahí va cliente_id.',
        output: 'Lado N: pedidos guarda cliente_id',
      },
    ],
    erroresComunes: [
      'Poner pedido1_id, pedido2_id en clientes: rompe la tabla en cuanto alguien compra una tercera vez.',
      'Colocar la clave foránea en el lado "1" en lugar del lado "muchos".',
    ],
    terminosGlosario: [
      {
        term: 'relación uno a muchos',
        simpleDefinition:
          'Conexión (1:N) donde una fila de una tabla puede relacionarse con muchas filas de otra; la clave foránea va en el lado "muchos".',
        example: '1 cliente -> muchos pedidos (pedidos guarda cliente_id)',
      },
    ],
    resumen: {
      learnedPoints: [
        'En 1:N, un registro padre tiene varios registros hijos.',
        'La clave foránea siempre se coloca en la tabla del lado "muchos".',
        'Jamás crees columnas numeradas como pedido1, pedido2, pedido3.',
      ],
      nextLessonTeaser:
        '¿Y cuando ambos lados pueden ser muchos (pedidos y productos)? En la próxima lección verás N:M.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'mod-u2-l2-e1',
        type: 'multiple_choice',
        prompt: 'Un chofer realiza muchos viajes, pero cada viaje tiene un solo chofer. ¿En qué tabla va `chofer_id`?',
        options: [
          { id: 'a', label: 'En la tabla viajes (el lado "muchos")', explanation: 'Correcto: cada viaje apunta a su chofer.' },
          { id: 'b', label: 'En la tabla choferes como viaje1, viaje2, viaje3', explanation: 'Nunca se crean columnas numeradas limitadas.' },
          { id: 'c', label: 'En ninguna de las dos tablas', explanation: 'Sin clave foránea quedarían desconectadas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Identifica el lado "muchos": hay muchos viajes por chofer.',
          'La clave foránea siempre va en el lado "muchos".',
          'Va en la tabla viajes.',
        ],
        feedbackCorrect: '¡Exacto! Lado "muchos" siempre guarda la clave foránea.',
        feedbackWrong:
          'En una relación 1:N, la clave foránea (chofer_id) siempre se coloca en el lado "muchos" (viajes).',
        xp: 10,
      },
      {
        id: 'mod-u2-l2-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa la regla de oro de las relaciones 1:N:',
        codeTemplate: 'En una relación 1:N, la clave ___ va siempre en el lado ___.',
        options: ['foránea', 'muchos', 'uno'],
        answer: ['foránea', 'muchos'],
        hints: [
          'Es el hilo que apunta al padre.',
          'Si un cliente tiene muchos pedidos, va en pedidos.',
          'Primero foránea, luego muchos.',
        ],
        feedbackCorrect: '¡Muy bien! Esa regla funciona el 100% de las veces.',
        feedbackWrong:
          'En 1:N, la clave foránea va siempre en la tabla del lado muchos.',
        xp: 10,
      },
      {
        id: 'mod-u2-l2-e3',
        type: 'match_pairs',
        prompt: 'Une cada relación 1:N con la tabla que lleva la clave foránea:',
        pairs: [
          { id: 'p1', left: '1 categoría -> muchos productos', right: 'productos lleva categoria_id' },
          { id: 'p2', left: '1 dueño -> muchas mascotas', right: 'mascotas lleva dueno_id' },
          { id: 'p3', left: '1 edificio -> muchos departamentos', right: 'departamentos lleva edificio_id' },
        ],
        hints: [
          'Busca siempre el lado en plural (muchos).',
          'productos, mascotas y departamentos son el lado N.',
          'Relaciona cada caso con su tabla en plural.',
        ],
        feedbackCorrect: '¡Impecable! Lo detectas a primera vista.',
        feedbackWrong:
          'Siempre coloca el _id en la tabla del lado "muchos": productos, mascotas y departamentos.',
        xp: 15,
      },
      {
        id: 'mod-u2-l2-e4',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Toca la línea que usa el mal hábito de columnas numeradas en lugar de 1:N:',
        lines: [
          'CREATE TABLE clientes (',
          '  id INTEGER PRIMARY KEY,',
          '  nombre TEXT NOT NULL,',
          '  pedido1_id INTEGER, pedido2_id INTEGER, pedido3_id INTEGER',
          ');',
        ],
        bugLineIndex: 3,
        fixedLine: '  -- Quitar pedido1..3 y poner cliente_id en la tabla pedidos',
        hints: [
          '¿Qué pasa cuando el cliente hace su cuarto pedido?',
          'Mira la línea 4.',
          'pedido1_id, pedido2_id, pedido3_id es un diseño roto.',
        ],
        feedbackCorrect: '¡Bien detectado! Con cliente_id en pedidos puedes guardar miles de compras.',
        feedbackWrong:
          'La línea 4 limita a 3 pedidos; en su lugar, pedidos debe guardar cliente_id.',
        xp: 15,
      },
      {
        id: 'mod-u2-l2-e5',
        type: 'predict_output',
        language: 'sql',
        prompt: 'Rosa (`id = 1`) hace 2 pedidos de S/ 15 y S/ 25. Ejecutas `SELECT COUNT(*) FROM pedidos WHERE cliente_id = 1;`. ¿Qué devuelve?',
        code: 'Pedidos de Rosa: (1, 1, 15) y (2, 1, 25)\nSELECT COUNT(*) FROM pedidos WHERE cliente_id = 1;',
        options: ['2', '1', '40'],
        correctOutput: '2',
        hints: [
          'COUNT(*) cuenta cuántas filas cumplen la condición.',
          'Hay 2 pedidos con cliente_id = 1.',
          'Devuelve 2.',
        ],
        feedbackCorrect: '¡Exacto! Consultar los pedidos de un cliente es facilísimo en 1:N.',
        feedbackWrong:
          'COUNT(*) cuenta las filas de Rosa en pedidos; como hizo 2 compras, devuelve 2.',
        xp: 10,
      },
      {
        id: 'mod-u2-l2-e6',
        type: 'type_code',
        language: 'sql',
        prompt: 'Crea `categorias` y `productos` (1:N con `categoria_id`), inserta categoría `Bebidas` y dos productos, y cuenta cuántos productos pertenecen a `Bebidas`:',
        starterCode:
          "PRAGMA foreign_keys = ON;\nCREATE TABLE categorias (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);\nCREATE TABLE productos (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  categoria_id INTEGER NOT NULL REFERENCES categorias(id)\n);\nINSERT INTO categorias (id, nombre) VALUES (1, 'Bebidas');\nINSERT INTO productos (id, nombre, categoria_id) VALUES (1, 'Agua', 1), (2, 'Jugo', 1);\nSELECT COUNT(*) FROM productos WHERE categoria_id = 1;",
        solutionCode:
          "PRAGMA foreign_keys = ON;\nCREATE TABLE categorias (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);\nCREATE TABLE productos (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  categoria_id INTEGER NOT NULL REFERENCES categorias(id)\n);\nINSERT INTO categorias (id, nombre) VALUES (1, 'Bebidas');\nINSERT INTO productos (id, nombre, categoria_id) VALUES (1, 'Agua', 1), (2, 'Jugo', 1);\nSELECT COUNT(*) FROM productos WHERE categoria_id = 1;",
        tests: [
          { id: 't1', description: 'Enlaza categoria_id', assertionCode: 'REFERENCES categorias(id)' },
          { id: 't2', description: 'Cuenta 2 productos', expectedStdout: '2' },
        ],
        hints: [
          'categoria_id va en productos porque una categoría tiene muchos productos.',
          'Inserta Agua y Jugo con categoria_id = 1.',
          'El SELECT COUNT(*) debe devolver 2.',
        ],
        feedbackCorrect: '¡Excelente! Tu relación 1:N funciona en SQL real.',
        feedbackWrong:
          'Revisa REFERENCES categorias(id) en productos y que el conteo devuelva 2.',
        xp: 20,
      },
      {
        id: 'mod-u2-l2-e7',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena los pasos para modelar la relación entre `clientes` y `pedidos`:',
        items: [
          '3. Agregar FOREIGN KEY (cliente_id) REFERENCES clientes(id) en pedidos',
          '1. Preguntar: ¿un cliente tiene muchos pedidos? Sí (lado N = pedidos)',
          '2. Preguntar: ¿un pedido tiene muchos clientes? No (lado 1 = clientes)',
        ],
        correctOrder: [
          '1. Preguntar: ¿un cliente tiene muchos pedidos? Sí (lado N = pedidos)',
          '2. Preguntar: ¿un pedido tiene muchos clientes? No (lado 1 = clientes)',
          '3. Agregar FOREIGN KEY (cliente_id) REFERENCES clientes(id) en pedidos',
        ],
        hints: [
          'Primero compruebas ambos sentidos de la relación.',
          'Al confirmar que pedidos es el lado N, colocas ahí la clave foránea.',
          'Orden: pregunta 1 -> pregunta 2 -> agregar FOREIGN KEY.',
        ],
        feedbackCorrect: '¡Perfecto! Esas dos preguntas resuelven cualquier relación.',
        feedbackWrong:
          'Primero preguntas en ambos sentidos para confirmar 1:N y luego colocas FOREIGN KEY en pedidos.',
        xp: 10,
      },
      {
        id: 'mod-u2-l2-e8',
        type: 'multiple_choice',
        prompt: 'Una tienda tiene 1 proveedor que surte 40 productos distintos, y cada producto viene de 1 solo proveedor. ¿Qué tipo de relación es?',
        options: [
          { id: 'a', label: 'Uno a muchos (1:N), con proveedor_id en productos', explanation: 'Correcto: 1 proveedor -> muchos productos.' },
          { id: 'b', label: 'Uno a muchos (1:N), con producto_id en proveedores', explanation: 'Si pusieras producto_id en proveedores solo cabría un producto.' },
          { id: 'c', label: 'No existe relación entre ellos', explanation: 'Sí están relacionados 1:N.' },
        ],
        correctOptionId: 'a',
        hints: [
          '1 proveedor, 40 productos -> lado muchos = productos.',
          'La clave foránea va en productos.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Relación 1:N clarísima.',
        feedbackWrong:
          'Es 1:N con proveedor_id en productos, porque productos es el lado "muchos".',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U2): Relación muchos a muchos (N:M) y tabla puente
  // =========================================================================
  {
    id: 'mod-u2-l3',
    courseId: 'modelado-bd',
    unitId: 'mod-u2',
    order: 3,
    title: 'Muchos a muchos (N:M) y tabla puente',
    subtitle: 'Resuelve el caso donde un pedido tiene muchos productos y un producto está en muchos pedidos.',
    gancho:
      'En un solo pedido compras pan, leche y queso. A la vez, el pan aparece en cientos de pedidos distintos.',
    paraQue:
      'Esto sirve para modelar carritos de compras, matrículas de cursos y recetas sin romper tus tablas.',
    conceptAnalogy:
      'Cuando ambos lados son "muchos", construimos una tabla puente en medio (como el detalle de la boleta). Cada fila del puente une 1 pedido con 1 producto.',
    dondeDejaDeParecerse:
      'Ojo: la tabla puente no solo guarda los dos ids. También guarda datos de esa unión, como `cantidad` y `precio_unitario`.',
    analogiaAlternativa:
      'Piensa en la hoja de matrícula escolar. Une a un estudiante con un curso y anota la fecha o nota.',
    contextoLocal: 'Modelar las líneas de detalle de una boleta de bodega',
    ejemploComentado: {
      title: 'Tabla puente: detalle_pedido',
      language: 'sql',
      lines: [
        {
          code: 'CREATE TABLE detalle_pedido (',
          explanation: 'Tabla puente entre pedidos y productos.',
        },
        {
          code: '  pedido_id INTEGER NOT NULL REFERENCES pedidos(id),',
          explanation: 'Apunta al pedido concreto.',
        },
        {
          code: '  producto_id INTEGER NOT NULL REFERENCES productos(id),',
          explanation: 'Apunta al producto concreto.',
        },
        {
          code: '  cantidad INTEGER NOT NULL CHECK (cantidad > 0)',
          explanation: 'Dato propio de la unión: cuántas unidades llevó en ese pedido.',
        },
        {
          code: ');',
          explanation: 'Así un pedido puede tener 1 o 50 productos sin límite.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Creamos la tabla puente detalle_pedido entre ambos lados.',
        output: 'Puente creado',
      },
      {
        lineIndex: 1,
        explanation: 'Enlazamos con pedidos(id).',
        output: 'Hilo 1: pedidos',
      },
      {
        lineIndex: 2,
        explanation: 'Enlazamos con productos(id).',
        output: 'Hilo 2: productos',
      },
      {
        lineIndex: 3,
        explanation: 'Agregamos cantidad para saber cuántas unidades llevó.',
        output: 'N:M resuelto limpiamente',
      },
    ],
    erroresComunes: [
      'Guardar "pan, leche, queso" separados por comas en una sola celda de pedidos.',
      'Intentar resolver N:M con una sola clave foránea sin tabla puente.',
    ],
    terminosGlosario: [
      {
        term: 'tabla puente',
        simpleDefinition:
          'Tabla intermedia que resuelve una relación muchos a muchos (N:M) guardando las claves foráneas de ambas tablas.',
        example: 'detalle_pedido(pedido_id, producto_id, cantidad)',
      },
    ],
    resumen: {
      learnedPoints: [
        'N:M ocurre cuando ambos lados pueden repetirse muchas veces.',
        'Siempre se resuelve con una tabla puente que lleva ambas claves foráneas.',
        'La tabla puente también guarda datos propios de esa unión, como cantidad.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás qué pasa si alguien intenta borrar un cliente que ya tiene pedidos.',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'mod-u2-l3-e1',
        type: 'multiple_choice',
        prompt: 'Un estudiante puede llevar varios cursos y un curso tiene varios estudiantes. ¿Cómo se modela en SQL?',
        options: [
          { id: 'a', label: 'Con una tabla puente `matriculas` que guarde estudiante_id y curso_id', explanation: 'Correcto: es una relación muchos a muchos (N:M).' },
          { id: 'b', label: 'Escribiendo todos los cursos separados por comas en una sola celda', explanation: 'Eso impide filtrar y rompe el diseño.' },
          { id: 'c', label: 'Eliminando la tabla cursos', explanation: 'Ambas entidades deben existir.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Ambos lados son "muchos" (N:M).',
          'Las relaciones N:M siempre necesitan una tabla intermedia.',
          'La primera opción usa la tabla puente matriculas.',
        ],
        feedbackCorrect: '¡Exacto! matriculas es el puente clásico entre estudiantes y cursos.',
        feedbackWrong:
          'Como ambos lados son muchos (N:M), se resuelve con una tabla puente que guarda ambos ids.',
        xp: 10,
      },
      {
        id: 'mod-u2-l3-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa las dos claves foráneas de la tabla puente `detalle_pedido`:',
        codeTemplate: 'detalle_pedido(___, ___, cantidad)',
        options: ['pedido_id', 'producto_id', 'cliente_nombre'],
        answer: ['pedido_id', 'producto_id'],
        hints: [
          'Conecta pedidos con productos.',
          'Ambos nombres terminan en _id.',
          'Primero pedido_id, luego producto_id.',
        ],
        feedbackCorrect: '¡Muy bien! Así cada fila representa una línea de tu boleta.',
        feedbackWrong:
          'La tabla puente detalle_pedido une pedido_id y producto_id junto con cantidad.',
        xp: 10,
      },
      {
        id: 'mod-u2-l3-e3',
        type: 'match_pairs',
        prompt: 'Une cada pareja de entidades con su tabla puente:',
        pairs: [
          { id: 'p1', left: 'pedidos y productos', right: 'detalle_pedido' },
          { id: 'p2', left: 'estudiantes y cursos', right: 'matriculas' },
          { id: 'p3', left: 'recetas e ingredientes', right: 'receta_ingredientes' },
        ],
        hints: [
          'Cada tabla puente une a los dos lados.',
          'Pedidos + productos = detalle de la boleta.',
          'Relaciona cada pareja con su puente natural.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya ves tablas puente por todas partes.',
        feedbackWrong:
          'pedidos/productos -> detalle_pedido; estudiantes/cursos -> matriculas; recetas/ingredientes -> receta_ingredientes.',
        xp: 15,
      },
      {
        id: 'mod-u2-l3-e4',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Toca la línea que intenta meter varios productos en una sola celda en vez de usar tabla puente:',
        lines: [
          'CREATE TABLE pedidos (',
          '  id INTEGER PRIMARY KEY,',
          '  cliente_id INTEGER NOT NULL,',
          '  lista_productos_con_comas TEXT',
          ');',
        ],
        bugLineIndex: 3,
        fixedLine: '  -- Usar tabla puente detalle_pedido(pedido_id, producto_id, cantidad)',
        hints: [
          'Nunca metas varios productos pegados con comas en una sola celda.',
          'Revisa la línea 4.',
          'lista_productos_con_comas rompe el modelado.',
        ],
        feedbackCorrect: '¡Atrapado! Con detalle_pedido puedes contar y sumar sin esfuerzo.',
        feedbackWrong:
          'La línea 4 mete varios productos en una celda de texto; corresponde una tabla puente.',
        xp: 15,
      },
      {
        id: 'mod-u2-l3-e5',
        type: 'multiple_choice',
        prompt: 'En un carrito de bodega, ¿dónde se guarda la `cantidad` de panes que llevó un cliente en un pedido concreto?',
        options: [
          { id: 'a', label: 'En la tabla puente `detalle_pedido`', explanation: 'Correcto: la cantidad depende de la combinación de ese pedido y ese producto.' },
          { id: 'b', label: 'En la tabla `clientes`', explanation: 'Un cliente compra cantidades distintas cada día.' },
          { id: 'c', label: 'En la tabla `productos`', explanation: 'La tabla productos guarda el stock general, no la cantidad de un pedido.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'La cantidad pertenece a la unión entre 1 pedido y 1 producto.',
          'Va en detalle_pedido.',
        ],
        feedbackCorrect: '¡Exacto! Cantidad y precio cobrado viven en detalle_pedido.',
        feedbackWrong:
          'La cantidad comprada en ese pedido específico pertenece a la tabla puente detalle_pedido.',
        xp: 10,
      },
      {
        id: 'mod-u2-l3-e6',
        type: 'type_code',
        language: 'sql',
        prompt: 'Crea `pedidos`, `productos` y la tabla puente `detalle_pedido`, inserta el pedido 1 con 3 panes y consulta `cantidad`:',
        starterCode:
          "PRAGMA foreign_keys = ON;\nCREATE TABLE pedidos (id INTEGER PRIMARY KEY);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);\nCREATE TABLE detalle_pedido (\n  pedido_id INTEGER NOT NULL REFERENCES pedidos(id),\n  producto_id INTEGER NOT NULL REFERENCES productos(id),\n  cantidad INTEGER NOT NULL CHECK (cantidad > 0)\n);\nINSERT INTO pedidos (id) VALUES (1);\nINSERT INTO productos (id, nombre) VALUES (1, 'Pan');\nINSERT INTO detalle_pedido (pedido_id, producto_id, cantidad) VALUES (1, 1, 3);\nSELECT cantidad FROM detalle_pedido WHERE pedido_id = 1;",
        solutionCode:
          "PRAGMA foreign_keys = ON;\nCREATE TABLE pedidos (id INTEGER PRIMARY KEY);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);\nCREATE TABLE detalle_pedido (\n  pedido_id INTEGER NOT NULL REFERENCES pedidos(id),\n  producto_id INTEGER NOT NULL REFERENCES productos(id),\n  cantidad INTEGER NOT NULL CHECK (cantidad > 0)\n);\nINSERT INTO pedidos (id) VALUES (1);\nINSERT INTO productos (id, nombre) VALUES (1, 'Pan');\nINSERT INTO detalle_pedido (pedido_id, producto_id, cantidad) VALUES (1, 1, 3);\nSELECT cantidad FROM detalle_pedido WHERE pedido_id = 1;",
        tests: [
          { id: 't1', description: 'Crea tabla puente detalle_pedido', assertionCode: 'CREATE TABLE detalle_pedido' },
          { id: 't2', description: 'Devuelve cantidad 3', expectedStdout: '3' },
        ],
        hints: [
          'detalle_pedido necesita referencias a pedidos(id) y productos(id).',
          'Inserta pedido 1, producto 1 y la fila puente con cantidad 3.',
          'El SELECT final debe devolver 3.',
        ],
        feedbackCorrect: '¡Brillante! Acabas de ejecutar tu primera relación N:M real en SQL.',
        feedbackWrong:
          'Revisa la tabla puente detalle_pedido y que el SELECT final devuelva 3.',
        xp: 20,
      },
      {
        id: 'mod-u2-l3-e7',
        type: 'predict_output',
        language: 'sql',
        prompt: 'El pedido 1 lleva 3 panes (fila 1) y 2 leches (fila 2) en `detalle_pedido`. ¿Cuántas filas tiene el pedido 1 en `detalle_pedido`?',
        code: 'detalle_pedido: (1, pan, 3) y (1, leche, 2)',
        options: ['2 filas', '1 fila', '5 filas'],
        correctOutput: '2 filas',
        hints: [
          'Cada producto distinto dentro del pedido ocupa su propia fila en la tabla puente.',
          'Pan es 1 fila y leche es otra fila.',
          'Total: 2 filas.',
        ],
        feedbackCorrect: '¡Exacto! Igual que las 2 líneas impresas en una boleta de bodega.',
        feedbackWrong:
          'En detalle_pedido cada producto distinto del pedido es una fila: pan y leche son 2 filas.',
        xp: 10,
      },
      {
        id: 'mod-u2-l3-e8',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena cómo se transforma una relación N:M entre pedidos y productos:',
        items: [
          '3. Guardar en detalle_pedido el pedido_id, producto_id y cantidad',
          '1. Detectar que un pedido tiene muchos productos y un producto está en muchos pedidos',
          '2. Crear la tabla puente detalle_pedido en medio',
        ],
        correctOrder: [
          '1. Detectar que un pedido tiene muchos productos y un producto está en muchos pedidos',
          '2. Crear la tabla puente detalle_pedido en medio',
          '3. Guardar en detalle_pedido el pedido_id, producto_id y cantidad',
        ],
        hints: [
          'Primero reconoces el patrón N:M.',
          'Luego creas la tabla puente.',
          'Al final guardas ambos ids y la cantidad.',
        ],
        feedbackCorrect: '¡Dominado! Ya sabes resolver cualquier relación N:M.',
        feedbackWrong:
          'Primero detectas N:M, luego creas la tabla puente y después guardas ambos ids y la cantidad.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U2): Integridad referencial (proteger datos al borrar)
  // =========================================================================
  {
    id: 'mod-u2-l4',
    courseId: 'modelado-bd',
    unitId: 'mod-u2',
    order: 4,
    title: 'Integridad: qué pasa si borras un cliente',
    subtitle: 'Decide con seguridad entre bloquear borrados, borrar en cascada o desactivar registros.',
    gancho:
      'Borras la ficha de un cliente que tiene 15 boletas pagadas. Ahora esas 15 boletas no saben de quién son.',
    paraQue:
      'Esto sirve para proteger tu historial contable y elegir la regla correcta al eliminar datos.',
    conceptAnalogy:
      'La integridad referencial cuida el archivo contable. No puedes triturar la carpeta de un cliente si quedan facturas a su nombre.',
    dondeDejaDeParecerse:
      'Ojo: en negocios reales rara vez borramos con `DELETE`. Mejor marcamos `activo = 0` (borrado lógico) para guardar el historial.',
    analogiaAlternativa:
      'En vez de romper la ficha del cliente, le pones un sello de "Inactivo". Así conservas todo su archivo histórico.',
    contextoLocal: 'Conservar el historial de ventas cuando un cliente deja de comprar',
    ejemploComentado: {
      title: 'Tres estrategias ante un borrado',
      language: 'sql',
      lines: [
        {
          code: 'ON DELETE RESTRICT  -- Bloquea borrar si tiene pedidos',
          explanation: 'Protege boletas históricas impidiendo borrados accidentales.',
        },
        {
          code: 'ON DELETE CASCADE   -- Borra también sus hijos',
          explanation: 'Útil solo si al borrar un pedido quieres borrar sus líneas de detalle.',
        },
        {
          code: 'UPDATE clientes SET activo = 0 WHERE id = 1;',
          explanation: 'Borrado lógico: oculta al cliente sin perder ninguna boleta.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Con RESTRICT, SQL frena el DELETE si el cliente aún tiene pedidos.',
        output: 'Historial protegido',
      },
      {
        lineIndex: 1,
        explanation: 'Con CASCADE, borrar un pedido limpia automáticamente su detalle.',
        output: 'Hijos borrados en cadena',
      },
      {
        lineIndex: 2,
        explanation: 'Con activo = 0, el cliente queda inactivo pero su historial sigue intacto.',
        output: 'Borrado lógico seguro',
      },
    ],
    erroresComunes: [
      'Usar ON DELETE CASCADE en clientes -> pedidos: borrar un cliente borraría todas tus ventas del mes.',
      'Borrar filas físicas sin pensar si afectan reportes o boletas pasadas.',
    ],
    terminosGlosario: [
      {
        term: 'integridad referencial',
        simpleDefinition:
          'Garantía de que todas las claves foráneas apuntan siempre a registros reales y no quedan enlaces rotos.',
        example: 'Bloquear el borrado de un cliente que aún tiene facturas',
      },
      {
        term: 'borrado lógico',
        simpleDefinition:
          'Marcar un registro como inactivo (activo = 0) en vez de eliminarlo físicamente para conservar el historial.',
        example: 'UPDATE clientes SET activo = 0 WHERE id = 1;',
      },
    ],
    resumen: {
      learnedPoints: [
        'ON DELETE RESTRICT bloquea borrar un padre si aún tiene hijos.',
        'ON DELETE CASCADE borra los hijos junto al padre (úsalo con cuidado).',
        'En negocios reales, el borrado lógico (activo = 0) protege la historia contable.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cómo acelerar búsquedas en tablas grandes con índices.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'mod-u2-l4-e1',
        type: 'match_pairs',
        prompt: 'Une cada estrategia con su comportamiento exacto:',
        pairs: [
          { id: 'p1', left: 'ON DELETE RESTRICT', right: 'Bloquea borrar si existen hijos' },
          { id: 'p2', left: 'ON DELETE CASCADE', right: 'Borra al padre y a todos sus hijos' },
          { id: 'p3', left: 'activo = 0 (borrado lógico)', right: 'Oculta el registro conservando historial' },
        ],
        hints: [
          'RESTRICT = restringir/bloquear.',
          'CASCADE = efecto dominó hacia los hijos.',
          'RESTRICT = bloquea, CASCADE = borra ambos, activo = 0 conserva historial.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya conoces las 3 opciones profesionales ante borrados.',
        feedbackWrong:
          'RESTRICT bloquea, CASCADE borra hijos en cadena y activo = 0 conserva el historial.',
        xp: 15,
      },
      {
        id: 'mod-u2-l4-e2',
        type: 'multiple_choice',
        prompt: '¿Por qué es peligroso poner `ON DELETE CASCADE` entre `clientes` y `boletas` de una tienda?',
        options: [
          {
            id: 'a',
            label: 'Porque borrar a un cliente borraría también sus boletas y descuadraría tu contabilidad',
            explanation: 'Correcto: perderías el registro de ventas ya cobradas.',
          },
          {
            id: 'b',
            label: 'Porque hace que las boletas sean más largas',
            explanation: 'No alarga las boletas; las elimina en cadena.',
          },
          {
            id: 'c',
            label: 'Porque impide crear nuevos clientes',
            explanation: 'Solo actúa al ejecutar DELETE.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'CASCADE borra en cadena todos los registros hijos.',
          'Si borras al cliente, desaparecen sus boletas pagadas.',
          'La primera opción explica el peligro real.',
        ],
        feedbackCorrect: '¡Excelente criterio! Nunca uses CASCADE sobre historial contable.',
        feedbackWrong:
          'Con CASCADE, eliminar un cliente borraría todas sus boletas históricas y arruinaría tus cuentas.',
        xp: 15,
      },
      {
        id: 'mod-u2-l4-e3',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Aplica borrado lógico para desactivar al cliente 5 sin borrar sus ventas:',
        codeTemplate: 'UPDATE clientes SET ___ = 0 WHERE id = 5;',
        options: ['activo', 'DELETE', 'CASCADE'],
        answer: 'activo',
        hints: [
          'No usamos DELETE, sino UPDATE.',
          'Cambiamos la columna que indica si está activo (1) o inactivo (0).',
          'Toca activo.',
        ],
        feedbackCorrect: '¡Muy bien! Así conservas intactas todas sus boletas.',
        feedbackWrong:
          'En borrado lógico actualizas la columna activo a 0 con UPDATE.',
        xp: 10,
      },
      {
        id: 'mod-u2-l4-e4',
        type: 'predict_output',
        language: 'sql',
        prompt: 'El cliente 1 tiene 3 pedidos y la clave foránea usa `ON DELETE RESTRICT`. Ejecutas `DELETE FROM clientes WHERE id = 1;`. ¿Qué pasa?',
        code: 'DELETE FROM clientes WHERE id = 1;',
        options: [
          'SQL bloquea el borrado para no dejar 3 pedidos huérfanos',
          'SQL borra al cliente y deja los 3 pedidos sin dueño',
          'SQL borra la base de datos entera',
        ],
        correctOutput: 'SQL bloquea el borrado para no dejar 3 pedidos huérfanos',
        hints: [
          'RESTRICT frena el borrado si existen hijos.',
          'Como hay 3 pedidos atados al cliente 1, no deja borrarlo.',
          'Bloquea el borrado.',
        ],
        feedbackCorrect: '¡Exacto! RESTRICT te protege de errores accidentales.',
        feedbackWrong:
          'Con ON DELETE RESTRICT, SQL bloquea el borrado mientras el cliente tenga pedidos asociados.',
        xp: 10,
      },
      {
        id: 'mod-u2-l4-e5',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Toca la línea que podría destruir todo el historial de facturas al borrar un cliente:',
        lines: [
          'CREATE TABLE facturas (',
          '  id INTEGER PRIMARY KEY,',
          '  cliente_id INTEGER NOT NULL,',
          '  total REAL NOT NULL,',
          '  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE',
          ');',
        ],
        bugLineIndex: 4,
        fixedLine: '  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE RESTRICT',
        hints: [
          'Revisa la regla ON DELETE en la clave foránea.',
          'CASCADE sobre facturas es peligroso.',
          'Está en la línea 5.',
        ],
        feedbackCorrect: '¡Bien visto! En facturas siempre va RESTRICT y borrado lógico en clientes.',
        feedbackWrong:
          'La línea 5 usa ON DELETE CASCADE sobre facturas; debe ser ON DELETE RESTRICT.',
        xp: 15,
      },
      {
        id: 'mod-u2-l4-e6',
        type: 'multiple_choice',
        prompt: '¿En cuál de estos casos SÍ tiene sentido usar `ON DELETE CASCADE`?',
        options: [
          {
            id: 'a',
            label: 'Al eliminar un carrito borrador que aún no se compra, borrar también sus ítems temporales',
            explanation: 'Correcto: si se descarta el carrito borrador, sus líneas temporales no sirven solas.',
          },
          {
            id: 'b',
            label: 'Al dar de baja un cliente, borrar todas sus boletas cobradas',
            explanation: 'Nunca se borran boletas cobradas.',
          },
          {
            id: 'c',
            label: 'Al retirar un producto del catálogo, borrar todas las ventas pasadas donde apareció',
            explanation: 'Descuadraría las ventas históricas.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca un caso donde los hijos sean temporales y no afecten la contabilidad.',
          'Un carrito borrador descartado no es una venta cobrada.',
          'La opción A es el caso adecuado.',
        ],
        feedbackCorrect: '¡Excelente! Ya sabes cuándo sí y cuándo no usar CASCADE.',
        feedbackWrong:
          'CASCADE sirve para datos temporales dependientes (como un carrito borrador), nunca para ventas cobradas.',
        xp: 10,
      },
      {
        id: 'mod-u2-l4-e7',
        type: 'type_code',
        language: 'sql',
        prompt: 'Aplica borrado lógico al cliente `id = 1` poniendo `activo = 0` y muestra solo los clientes con `activo = 1`:',
        starterCode:
          "CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, activo INTEGER DEFAULT 1);\nINSERT INTO clientes (id, nombre, activo) VALUES (1, 'Luis', 1), (2, 'Ana', 1);\nUPDATE clientes SET activo = 0 WHERE id = 1;\nSELECT nombre FROM clientes WHERE activo = 1;",
        solutionCode:
          "CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, activo INTEGER DEFAULT 1);\nINSERT INTO clientes (id, nombre, activo) VALUES (1, 'Luis', 1), (2, 'Ana', 1);\nUPDATE clientes SET activo = 0 WHERE id = 1;\nSELECT nombre FROM clientes WHERE activo = 1;",
        tests: [
          { id: 't1', description: 'Usa borrado lógico UPDATE', assertionCode: 'SET activo = 0' },
          { id: 't2', description: 'Solo muestra a Ana', expectedStdout: 'Ana' },
        ],
        hints: [
          'Usa UPDATE clientes SET activo = 0 WHERE id = 1;.',
          'Consulta WHERE activo = 1.',
          'Solo debe aparecer Ana.',
        ],
        feedbackCorrect: '¡Genial! Luis quedó archivado sin borrar datos y Ana sigue activa.',
        feedbackWrong:
          'Asegúrate de actualizar activo = 0 para id = 1 y filtrar WHERE activo = 1 para ver a Ana.',
        xp: 20,
      },
      {
        id: 'mod-u2-l4-e8',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena las buenas prácticas al retirar un producto que ya tuvo ventas:',
        items: [
          '3. Consultar el catálogo visible filtrando WHERE activo = 1',
          '1. Mantener el producto en la tabla para no romper boletas pasadas',
          '2. Actualizar su columna activo = 0',
        ],
        correctOrder: [
          '1. Mantener el producto en la tabla para no romper boletas pasadas',
          '2. Actualizar su columna activo = 0',
          '3. Consultar el catálogo visible filtrando WHERE activo = 1',
        ],
        hints: [
          'Primero decides no borrarlo físicamente.',
          'Luego lo marcas inactivo.',
          'Al final filtras los activos en tu tienda.',
        ],
        feedbackCorrect: '¡Perfecto! Así trabajan las tiendas reales.',
        feedbackWrong:
          'Primero conservas la fila, luego pones activo = 0 y al final filtras WHERE activo = 1.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U2): Índices (CREATE INDEX)
  // =========================================================================
  {
    id: 'mod-u2-l5',
    courseId: 'modelado-bd',
    unitId: 'mod-u2',
    order: 5,
    title: 'Índices: buscar sin leer todo el libro',
    subtitle: 'Acelera búsquedas frecuentes creando índices en las columnas clave.',
    gancho:
      'Buscas una receta en un libro de 500 páginas. Sin índice lees página por página; con índice vas directo a la página 312.',
    paraQue:
      'Esto sirve para que tus consultas con WHERE sigan siendo instantáneas aunque tu tabla crezca a miles de filas.',
    conceptAnalogy:
      'Un índice en SQL es igual al índice alfabético de un libro. Te lleva directo a la página sin leer toda la tabla.',
    dondeDejaDeParecerse:
      'Ojo: cada índice extra ocupa espacio y frena un poco los INSERT. Crea índices solo en columnas que buscas mucho.',
    analogiaAlternativa:
      'Es como poner pestañas de la A a la Z en un archivero. Encuentras rápido, pero archivar toma un segundo más.',
    contextoLocal: 'Buscar un cliente por teléfono entre 50 000 registros al instante',
    ejemploComentado: {
      title: 'Crear un índice sobre una columna buscada',
      language: 'sql',
      lines: [
        {
          code: 'CREATE INDEX idx_clientes_telefono',
          explanation: 'Da un nombre claro al índice (tabla + columna).',
        },
        {
          code: 'ON clientes (telefono);',
          explanation: 'Acelera búsquedas como WHERE telefono = \'987654321\'.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Definimos un índice nuevo con nombre descriptivo.',
        output: 'Construyendo índice...',
      },
      {
        lineIndex: 1,
        explanation: 'SQL ordena una guía interna por teléfono para saltar directo al resultado.',
        output: 'Búsquedas por teléfono aceleradas',
      },
    ],
    erroresComunes: [
      'Crear índices en todas las columnas sin criterio: ocupa espacio y frena cada INSERT.',
      'Creer que un índice cambia los resultados del SELECT: solo cambia la velocidad.',
    ],
    terminosGlosario: [
      {
        term: 'índice',
        simpleDefinition:
          'Estructura auxiliar creada con CREATE INDEX que acelera las búsquedas en una columna sin leer toda la tabla.',
        example: 'CREATE INDEX idx_clientes_telefono ON clientes (telefono);',
      },
    ],
    resumen: {
      learnedPoints: [
        'Un índice acelera búsquedas frecuentes (WHERE) igual que el índice de un libro.',
        'No cambia los datos devueltos, solo la velocidad de respuesta.',
        'Crea índices solo en columnas que se consultan mucho, no en todas.',
      ],
      nextLessonTeaser:
        'Llegaste al mini proyecto final: construye y prueba el esquema completo de un delivery real.',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'mod-u2-l5-e1',
        type: 'multiple_choice',
        prompt: '¿Para qué sirve crear un índice (`CREATE INDEX`) en una columna de tu tabla?',
        options: [
          { id: 'a', label: 'Para acelerar búsquedas frecuentes sin leer fila por fila', explanation: 'Correcto: salta directo a las filas que coinciden.' },
          { id: 'b', label: 'Para cambiar el texto de los nombres a mayúsculas', explanation: 'Un índice nunca modifica los datos guardados.' },
          { id: 'c', label: 'Para borrar registros viejos automáticamente', explanation: 'No elimina ningún registro.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el índice alfabético de un libro de 500 páginas.',
          'Evita recorrer toda la tabla una por una.',
          'La primera opción lo explica exactamente.',
        ],
        feedbackCorrect: '¡Exacto! Un buen índice convierte segundos en milisegundos.',
        feedbackWrong:
          'CREATE INDEX acelera búsquedas frecuentes evitando leer la tabla entera fila por fila.',
        xp: 10,
      },
      {
        id: 'mod-u2-l5-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa la sentencia para crear un índice sobre `pedidos(cliente_id)`:',
        codeTemplate: 'CREATE ___ idx_pedidos_cliente ___ pedidos (cliente_id);',
        options: ['INDEX', 'ON', 'TABLE'],
        answer: ['INDEX', 'ON'],
        hints: [
          'En inglés, índice es INDEX.',
          'Se crea "sobre" (ON) la tabla pedidos.',
          'Primero INDEX, luego ON.',
        ],
        feedbackCorrect: '¡Muy bien! CREATE INDEX nombre ON tabla (columna);.',
        feedbackWrong:
          'La sintaxis correcta es CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);.',
        xp: 10,
      },
      {
        id: 'mod-u2-l5-e3',
        type: 'multiple_choice',
        prompt: '¿Por qué NO conviene crear índices en absolutamente todas las columnas de una tabla?',
        options: [
          {
            id: 'a',
            label: 'Porque ocupan espacio extra y hacen un poco más lentos los INSERT y UPDATE',
            explanation: 'Correcto: cada índice debe actualizarse cada vez que guardas una fila nueva.',
          },
          {
            id: 'b',
            label: 'Porque SQL prohíbe tener más de un índice por base de datos',
            explanation: 'SQL permite varios índices, pero con criterio.',
          },
          {
            id: 'c',
            label: 'Porque los índices borran los datos de la columna',
            explanation: 'Nunca borran datos.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Si tienes 10 índices, cada nueva fila obliga a actualizar los 10.',
          'La primera opción da la razón exacta.',
        ],
        feedbackCorrect: '¡Exacto! Índices solo donde realmente se busca mucho.',
        feedbackWrong:
          'Cada índice extra ocupa espacio y exige mantenimiento en cada INSERT o UPDATE.',
        xp: 15,
      },
      {
        id: 'mod-u2-l5-e4',
        type: 'match_pairs',
        prompt: 'Une cada columna con si conviene indexarla en una tienda con 50 000 clientes:',
        pairs: [
          { id: 'p1', left: 'clientes.telefono (buscado en cada venta)', right: 'Sí conviene índice' },
          { id: 'p2', left: 'pedidos.cliente_id (usado en filtros)', right: 'Sí conviene índice' },
          { id: 'p3', left: 'notas_largas (casi nunca se filtra)', right: 'No conviene índice' },
        ],
        hints: [
          'Indexa columnas usadas en WHERE todos los días.',
          'Evita indexar textos largos que nunca se filtran.',
          'telefono y cliente_id = Sí; notas_largas = No.',
        ],
        feedbackCorrect: '¡Excelente criterio! Sabes dónde un índice da máximo beneficio.',
        feedbackWrong:
          'Conviene indexar telefono y cliente_id por su uso en filtros; notas_largas no necesita índice.',
        xp: 15,
      },
      {
        id: 'mod-u2-l5-e5',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Toca la línea que explica mal el efecto de crear un índice:',
        lines: [
          '1. CREATE INDEX acelera consultas con WHERE sobre esa columna.',
          '2. Las claves primarias ya suelen contar con un índice automático.',
          '3. Crear un índice cambia los valores guardados dentro de la tabla.',
          '4. Demasiados índices hacen más lentas las inserciones nuevas.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Crear un índice nunca cambia los valores guardados, solo acelera las búsquedas.',
        hints: [
          '¿El índice de un libro cambia la historia de sus capítulos?',
          'Revisa la línea 3.',
          'Un índice nunca modifica los datos.',
        ],
        feedbackCorrect: '¡Bien detectado! Un índice solo mejora la velocidad, nunca altera los datos.',
        feedbackWrong:
          'La línea 3 es falsa: un índice nunca cambia los valores guardados en la tabla.',
        xp: 15,
      },
      {
        id: 'mod-u2-l5-e6',
        type: 'type_code',
        language: 'sql',
        prompt: 'Crea la tabla `socios`, agrega un índice `idx_socios_tel` sobre `socios(telefono)`, inserta a `Mateo` y búscalo por teléfono:',
        starterCode:
          "CREATE TABLE socios (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, telefono TEXT);\nCREATE INDEX idx_socios_tel ON socios (telefono);\nINSERT INTO socios (id, nombre, telefono) VALUES (1, 'Mateo', '911222333');\nSELECT nombre FROM socios WHERE telefono = '911222333';",
        solutionCode:
          "CREATE TABLE socios (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, telefono TEXT);\nCREATE INDEX idx_socios_tel ON socios (telefono);\nINSERT INTO socios (id, nombre, telefono) VALUES (1, 'Mateo', '911222333');\nSELECT nombre FROM socios WHERE telefono = '911222333';",
        tests: [
          { id: 't1', description: 'Crea el índice', assertionCode: 'CREATE INDEX' },
          { id: 't2', description: 'Encuentra a Mateo', expectedStdout: 'Mateo' },
        ],
        hints: [
          'Usa CREATE INDEX idx_socios_tel ON socios (telefono);.',
          'Inserta a Mateo con teléfono 911222333.',
          'El SELECT final debe devolver Mateo.',
        ],
        feedbackCorrect: '¡Genial! Tu índice real fue creado y usado en SQL.',
        feedbackWrong:
          'Revisa CREATE INDEX idx_socios_tel ON socios (telefono); y que el SELECT devuelva Mateo.',
        xp: 20,
      },
      {
        id: 'mod-u2-l5-e7',
        type: 'predict_output',
        language: 'sql',
        prompt: 'Una consulta devuelve `Ana | 95` antes de crear un índice. Creas `CREATE INDEX` y la ejecutas otra vez. ¿Qué devuelve?',
        code: 'SELECT nombre, puntos FROM estudiantes WHERE nombre = \'Ana\';',
        options: ['Exactamente Ana | 95, pero más rápido', 'Ana | 190 (duplicado)', 'Resultado vacío'],
        correctOutput: 'Exactamente Ana | 95, pero más rápido',
        hints: [
          'El índice no altera los resultados, solo la velocidad.',
          'Devuelve exactamente la misma fila.',
          'Exactamente Ana | 95, pero más rápido.',
        ],
        feedbackCorrect: '¡Exacto! Mismo resultado, mayor velocidad.',
        feedbackWrong:
          'Un índice nunca cambia el resultado de una consulta: devuelve Ana | 95 más rápido.',
        xp: 10,
      },
      {
        id: 'mod-u2-l5-e8',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena el proceso práctico para decidir si crear un índice:',
        items: [
          '3. Crear CREATE INDEX solo sobre esa columna',
          '1. Detectar una consulta con WHERE que se usa mucho y está lenta',
          '2. Revisar qué columna se usa dentro del filtro WHERE',
        ],
        correctOrder: [
          '1. Detectar una consulta con WHERE que se usa mucho y está lenta',
          '2. Revisar qué columna se usa dentro del filtro WHERE',
          '3. Crear CREATE INDEX solo sobre esa columna',
        ],
        hints: [
          'Primero identificas qué consulta está lenta.',
          'Luego ves qué columna filtra el WHERE.',
          'Al final creas el índice solo ahí.',
        ],
        feedbackCorrect: '¡Dominado! Así optimizan los ingenieros de datos reales.',
        feedbackWrong:
          'Primero detectas la consulta lenta, revisas la columna del WHERE y creas el índice solo allí.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U2): Esquema completo de pedidos de delivery
  // =========================================================================
  {
    id: 'mod-u2-l6',
    courseId: 'modelado-bd',
    unitId: 'mod-u2',
    order: 6,
    title: 'Mini proyecto: delivery completo en SQL',
    subtitle: 'Integra 1:N, N:M, FOREIGN KEY, RESTRICT, borrado lógico e índices en SQL real.',
    gancho:
      'Tu bodega creció y ahora hace entregas por delivery. Vas a construir el esquema profesional completo de 4 tablas.',
    paraQue:
      'Esto sirve para unir todo el curso en un esquema real que podrías usar en cualquier aplicación de pedidos.',
    conceptAnalogy:
      'Tu delivery es un edificio de 4 habitaciones conectadas. Une clientes, productos, pedidos (1:N) y detalle_pedido (N:M), con candados e índices.',
    dondeDejaDeParecerse:
      'Ojo: un buen diseño se prueba primero con 2 filas. Luego escala sin cambios a miles de pedidos reales.',
    analogiaAlternativa:
      'Es la versión profesional de tu cuaderno de entregas: cero datos duplicados, historial protegido y búsquedas al instante.',
    contextoLocal: 'Sistema real de pedidos y entregas a domicilio de una bodega',
    ejemploComentado: {
      title: 'Las 4 tablas del delivery',
      language: 'sql',
      lines: [
        {
          code: 'clientes (1) ---> pedidos (N)',
          explanation: 'Relación 1:N con ON DELETE RESTRICT y borrado lógico activo.',
        },
        {
          code: 'pedidos (N) <--- detalle_pedido ---> (M) productos',
          explanation: 'Tabla puente N:M con cantidad y precio_cobrado histórico.',
        },
        {
          code: 'CREATE INDEX idx_pedidos_cliente ON pedidos(cliente_id);',
          explanation: 'Acelera consultar el historial de compras de cualquier cliente.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Un cliente puede tener muchos pedidos; nunca se borran sus boletas.',
        output: 'Relación 1:N protegida',
      },
      {
        lineIndex: 1,
        explanation: 'detalle_pedido une pedidos con productos guardando cantidad y precio histórico.',
        output: 'Relación N:M lista',
      },
      {
        lineIndex: 2,
        explanation: 'El índice en pedidos(cliente_id) mantiene rápidas las consultas.',
        output: 'Esquema completo listo',
      },
    ],
    erroresComunes: [
      'Olvidar guardar el precio histórico en detalle_pedido.',
      'Usar ON DELETE CASCADE entre clientes y pedidos.',
    ],
    terminosGlosario: [
      {
        term: 'modelo relacional',
        simpleDefinition:
          'Diseño de base de datos compuesto por tablas normalizadas enlazadas mediante claves primarias y foráneas.',
        example: 'clientes -> pedidos -> detalle_pedido <- productos',
      },
    ],
    resumen: {
      learnedPoints: [
        'Diseñaste un esquema relacional completo de 4 tablas sin duplicados.',
        'Combinaste relaciones 1:N, tabla puente N:M, candados e índices reales.',
        'Protegiste el historial contable con RESTRICT y borrado lógico.',
      ],
      nextLessonTeaser:
        '¡Completaste Modelado de bases de datos! Estás listo para NoSQL o APIs REST.',
    },
    estimatedMinutes: 6,
    xpReward: 55,
    isMiniProject: true,
    exercises: [
      {
        id: 'mod-u2-l6-e1',
        type: 'match_pairs',
        prompt: 'Paso 1 del proyecto: clasifica cada relación del sistema de delivery:',
        pairs: [
          { id: 'p1', left: 'clientes y pedidos', right: 'Uno a muchos (1:N)' },
          { id: 'p2', left: 'pedidos y productos', right: 'Muchos a muchos (N:M)' },
          { id: 'p3', left: 'detalle_pedido', right: 'Tabla puente del N:M' },
        ],
        hints: [
          'Un cliente hace muchos pedidos (1:N).',
          'Pedidos y productos se cruzan en ambos sentidos (N:M).',
          'detalle_pedido es la tabla puente.',
        ],
        feedbackCorrect: '¡Arranque perfecto! Arquitectura de 4 tablas clara.',
        feedbackWrong:
          'clientes-pedidos es 1:N, pedidos-productos es N:M y detalle_pedido es la tabla puente.',
        xp: 15,
      },
      {
        id: 'mod-u2-l6-e2',
        type: 'multiple_choice',
        prompt: 'Paso 2: ¿por qué guardamos `precio_cobrado` dentro de `detalle_pedido` si `productos` ya tiene `precio`?',
        options: [
          {
            id: 'a',
            label: 'Para que los pedidos pasados conserven el precio de ese día si mañana cambia el catálogo',
            explanation: 'Correcto: protege tu contabilidad histórica.',
          },
          {
            id: 'b',
            label: 'Porque SQL prohíbe leer dos tablas',
            explanation: 'SQL lee varias tablas sin problema; es un tema contable.',
          },
          {
            id: 'c',
            label: 'Para ocupar más espacio en disco',
            explanation: 'Tiene una razón contable precisa.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la lección de normalización y el ejemplo del precio del pan.',
          'El catálogo cambia mañana, pero la boleta de ayer no.',
          'La primera opción lo explica exactamente.',
        ],
        feedbackCorrect: '¡Criterio de oro! Contabilidad a prueba de cambios de precio.',
        feedbackWrong:
          'precio_cobrado conserva el precio histórico de ese día aunque el catálogo suba después.',
        xp: 15,
      },
      {
        id: 'mod-u2-l6-e3',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Paso 3: protege la relación `clientes -> pedidos` para que nunca se borre un cliente con pedidos:',
        codeTemplate: 'FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE ___',
        options: ['RESTRICT', 'CASCADE', 'NULL'],
        answer: 'RESTRICT',
        hints: [
          'No quieres efecto dominó sobre ventas cobradas.',
          'Necesitas bloquear el borrado.',
          'Toca RESTRICT.',
        ],
        feedbackCorrect: '¡Exacto! RESTRICT protege tus pedidos históricos.',
        feedbackWrong:
          'Para impedir borrar un cliente que tiene pedidos se usa ON DELETE RESTRICT.',
        xp: 10,
      },
      {
        id: 'mod-u2-l6-e4',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Paso 4: toca la línea que olvidó activar la vigilancia de claves foráneas en SQLite:',
        lines: [
          'PRAGMA foreign_keys = OFF;',
          'CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);',
          'CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER REFERENCES clientes(id));',
          'CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);',
        ],
        bugLineIndex: 0,
        fixedLine: 'PRAGMA foreign_keys = ON;',
        hints: [
          'Mira la primera línea con atención.',
          '¿Dice ON o OFF?',
          'Debe ser PRAGMA foreign_keys = ON;.',
        ],
        feedbackCorrect: '¡Atrapado! En OFF dejaría pasar pedidos huérfanos.',
        feedbackWrong:
          'La línea 1 tiene PRAGMA foreign_keys = OFF; debe estar en ON.',
        xp: 15,
      },
      {
        id: 'mod-u2-l6-e5',
        type: 'multiple_choice',
        prompt: 'Paso 5: la pantalla "Mis pedidos" consulta todo el día `WHERE cliente_id = ?`. ¿Qué índice acelera esa pantalla?',
        options: [
          { id: 'a', label: 'CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);', explanation: 'Correcto: indexa justo la columna del filtro WHERE.' },
          { id: 'b', label: 'CREATE INDEX idx_notas ON clientes (notas_internas);', explanation: 'Esa columna no se usa en la consulta de pedidos.' },
          { id: 'c', label: 'DELETE INDEX pedidos;', explanation: 'No acelera ninguna búsqueda.' },
        ],
        correctOptionId: 'a',
        hints: [
          'El índice siempre va sobre la tabla y columna del WHERE.',
          'La tabla es pedidos y la columna es cliente_id.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Muy bien! Índice exacto para la consulta más usada.',
        feedbackWrong:
          'Para acelerar WHERE cliente_id = ? en pedidos se indexa pedidos(cliente_id).',
        xp: 10,
      },
      {
        id: 'mod-u2-l6-e6',
        type: 'reorder',
        language: 'sql',
        prompt: 'Paso 6: ordena la creación e inserción de las 4 tablas del delivery sin errores de clave foránea:',
        items: [
          '4. Insertar filas en detalle_pedido',
          '2. Insertar el pedido en pedidos',
          '1. Insertar cliente en clientes y producto en productos',
          '3. Crear el índice idx_pedidos_cliente',
        ],
        correctOrder: [
          '1. Insertar cliente en clientes y producto en productos',
          '2. Insertar el pedido en pedidos',
          '3. Crear el índice idx_pedidos_cliente',
          '4. Insertar filas en detalle_pedido',
        ],
        hints: [
          'Primero deben existir las entidades padre: clientes y productos.',
          'Luego el pedido que apunta al cliente.',
          'Al final el detalle que apunta al pedido y al producto.',
        ],
        feedbackCorrect: '¡Perfecto! Padres primero, puente al final.',
        feedbackWrong:
          'Primero van clientes y productos, luego pedidos, luego el índice y al final detalle_pedido.',
        xp: 15,
      },
      {
        id: 'mod-u2-l6-e7',
        type: 'predict_output',
        language: 'sql',
        prompt: 'Paso 7: un pedido tiene 2 panes a S/ 0.50 y 1 leche a S/ 5.00 en `detalle_pedido`. ¿Cuánto devuelve `SELECT SUM(cantidad * precio_cobrado) FROM detalle_pedido;`?',
        code: 'Filas: (cant=2, precio=0.50) y (cant=1, precio=5.00)\nSELECT SUM(cantidad * precio_cobrado) FROM detalle_pedido;',
        options: ['6', '5.5', '3'],
        correctOutput: '6',
        hints: [
          '2 * 0.50 = 1.00.',
          '1 * 5.00 = 5.00.',
          '1.00 + 5.00 = 6.',
        ],
        feedbackCorrect: '¡Exacto! El total del pedido es S/ 6.',
        feedbackWrong:
          'Multiplica cantidad por precio_cobrado en cada fila (1 + 5) y suma: el total es 6.',
        xp: 10,
      },
      {
        id: 'mod-u2-l6-e8',
        type: 'mini_project',
        language: 'sql',
        prompt: 'Ejecuta el esquema completo del delivery con 4 tablas, claves foráneas e índice:',
        title: 'Esquema completo de delivery en SQL real',
        brief:
          'Activa claves foráneas, crea clientes, productos, pedidos, detalle_pedido y el índice idx_pedidos_cliente; inserta un pedido con 2 panes (S/ 0.50) y 1 leche (S/ 5.00) y calcula el total (6).',
        starterCode:
          "PRAGMA foreign_keys = ON;\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, activo INTEGER DEFAULT 1);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, precio REAL CHECK (precio > 0));\nCREATE TABLE pedidos (\n  id INTEGER PRIMARY KEY,\n  cliente_id INTEGER NOT NULL,\n  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE RESTRICT\n);\nCREATE TABLE detalle_pedido (\n  pedido_id INTEGER NOT NULL REFERENCES pedidos(id),\n  producto_id INTEGER NOT NULL REFERENCES productos(id),\n  cantidad INTEGER NOT NULL CHECK (cantidad > 0),\n  precio_cobrado REAL NOT NULL CHECK (precio_cobrado > 0)\n);\nCREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);\nINSERT INTO clientes (id, nombre) VALUES (1, 'Rosa');\nINSERT INTO productos (id, nombre, precio) VALUES (1, 'Pan', 0.5), (2, 'Leche', 5.0);\nINSERT INTO pedidos (id, cliente_id) VALUES (1, 1);\nINSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_cobrado) VALUES (1, 1, 2, 0.5), (1, 2, 1, 5.0);\nSELECT SUM(cantidad * precio_cobrado) AS total FROM detalle_pedido WHERE pedido_id = 1;",
        solutionCode:
          "PRAGMA foreign_keys = ON;\nCREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, activo INTEGER DEFAULT 1);\nCREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, precio REAL CHECK (precio > 0));\nCREATE TABLE pedidos (\n  id INTEGER PRIMARY KEY,\n  cliente_id INTEGER NOT NULL,\n  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE RESTRICT\n);\nCREATE TABLE detalle_pedido (\n  pedido_id INTEGER NOT NULL REFERENCES pedidos(id),\n  producto_id INTEGER NOT NULL REFERENCES productos(id),\n  cantidad INTEGER NOT NULL CHECK (cantidad > 0),\n  precio_cobrado REAL NOT NULL CHECK (precio_cobrado > 0)\n);\nCREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);\nINSERT INTO clientes (id, nombre) VALUES (1, 'Rosa');\nINSERT INTO productos (id, nombre, precio) VALUES (1, 'Pan', 0.5), (2, 'Leche', 5.0);\nINSERT INTO pedidos (id, cliente_id) VALUES (1, 1);\nINSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_cobrado) VALUES (1, 1, 2, 0.5), (1, 2, 1, 5.0);\nSELECT SUM(cantidad * precio_cobrado) AS total FROM detalle_pedido WHERE pedido_id = 1;",
        checklist: [
          'Activar PRAGMA foreign_keys = ON',
          'Crear las 4 tablas con RESTRICT y tabla puente detalle_pedido',
          'Crear el índice idx_pedidos_cliente y devolver total 6',
        ],
        tests: [
          { id: 't1', description: 'Activa foreign_keys', assertionCode: 'PRAGMA foreign_keys = ON' },
          { id: 't2', description: 'Usa ON DELETE RESTRICT', assertionCode: 'ON DELETE RESTRICT' },
          { id: 't3', description: 'Crea el índice', assertionCode: 'CREATE INDEX' },
          { id: 't4', description: 'Devuelve total 6', expectedStdout: '6' },
        ],
        hints: [
          'Verifica que las 4 tablas se creen en orden: clientes, productos, pedidos, detalle_pedido.',
          'Inserta padres antes que hijos.',
          'La consulta SUM(cantidad * precio_cobrado) debe devolver 6.',
        ],
        feedbackCorrect: '¡Curso completado! Diseñaste y ejecutaste un esquema relacional profesional en SQL real.',
        feedbackWrong:
          'Revisa PRAGMA foreign_keys = ON, las 4 tablas, el índice y que la suma final devuelva 6.',
        xp: 35,
      },
    ],
  },
];
