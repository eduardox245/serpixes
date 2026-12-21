import type { Lesson } from '@/features/exercises/schema';

export const MODELADO_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: De libreta en papel a entidades y columnas
  // =========================================================================
  {
    id: 'mod-u1-l1',
    courseId: 'modelado-bd',
    unitId: 'mod-u1',
    order: 1,
    title: 'Entidades y columnas: ordenar tu libreta',
    subtitle: 'Convierte apuntes sueltos de un negocio en tablas claras y bien separadas.',
    gancho:
      'En una libreta anotas clientes, ventas y proveedores mezclados en la misma hoja. Luego buscar un dato toma media hora.',
    paraQue:
      'Esto sirve para separar la información de cualquier negocio en tablas ordenadas antes de escribir SQL.',
    conceptAnalogy:
      'Modelar datos es organizar un archivero. Cada cajón es una tabla (entidad) y cada casilla de la ficha es una columna (atributo).',
    dondeDejaDeParecerse:
      'Ojo: en un papel puedes escribir una nota larga en cualquier margen. En una tabla, cada columna guarda un solo dato concreto.',
    analogiaAlternativa:
      'Piensa en hojas separadas de Excel: una hoja solo para Clientes y otra hoja solo para Productos.',
    contextoLocal: 'Pasar las anotaciones de una bodega de cuaderno a tablas limpias',
    ejemploComentado: {
      title: 'Una entidad bien definida: productos',
      language: 'sql',
      lines: [
        {
          code: '-- Tabla (entidad): productos',
          explanation: 'Guarda solo cosas del mismo tipo: los productos de la bodega.',
        },
        {
          code: 'id | nombre        | precio | stock',
          explanation: 'Cada columna almacena un solo dato claro del producto.',
        },
        {
          code: '1  | Pan francés   | 0.40   | 50',
          explanation: 'Cada fila representa un producto real concreto.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Primero eliges qué objeto real vas a guardar: productos.',
        output: 'Entidad definida: productos',
      },
      {
        lineIndex: 1,
        explanation: 'Decides qué datos simples describen a cada producto.',
        output: '4 columnas claras',
      },
      {
        lineIndex: 2,
        explanation: 'Cada fila llena exactamente una casilla por columna.',
        output: 'Fila 1 guardada sin mezcla',
      },
    ],
    erroresComunes: [
      'Juntar dos datos en una sola columna (como "nombre_y_telefono"): luego es muy difícil buscar o filtrar.',
      'Mezclar clientes y productos en la misma tabla.',
    ],
    terminosGlosario: [
      {
        term: 'entidad',
        simpleDefinition:
          'Objeto o concepto real sobre el que guardamos datos en una tabla propia, como clientes o productos.',
        example: 'Tabla clientes, tabla productos',
      },
      {
        term: 'atributo',
        simpleDefinition:
          'Cada dato individual o columna que describe a una entidad, como nombre o precio.',
        example: 'precio, stock, telefono',
      },
    ],
    resumen: {
      learnedPoints: [
        'Cada tipo de objeto del negocio (clientes, productos) va en su propia tabla.',
        'Cada columna guarda un solo dato concreto, sin mezclar valores.',
        'Separar bien entidades y columnas hace las consultas rápidas y simples.',
      ],
      nextLessonTeaser:
        'En la próxima lección pondrás un DNI único a cada fila con PRIMARY KEY.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'mod-u1-l1-e1',
        type: 'multiple_choice',
        prompt: 'Según la analogía del archivero, ¿qué representa una tabla (entidad)?',
        options: [
          { id: 'a', label: 'Un cajón dedicado a un solo tipo de cosa (ej. solo clientes)', explanation: 'Correcto: cada entidad agrupa registros del mismo tipo.' },
          { id: 'b', label: 'Una hoja con todos los apuntes del negocio mezclados', explanation: 'Mezclar todo genera desorden y duplicados.' },
          { id: 'c', label: 'Un único número suelto sin nombre', explanation: 'Una tabla agrupa filas y columnas con estructura.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el archivero con cajones etiquetados.',
          'Un cajón guarda solo clientes; otro cajón guarda solo productos.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Cada cajón (tabla) guarda una sola entidad.',
        feedbackWrong:
          'En el archivero, cada tabla es un cajón dedicado a un solo tipo de objeto, como clientes o productos.',
        xp: 10,
      },
      {
        id: 'mod-u1-l1-e2',
        type: 'match_pairs',
        prompt: 'Une cada concepto de modelado con su equivalente en el archivero:',
        pairs: [
          { id: 'p1', left: 'Entidad (tabla)', right: 'Cajón de Clientes' },
          { id: 'p2', left: 'Atributo (columna)', right: 'Casilla de Teléfono' },
          { id: 'p3', left: 'Registro (fila)', right: 'Ficha completa de Rosa' },
        ],
        hints: [
          'La entidad es el cajón completo.',
          'Cada ficha individual es una fila.',
          'Entidad = cajón, Atributo = casilla, Registro = ficha.',
        ],
        feedbackCorrect: '¡Clarísimo! Esas tres palabras son la base del modelado.',
        feedbackWrong:
          'Entidad es el cajón (tabla), atributo es la casilla (columna) y registro es la ficha (fila).',
        xp: 15,
      },
      {
        id: 'mod-u1-l1-e3',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Toca la línea que mezcla dos datos distintos en una sola columna:',
        lines: [
          '1. id INTEGER',
          '2. nombre TEXT',
          '3. telefono_y_direccion TEXT',
          '4. activo INTEGER',
        ],
        bugLineIndex: 2,
        fixedLine: '3. telefono TEXT, direccion TEXT',
        hints: [
          'Cada columna debe guardar un solo dato concreto.',
          'Mira el nombre de la columna en la línea 3.',
          'telefono_y_direccion mezcla dos datos que deben ir separados.',
        ],
        feedbackCorrect: '¡Buen ojo! Separar teléfono y dirección facilita buscar y actualizar.',
        feedbackWrong:
          'La línea 3 mezcla teléfono y dirección en una misma casilla; deben ser dos columnas separadas.',
        xp: 15,
      },
      {
        id: 'mod-u1-l1-e4',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa la regla básica de diseño de columnas:',
        codeTemplate: 'Cada ___ guarda un solo tipo de objeto y cada ___ guarda un solo dato.',
        options: ['tabla', 'columna', 'contraseña'],
        answer: ['tabla', 'columna'],
        hints: [
          'El cajón se llama tabla.',
          'Cada casilla individual se llama columna.',
          'Primero tabla, luego columna.',
        ],
        feedbackCorrect: '¡Perfecto! Regla de oro del diseño de bases de datos.',
        feedbackWrong:
          'Cada tabla guarda un tipo de objeto y cada columna guarda un solo dato.',
        xp: 10,
      },
      {
        id: 'mod-u1-l1-e5',
        type: 'multiple_choice',
        prompt: 'Tienes una veterinaria que registra dueños y mascotas. ¿Cuántas tablas separadas conviene crear para empezar?',
        options: [
          { id: 'a', label: 'Dos tablas: duenos y mascotas', explanation: 'Correcto: son dos entidades distintas con atributos propios.' },
          { id: 'b', label: 'Una sola tabla con todo mezclado', explanation: 'Si un dueño tiene 3 mascotas repetirías sus datos 3 veces.' },
          { id: 'c', label: 'Diez tablas vacías sin columnas', explanation: 'Solo creas las tablas que representan entidades reales.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Dueños y mascotas son dos conceptos distintos.',
          'Un mismo dueño puede tener varias mascotas.',
          'Dos tablas separadas: duenos y mascotas.',
        ],
        feedbackCorrect: '¡Muy bien! Separar dueños y mascotas evita repetir teléfonos y direcciones.',
        feedbackWrong:
          'Dueños y mascotas son dos entidades distintas, así que van en dos tablas separadas.',
        xp: 10,
      },
      {
        id: 'mod-u1-l1-e6',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena los pasos para modelar una libreta de bodega:',
        items: [
          '3. Anotar filas de ejemplo para comprobar que todo encaja',
          '1. Identificar las entidades (clientes, productos)',
          '2. Definir las columnas de cada entidad',
        ],
        correctOrder: [
          '1. Identificar las entidades (clientes, productos)',
          '2. Definir las columnas de cada entidad',
          '3. Anotar filas de ejemplo para comprobar que todo encaja',
        ],
        hints: [
          'Primero decides qué cajones necesitas.',
          'Luego decides qué casillas tiene cada cajón.',
          'Al final pruebas con filas de ejemplo.',
        ],
        feedbackCorrect: '¡Excelente! Entidades -> Columnas -> Filas de prueba.',
        feedbackWrong:
          'El orden correcto es: identificar entidades, definir columnas y probar con filas de ejemplo.',
        xp: 15,
      },
      {
        id: 'mod-u1-l1-e7',
        type: 'predict_output',
        language: 'sql',
        prompt: 'Guardas "Juan Pérez - 999888777" en una sola columna "cliente". Luego quieres filtrar solo por teléfono. ¿Qué problema ocurre?',
        code: 'cliente = "Juan Pérez - 999888777"',
        options: [
          'Es difícil y lento porque el teléfono está mezclado con el nombre',
          'SQL separa el nombre y el teléfono automáticamente sin error',
          'Se borra el nombre de Juan Pérez',
        ],
        correctOutput: 'Es difícil y lento porque el teléfono está mezclado con el nombre',
        hints: [
          'Recuerda los errores comunes de esta lección.',
          'Cuando dos datos están pegados en un solo texto, filtrar se complica.',
          'La primera opción describe el problema real.',
        ],
        feedbackCorrect: '¡Exacto! Por eso siempre separamos nombre y teléfono en columnas propias.',
        feedbackWrong:
          'Al mezclar nombre y teléfono en una misma columna, buscar solo por teléfono se vuelve difícil y lento.',
        xp: 10,
      },
      {
        id: 'mod-u1-l1-e8',
        type: 'multiple_choice',
        prompt: '¿Cuál de estos conjuntos de columnas describe bien la entidad "productos" de una bodega?',
        options: [
          { id: 'a', label: 'id, nombre, precio, stock', explanation: 'Correcto: cada columna guarda un solo dato propio del producto.' },
          { id: 'b', label: 'nombre_cliente, cumpleanos_cliente, direccion_cliente', explanation: 'Esos atributos pertenecen a clientes, no a productos.' },
          { id: 'c', label: 'todo_junto_texto', explanation: 'Mezclar todo en una sola columna rompe el diseño.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca atributos que describan únicamente a un producto.',
          'Descarta atributos de clientes o columnas mezcladas.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Listo! Ya sabes diseñar entidades y columnas limpias.',
        feedbackWrong:
          'id, nombre, precio y stock son los atributos claros y separados de un producto.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2: Claves primarias (PRIMARY KEY)
  // =========================================================================
  {
    id: 'mod-u1-l2',
    courseId: 'modelado-bd',
    unitId: 'mod-u1',
    order: 2,
    title: 'PRIMARY KEY: el DNI de cada fila',
    subtitle: 'Identifica cada registro sin confusiones aunque dos personas tengan el mismo nombre.',
    gancho:
      'En tu bodega hay dos clientes llamados "Carlos Ruiz". Si solo anotas el nombre, ¿a cuál le cobras el fiado?',
    paraQue:
      'Esto sirve para darle a cada fila un código único e irrepetible que nunca se confunde.',
    conceptAnalogy:
      'Una clave primaria (PRIMARY KEY) es el DNI de cada fila. Dos personas pueden llamarse igual, pero jamás tienen el mismo DNI.',
    dondeDejaDeParecerse:
      'Ojo: el DNI de una persona es largo y privado. En tablas internas solemos usar un número simple correlativo (`id`: 1, 2, 3) que la base de datos asigna sola.',
    analogiaAlternativa:
      'Es como el ticket en la panadería. Aunque dos personas pidan pan francés, cada ticket lleva su propio número.',
    contextoLocal: 'Distinguir dos clientes homónimos en el registro de una bodega',
    ejemploComentado: {
      title: 'Definir una clave primaria en SQL',
      language: 'sql',
      lines: [
        {
          code: 'CREATE TABLE clientes (',
          explanation: 'Inicia la definición de la tabla clientes.',
        },
        {
          code: '  id INTEGER PRIMARY KEY,',
          explanation: 'Convierte id en el DNI único de cada fila: no se repite ni queda vacío.',
        },
        {
          code: '  nombre TEXT NOT NULL',
          explanation: 'El nombre sí puede repetirse entre dos clientes distintos.',
        },
        {
          code: ');',
          explanation: 'Cierra la creación de la tabla.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Abrimos un cajón nuevo llamado clientes.',
        output: 'Creando tabla clientes...',
      },
      {
        lineIndex: 1,
        explanation: 'Marcamos id como PRIMARY KEY: la base de datos bloqueará duplicados.',
        output: 'Clave primaria: id',
      },
      {
        lineIndex: 2,
        explanation: 'Agregamos la columna nombre para guardar el texto del cliente.',
        output: 'Tabla clientes lista',
      },
    ],
    erroresComunes: [
      'Usar el nombre como clave primaria: fallará apenas lleguen dos personas llamadas igual.',
      'Intentar insertar dos filas con el mismo id: la base de datos rechaza el duplicado.',
    ],
    terminosGlosario: [
      {
        term: 'clave primaria',
        simpleDefinition:
          'Columna (PRIMARY KEY) que identifica de forma única a cada fila de una tabla sin repetirse ni quedar vacía.',
        example: 'id INTEGER PRIMARY KEY',
      },
    ],
    resumen: {
      learnedPoints: [
        'PRIMARY KEY identifica de forma única a cada fila de la tabla.',
        'Nunca acepta valores repetidos ni vacíos (NULL).',
        'Usar un id numérico simple evita problemas con nombres repetidos.',
      ],
      nextLessonTeaser:
        'En la próxima lección pondrás candados a tus columnas con NOT NULL, UNIQUE y CHECK.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'mod-u1-l2-e1',
        type: 'multiple_choice',
        prompt: '¿Qué dos reglas cumple siempre una columna marcada como PRIMARY KEY?',
        options: [
          { id: 'a', label: 'No se puede repetir y no puede quedar vacía', explanation: 'Correcto: cada fila tiene su identificador único y obligatorio.' },
          { id: 'b', label: 'Debe guardar solo nombres largos', explanation: 'Suele ser un código o número único, no un nombre.' },
          { id: 'c', label: 'Puede repetirse hasta diez veces', explanation: 'Nunca admite duplicados.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el DNI de cada persona.',
          'Nadie puede tener DNI repetido ni estar sin código en la tabla.',
          'La primera opción resume ambas reglas.',
        ],
        feedbackCorrect: '¡Exacto! Único y obligatorio: las dos reglas de PRIMARY KEY.',
        feedbackWrong:
          'Una clave primaria (PRIMARY KEY) jamás puede repetirse ni quedar vacía.',
        xp: 10,
      },
      {
        id: 'mod-u1-l2-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa la definición para que id sea la clave primaria:',
        codeTemplate: 'CREATE TABLE productos (id INTEGER ___ ___, nombre TEXT);',
        options: ['PRIMARY', 'KEY', 'TEXT'],
        answer: ['PRIMARY', 'KEY'],
        hints: [
          'En inglés, clave primaria se escribe con dos palabras.',
          'Primera palabra: PRIMARY.',
          'Completa con PRIMARY KEY.',
        ],
        feedbackCorrect: '¡Muy bien! id INTEGER PRIMARY KEY es el estándar más usado.',
        feedbackWrong:
          'En SQL la clave primaria se declara con las palabras PRIMARY KEY.',
        xp: 10,
      },
      {
        id: 'mod-u1-l2-e3',
        type: 'multiple_choice',
        prompt: '¿Por qué es mala idea usar la columna "nombre" como PRIMARY KEY en una tabla de clientes?',
        options: [
          { id: 'a', label: 'Porque dos clientes distintos pueden llamarse igual y daría error', explanation: 'Correcto: los nombres se repiten en la vida real.' },
          { id: 'b', label: 'Porque SQL no permite guardar texto', explanation: 'SQL guarda texto sin problemas, pero los nombres se repiten.' },
          { id: 'c', label: 'Porque los nombres ocupan cero espacio', explanation: 'El problema real es que no son únicos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda a los dos clientes llamados "Carlos Ruiz".',
          'Una clave primaria rechaza cualquier valor repetido.',
          'La opción A explica el fallo real.',
        ],
        feedbackCorrect: '¡Exacto! Por eso creamos una columna id propia.',
        feedbackWrong:
          'Como dos personas pueden llamarse igual, usar nombre como PRIMARY KEY fallaría con homónimos.',
        xp: 10,
      },
      {
        id: 'mod-u1-l2-e4',
        type: 'predict_output',
        language: 'sql',
        prompt: 'La tabla clientes ya tiene id = 1 ("Carlos"). Intentas insertar otra fila con id = 1 ("Rosa"). ¿Qué hace SQL?',
        code: 'INSERT INTO clientes (id, nombre) VALUES (1, \'Rosa\');',
        options: [
          'Rechaza la inserción por clave primaria duplicada',
          'Borra a Carlos sin avisar',
          'Guarda a ambos con el mismo id 1',
        ],
        correctOutput: 'Rechaza la inserción por clave primaria duplicada',
        hints: [
          'PRIMARY KEY protege la tabla contra duplicados.',
          'Nunca guarda dos filas con id = 1.',
          'Rechaza la inserción con un error de unicidad.',
        ],
        feedbackCorrect: '¡Muy bien! La base de datos actúa como guardián automático.',
        feedbackWrong:
          'Al intentar repetir id = 1, SQL rechaza la inserción para proteger la unicidad de la clave primaria.',
        xp: 15,
      },
      {
        id: 'mod-u1-l2-e5',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Toca la línea que intentará romper la regla de PRIMARY KEY:',
        lines: [
          'INSERT INTO clientes (id, nombre) VALUES (1, \'Ana\');',
          'INSERT INTO clientes (id, nombre) VALUES (2, \'Luis\');',
          'INSERT INTO clientes (id, nombre) VALUES (2, \'Rosa\');',
          'INSERT INTO clientes (id, nombre) VALUES (3, \'Mateo\');',
        ],
        bugLineIndex: 2,
        fixedLine: "INSERT INTO clientes (id, nombre) VALUES (4, 'Rosa');",
        hints: [
          'Mira los números de id en cada línea.',
          '¿Qué número aparece dos veces?',
          'El id 2 se repite en la línea 3.',
        ],
        feedbackCorrect: '¡Atrapado! El id 2 ya pertenecía a Luis.',
        feedbackWrong:
          'En la línea 3 se repite el id 2, que ya fue usado en la línea anterior.',
        xp: 15,
      },
      {
        id: 'mod-u1-l2-e6',
        type: 'match_pairs',
        prompt: 'Une cada columna con si sirve o no como clave primaria:',
        pairs: [
          { id: 'p1', left: 'id correlativo (1, 2, 3)', right: 'Sí: único y nunca cambia' },
          { id: 'p2', left: 'Nombre del cliente', right: 'No: varias personas se llaman igual' },
          { id: 'p3', left: 'Distrito donde vive', right: 'No: miles comparten distrito' },
        ],
        hints: [
          'Solo sirve algo que jamás se repita entre dos filas.',
          'Nombre y distrito se repiten mucho.',
          'id = Sí; Nombre y Distrito = No.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya sabes elegir claves primarias sólidas.',
        feedbackWrong:
          'Solo el id correlativo garantiza unicidad; nombre y distrito se repiten entre clientes.',
        xp: 15,
      },
      {
        id: 'mod-u1-l2-e7',
        type: 'type_code',
        language: 'sql',
        prompt: 'Crea una tabla `productos` con `id INTEGER PRIMARY KEY` y `nombre TEXT`, inserta un producto y muéstralo con `SELECT`:',
        starterCode:
          "CREATE TABLE productos (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT\n);\nINSERT INTO productos (id, nombre) VALUES (1, 'Pan');\nSELECT nombre FROM productos;",
        solutionCode:
          "CREATE TABLE productos (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT\n);\nINSERT INTO productos (id, nombre) VALUES (1, 'Pan');\nSELECT nombre FROM productos;",
        tests: [
          { id: 't1', description: 'Define PRIMARY KEY', assertionCode: 'PRIMARY KEY' },
          { id: 't2', description: 'Muestra Pan en el resultado', expectedStdout: 'Pan' },
        ],
        hints: [
          'El código base ya crea la tabla con PRIMARY KEY e inserta Pan.',
          'Ejecuta y verifica que la salida muestre Pan.',
          'Asegúrate de conservar PRIMARY KEY y SELECT nombre FROM productos;',
        ],
        feedbackCorrect: '¡Genial! Acabas de crear y consultar tu primera tabla real con PRIMARY KEY.',
        feedbackWrong:
          'Revisa que tu SQL incluya PRIMARY KEY, inserte el producto y haga SELECT nombre FROM productos;.',
        xp: 20,
      },
      {
        id: 'mod-u1-l2-e8',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena las líneas para crear la tabla `mascotas` con clave primaria:',
        items: [
          '  nombre TEXT',
          'CREATE TABLE mascotas (',
          ');',
          '  id INTEGER PRIMARY KEY,',
        ],
        correctOrder: [
          'CREATE TABLE mascotas (',
          '  id INTEGER PRIMARY KEY,',
          '  nombre TEXT',
          ');',
        ],
        hints: [
          'Siempre empieza por CREATE TABLE.',
          'La columna con coma va antes de la última columna sin coma.',
          'Termina con );.',
        ],
        feedbackCorrect: '¡Perfecto! Sintaxis limpia y ordenada.',
        feedbackWrong:
          'El orden es: CREATE TABLE mascotas (, id INTEGER PRIMARY KEY,, nombre TEXT, );.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3: Reglas de columna (NOT NULL, UNIQUE, CHECK)
  // =========================================================================
  {
    id: 'mod-u1-l3',
    courseId: 'modelado-bd',
    unitId: 'mod-u1',
    order: 3,
    title: 'Candados: NOT NULL, UNIQUE y CHECK',
    subtitle: 'Evita que entren precios negativos, correos repetidos o campos vacíos a tus tablas.',
    gancho:
      'Alguien registra un producto sin nombre y con precio "-5 soles" por apuro. Al fin del mes las cuentas no cuadran.',
    paraQue:
      'Esto sirve para que la propia base de datos rechace datos imposibles antes de guardarlos.',
    conceptAnalogy:
      'Las restricciones son guardias en la puerta del archivero. NOT NULL impide vacíos, UNIQUE impide repetidos y CHECK valida condiciones.',
    dondeDejaDeParecerse:
      'Ojo: estos candados validan reglas de formato y rango, pero no saben si escribiste mal el apellido de un cliente.',
    analogiaAlternativa:
      'Es como un formulario bancario con casillas obligatorias (*) y una regla que prohíbe poner montos menores a cero.',
    contextoLocal: 'Evitar precios negativos o productos sin nombre en el inventario de tu bodega',
    ejemploComentado: {
      title: 'Tres candados en una misma tabla',
      language: 'sql',
      lines: [
        {
          code: 'nombre TEXT NOT NULL,',
          explanation: 'Prohíbe dejar el nombre vacío.',
        },
        {
          code: 'codigo TEXT UNIQUE,',
          explanation: 'Impide que dos productos compartan el mismo código de barras.',
        },
        {
          code: 'precio REAL CHECK (precio > 0)',
          explanation: 'Rechaza precios de 0 o negativos automáticamente.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Si alguien intenta guardar nombre vacío (NULL), la tabla lo bloquea.',
        output: 'Candado NOT NULL activo',
      },
      {
        lineIndex: 1,
        explanation: 'Si llega un código repetido, UNIQUE lo rechaza.',
        output: 'Candado UNIQUE activo',
      },
      {
        lineIndex: 2,
        explanation: 'Si alguien escribe precio = -5, CHECK detiene la operación.',
        output: 'Candado CHECK (precio > 0) activo',
      },
    ],
    erroresComunes: [
      'Confiar solo en la memoria humana para no poner precios negativos en vez de usar CHECK.',
      'Confundir UNIQUE con PRIMARY KEY: una tabla puede tener varios UNIQUE, pero solo una PRIMARY KEY.',
    ],
    terminosGlosario: [
      {
        term: 'restricción',
        simpleDefinition:
          'Regla automática en una columna (NOT NULL, UNIQUE, CHECK) que impide guardar datos inválidos.',
        example: 'precio REAL CHECK (precio > 0)',
      },
    ],
    resumen: {
      learnedPoints: [
        'NOT NULL hace obligatoria una columna para que nunca quede vacía.',
        'UNIQUE impide valores repetidos (como códigos o correos).',
        'CHECK valida condiciones lógicas como precio mayor a cero.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás por qué repetir los mismos datos en muchas filas arruina una base de datos.',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'mod-u1-l3-e1',
        type: 'match_pairs',
        prompt: 'Une cada candado SQL con lo que impide guardar:',
        pairs: [
          { id: 'p1', left: 'NOT NULL', right: 'Campos vacíos sin dato' },
          { id: 'p2', left: 'UNIQUE', right: 'Códigos o correos repetidos' },
          { id: 'p3', left: 'CHECK (precio > 0)', right: 'Precios negativos o cero' },
        ],
        hints: [
          'NOT NULL = no vacío.',
          'UNIQUE = único sin repetidos.',
          'NOT NULL = vacíos, UNIQUE = repetidos, CHECK = precios <= 0.',
        ],
        feedbackCorrect: '¡Clarísimo! Esos 3 candados evitan casi todos los datos rotos.',
        feedbackWrong:
          'NOT NULL bloquea vacíos, UNIQUE bloquea repetidos y CHECK bloquea valores fuera de regla.',
        xp: 15,
      },
      {
        id: 'mod-u1-l3-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Haz que el nombre del cliente sea obligatorio (nunca vacío):',
        codeTemplate: 'nombre TEXT ___ ___',
        options: ['NOT', 'NULL', 'CHECK'],
        answer: ['NOT', 'NULL'],
        hints: [
          'En SQL, vacío se escribe NULL.',
          'Para prohibirlo se antepone NOT.',
          'Completa con NOT NULL.',
        ],
        feedbackCorrect: '¡Exacto! NOT NULL protege contra fichas incompletas.',
        feedbackWrong:
          'Para hacer una columna obligatoria en SQL se escribe NOT NULL.',
        xp: 10,
      },
      {
        id: 'mod-u1-l3-e3',
        type: 'multiple_choice',
        prompt: 'Quieres impedir que dos cuentas usen el mismo correo electrónico. ¿Qué restricción agregas a la columna `correo`?',
        options: [
          { id: 'a', label: 'UNIQUE', explanation: 'Correcto: impide correos duplicados.' },
          { id: 'b', label: 'CHECK (correo > 0)', explanation: 'Un correo es texto, no un número mayor a cero.' },
          { id: 'c', label: 'ORDER BY', explanation: 'ORDER BY solo ordena resultados al consultar.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Necesitas garantizar que cada correo sea único.',
          'No es una comparación numérica.',
          'La respuesta es UNIQUE.',
        ],
        feedbackCorrect: '¡Muy bien! UNIQUE bloquea registros duplicados al instante.',
        feedbackWrong:
          'Para impedir que un correo se repita en dos filas se usa la restricción UNIQUE.',
        xp: 10,
      },
      {
        id: 'mod-u1-l3-e4',
        type: 'predict_output',
        language: 'sql',
        prompt: 'La columna stock tiene `CHECK (stock >= 0)`. Intentas guardar `stock = -3`. ¿Qué hace SQL?',
        code: 'INSERT INTO articulos (nombre, stock) VALUES (\'Leche\', -3);',
        options: [
          'Rechaza el registro por incumplir la regla CHECK',
          'Lo cambia a +3 automáticamente',
          'Guarda -3 sin ningún aviso',
        ],
        correctOutput: 'Rechaza el registro por incumplir la regla CHECK',
        hints: [
          'CHECK actúa como un guardia en la puerta.',
          '-3 no es mayor o igual que 0.',
          'Rechaza el registro.',
        ],
        feedbackCorrect: '¡Exacto! Así nunca tendrás "-3 leches" en tu inventario.',
        feedbackWrong:
          'Como -3 incumple stock >= 0, la base de datos rechaza la inserción por la regla CHECK.',
        xp: 10,
      },
      {
        id: 'mod-u1-l3-e5',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Toca la línea que deja pasar precios negativos por error en la condición CHECK:',
        lines: [
          'CREATE TABLE productos (',
          '  id INTEGER PRIMARY KEY,',
          '  nombre TEXT NOT NULL,',
          '  precio REAL CHECK (precio < 0)',
          ');',
        ],
        bugLineIndex: 3,
        fixedLine: '  precio REAL CHECK (precio > 0)',
        hints: [
          'Mira el símbolo de comparación en la columna precio.',
          'precio < 0 exigiría que el precio sea negativo.',
          'El error está en la línea 4.',
        ],
        feedbackCorrect: '¡Buen ojo! Debe ser precio > 0 para exigir precios positivos.',
        feedbackWrong:
          'En la línea 4 dice precio < 0 (negativo); debe ser precio > 0.',
        xp: 15,
      },
      {
        id: 'mod-u1-l3-e6',
        type: 'type_code',
        language: 'sql',
        prompt: 'Crea una tabla `bebidas` con `id INTEGER PRIMARY KEY`, `nombre TEXT NOT NULL` y `precio REAL CHECK (precio > 0)`, inserta `Chicha` a `4.5` y haz `SELECT nombre, precio FROM bebidas;`:',
        starterCode:
          "CREATE TABLE bebidas (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  precio REAL CHECK (precio > 0)\n);\nINSERT INTO bebidas (id, nombre, precio) VALUES (1, 'Chicha', 4.5);\nSELECT nombre, precio FROM bebidas;",
        solutionCode:
          "CREATE TABLE bebidas (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  precio REAL CHECK (precio > 0)\n);\nINSERT INTO bebidas (id, nombre, precio) VALUES (1, 'Chicha', 4.5);\nSELECT nombre, precio FROM bebidas;",
        tests: [
          { id: 't1', description: 'Usa NOT NULL', assertionCode: 'NOT NULL' },
          { id: 't2', description: 'Usa CHECK (precio > 0)', assertionCode: 'CHECK' },
          { id: 't3', description: 'Devuelve Chicha y 4.5', expectedStdout: 'Chicha | 4.5' },
        ],
        hints: [
          'Verifica que nombre tenga NOT NULL y precio tenga CHECK (precio > 0).',
          'Inserta Chicha con precio 4.5 (positivo).',
          'Ejecuta el SELECT final para ver Chicha | 4.5.',
        ],
        feedbackCorrect: '¡Excelente! Tu tabla ya protege sus datos con candados reales en SQL.',
        feedbackWrong:
          'Asegúrate de mantener NOT NULL, CHECK (precio > 0) y consultar Chicha | 4.5.',
        xp: 20,
      },
      {
        id: 'mod-u1-l3-e7',
        type: 'multiple_choice',
        prompt: '¿Cuál es una diferencia real entre PRIMARY KEY y UNIQUE?',
        options: [
          {
            id: 'a',
            label: 'Una tabla solo tiene una PRIMARY KEY, pero puede tener varias columnas UNIQUE',
            explanation: 'Correcto: por ejemplo, id es PRIMARY KEY y correo y dni pueden ser UNIQUE.',
          },
          {
            id: 'b',
            label: 'UNIQUE permite repetir el mismo valor cien veces',
            explanation: 'UNIQUE prohíbe valores repetidos.',
          },
          {
            id: 'c',
            label: 'PRIMARY KEY solo sirve para precios',
            explanation: 'PRIMARY KEY sirve para identificar cada fila.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda los errores comunes de esta lección.',
          'Una persona tiene un solo id interno, pero puede tener correo único y DNI único.',
          'La primera opción explica la diferencia exacta.',
        ],
        feedbackCorrect: '¡Muy bien! Así combinas PRIMARY KEY y UNIQUE en tablas reales.',
        feedbackWrong:
          'Una tabla tiene una sola PRIMARY KEY, pero puede tener varias columnas UNIQUE.',
        xp: 10,
      },
      {
        id: 'mod-u1-l3-e8',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa el candado para que el stock nunca sea menor a cero:',
        codeTemplate: 'stock INTEGER ___ (stock >= 0)',
        options: ['CHECK', 'UNIQUE', 'SELECT'],
        answer: 'CHECK',
        hints: [
          'Es la palabra que valida una condición lógica.',
          'Va justo antes del paréntesis.',
          'Toca CHECK.',
        ],
        feedbackCorrect: '¡Perfecto! CHECK (stock >= 0) protege tu inventario.',
        feedbackWrong:
          'Para validar una condición como stock >= 0 se usa CHECK.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4: Por qué no repetir datos (normalización práctica)
  // =========================================================================
  {
    id: 'mod-u1-l4',
    courseId: 'modelado-bd',
    unitId: 'mod-u1',
    order: 4,
    title: 'Cero datos repetidos (normalización)',
    subtitle: 'Descubre por qué copiar el teléfono del cliente en cada venta arruina tus registros.',
    gancho:
      'Rosa te compra 20 veces al mes y anotas su teléfono en cada boleta. Un día cambia de número: ¿corregirías 20 filas una por una?',
    paraQue:
      'Esto sirve para guardar cada dato en un solo lugar y actualizarlo una sola vez sin contradicciones.',
    conceptAnalogy:
      'Normalizar es tener una sola libreta de contactos. No escribes el teléfono en cada recibo. Si cambia, lo editas una sola vez.',
    dondeDejaDeParecerse:
      'Ojo: el precio cobrado en una venta pasada SÍ se guarda en la boleta. Si mañana sube el pan, ayer no cambia.',
    analogiaAlternativa:
      'Un solo origen de verdad. Los datos del cliente viven en clientes; las ventas solo guardan su id.',
    contextoLocal: 'Actualizar el teléfono de una clienta frecuente de la bodega una sola vez',
    ejemploComentado: {
      title: 'Mal diseño vs diseño normalizado',
      language: 'sql',
      lines: [
        {
          code: '-- Mal: ventas(id, cliente_nombre, cliente_tel, total)',
          explanation: 'Repite nombre y teléfono en cada venta: si cambia el número, se desactualiza.',
        },
        {
          code: '-- Bien: clientes(id, nombre, telefono)',
          explanation: 'El teléfono de Rosa vive en un solo lugar.',
        },
        {
          code: '-- Bien: ventas(id, cliente_id, total)',
          explanation: 'Cada venta guarda solo el id del cliente (ej. cliente_id = 1).',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Con todo junto, cambiar un teléfono obliga a editar decenas de ventas.',
        output: 'Riesgo alto de datos contradictorios',
      },
      {
        lineIndex: 1,
        explanation: 'Al separar clientes, actualizas el teléfono en una sola fila.',
        output: 'Un solo lugar de verdad',
      },
      {
        lineIndex: 2,
        explanation: 'Las ventas solo guardan cliente_id para enlazarse con clientes.',
        output: 'Diseño limpio y sin duplicados',
      },
    ],
    erroresComunes: [
      'Repetir dirección y teléfono del cliente en cada pedido en lugar de usar cliente_id.',
      'No guardar el precio histórico cobrado en la venta (si sube el precio del catálogo, cambiarían ventas pasadas).',
    ],
    terminosGlosario: [
      {
        term: 'normalización',
        simpleDefinition:
          'Técnica de organizar tablas para no repetir los mismos datos en varios lugares y evitar contradicciones.',
        example: 'Guardar el teléfono del cliente solo en la tabla clientes',
      },
    ],
    resumen: {
      learnedPoints: [
        'Normalizar evita copiar el mismo dato en muchas filas.',
        'Si un cliente cambia de teléfono, se actualiza en un solo lugar.',
        'Datos históricos de una compra (como el precio cobrado ese día) sí se conservan en la venta.',
      ],
      nextLessonTeaser:
        'En la próxima lección escribirás tus propias sentencias CREATE TABLE ejecutándolas en vivo.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'mod-u1-l4-e1',
        type: 'multiple_choice',
        prompt: '¿Qué problema principal resuelve la normalización en una base de datos?',
        options: [
          {
            id: 'a',
            label: 'Evita repetir datos en muchas filas y tener versiones contradictorias al actualizar',
            explanation: 'Correcto: cada dato vive en un único lugar de verdad.',
          },
          {
            id: 'b',
            label: 'Borra todas las tablas para dejar una sola columna',
            explanation: 'Al contrario, separa entidades con claridad.',
          },
          {
            id: 'c',
            label: 'Impide guardar más de diez ventas al mes',
            explanation: 'Permite guardar millones de ventas ordenadamente.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en Rosa cambiando de número de teléfono.',
          'Si el teléfono vive en un solo lugar, nunca hay dos números distintos para ella.',
          'La primera opción lo explica exactamente.',
        ],
        feedbackCorrect: '¡Exacto! Un solo lugar de verdad evita dolores de cabeza.',
        feedbackWrong:
          'La normalización evita repetir el mismo dato en varias filas y previene contradicciones al actualizar.',
        xp: 10,
      },
      {
        id: 'mod-u1-l4-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'En lugar de copiar el nombre y teléfono en cada venta, ¿qué columna guardas en la tabla ventas?',
        codeTemplate: 'ventas(id, ___, total)',
        options: ['cliente_id', 'telefono_y_nombre', 'direccion_larga'],
        answer: 'cliente_id',
        hints: [
          'Solo necesitas apuntar al DNI (id) del cliente.',
          'Lleva el sufijo _id.',
          'Toca cliente_id.',
        ],
        feedbackCorrect: '¡Muy bien! cliente_id conecta la venta sin duplicar datos.',
        feedbackWrong:
          'En ventas solo guardas cliente_id para enlazar con la fila del cliente.',
        xp: 10,
      },
      {
        id: 'mod-u1-l4-e3',
        type: 'multiple_choice',
        prompt: 'Vendiste un pan a S/ 0.40 ayer. Hoy el pan sube a S/ 0.50 en el catálogo. ¿Debería cambiar el total de la boleta de ayer?',
        options: [
          {
            id: 'a',
            label: 'No, por eso la venta sí guarda el precio cobrado ese día',
            explanation: 'Correcto: es un dato histórico de esa venta y no debe cambiar.',
          },
          {
            id: 'b',
            label: 'Sí, la boleta de ayer ahora debe decir S/ 0.50',
            explanation: 'Eso alteraría tu caja y contabilidad pasada.',
          },
          {
            id: 'c',
            label: 'Sí, debes borrar todas las ventas anteriores',
            explanation: 'Nunca se borra el historial contable.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Ayer cobraste S/ 0.40; ese hecho histórico no cambia hoy.',
          'La primera opción explica por qué se guarda el precio cobrado.',
        ],
        feedbackCorrect: '¡Criterio de profesional! Sabes cuándo NO normalizar un dato histórico.',
        feedbackWrong:
          'El precio cobrado en una venta pasada es un dato histórico y sí debe guardarse en la boleta.',
        xp: 15,
      },
      {
        id: 'mod-u1-l4-e4',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Toca la línea que repite innecesariamente un dato del cliente dentro de la tabla `pedidos`:',
        lines: [
          'CREATE TABLE pedidos (',
          '  id INTEGER PRIMARY KEY,',
          '  cliente_id INTEGER NOT NULL,',
          '  telefono_del_cliente TEXT,',
          '  total REAL NOT NULL',
          ');',
        ],
        bugLineIndex: 3,
        fixedLine: '  -- El teléfono ya vive en la tabla clientes (se consulta por cliente_id)',
        hints: [
          'Ya tenemos cliente_id para buscar al cliente.',
          '¿Qué columna sobra porque pertenece a la tabla clientes?',
          'telefono_del_cliente en la línea 4.',
        ],
        feedbackCorrect: '¡Bien detectado! El teléfono vive una sola vez en la tabla clientes.',
        feedbackWrong:
          'La línea 4 repite telefono_del_cliente; teniendo cliente_id, ese dato solo va en la tabla clientes.',
        xp: 15,
      },
      {
        id: 'mod-u1-l4-e5',
        type: 'match_pairs',
        prompt: 'Une cada dato con la tabla donde debe vivir:',
        pairs: [
          { id: 'p1', left: 'Teléfono actual del cliente', right: 'Tabla clientes' },
          { id: 'p2', left: 'Precio actual del catálogo', right: 'Tabla productos' },
          { id: 'p3', left: 'Total cobrado en una compra', right: 'Tabla ventas' },
        ],
        hints: [
          'Cada dato vive en la entidad a la que pertenece.',
          'El total cobrado es propio de cada venta.',
          'Teléfono = clientes, Precio catálogo = productos, Total cobrado = ventas.',
        ],
        feedbackCorrect: '¡Excelente! Cada dato en su único hogar.',
        feedbackWrong:
          'Teléfono va en clientes, precio de catálogo en productos y total cobrado en ventas.',
        xp: 15,
      },
      {
        id: 'mod-u1-l4-e6',
        type: 'predict_output',
        language: 'sql',
        prompt: 'Tienes 50 ventas de Rosa en una tabla normalizada (`ventas.cliente_id = 1`). Rosa cambia de teléfono. ¿Cuántas filas debes actualizar?',
        code: 'UPDATE clientes SET telefono = \'987654321\' WHERE id = 1;',
        options: ['Solo 1 fila en la tabla clientes', 'Las 50 filas de la tabla ventas', 'Ninguna, debes crear otra base de datos'],
        correctOutput: 'Solo 1 fila en la tabla clientes',
        hints: [
          'Como el teléfono solo vive en la tabla clientes, no se repite en ventas.',
          'Al cambiarlo en clientes, las 50 ventas verán el dato actualizado.',
          'Solo 1 fila.',
        ],
        feedbackCorrect: '¡Exacto! Esa es la magia práctica de normalizar.',
        feedbackWrong:
          'Al estar normalizada, solo actualizas 1 fila en la tabla clientes.',
        xp: 10,
      },
      {
        id: 'mod-u1-l4-e7',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena cómo limpiar una tabla desordenada que mezcla clientes y pedidos:',
        items: [
          '3. Guardar cliente_id dentro de pedidos para conectarlos',
          '1. Separar los datos del cliente en su propia tabla clientes',
          '2. Dejar en pedidos solo fecha, cliente_id y total',
        ],
        correctOrder: [
          '1. Separar los datos del cliente en su propia tabla clientes',
          '2. Dejar en pedidos solo fecha, cliente_id y total',
          '3. Guardar cliente_id dentro de pedidos para conectarlos',
        ],
        hints: [
          'Primero sacas los datos del cliente a su propia tabla.',
          'Luego limpias la tabla pedidos.',
          'Al final los conectas usando cliente_id.',
        ],
        feedbackCorrect: '¡Perfecto! Así se normaliza cualquier hoja desordenada.',
        feedbackWrong:
          'Primero separas clientes, luego limpias pedidos y los conectas con cliente_id.',
        xp: 15,
      },
      {
        id: 'mod-u1-l4-e8',
        type: 'multiple_choice',
        prompt: 'Un cliente tiene su dirección escrita de dos formas distintas en dos pedidos antiguos. ¿Qué fallo de diseño lo causó?',
        options: [
          {
            id: 'a',
            label: 'Se repitió la dirección en cada pedido en lugar de guardarla una sola vez en clientes',
            explanation: 'Correcto: duplicar datos siempre termina generando contradicciones.',
          },
          {
            id: 'b',
            label: 'Usar PRIMARY KEY en la tabla clientes',
            explanation: 'PRIMARY KEY ayuda al orden, no causa direcciones duplicadas.',
          },
          {
            id: 'c',
            label: 'Usar CHECK (total > 0)',
            explanation: 'CHECK valida montos, no direcciones.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Cuando un mismo dato se copia muchas veces, tarde o temprano se escribe distinto.',
          'Normalizar evita ese problema.',
          'La primera opción da la causa exacta.',
        ],
        feedbackCorrect: '¡Dominado! Ya entiendes la normalización sin jerga académica.',
        feedbackWrong:
          'El fallo fue repetir la dirección en cada pedido en vez de mantenerla una sola vez en clientes.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5: Crear tablas reales con CREATE TABLE (sql.js en vivo)
  // =========================================================================
  {
    id: 'mod-u1-l5',
    courseId: 'modelado-bd',
    unitId: 'mod-u1',
    order: 5,
    title: 'Crear tablas reales con CREATE TABLE',
    subtitle: 'Escribe y ejecuta sentencias CREATE TABLE con tipos y candados en SQL real.',
    gancho:
      'Ya dibujaste tu archivero en papel. Ahora toca construir los cajones reales dentro de la base de datos.',
    paraQue:
      'Esto sirve para crear tablas sólidas en SQL eligiendo bien el tipo de cada columna (`INTEGER`, `REAL`, `TEXT`).',
    conceptAnalogy:
      'CREATE TABLE es entregar los planos al carpintero. Indicas el nombre del cajón, cada columna, su tipo y su candado.',
    dondeDejaDeParecerse:
      'Ojo: separa cada columna con coma, menos la última antes de cerrar. Una coma extra da error.',
    analogiaAlternativa:
      'Es como configurar columnas en Excel antes de empezar. Texto para nombres, entero para stock y decimal para precios.',
    contextoLocal: 'Crear el catálogo real de productos de una bodega en SQL',
    ejemploComentado: {
      title: 'Planos completos con tipos y candados',
      language: 'sql',
      lines: [
        {
          code: 'CREATE TABLE catalogo (',
          explanation: 'Indica que vamos a construir una tabla llamada catalogo.',
        },
        {
          code: '  id INTEGER PRIMARY KEY,',
          explanation: 'INTEGER guarda números enteros sin decimales.',
        },
        {
          code: '  nombre TEXT NOT NULL,',
          explanation: 'TEXT guarda palabras o frases.',
        },
        {
          code: '  precio REAL CHECK (precio > 0)',
          explanation: 'REAL guarda números con decimales como 4.50 (sin coma al final).',
        },
        {
          code: ');',
          explanation: 'Cierra los planos y crea la tabla.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Abrimos la definición de la tabla catalogo.',
        output: 'Definiendo catalogo...',
      },
      {
        lineIndex: 1,
        explanation: 'Columna id: entero y clave primaria.',
        output: 'Columna id lista',
      },
      {
        lineIndex: 2,
        explanation: 'Columna nombre: texto obligatorio.',
        output: 'Columna nombre lista',
      },
      {
        lineIndex: 3,
        explanation: 'Columna precio: decimal positivo sin coma al final.',
        output: 'Tabla catalogo creada',
      },
    ],
    erroresComunes: [
      'Dejar una coma después de la última columna antes de ");": provoca error de sintaxis.',
      'Usar INTEGER para precios con centavos (como S/ 2.50): los decimales usan REAL.',
    ],
    terminosGlosario: [
      {
        term: 'tipo de columna',
        simpleDefinition:
          'Clase de dato que acepta una columna en SQL: INTEGER (entero), REAL (decimal) o TEXT (texto).',
        example: 'precio REAL, stock INTEGER, nombre TEXT',
      },
    ],
    resumen: {
      learnedPoints: [
        'INTEGER guarda enteros (id, stock), REAL guarda decimales (precio) y TEXT guarda texto.',
        'Todas las columnas llevan coma al final menos la última.',
        'Puedes combinar tipos y candados en una sola sentencia CREATE TABLE.',
      ],
      nextLessonTeaser:
        'Llegó el mini proyecto de la Unidad 1: diseña y ejecuta en SQL la base de datos de una veterinaria.',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'mod-u1-l5-e1',
        type: 'match_pairs',
        prompt: 'Une cada dato de bodega con su tipo de columna SQL:',
        pairs: [
          { id: 'p1', left: 'Nombre ("Leche")', right: 'TEXT' },
          { id: 'p2', left: 'Cantidad en stock (24)', right: 'INTEGER' },
          { id: 'p3', left: 'Precio con centavos (4.50)', right: 'REAL' },
        ],
        hints: [
          'Palabras = TEXT; enteros = INTEGER; decimales = REAL.',
          '4.50 tiene decimales.',
          'Nombre = TEXT, Stock = INTEGER, Precio = REAL.',
        ],
        feedbackCorrect: '¡Exacto! Con esos 3 tipos modelas casi cualquier tabla.',
        feedbackWrong:
          'Recuerda: texto usa TEXT, números enteros usan INTEGER y decimales usan REAL.',
        xp: 15,
      },
      {
        id: 'mod-u1-l5-e2',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Toca la línea que tiene una coma sobrante que romperá el CREATE TABLE:',
        lines: [
          'CREATE TABLE clientes (',
          '  id INTEGER PRIMARY KEY,',
          '  nombre TEXT NOT NULL,',
          '  telefono TEXT,',
          ');',
        ],
        bugLineIndex: 3,
        fixedLine: '  telefono TEXT',
        hints: [
          'Recuerda el recuadro "Ojo": la última columna nunca lleva coma.',
          'Mira el final de la línea 4.',
          'telefono TEXT, tiene una coma antes de ");".',
        ],
        feedbackCorrect: '¡Buen ojo! Esa coma sobrante es el error más común al crear tablas.',
        feedbackWrong:
          'La línea 4 es la última columna y lleva una coma extra antes de cerrar el paréntesis.',
        xp: 15,
      },
      {
        id: 'mod-u1-l5-e3',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa los tipos para guardar nombre y precio con centavos:',
        codeTemplate: 'CREATE TABLE panes (id INTEGER PRIMARY KEY, nombre ___, precio ___);',
        options: ['TEXT', 'REAL', 'KEY'],
        answer: ['TEXT', 'REAL'],
        hints: [
          'El nombre es texto.',
          'El precio tiene decimales (como 0.40).',
          'Primero TEXT, luego REAL.',
        ],
        feedbackCorrect: '¡Muy bien! Tipos exactos para cada columna.',
        feedbackWrong:
          'Nombre lleva TEXT y precio con decimales lleva REAL.',
        xp: 10,
      },
      {
        id: 'mod-u1-l5-e4',
        type: 'type_code',
        language: 'sql',
        prompt: 'Crea la tabla `frutas` (`id INTEGER PRIMARY KEY`, `nombre TEXT NOT NULL`, `precio REAL CHECK (precio > 0)`), inserta `Mango` a `3.5` y muéstralo:',
        starterCode:
          "CREATE TABLE frutas (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  precio REAL CHECK (precio > 0)\n);\nINSERT INTO frutas (id, nombre, precio) VALUES (1, 'Mango', 3.5);\nSELECT nombre, precio FROM frutas;",
        solutionCode:
          "CREATE TABLE frutas (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  precio REAL CHECK (precio > 0)\n);\nINSERT INTO frutas (id, nombre, precio) VALUES (1, 'Mango', 3.5);\nSELECT nombre, precio FROM frutas;",
        tests: [
          { id: 't1', description: 'Crea la tabla frutas', assertionCode: 'CREATE TABLE frutas' },
          { id: 't2', description: 'Devuelve Mango | 3.5', expectedStdout: 'Mango | 3.5' },
        ],
        hints: [
          'Usa CREATE TABLE frutas con id, nombre y precio.',
          'Inserta Mango con precio 3.5.',
          'Termina con SELECT nombre, precio FROM frutas;.',
        ],
        feedbackCorrect: '¡Ejecutado en vivo! Tu tabla frutas funciona en SQL real.',
        feedbackWrong:
          'Revisa la sintaxis de CREATE TABLE frutas, el INSERT de Mango (3.5) y el SELECT final.',
        xp: 20,
      },
      {
        id: 'mod-u1-l5-e5',
        type: 'multiple_choice',
        prompt: 'Quieres guardar números de teléfono como "01-4567890" o "987654321". ¿Qué tipo conviene usar?',
        options: [
          { id: 'a', label: 'TEXT, porque no harás sumas con teléfonos y conserva ceros o guiones', explanation: 'Correcto: si lo guardas como número, el cero inicial "01" se pierde.' },
          { id: 'b', label: 'REAL, porque tiene decimales', explanation: 'Los teléfonos no tienen decimales.' },
          { id: 'c', label: 'INTEGER, para sumar dos teléfonos', explanation: 'Nunca sumas teléfonos y perderías el cero inicial.' },
        ],
        correctOptionId: 'a',
        hints: [
          '¿Alguna vez sumas o divides un número de teléfono o un DNI?',
          'Los códigos con cero al inicio se protegen mejor como TEXT.',
          'La primera opción explica el motivo exacto.',
        ],
        feedbackCorrect: '¡Truco de experto! Teléfonos y DNIs siempre van como TEXT.',
        feedbackWrong:
          'Como nunca haces cálculos con teléfonos y llevan ceros iniciales o guiones, se guardan como TEXT.',
        xp: 15,
      },
      {
        id: 'mod-u1-l5-e6',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena las líneas para crear y poblar la tabla `choferes`:',
        items: [
          'SELECT nombre FROM choferes;',
          "INSERT INTO choferes (id, nombre) VALUES (1, 'Pedro');",
          'CREATE TABLE choferes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);',
        ],
        correctOrder: [
          'CREATE TABLE choferes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);',
          "INSERT INTO choferes (id, nombre) VALUES (1, 'Pedro');",
          'SELECT nombre FROM choferes;',
        ],
        hints: [
          'Primero debes crear la tabla antes de insertar.',
          'Luego insertas el registro.',
          'Al final consultas con SELECT.',
        ],
        feedbackCorrect: '¡Perfecto! Crear -> Insertar -> Consultar.',
        feedbackWrong:
          'El orden siempre es: primero CREATE TABLE, luego INSERT y al final SELECT.',
        xp: 10,
      },
      {
        id: 'mod-u1-l5-e7',
        type: 'predict_output',
        language: 'sql',
        prompt: 'Ejecutas `SELECT nombre, stock FROM insumos;` tras insertar `(1, "Harina", 12)`. ¿Qué verás?',
        code: "INSERT INTO insumos (id, nombre, stock) VALUES (1, 'Harina', 12);\nSELECT nombre, stock FROM insumos;",
        options: ['Harina | 12', '1 | Harina', 'Error de tabla'],
        correctOutput: 'Harina | 12',
        hints: [
          'El SELECT pide solo nombre y stock (no id).',
          'Los valores insertados son Harina y 12.',
          'La salida es Harina | 12.',
        ],
        feedbackCorrect: '¡Exacto! El SELECT muestra solo las columnas que pediste.',
        feedbackWrong:
          'Como pediste nombre y stock, la salida muestra Harina | 12.',
        xp: 10,
      },
      {
        id: 'mod-u1-l5-e8',
        type: 'type_code',
        language: 'sql',
        prompt: 'Crea una tabla `clientes_vip` con `id INTEGER PRIMARY KEY`, `nombre TEXT NOT NULL` y `correo TEXT UNIQUE`, inserta a `Rosa` con `rosa@ejemplo.pe` y muéstrala:',
        starterCode:
          "CREATE TABLE clientes_vip (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  correo TEXT UNIQUE\n);\nINSERT INTO clientes_vip (id, nombre, correo) VALUES (1, 'Rosa', 'rosa@ejemplo.pe');\nSELECT nombre, correo FROM clientes_vip;",
        solutionCode:
          "CREATE TABLE clientes_vip (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  correo TEXT UNIQUE\n);\nINSERT INTO clientes_vip (id, nombre, correo) VALUES (1, 'Rosa', 'rosa@ejemplo.pe');\nSELECT nombre, correo FROM clientes_vip;",
        tests: [
          { id: 't1', description: 'Define UNIQUE en correo', assertionCode: 'UNIQUE' },
          { id: 't2', description: 'Devuelve Rosa y su correo', expectedStdout: 'Rosa | rosa@ejemplo.pe' },
        ],
        hints: [
          'Asegúrate de incluir correo TEXT UNIQUE.',
          'Inserta a Rosa con rosa@ejemplo.pe.',
          'Consulta nombre y correo con SELECT.',
        ],
        feedbackCorrect: '¡Brillante! Ya creas tablas completas con tipos y candados en SQL real.',
        feedbackWrong:
          'Revisa que correo tenga UNIQUE y que el SELECT devuelva Rosa | rosa@ejemplo.pe.',
        xp: 20,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U1): Base de datos de una veterinaria (sql.js)
  // =========================================================================
  {
    id: 'mod-u1-l6',
    courseId: 'modelado-bd',
    unitId: 'mod-u1',
    order: 6,
    title: 'Mini proyecto: tu veterinaria en SQL',
    subtitle: 'Diseña, crea y prueba en SQL real las tablas limpias de una veterinaria de barrio.',
    gancho:
      'Tu amiga abrió una veterinaria y lleva las citas en hojas sueltas. Vas a diseñarle su primera base de datos ordenada.',
    paraQue:
      'Esto sirve para juntar entidades, claves primarias, candados y CREATE TABLE en un proyecto real ejecutable.',
    conceptAnalogy:
      'Armar la base de la veterinaria es montar dos cajones etiquetados. Uno guarda dueños y otro mascotas, con DNI y candados.',
    dondeDejaDeParecerse:
      'Ojo: en esta unidad conectaremos mascotas con `dueno_id` simple; en la Unidad 2 activaremos el candado de clave foránea.',
    analogiaAlternativa:
      'Primero preparas las fichas limpias sin repetir teléfonos; luego compruebas que guardan y consultan bien.',
    contextoLocal: 'Organizar dueños y mascotas en una veterinaria de barrio',
    ejemploComentado: {
      title: 'Esquema limpio de la veterinaria',
      language: 'sql',
      lines: [
        {
          code: 'CREATE TABLE duenos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, telefono TEXT UNIQUE);',
          explanation: 'Guarda cada dueño una sola vez con teléfono único.',
        },
        {
          code: 'CREATE TABLE mascotas (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, edad INTEGER CHECK (edad >= 0), dueno_id INTEGER NOT NULL);',
          explanation: 'Guarda cada mascota con edad válida y el id de su dueño.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Creamos primero la tabla duenos con PRIMARY KEY y UNIQUE.',
        output: 'Tabla duenos creada',
      },
      {
        lineIndex: 1,
        explanation: 'Creamos mascotas con CHECK (edad >= 0) y referencia dueno_id.',
        output: 'Tabla mascotas creada',
      },
    ],
    erroresComunes: [
      'Guardar el teléfono del dueño dentro de cada mascota en vez de usar dueno_id.',
      'Permitir edades negativas olvidando CHECK (edad >= 0).',
    ],
    terminosGlosario: [
      {
        term: 'esquema',
        simpleDefinition:
          'Conjunto completo de tablas, columnas, tipos y reglas que forman una base de datos.',
        example: 'Esquema de veterinaria con tablas duenos y mascotas',
      },
    ],
    resumen: {
      learnedPoints: [
        'Separaste dueños y mascotas en dos tablas limpias sin duplicar teléfonos.',
        'Protegiste cada tabla con PRIMARY KEY, NOT NULL, UNIQUE y CHECK.',
        'Creaste y consultaste el esquema real ejecutando SQL.',
      ],
      nextLessonTeaser:
        '¡Unidad 1 lista! En la Unidad 2 conectarás tablas con FOREIGN KEY, relaciones 1:N, N:M e índices.',
    },
    estimatedMinutes: 6,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'mod-u1-l6-e1',
        type: 'multiple_choice',
        prompt: 'Paso 1: ¿por qué separamos `duenos` y `mascotas` en dos tablas distintas?',
        options: [
          { id: 'a', label: 'Porque un dueño puede tener varias mascotas y así no repetimos su teléfono', explanation: 'Correcto: normalización práctica.' },
          { id: 'b', label: 'Porque SQL solo acepta dos columnas por tabla', explanation: 'Una tabla puede tener muchas columnas.' },
          { id: 'c', label: 'Porque las mascotas no tienen nombre', explanation: 'Cada mascota tiene su propio nombre y edad.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Imagina a Rosa llevando 3 perros distintos.',
          'No quieres escribir su teléfono 3 veces.',
          'La primera opción da la razón exacta.',
        ],
        feedbackCorrect: '¡Muy bien! Cero teléfonos repetidos.',
        feedbackWrong:
          'Separamos ambas tablas para que un dueño con varias mascotas tenga su teléfono en un solo lugar.',
        xp: 10,
      },
      {
        id: 'mod-u1-l6-e2',
        type: 'match_pairs',
        prompt: 'Paso 2: elige el candado correcto para cada columna de la veterinaria:',
        pairs: [
          { id: 'p1', left: 'duenos.id', right: 'PRIMARY KEY' },
          { id: 'p2', left: 'duenos.telefono', right: 'UNIQUE' },
          { id: 'p3', left: 'mascotas.nombre', right: 'NOT NULL' },
          { id: 'p4', left: 'mascotas.edad', right: 'CHECK (edad >= 0)' },
        ],
        hints: [
          'id siempre es PRIMARY KEY; edad >= 0 usa CHECK.',
          'Teléfono no se repite (UNIQUE) y nombre es obligatorio (NOT NULL).',
          'Relaciona cada columna con su candado exacto.',
        ],
        feedbackCorrect: '¡Excelente diseño! Todos los candados en su sitio.',
        feedbackWrong:
          'id = PRIMARY KEY, telefono = UNIQUE, nombre = NOT NULL y edad = CHECK (edad >= 0).',
        xp: 15,
      },
      {
        id: 'mod-u1-l6-e3',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Paso 3: completa el tipo adecuado para guardar el teléfono "01-5551234":',
        codeTemplate: 'telefono ___ UNIQUE',
        options: ['TEXT', 'REAL', 'CHECK'],
        answer: 'TEXT',
        hints: [
          'Lleva cero al inicio y un guion.',
          'Los códigos y teléfonos siempre se guardan como texto.',
          'Toca TEXT.',
        ],
        feedbackCorrect: '¡Exacto! TEXT conserva el cero inicial y el guion.',
        feedbackWrong:
          'Para conservar ceros iniciales y guiones en teléfonos se usa TEXT.',
        xp: 10,
      },
      {
        id: 'mod-u1-l6-e4',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Paso 4: toca la línea que tiene una coma sobrante en la tabla `mascotas`:',
        lines: [
          'CREATE TABLE mascotas (',
          '  id INTEGER PRIMARY KEY,',
          '  nombre TEXT NOT NULL,',
          '  edad INTEGER CHECK (edad >= 0),',
          '  dueno_id INTEGER NOT NULL,',
          ');',
        ],
        bugLineIndex: 4,
        fixedLine: '  dueno_id INTEGER NOT NULL',
        hints: [
          'Revisa el final de la última columna antes de ");".',
          'Hay una coma que sobra.',
          'Está en la línea 5.',
        ],
        feedbackCorrect: '¡Atrapado! Quitar esa coma evita un error de sintaxis.',
        feedbackWrong:
          'La línea 5 es la última columna y tiene una coma sobrante antes de ");".',
        xp: 15,
      },
      {
        id: 'mod-u1-l6-e5',
        type: 'predict_output',
        language: 'sql',
        prompt: 'Paso 5: alguien intenta registrar una mascota con `edad = -2`. ¿Qué ocurre?',
        code: "INSERT INTO mascotas (id, nombre, edad, dueno_id) VALUES (1, 'Toby', -2, 1);",
        options: [
          'SQL rechaza la fila por incumplir CHECK (edad >= 0)',
          'SQL guarda edad = 2 automáticamente',
          'SQL borra al dueño número 1',
        ],
        correctOutput: 'SQL rechaza la fila por incumplir CHECK (edad >= 0)',
        hints: [
          'La columna edad tiene el candado CHECK (edad >= 0).',
          '-2 no cumple esa condición.',
          'SQL rechaza la fila.',
        ],
        feedbackCorrect: '¡Exacto! El candado CHECK protege tu tabla.',
        feedbackWrong:
          'Como -2 incumple CHECK (edad >= 0), SQL rechaza automáticamente la inserción.',
        xp: 10,
      },
      {
        id: 'mod-u1-l6-e6',
        type: 'reorder',
        language: 'sql',
        prompt: 'Paso 6: ordena los pasos para poner en marcha el esquema de la veterinaria:',
        items: [
          '3. Consultar las mascotas registradas con SELECT',
          '1. Crear las tablas duenos y mascotas con CREATE TABLE',
          '2. Insertar primero el dueño y luego su mascota',
        ],
        correctOrder: [
          '1. Crear las tablas duenos y mascotas con CREATE TABLE',
          '2. Insertar primero el dueño y luego su mascota',
          '3. Consultar las mascotas registradas con SELECT',
        ],
        hints: [
          'Primero se crean las tablas.',
          'Luego se insertan los datos (primero el dueño).',
          'Al final se consultan.',
        ],
        feedbackCorrect: '¡Muy bien! Crear -> Insertar -> Consultar.',
        feedbackWrong:
          'El orden correcto es: crear tablas, insertar dueño y mascota, y finalmente consultar.',
        xp: 15,
      },
      {
        id: 'mod-u1-l6-e7',
        type: 'multiple_choice',
        prompt: 'Paso 7: Rosa cambia de teléfono y tiene 3 mascotas registradas. ¿Cuántas filas actualizas?',
        options: [
          { id: 'a', label: 'Solo 1 fila en la tabla duenos', explanation: 'Correcto: su teléfono vive únicamente en duenos.' },
          { id: 'b', label: 'Las 3 filas de mascotas', explanation: 'mascotas solo guarda dueno_id, no el teléfono.' },
          { id: 'c', label: 'Todas las filas de ambas tablas', explanation: 'Solo necesitas tocar la fila de Rosa en duenos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la normalización: el teléfono vive en un solo lugar.',
          'mascotas solo guarda el número dueno_id.',
          'Solo 1 fila en duenos.',
        ],
        feedbackCorrect: '¡Exacto! Un solo cambio y todo queda actualizado.',
        feedbackWrong:
          'Como el teléfono solo vive en la tabla duenos, basta actualizar 1 fila.',
        xp: 10,
      },
      {
        id: 'mod-u1-l6-e8',
        type: 'mini_project',
        language: 'sql',
        prompt: 'Ejecuta el esquema real de la veterinaria con tablas duenos y mascotas:',
        title: 'Esquema real de la veterinaria',
        brief:
          'Crea las tablas duenos y mascotas con sus candados, inserta a Rosa (id 1) y a su perro Toby (edad 4, dueno_id 1), y muestra nombre y edad de Toby.',
        starterCode:
          "CREATE TABLE duenos (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  telefono TEXT UNIQUE\n);\nCREATE TABLE mascotas (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  edad INTEGER CHECK (edad >= 0),\n  dueno_id INTEGER NOT NULL\n);\nINSERT INTO duenos (id, nombre, telefono) VALUES (1, 'Rosa', '987654321');\nINSERT INTO mascotas (id, nombre, edad, dueno_id) VALUES (1, 'Toby', 4, 1);\nSELECT nombre, edad FROM mascotas;",
        solutionCode:
          "CREATE TABLE duenos (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  telefono TEXT UNIQUE\n);\nCREATE TABLE mascotas (\n  id INTEGER PRIMARY KEY,\n  nombre TEXT NOT NULL,\n  edad INTEGER CHECK (edad >= 0),\n  dueno_id INTEGER NOT NULL\n);\nINSERT INTO duenos (id, nombre, telefono) VALUES (1, 'Rosa', '987654321');\nINSERT INTO mascotas (id, nombre, edad, dueno_id) VALUES (1, 'Toby', 4, 1);\nSELECT nombre, edad FROM mascotas;",
        checklist: [
          'Crear duenos con PRIMARY KEY y telefono UNIQUE',
          'Crear mascotas con CHECK (edad >= 0) y dueno_id',
          'Insertar a Rosa y Toby y mostrar Toby | 4',
        ],
        tests: [
          { id: 't1', description: 'Crea ambas tablas', assertionCode: 'CREATE TABLE mascotas' },
          { id: 't2', description: 'Incluye candado CHECK', assertionCode: 'CHECK' },
          { id: 't3', description: 'Devuelve Toby | 4', expectedStdout: 'Toby | 4' },
        ],
        hints: [
          'Verifica que ambas sentencias CREATE TABLE estén completas.',
          'Inserta primero a Rosa en duenos y luego a Toby en mascotas.',
          'Ejecuta SELECT nombre, edad FROM mascotas; al final.',
        ],
        feedbackCorrect: '¡Mini proyecto completado! Tu esquema de veterinaria funciona en SQL real.',
        feedbackWrong:
          'Revisa las dos tablas, el CHECK de edad y que el SELECT final muestre Toby | 4.',
        xp: 30,
      },
    ],
  },
];
