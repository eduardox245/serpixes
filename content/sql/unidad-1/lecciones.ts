import { LessonSchema, type Lesson } from '@/features/exercises/schema';

export const SQL_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Ver toda una tabla (SELECT *)
  // =========================================================================
  LessonSchema.parse({
    id: 'sql-u1-l1',
    courseId: 'sql',
    unitId: 'sql-u1',
    order: 1,
    title: 'Ver toda una tabla con SELECT *',
    subtitle: 'Pide todas las filas de una tabla usando SELECT * FROM.',
    gancho:
      'En tu instituto guardas las notas de los alumnos en una tabla digital. Quieres ver todos los datos de golpe.',
    paraQue:
      'Esto sirve para consultar información guardada en bases de datos sin abrir archivos a mano.',
    conceptAnalogy:
      'Una base de datos es un archivero ordenado. Cada tabla es una hoja de Excel. SQL es pedirle al encargado que te traiga datos.',
    dondeDejaDeParecerse:
      'Ojo: SELECT solo te muestra una copia de los datos. Nunca borra ni cambia lo que está guardado en la tabla.',
    analogiaAlternativa:
      'Piensa en un bibliotecario. Cuando escribes SELECT * FROM estudiantes;, le dices: "Tráeme toda la hoja de estudiantes".',
    contextoLocal: 'Hoja de registro de estudiantes y puntos del instituto.',
    ejemploComentado: {
      title: 'Pedir toda la tabla estudiantes',
      language: 'sql',
      lines: [
        { code: 'SELECT *', explanation: 'El asterisco * significa "todas las columnas".' },
        { code: 'FROM estudiantes;', explanation: 'Indica de qué tabla sacar los datos.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'SELECT * le dice al encargado: "Quiero ver todas las columnas".',
        output: 'Columnas elegidas: id, nombre, curso, puntos',
      },
      {
        lineIndex: 1,
        explanation: 'FROM estudiantes; abre la tabla estudiantes y devuelve todas las filas.',
        output: 'Ana | Python | 95\nMateo | JavaScript | 82\nSofía | Python | 100\nLucas | SQL | 78',
      },
    ],
    erroresComunes: [
      'Escribir mal el nombre de la tabla (por ejemplo estudiante en vez de estudiantes).',
      'Olvidar la palabra FROM entre SELECT * y el nombre de la tabla.',
    ],
    terminosGlosario: [
      {
        term: 'SQL',
        simpleDefinition: 'Lenguaje para pedir, filtrar y ordenar datos guardados en bases de datos.',
        example: 'SELECT * FROM estudiantes;',
      },
      {
        term: 'Tabla',
        simpleDefinition: 'Hoja ordenada en filas y columnas dentro de una base de datos.',
        example: 'estudiantes (id, nombre, curso, puntos)',
      },
      {
        term: 'SELECT',
        simpleDefinition: 'Orden SQL para elegir qué columnas quieres ver en el resultado.',
        example: 'SELECT * FROM estudiantes;',
      },
    ],
    resumen: {
      learnedPoints: [
        'Una tabla es como una hoja de Excel con filas y columnas.',
        'SELECT * pide todas las columnas de la tabla.',
        'FROM indica el nombre exacto de la tabla que quieres leer.',
      ],
      nextLessonTeaser: 'Ahora verás cómo pedir solo una o dos columnas en lugar de toda la tabla.',
    },
    estimatedMinutes: 4,
    xpReward: 40,
    isMiniProject: false,
    exercises: [
      {
        id: 'sql-u1-l1-e1',
        type: 'multiple_choice',
        prompt: 'En la analogía del archivero, ¿a qué se parece una tabla de SQL?',
        options: [
          { id: 'a', label: 'A una hoja de Excel ordenada en filas y columnas', explanation: 'Correcto: filas son registros y columnas son datos.' },
          { id: 'b', label: 'A un video de YouTube sin subtítulos', explanation: 'No, una tabla guarda datos estructurados.' },
          { id: 'c', label: 'A un botón naranja de la pantalla', explanation: 'Eso es interfaz visual en HTML/CSS.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en filas para personas y columnas para datos.',
          'Es algo que usas en la oficina para llevar cuentas.',
          'Se parece a una hoja de Excel.',
        ],
        feedbackCorrect: '¡Exacto! Cada fila es una persona y cada columna es un dato.',
        feedbackWrong: 'Una tabla SQL funciona igual que una hoja de Excel con filas y columnas.',
        xp: 10,
      },
      {
        id: 'sql-u1-l1-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa la consulta para ver todas las columnas de estudiantes:',
        codeTemplate: '___ * ___ estudiantes;',
        options: ['SELECT', 'FROM', 'WHERE', 'PRINT'],
        answer: ['SELECT', 'FROM'],
        hints: [
          'Empieza eligiendo qué traer con SELECT.',
          'Luego indica de qué tabla con FROM.',
          'Usa SELECT y FROM.',
        ],
        feedbackCorrect: '¡Muy bien! SELECT * FROM estudiantes; trae la tabla completa.',
        feedbackWrong: 'El patrón básico es SELECT * FROM nombre_tabla;.',
        xp: 10,
      },
      {
        id: 'sql-u1-l1-e3',
        type: 'multiple_choice',
        prompt: '¿Qué significa el símbolo * en SELECT * FROM estudiantes;?',
        options: [
          { id: 'a', label: 'Traer todas las columnas de la tabla', explanation: 'Correcto: * es un comodín para "todo".' },
          { id: 'b', label: 'Borrar todos los datos de la tabla', explanation: 'SELECT nunca borra datos.' },
          { id: 'c', label: 'Multiplicar las notas por cero', explanation: 'Aquí * no multiplica, elige columnas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Es un atajo para no escribir cada nombre de columna.',
          'Significa "todo".',
          'Trae todas las columnas de la tabla.',
        ],
        feedbackCorrect: '¡Correcto! El asterisco * significa todas las columnas.',
        feedbackWrong: 'En SELECT *, el asterisco significa "todas las columnas".',
        xp: 10,
      },
      {
        id: 'sql-u1-l1-e4',
        type: 'predict_output',
        language: 'sql',
        prompt: '¿Cambia o borra algo en la tabla al ejecutar esta consulta?',
        code: 'SELECT * FROM estudiantes;',
        options: [
          'No cambia nada, solo muestra una copia de todas las filas',
          'Borra la tabla después de mostrarla',
          'Solo muestra la primera letra del nombre',
        ],
        correctOutput: 'No cambia nada, solo muestra una copia de todas las filas',
        hints: [
          'Recuerda el aviso de "dónde deja de parecerse".',
          'SELECT es solo lectura.',
          'No cambia nada, solo muestra las filas.',
        ],
        feedbackCorrect: '¡Así es! Puedes practicar con SELECT sin miedo a dañar datos.',
        feedbackWrong: 'SELECT es de solo lectura: muestra los datos sin modificarlos.',
        xp: 10,
      },
      {
        id: 'sql-u1-l1-e5',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena las piezas para formar una consulta válida:',
        items: ['SELECT', '*', 'FROM', 'estudiantes;'],
        correctOrder: ['SELECT', '*', 'FROM', 'estudiantes;'],
        hints: [
          'Toda consulta de lectura empieza con SELECT.',
          'Después de * viene FROM.',
          'Orden: SELECT, *, FROM, estudiantes;.',
        ],
        feedbackCorrect: '¡Perfecto! Así se estructura cualquier consulta básica.',
        feedbackWrong: 'El orden correcto es: SELECT * FROM estudiantes;.',
        xp: 10,
      },
      {
        id: 'sql-u1-l1-e6',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Encuentra la línea a la que le falta la palabra FROM:',
        lines: [
          'SELECT *',
          'estudiantes;',
        ],
        bugLineIndex: 1,
        fixedLine: 'FROM estudiantes;',
        hints: [
          'La línea 1 está completa.',
          'Antes del nombre de la tabla falta indicar "desde dónde".',
          'La línea 2 debe decir FROM estudiantes;.',
        ],
        feedbackCorrect: '¡Buen ojo! Siempre debes poner FROM antes del nombre de la tabla.',
        feedbackWrong: 'Revisa la línea 2: falta la palabra FROM antes de estudiantes;.',
        xp: 10,
      },
      {
        id: 'sql-u1-l1-e7',
        type: 'match_pairs',
        prompt: 'Une cada pieza de SQL con su significado:',
        pairs: [
          { id: 'p1', left: 'SELECT', right: 'Elige qué ver' },
          { id: 'p2', left: '*', right: 'Todas las columnas' },
          { id: 'p3', left: 'FROM', right: 'Indica la tabla' },
        ],
        hints: [
          'SELECT selecciona.',
          '* significa todas las columnas.',
          'FROM señala la tabla.',
        ],
        feedbackCorrect: '¡Excelente! Ya entiendes las tres piezas base de SQL.',
        feedbackWrong: 'SELECT elige, * trae todo y FROM indica la tabla.',
        xp: 10,
      },
      {
        id: 'sql-u1-l1-e8',
        type: 'type_code',
        language: 'sql',
        prompt: 'Escribe la consulta para ver toda la tabla estudiantes.',
        starterCode: 'SELECT * ',
        solutionCode: 'SELECT * FROM estudiantes;',
        tests: [
          { id: 't1', description: 'Muestra a Ana y Sofía', expectedStdout: 'Sofía' },
        ],
        hints: [
          'Ya tienes SELECT * al inicio.',
          'Agrega FROM y el nombre de la tabla estudiantes.',
          'Escribe: SELECT * FROM estudiantes;',
        ],
        feedbackCorrect: '¡Genial! Acabas de ejecutar tu primera consulta SQL real.',
        feedbackWrong: 'Completa la consulta así: SELECT * FROM estudiantes;',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 2: Elegir columnas específicas
  // =========================================================================
  LessonSchema.parse({
    id: 'sql-u1-l2',
    courseId: 'sql',
    unitId: 'sql-u1',
    order: 2,
    title: 'Elegir columnas específicas',
    subtitle: 'Pide solo las columnas que necesitas separadas por coma.',
    gancho:
      'Tu tabla tiene muchos datos, pero hoy solo necesitas ver el nombre y el puntaje de cada estudiante.',
    paraQue:
      'Esto sirve para leer tablas grandes sin ruido y hacer consultas más rápidas y limpias.',
    conceptAnalogy:
      'Es como doblar una hoja de Excel para dejar visibles solo las columnas Nombre y Puntos.',
    dondeDejaDeParecerse:
      'Ojo: las demás columnas no desaparecen de la tabla real. Solo quedan ocultas en esta consulta.',
    analogiaAlternativa:
      'En vez de pedir todo el menú al mesero (*), le dices exactamente: "Tráeme solo el nombre y el puntaje".',
    contextoLocal: 'Listado rápido de nombres y puntajes del instituto.',
    ejemploComentado: {
      title: 'Ver solo nombre y puntos',
      language: 'sql',
      lines: [
        { code: 'SELECT nombre, puntos', explanation: 'Pide solo dos columnas separadas por coma.' },
        { code: 'FROM estudiantes;', explanation: 'Lee los datos desde la tabla estudiantes.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'SQL descarta id y curso, y se queda solo con nombre y puntos.',
        output: 'Columnas elegidas: nombre, puntos',
      },
      {
        lineIndex: 1,
        explanation: 'Recorre la tabla estudiantes y muestra solo esas dos columnas.',
        output: 'Ana | 95\nMateo | 82\nSofía | 100\nLucas | 78',
      },
    ],
    erroresComunes: [
      'Olvidar la coma entre dos columnas: SELECT nombre puntos.',
      'Poner una coma extra justo antes de FROM: SELECT nombre, FROM estudiantes;.',
    ],
    terminosGlosario: [
      {
        term: 'Columna',
        simpleDefinition: 'Cada tipo de dato vertical de una tabla, como nombre, curso o puntos.',
        example: 'SELECT nombre, puntos FROM estudiantes;',
      },
      {
        term: 'Fila',
        simpleDefinition: 'Cada registro horizontal de una tabla, como todos los datos de una persona.',
        example: 'Ana | Python | 95',
      },
    ],
    resumen: {
      learnedPoints: [
        'Reemplaza * por los nombres exactos de las columnas que quieres ver.',
        'Separa varias columnas con una coma (,).',
        'Nunca pongas coma justo antes de FROM.',
      ],
      nextLessonTeaser: 'En la próxima lección aprenderás a filtrar filas con WHERE.',
    },
    estimatedMinutes: 4,
    xpReward: 40,
    isMiniProject: false,
    exercises: [
      {
        id: 'sql-u1-l2-e1',
        type: 'multiple_choice',
        prompt: 'Quieres ver solo el nombre y el curso de los estudiantes. ¿Cómo los separas en SELECT?',
        options: [
          { id: 'a', label: 'Con una coma: SELECT nombre, curso', explanation: 'Correcto: las columnas se separan con coma.' },
          { id: 'b', label: 'Con un punto: SELECT nombre.curso', explanation: 'El punto significa otra cosa en SQL.' },
          { id: 'c', label: 'Sin nada: SELECT nombre curso', explanation: 'Sin coma, SQL cree que curso es un apodo.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Se usa el mismo signo que al enumerar cosas en español.',
          'Va entre nombre y curso.',
          'Usa coma: SELECT nombre, curso.',
        ],
        feedbackCorrect: '¡Exacto! Las columnas siempre se separan con coma.',
        feedbackWrong: 'Para pedir varias columnas, sepáralas con una coma (,).',
        xp: 10,
      },
      {
        id: 'sql-u1-l2-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa la consulta para traer solo nombre y puntos:',
        codeTemplate: 'SELECT ___, ___ FROM estudiantes;',
        options: ['nombre', 'puntos', '*', 'WHERE'],
        answer: ['nombre', 'puntos'],
        hints: [
          'Primero pide el nombre.',
          'Después de la coma pide puntos.',
          'Usa nombre y puntos.',
        ],
        feedbackCorrect: '¡Muy bien! Así obtienes una tabla limpia y enfocada.',
        feedbackWrong: 'Coloca nombre en el primer hueco y puntos en el segundo.',
        xp: 10,
      },
      {
        id: 'sql-u1-l2-e3',
        type: 'multiple_choice',
        prompt: 'Si ejecutas SELECT nombre FROM estudiantes;, ¿se borran las columnas curso y puntos?',
        options: [
          { id: 'a', label: 'No, siguen guardadas intactas en la tabla', explanation: 'Correcto: solo eliges qué mostrar ahora.' },
          { id: 'b', label: 'Sí, se eliminan para siempre', explanation: 'SELECT nunca elimina columnas.' },
          { id: 'c', label: 'Se vuelven cero', explanation: 'Ningún dato cambia al hacer SELECT.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda que SELECT solo lee.',
          'Solo ocultas las columnas que no pediste.',
          'Siguen guardadas intactas.',
        ],
        feedbackCorrect: '¡Correcto! Tus datos siguen seguros en la tabla original.',
        feedbackWrong: 'SELECT nunca borra columnas; solo decide cuáles mostrar.',
        xp: 10,
      },
      {
        id: 'sql-u1-l2-e4',
        type: 'predict_output',
        language: 'sql',
        prompt: '¿Cuántas columnas tendrá el resultado de esta consulta?',
        code: 'SELECT nombre, curso FROM estudiantes;',
        options: ['2 columnas (nombre y curso)', '4 columnas', '1 columna'],
        correctOutput: '2 columnas (nombre y curso)',
        hints: [
          'Cuenta los nombres escritos después de SELECT.',
          'Solo están nombre y curso.',
          'Devuelve 2 columnas.',
        ],
        feedbackCorrect: '¡Así es! Solo devuelve exactamente las columnas que pediste.',
        feedbackWrong: 'Al pedir nombre y curso, la salida tiene exactamente 2 columnas.',
        xp: 10,
      },
      {
        id: 'sql-u1-l2-e5',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena las piezas para ver solo el nombre:',
        items: ['SELECT', 'nombre', 'FROM', 'estudiantes;'],
        correctOrder: ['SELECT', 'nombre', 'FROM', 'estudiantes;'],
        hints: [
          'Empieza con SELECT.',
          'Luego el nombre de la columna.',
          'Al final FROM estudiantes;.',
        ],
        feedbackCorrect: '¡Perfecto! Consulta clara y directa.',
        feedbackWrong: 'Orden correcto: SELECT nombre FROM estudiantes;.',
        xp: 10,
      },
      {
        id: 'sql-u1-l2-e6',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Encuentra la línea que tiene una coma sobrante antes de FROM:',
        lines: [
          'SELECT nombre, puntos,',
          'FROM estudiantes;',
        ],
        bugLineIndex: 0,
        fixedLine: 'SELECT nombre, puntos',
        hints: [
          'Mira el final de la primera línea.',
          'Nunca debe haber coma antes de FROM.',
          'Quita la coma después de puntos en la línea 1.',
        ],
        feedbackCorrect: '¡Buen ojo! Esa coma extra confunde a SQL.',
        feedbackWrong: 'En la línea 1 sobra la última coma después de puntos.',
        xp: 10,
      },
      {
        id: 'sql-u1-l2-e7',
        type: 'match_pairs',
        prompt: 'Relaciona cada concepto con un ejemplo de la tabla estudiantes:',
        pairs: [
          { id: 'p1', left: 'Tabla', right: 'estudiantes' },
          { id: 'p2', left: 'Columna', right: 'puntos' },
          { id: 'p3', left: 'Fila', right: 'Ana | Python | 95' },
        ],
        hints: [
          'estudiantes es el nombre de la hoja entera.',
          'puntos es un encabezado vertical.',
          'Ana con todos sus datos es una fila.',
        ],
        feedbackCorrect: '¡Excelente! Ya distingues tabla, columna y fila sin dudar.',
        feedbackWrong: 'Tabla = estudiantes, Columna = puntos, Fila = registro de Ana.',
        xp: 10,
      },
      {
        id: 'sql-u1-l2-e8',
        type: 'type_code',
        language: 'sql',
        prompt: 'Escribe una consulta para ver solo la columna nombre de estudiantes.',
        starterCode: 'SELECT  FROM estudiantes;',
        solutionCode: 'SELECT nombre FROM estudiantes;',
        tests: [
          { id: 't1', description: 'Muestra el nombre Ana', expectedStdout: 'Ana' },
          { id: 't2', description: 'Usa la columna nombre', assertionCode: 'SELECT nombre' },
        ],
        hints: [
          'Coloca el nombre de la columna entre SELECT y FROM.',
          'La columna se llama nombre.',
          'Escribe: SELECT nombre FROM estudiantes;',
        ],
        feedbackCorrect: '¡Muy bien! Trajiste únicamente la columna de nombres.',
        feedbackWrong: 'Escribe exactamente: SELECT nombre FROM estudiantes;',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 3: Filtrar filas con WHERE
  // =========================================================================
  LessonSchema.parse({
    id: 'sql-u1-l3',
    courseId: 'sql',
    unitId: 'sql-u1',
    order: 3,
    title: 'Filtrar filas con WHERE',
    subtitle: 'Quédate solo con las filas que cumplen una condición.',
    gancho:
      'Hay muchos alumnos en la tabla. Hoy solo quieres ver a quienes estudian Python o tienen más de 90 puntos.',
    paraQue:
      'Esto sirve para encontrar rápido un cliente, un producto agotado o los mejores puntajes.',
    conceptAnalogy:
      'WHERE es como un colador o el filtro de Excel. Solo deja pasar las filas que cumplen tu regla.',
    dondeDejaDeParecerse:
      'Ojo: en SQL para comparar igualdad se usa un solo = (no ==), y los textos van entre comillas simples.',
    analogiaAlternativa:
      'Le dices al encargado del archivero: "De la hoja estudiantes, tráeme solo donde (WHERE) curso sea Python".',
    contextoLocal: 'Filtrar alumnos de Python y puntajes altos.',
    ejemploComentado: {
      title: 'Traer solo estudiantes de Python',
      language: 'sql',
      lines: [
        { code: 'SELECT nombre, puntos', explanation: 'Elige las columnas que quieres ver.' },
        { code: 'FROM estudiantes', explanation: 'Indica la tabla a consultar.' },
        { code: "WHERE curso = 'Python';", explanation: 'Deja pasar solo las filas donde curso es Python.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Preparamos la salida con las columnas nombre y puntos.',
        output: 'Columnas: nombre, puntos',
      },
      {
        lineIndex: 1,
        explanation: 'Abrimos la tabla estudiantes con sus 4 filas.',
        output: 'Revisando 4 filas...',
      },
      {
        lineIndex: 2,
        explanation: "El filtro WHERE curso = 'Python' descarta a Mateo y Lucas, y deja a Ana y Sofía.",
        output: 'Ana | 95\nSofía | 100',
      },
    ],
    erroresComunes: [
      'Olvidar comillas simples alrededor de un texto: WHERE curso = Python.',
      'Poner WHERE antes de FROM.',
    ],
    terminosGlosario: [
      {
        term: 'WHERE',
        simpleDefinition: 'Cláusula SQL que filtra y deja solo las filas que cumplen una condición.',
        example: "WHERE curso = 'Python'",
      },
      {
        term: 'Filtro',
        simpleDefinition: 'Regla que decide qué registros aparecen en el resultado.',
        example: 'WHERE puntos >= 90',
      },
    ],
    resumen: {
      learnedPoints: [
        'WHERE filtra las filas según una condición.',
        'Los textos en SQL van entre comillas simples, como \'Python\'.',
        'WHERE siempre va después de FROM.',
      ],
      nextLessonTeaser: 'En el mini proyecto combinarás columnas y filtros para buscar alumnos destacados.',
    },
    estimatedMinutes: 4,
    xpReward: 45,
    isMiniProject: false,
    exercises: [
      {
        id: 'sql-u1-l3-e1',
        type: 'multiple_choice',
        prompt: '¿Qué palabra de SQL funciona como el filtro de Excel para quedarte solo con ciertas filas?',
        options: [
          { id: 'a', label: 'WHERE', explanation: 'Correcto: WHERE significa "donde" y filtra filas.' },
          { id: 'b', label: 'FROM', explanation: 'FROM solo indica el nombre de la tabla.' },
          { id: 'c', label: 'SELECT', explanation: 'SELECT elige las columnas.' },
        ],
        correctOptionId: 'a',
        hints: [
          'En inglés significa "donde".',
          'Va después de FROM.',
          'La palabra es WHERE.',
        ],
        feedbackCorrect: '¡Exacto! WHERE deja pasar solo las filas que cumplen tu regla.',
        feedbackWrong: 'Para filtrar filas siempre usamos la palabra WHERE.',
        xp: 10,
      },
      {
        id: 'sql-u1-l3-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa el filtro para ver a quienes tienen exactamente 100 puntos:',
        codeTemplate: 'SELECT nombre FROM estudiantes ___ puntos ___ 100;',
        options: ['WHERE', '=', 'FROM', '*'],
        answer: ['WHERE', '='],
        hints: [
          'Primero agrega la palabra del filtro.',
          'En SQL la igualdad usa un solo =.',
          'Usa WHERE y =.',
        ],
        feedbackCorrect: '¡Muy bien! Así filtras exactamente a quien sacó 100.',
        feedbackWrong: 'Usa WHERE para filtrar y un solo = para comparar.',
        xp: 10,
      },
      {
        id: 'sql-u1-l3-e3',
        type: 'multiple_choice',
        prompt: '¿Cómo debes escribir el texto Python dentro de una condición WHERE?',
        options: [
          { id: 'a', label: "Entre comillas simples: 'Python'", explanation: 'Correcto: los textos en SQL llevan comillas simples.' },
          { id: 'b', label: 'Sin comillas: Python', explanation: 'Sin comillas, SQL busca una columna llamada Python.' },
          { id: 'c', label: 'Entre corchetes: [Python]', explanation: 'Los corchetes no son para texto.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Los números no llevan comillas, pero los textos sí.',
          'Usa comillas simples alrededor de la palabra.',
          "La forma correcta es 'Python'.",
        ],
        feedbackCorrect: "¡Correcto! Los textos siempre van entre comillas simples como 'Python'.",
        feedbackWrong: "En SQL los valores de texto llevan comillas simples: 'Python'.",
        xp: 10,
      },
      {
        id: 'sql-u1-l3-e4',
        type: 'predict_output',
        language: 'sql',
        prompt: 'Con Ana (95), Mateo (82), Sofía (100) y Lucas (78), ¿quiénes salen aquí?',
        code: 'SELECT nombre FROM estudiantes WHERE puntos >= 95;',
        options: ['Ana y Sofía', 'Mateo y Lucas', 'Solo Lucas'],
        correctOutput: 'Ana y Sofía',
        hints: [
          '>= significa mayor o igual a 95.',
          'Ana tiene 95 y Sofía tiene 100.',
          'Salen Ana y Sofía.',
        ],
        feedbackCorrect: '¡Clavado! 95 y 100 cumplen puntos >= 95.',
        feedbackWrong: 'Solo Ana (95) y Sofía (100) son mayores o iguales a 95.',
        xp: 10,
      },
      {
        id: 'sql-u1-l3-e5',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena las partes de esta consulta filtrada:',
        items: ['SELECT nombre', 'FROM estudiantes', 'WHERE puntos = 100;'],
        correctOrder: ['SELECT nombre', 'FROM estudiantes', 'WHERE puntos = 100;'],
        hints: [
          'Siempre empieza con SELECT.',
          'Luego va FROM.',
          'WHERE siempre va después de FROM.',
        ],
        feedbackCorrect: '¡Perfecto! SELECT, FROM y WHERE en su orden exacto.',
        feedbackWrong: 'El orden fijo en SQL es: SELECT, luego FROM, luego WHERE.',
        xp: 10,
      },
      {
        id: 'sql-u1-l3-e6',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Encuentra la línea donde faltan las comillas en el texto SQL:',
        lines: [
          'SELECT nombre',
          'FROM estudiantes',
          'WHERE curso = SQL;',
        ],
        bugLineIndex: 2,
        fixedLine: "WHERE curso = 'SQL';",
        hints: [
          'Revisa la línea del WHERE.',
          'SQL es un texto, no un número.',
          "En la línea 3 debe decir 'SQL' con comillas simples.",
        ],
        feedbackCorrect: "¡Buen ojo! Sin comillas, SQL no reconoce 'SQL' como texto.",
        feedbackWrong: "La línea 3 necesita comillas simples: WHERE curso = 'SQL';.",
        xp: 10,
      },
      {
        id: 'sql-u1-l3-e7',
        type: 'match_pairs',
        prompt: 'Une cada comparación con su significado:',
        pairs: [
          { id: 'p1', left: 'puntos = 100', right: 'Igual a 100' },
          { id: 'p2', left: 'puntos > 80', right: 'Mayor que 80' },
          { id: 'p3', left: "curso = 'Python'", right: 'Estudia Python' },
        ],
        hints: [
          '= compara igualdad.',
          '> compara mayor que.',
          "curso = 'Python' busca texto exacto.",
        ],
        feedbackCorrect: '¡Excelente! Ya sabes filtrar números y textos en SQL.',
        feedbackWrong: '= es igual, > es mayor que, y los textos van entre comillas.',
        xp: 10,
      },
      {
        id: 'sql-u1-l3-e8',
        type: 'type_code',
        language: 'sql',
        prompt: 'Consulta el nombre del estudiante que tiene 100 puntos.',
        starterCode: 'SELECT nombre FROM estudiantes WHERE ',
        solutionCode: 'SELECT nombre FROM estudiantes WHERE puntos = 100;',
        tests: [
          { id: 't1', description: 'Encuentra a Sofía', expectedStdout: 'Sofía' },
        ],
        hints: [
          'Solo falta escribir la condición después de WHERE.',
          'Compara la columna puntos con 100.',
          'Escribe: SELECT nombre FROM estudiantes WHERE puntos = 100;',
        ],
        feedbackCorrect: '¡Muy bien! Encontraste a Sofía filtrando con WHERE.',
        feedbackWrong: 'Completa la consulta: SELECT nombre FROM estudiantes WHERE puntos = 100;',
        xp: 15,
      },
    ],
  }),

  // =========================================================================
  // LECCIÓN 4: Mini proyecto - Buscar alumnos destacados
  // =========================================================================
  LessonSchema.parse({
    id: 'sql-u1-l4',
    courseId: 'sql',
    unitId: 'sql-u1',
    order: 4,
    title: 'Mini proyecto: Buscar alumnos destacados',
    subtitle: 'Combina SELECT, columnas específicas y WHERE en un reporte real.',
    gancho:
      'El director te pide el nombre y puntaje de quienes superaron los 85 puntos para entregarles un diploma.',
    paraQue:
      'Esto sirve para sacar reportes útiles y limpios de cualquier base de datos en segundos.',
    conceptAnalogy:
      'Primero eliges qué columnas ver (SELECT), abres la hoja correcta (FROM) y pasas el colador (WHERE).',
    dondeDejaDeParecerse:
      'Ojo: el orden SELECT → FROM → WHERE nunca cambia. Si pones WHERE primero, SQL te dará error.',
    analogiaAlternativa:
      'Es como pedirle al encargado: "De la hoja estudiantes, dame nombre y puntos, pero solo si tienen más de 85".',
    contextoLocal: 'Cuadro de honor con diplomas del instituto.',
    ejemploComentado: {
      title: 'Reporte de diplomas (> 85 puntos)',
      language: 'sql',
      lines: [
        { code: 'SELECT nombre, puntos', explanation: 'Muestra solo nombre y puntaje.' },
        { code: 'FROM estudiantes', explanation: 'Toma los datos de estudiantes.' },
        { code: 'WHERE puntos > 85;', explanation: 'Filtra solo a quienes superan 85.' },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Definimos que el reporte solo tendrá nombre y puntos.',
        output: 'Columnas: nombre, puntos',
      },
      {
        lineIndex: 1,
        explanation: 'Leemos las 4 filas de la tabla estudiantes.',
        output: '4 registros leídos',
      },
      {
        lineIndex: 2,
        explanation: 'Solo Ana (95) y Sofía (100) superan 85 puntos.',
        output: 'Ana | 95\nSofía | 100',
      },
    ],
    erroresComunes: [
      'Confundir > (estrictamente mayor) con >= (mayor o igual).',
      'Olvidar la coma entre nombre y puntos.',
    ],
    terminosGlosario: [
      {
        term: 'Consulta',
        simpleDefinition: 'Pregunta escrita en SQL que pide datos específicos a una base de datos.',
        example: 'SELECT nombre FROM estudiantes WHERE puntos > 85;',
      },
    ],
    resumen: {
      learnedPoints: [
        'El orden fijo es SELECT, luego FROM y luego WHERE.',
        'Puedes elegir columnas exactas y filtrar filas en la misma consulta.',
        'SELECT nunca altera los datos originales de la tabla.',
      ],
      nextLessonTeaser: '¡Unidad 1 lista! En la Unidad 2 ordenarás y contarás resultados en SQL.',
    },
    estimatedMinutes: 5,
    xpReward: 55,
    isMiniProject: true,
    exercises: [
      {
        id: 'sql-u1-l4-e1',
        type: 'multiple_choice',
        prompt: '¿Cuál es el orden obligatorio de las cláusulas en una consulta SQL?',
        options: [
          { id: 'a', label: 'SELECT → FROM → WHERE', explanation: 'Correcto: ese orden es siempre fijo.' },
          { id: 'b', label: 'WHERE → SELECT → FROM', explanation: 'No, WHERE siempre va después de FROM.' },
          { id: 'c', label: 'FROM → WHERE → SELECT', explanation: 'Siempre se comienza con SELECT.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Primero dices QUÉ columnas quieres.',
          'Segundo dices DE QUÉ tabla.',
          'Tercero filtras con WHERE.',
        ],
        feedbackCorrect: '¡Exacto! SELECT, FROM y WHERE en ese orden.',
        feedbackWrong: 'Recuerda siempre: primero SELECT, luego FROM y al final WHERE.',
        xp: 10,
      },
      {
        id: 'sql-u1-l4-e2',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa el reporte de alumnos con más de 80 puntos:',
        codeTemplate: 'SELECT nombre, ___ FROM estudiantes ___ puntos > 80;',
        options: ['puntos', 'WHERE', 'FROM', '*'],
        answer: ['puntos', 'WHERE'],
        hints: [
          'Falta la segunda columna después de nombre.',
          'Falta la palabra para filtrar filas.',
          'Usa puntos y WHERE.',
        ],
        feedbackCorrect: '¡Muy bien! Reporte completo y sin ruido.',
        feedbackWrong: 'Coloca puntos como segunda columna y WHERE para el filtro.',
        xp: 10,
      },
      {
        id: 'sql-u1-l4-e3',
        type: 'multiple_choice',
        prompt: 'Si Mateo tiene 82 puntos, ¿aparece en WHERE puntos > 82?',
        options: [
          { id: 'a', label: 'No, porque 82 no es mayor que 82', explanation: 'Correcto: > exige ser estrictamente mayor.' },
          { id: 'b', label: 'Sí, porque son iguales', explanation: 'Para incluir el 82 necesitarías >=.' },
          { id: 'c', label: 'Aparece dos veces', explanation: 'Nunca duplica filas.' },
        ],
        correctOptionId: 'a',
        hints: [
          '> significa estrictamente mayor.',
          '82 es igual a 82, no mayor.',
          'No aparece; necesitarías >= 82.',
        ],
        feedbackCorrect: '¡Correcto! Para incluir el 82 usarías >= 82.',
        feedbackWrong: 'El signo > excluye el empate; para incluirlo se usa >=.',
        xp: 10,
      },
      {
        id: 'sql-u1-l4-e4',
        type: 'predict_output',
        language: 'sql',
        prompt: '¿Qué alumno aparece con esta consulta?',
        code: "SELECT nombre FROM estudiantes WHERE curso = 'JavaScript';",
        options: ['Mateo', 'Ana', 'Lucas'],
        correctOutput: 'Mateo',
        hints: [
          'Revisa quién estudia JavaScript en nuestra tabla.',
          'Ana y Sofía estudian Python; Lucas estudia SQL.',
          'El resultado es Mateo.',
        ],
        feedbackCorrect: '¡Así es! Mateo es el alumno de JavaScript.',
        feedbackWrong: 'En la tabla estudiantes, Mateo es quien lleva JavaScript.',
        xp: 10,
      },
      {
        id: 'sql-u1-l4-e5',
        type: 'reorder',
        language: 'sql',
        prompt: 'Ordena las líneas del reporte de Python:',
        items: ['SELECT nombre, puntos', 'FROM estudiantes', "WHERE curso = 'Python';"],
        correctOrder: ['SELECT nombre, puntos', 'FROM estudiantes', "WHERE curso = 'Python';"],
        hints: [
          'Empieza por SELECT.',
          'Sigue con FROM.',
          'Termina con WHERE.',
        ],
        feedbackCorrect: '¡Perfecto! Consulta lista para entregar al director.',
        feedbackWrong: 'Ordena: SELECT nombre, puntos, luego FROM estudiantes, luego WHERE.',
        xp: 10,
      },
      {
        id: 'sql-u1-l4-e6',
        type: 'find_bug',
        language: 'sql',
        prompt: 'Encuentra la línea con la cláusula fuera de orden:',
        lines: [
          'SELECT nombre',
          'WHERE puntos > 85',
          'FROM estudiantes;',
        ],
        bugLineIndex: 1,
        fixedLine: 'FROM estudiantes',
        hints: [
          'Recuerda el orden SELECT → FROM → WHERE.',
          'WHERE apareció antes de FROM.',
          'La línea 2 está en el lugar incorrecto.',
        ],
        feedbackCorrect: '¡Buen ojo! FROM siempre debe ir antes de WHERE.',
        feedbackWrong: 'En la línea 2 se puso WHERE antes de FROM.',
        xp: 10,
      },
      {
        id: 'sql-u1-l4-e7',
        type: 'match_pairs',
        prompt: 'Conecta cada necesidad con su parte de SQL:',
        pairs: [
          { id: 'p1', left: 'Ver solo nombre', right: 'SELECT nombre' },
          { id: 'p2', left: 'Elegir la tabla', right: 'FROM estudiantes' },
          { id: 'p3', left: 'Quedarse con > 85', right: 'WHERE puntos > 85' },
        ],
        hints: [
          'SELECT elige columnas.',
          'FROM elige la tabla.',
          'WHERE filtra filas.',
        ],
        feedbackCorrect: '¡Excelente! Tienes el esquema mental de SQL muy claro.',
        feedbackWrong: 'SELECT columnas, FROM tabla, WHERE condición.',
        xp: 10,
      },
      {
        id: 'sql-u1-l4-e8',
        type: 'type_code',
        language: 'sql',
        prompt: 'Escribe una consulta que muestre nombre y puntos de quienes tienen puntos > 85.',
        starterCode: 'SELECT nombre, puntos FROM estudiantes ',
        solutionCode: 'SELECT nombre, puntos FROM estudiantes WHERE puntos > 85;',
        tests: [
          { id: 't1', description: 'Incluye a Ana', expectedStdout: 'Ana' },
          { id: 't2', description: 'Incluye a Sofía', expectedStdout: 'Sofía' },
        ],
        hints: [
          'Agrega WHERE al final de la línea.',
          'Usa la condición puntos > 85.',
          'Escribe: SELECT nombre, puntos FROM estudiantes WHERE puntos > 85;',
        ],
        feedbackCorrect: '¡Unidad 1 completada! Ya sabes consultar y filtrar tablas en SQL.',
        feedbackWrong: 'Completa la consulta con: WHERE puntos > 85;',
        xp: 20,
      },
    ],
  }),
];
