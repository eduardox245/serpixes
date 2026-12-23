import type { Lesson } from '@/features/exercises/schema';

export const AUTH_SEGURIDAD_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U2): Inyección SQL y consultas parametrizadas
  // =========================================================================
  {
    id: 'sec-u2-l1',
    courseId: 'auth-seguridad',
    unitId: 'sec-u2',
    order: 1,
    title: 'Inyección SQL y consultas parametrizadas',
    subtitle: 'Por qué pegar texto del usuario en SQL rompe la consulta y cómo evitarlo.',
    gancho:
      'Si el cajero pega lo que dicta un cliente dentro de la orden interna, una frase tramposa cambia la orden.',
    paraQue:
      'Sirve para separar las instrucciones SQL de los datos del usuario y proteger tu base.',
    conceptAnalogy:
      'Una consulta parametrizada es un formulario con casillas selladas (`?`). Lo que escriba el usuario entra siempre como dato literal.',
    dondeDejaDeParecerse:
      'Ojo: todos los ejemplos usan datos ficticios dentro de `sql.js` local. Practica solo en entornos propios o simuladores para aprender a defenderte.',
    analogiaAlternativa:
      'Pegar texto con `+` mezcla tu receta con notas del cliente. Los marcadores `?` mantienen los ingredientes separados de las instrucciones.',
    contextoLocal: 'Buscar clientes ficticios en la bodega sin permitir inyección SQL',
    ejemploComentado: {
      title: 'Vulnerable (concatenar) frente a seguro (parametrizado)',
      language: 'sql',
      lines: [
        {
          code: "-- PELIGROSO: 'SELECT * FROM clientes WHERE nombre = \"' + entrada + '\"'",
          explanation: 'Si entrada trae comillas y OR 1=1, cambia la lógica de la consulta.',
        },
        {
          code: '-- SEGURO (consulta parametrizada):',
          explanation: 'El motor recibe la estructura fija y el dato aparte.',
        },
        {
          code: 'SELECT nombre, distrito FROM clientes WHERE nombre = ?;',
          explanation: 'El signo ? trata la entrada SIEMPRE como texto literal, nunca como SQL.',
        },
      ],
    },
    erroresComunes: [
      'Armar consultas SQL pegando texto con `+` o plantillas `${entrada}`.',
      'Pensar que quitar algunas palabras a mano basta: usa siempre consultas parametrizadas (`?` o `$1`).',
    ],
    terminosGlosario: [
      {
        term: 'Inyección SQL',
        simpleDefinition: 'Fallo que ocurre al pegar texto del usuario dentro de una consulta SQL, dejando que cambie la orden.',
        example: 'Defensa: usar consultas parametrizadas con `?` o `$1`.',
      },
      {
        term: 'Consulta parametrizada',
        simpleDefinition: 'Consulta donde la estructura SQL va fija y los datos del usuario pasan en marcadores separados (`?`).',
        example: 'SELECT * FROM clientes WHERE correo = ?',
      },
    ],
    resumen: {
      learnedPoints: [
        'Nunca armes consultas SQL concatenando entradas del usuario con `+` o `${...}`.',
        'Las consultas parametrizadas (`?` o `$1`) tratan toda entrada como dato literal.',
        'La defensa está en el motor SQL: separa siempre código de datos.',
      ],
      nextLessonTeaser: 'En la próxima lección aprenderás qué es XSS y cómo escapar texto de usuarios.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'sec-u2-l1-ex1',
        type: 'multiple_choice',
        prompt: '¿Qué causa el fallo conocido como inyección SQL?',
        options: [
          {
            id: 'a',
            label: 'Pegar texto del usuario directamente dentro de la cadena SQL con `+` o `${...}`',
            explanation: '¡Exacto! Así el motor confunde datos con instrucciones SQL.',
          },
          {
            id: 'b',
            label: 'Usar consultas parametrizadas con `?`',
            explanation: 'Al contrario: las consultas parametrizadas son la defensa principal.',
          },
          {
            id: 'c',
            label: 'Tener más de una tabla en la base de datos',
            explanation: 'Tener varias tablas no causa inyección SQL.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en mezclar la orden SQL con el texto del usuario.',
          'Concatenar con `+` o `${...}` abre el fallo.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Correcto! Mezclar datos con código SQL es la raíz del problema.',
        feedbackWrong: 'La inyección SQL ocurre al concatenar texto del usuario dentro del SQL.',
        xp: 10,
      },
      {
        id: 'sec-u2-l1-ex2',
        type: 'multiple_choice',
        prompt: '¿Por qué una consulta parametrizada (`WHERE nombre = ?`) detiene la inyección SQL?',
        options: [
          {
            id: 'a',
            label: 'Porque el motor separa la estructura SQL del valor y trata la entrada siempre como dato literal',
            explanation: '¡Exacto! Incluso si el texto trae comillas u `OR`, nunca se ejecuta como orden.',
          },
          {
            id: 'b',
            label: 'Porque borra todas las comillas de la base de datos',
            explanation: 'No borra datos; los guarda y compara de forma segura.',
          },
          {
            id: 'c',
            label: 'Porque apaga el servidor si detecta un espacio',
            explanation: 'El servidor sigue funcionando normal y seguro.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el formulario con casillas selladas.',
          'La orden SQL ya quedó fijada antes de recibir el dato.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Muy bien! Separar estructura y datos cierra el hueco de raíz.',
        feedbackWrong: 'Los parámetros `?` obligan al motor a tratar la entrada solo como dato literal.',
        xp: 10,
      },
      {
        id: 'sec-u2-l1-ex3',
        type: 'tap_fill',
        language: 'sql',
        prompt: 'Completa la consulta parametrizada para buscar un producto por su código.',
        codeTemplate: 'SELECT nombre, precio FROM productos WHERE codigo = ___;',
        options: ['?', '"+codigo+"', '*', 'DROP'],
        answer: '?',
        hints: [
          'Usa el marcador de parámetro seguro.',
          'Es un solo símbolo de interrogación.',
          'Elige `?`.',
        ],
        feedbackCorrect: '¡Exacto! El marcador `?` protege la búsqueda.',
        feedbackWrong: 'Usa `?` en lugar de concatenar texto.',
        xp: 10,
      },
      {
        id: 'sec-u2-l1-ex4',
        type: 'type_code',
        language: 'sql',
        prompt: 'Demostración defensiva en `sql.js` (datos ficticios): ejecuta esta consulta filtrando solo a `"Ana"` y comprueba que devuelve 1 sola fila.',
        starterCode: `SELECT nombre, curso FROM estudiantes WHERE nombre = 'Ana';`,
        solutionCode: `SELECT nombre, curso FROM estudiantes WHERE nombre = 'Ana';`,
        tests: [
          { id: 't1', description: 'Devuelve la fila de Ana', expectedStdout: 'Ana' },
        ],
        hints: [
          'Observa el filtro exacto por nombre.',
          'En código real pasarías `"Ana"` mediante un parámetro `?`.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Bien! Con un filtro limpio (y `?` en tu backend), solo sale la fila pedida.',
        feedbackWrong: 'Ejecuta `SELECT nombre, curso FROM estudiantes WHERE nombre = \'Ana\';`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l1-ex5',
        type: 'find_bug',
        language: 'javascript',
        prompt: 'Toca la línea vulnerable a inyección SQL por concatenar `req.query.correo`.',
        lines: [
          "app.get('/api/usuario', (req, res) => {",
          '  const correo = req.query.correo;',
          "  const sql = \"SELECT nombre FROM usuarios WHERE correo = '\" + correo + \"'\";",
          '  res.json({ sql });',
          '});',
        ],
        bugLineIndex: 2,
        fixedLine: "  const sql = 'SELECT nombre FROM usuarios WHERE correo = ?';",
        hints: [
          'Busca dónde se pega `correo` con el signo `+`.',
          'Está en la tercera línea.',
          'Cambia la concatenación por `?`.',
        ],
        feedbackCorrect: '¡Atrapado! Reemplazar `+ correo +` por `?` y pasar `[correo]` cierra la vulnerabilidad.',
        feedbackWrong: 'La línea 3 concatena `correo` directo en el SQL.',
        xp: 15,
      },
      {
        id: 'sec-u2-l1-ex6',
        type: 'type_code',
        language: 'sql',
        prompt: 'En `sql.js` (datos ficticios), consulta `nombre` y `puntos` de `estudiantes` donde `curso = \'Python\'` (simulando el valor recibido de forma segura).',
        starterCode: `SELECT nombre, puntos FROM estudiantes WHERE curso = '';`,
        solutionCode: `SELECT nombre, puntos FROM estudiantes WHERE curso = 'Python';`,
        tests: [
          { id: 't1', description: 'Filtra solo estudiantes de Python', expectedStdout: 'Ana', assertionCode: "WHERE curso = 'Python'" },
        ],
        hints: [
          'Escribe `Python` entre comillas simples.',
          'Recuerda que en tu backend ese valor se envía por parámetro `?`.',
          'Solución: `SELECT nombre, puntos FROM estudiantes WHERE curso = \'Python\';`',
        ],
        feedbackCorrect: '¡Excelente! Consulta precisa sobre datos ficticios locales.',
        feedbackWrong: 'Completa `WHERE curso = \'Python\'` para filtrar solo ese curso.',
        xp: 15,
      },
      {
        id: 'sec-u2-l1-ex7',
        type: 'match_pairs',
        prompt: 'Clasifica cada forma de escribir SQL como segura o vulnerable.',
        pairs: [
          { id: 'p1', left: 'db.query("SELECT * FROM u WHERE id = ?", [id])', right: 'Segura (parametrizada)' },
          { id: 'p2', left: 'db.query(`SELECT * FROM u WHERE id = ${id}`)', right: 'Vulnerable (interpola texto)' },
          { id: 'p3', left: 'db.query("SELECT * FROM u WHERE id = $1", [id])', right: 'Segura (marcador $1)' },
        ],
        hints: [
          'Los marcadores `?` y `$1` con arreglo aparte son seguros.',
          'Interpolar `${id}` en la cadena SQL es vulnerable.',
          'Empareja los tres.',
        ],
        feedbackCorrect: '¡Ojo entrenado! Ya reconoces SQL seguro al instante.',
        feedbackWrong: 'Tanto `?` como `$1` con parámetros aparte son seguros; `${id}` es vulnerable.',
        xp: 15,
      },
      {
        id: 'sec-u2-l1-ex8',
        type: 'multiple_choice',
        prompt: 'Un equipo sugiere quitar la palabra `OR` con `replace()` en vez de usar consultas parametrizadas. ¿Por qué no basta?',
        options: [
          {
            id: 'a',
            label: 'Porque existen muchas variantes y trucos de escritura; solo parametrizar separa código de datos',
            explanation: '¡Exacto! Filtrar palabras a mano siempre deja huecos.',
          },
          {
            id: 'b',
            label: 'Porque `replace()` funciona mejor que `?`',
            explanation: 'Nunca reemplaces consultas parametrizadas por filtros manuales.',
          },
          {
            id: 'c',
            label: 'Porque SQL no permite la palabra `OR`',
            explanation: 'SQL sí usa `OR`; el riesgo es mezclar entrada del usuario con código SQL.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en nombres reales como "Orlando" que contienen "Or".',
          'Bloquear palabras a mano falla y rompe datos legítimos.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Exacto! Parametrizar es simple, limpio y definitivo.',
        feedbackWrong: 'Filtrar palabras a mano deja huecos; usa siempre consultas parametrizadas.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U2): XSS y cómo escapar texto de usuarios
  // =========================================================================
  {
    id: 'sec-u2-l2',
    courseId: 'auth-seguridad',
    unitId: 'sec-u2',
    order: 2,
    title: 'XSS y cómo escapar texto',
    subtitle: 'Evita que comentarios o nombres escritos por usuarios se ejecuten como código HTML.',
    gancho:
      'Un cliente escribe una reseña en la bodega. Si tu página la inserta como HTML crudo, símbolos como `<` y `>` pueden convertirse en etiquetas activas.',
    paraQue:
      'Sirve para mostrar siempre el texto del usuario como texto inofensivo, nunca como código ejecutable.',
    conceptAnalogy:
      'Escapar HTML es plastificar una nota antes de pegarla en la pizarra. Se lee el texto, pero no ejecuta nada.',
    dondeDejaDeParecerse:
      'Ojo: nunca ejecutes scripts de prueba en la página. Aquí trabajamos únicamente convirtiendo texto a entidades seguras (`&lt;`, `&gt;`).',
    analogiaAlternativa:
      'Usar `textContent` en el navegador (o React `{texto}`) plastifica la nota automáticamente; `innerHTML` la pega sin protección.',
    contextoLocal: 'Mostrar reseñas de clientes en la página de la bodega de forma segura',
    ejemploComentado: {
      title: 'Convertir caracteres peligrosos en texto seguro',
      language: 'javascript',
      lines: [
        {
          code: 'function escaparHtml(texto) {',
          explanation: 'Recibe cualquier texto escrito por un usuario.',
        },
        {
          code: "  return texto.replaceAll('&', '&amp;')",
          explanation: 'Primero escapa & para no romper las demás entidades.',
        },
        {
          code: "    .replaceAll('<', '&lt;')",
          explanation: 'Convierte < en texto literal para que no abra etiquetas.',
        },
        {
          code: "    .replaceAll('>', '&gt;')",
          explanation: 'Convierte > en texto literal.',
        },
        {
          code: "    .replaceAll('\"', '&quot;');",
          explanation: 'Escapa comillas dobles en atributos.',
        },
        {
          code: '}',
          explanation: 'Devuelve texto 100 % inofensivo.',
        },
      ],
    },
    erroresComunes: [
      'Usar `elemento.innerHTML = comentarioUsuario` en lugar de `elemento.textContent = comentarioUsuario`.',
      'Escapar `<` pero olvidar `&` o las comillas en atributos HTML.',
    ],
    terminosGlosario: [
      {
        term: 'XSS (Cross-Site Scripting)',
        simpleDefinition: 'Fallo donde texto de un usuario se inserta sin escapar en una web y el navegador lo interpreta como código.',
        example: 'Defensa: usar `textContent`, frameworks con escape automático o `escaparHtml`.',
      },
      {
        term: 'Escapar salida',
        simpleDefinition: 'Transformar símbolos especiales (`<`, `>`, `&`, `"`) en texto literal para que el navegador no los ejecute.',
        example: '`<` pasa a `&lt;`',
      },
    ],
    resumen: {
      learnedPoints: [
        'XSS ocurre cuando texto del usuario se inserta como HTML crudo (`innerHTML`).',
        'Usa `textContent` o escapa `&`, `<`, `>`, `"` antes de mostrar texto en HTML.',
        'Escapar mantiene el mensaje visible como texto sin ejecutar ninguna etiqueta.',
      ],
      nextLessonTeaser: 'En la próxima lección protegerás claves y secretos con `.env`, `.gitignore` y rotación.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'sec-u2-l2-ex1',
        type: 'multiple_choice',
        prompt: 'Al mostrar un comentario escrito por un usuario en el DOM, ¿qué propiedad del navegador lo trata siempre como texto plano seguro?',
        options: [
          {
            id: 'a',
            label: '`elemento.textContent`',
            explanation: '¡Exacto! `textContent` nunca interpreta etiquetas HTML.',
          },
          {
            id: 'b',
            label: '`elemento.innerHTML`',
            explanation: '`innerHTML` interpreta etiquetas HTML y abre la puerta a XSS.',
          },
          {
            id: 'c',
            label: '`eval()`',
            explanation: '`eval()` ejecuta código JavaScript; jamás se usa con texto del usuario.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Compara `textContent` frente a `innerHTML`.',
          'Su nombre indica contenido de texto.',
          'Es `elemento.textContent`.',
        ],
        feedbackCorrect: '¡Correcto! `textContent` plastifica el texto automáticamente.',
        feedbackWrong: 'Usa `elemento.textContent` para mostrar texto sin interpretar HTML.',
        xp: 10,
      },
      {
        id: 'sec-u2-l2-ex2',
        type: 'match_pairs',
        prompt: 'Relaciona cada símbolo HTML con su entidad escapada segura.',
        pairs: [
          { id: 'p1', left: '<', right: '&lt;' },
          { id: 'p2', left: '>', right: '&gt;' },
          { id: 'p3', left: '&', right: '&amp;' },
          { id: 'p4', left: '"', right: '&quot;' },
        ],
        hints: [
          '`lt` = less than (`<`), `gt` = greater than (`>`).',
          '`amp` = ampersand (`&`), `quot` = quote (`"`).',
          'Empareja los cuatro.',
        ],
        feedbackCorrect: '¡Exacto! Esas 4 entidades neutralizan cualquier etiqueta HTML.',
        feedbackWrong: 'Revisa: `<` → `&lt;`, `>` → `&gt;`, `&` → `&amp;`, `"` → `&quot;`.',
        xp: 10,
      },
      {
        id: 'sec-u2-l2-ex3',
        type: 'type_code',
        language: 'javascript',
        prompt: 'Completa `escaparHtml` para convertir `<` en `&lt;` y `>` en `&gt;`, y mostrar el texto escapado inofensivo.',
        starterCode: `function escaparHtml(texto) {\n  return texto\n    .replaceAll('&', '&amp;')\n    .replaceAll('<', '')\n    .replaceAll('>', '');\n}\nconsole.log(escaparHtml('<b>Hola</b>'));`,
        solutionCode: `function escaparHtml(texto) {\n  return texto\n    .replaceAll('&', '&amp;')\n    .replaceAll('<', '&lt;')\n    .replaceAll('>', '&gt;');\n}\nconsole.log(escaparHtml('<b>Hola</b>'));`,
        tests: [
          { id: 't1', description: 'Escapa <b>Hola</b> a &lt;b&gt;Hola&lt;/b&gt;', expectedStdout: '&lt;b&gt;Hola&lt;/b&gt;' },
        ],
        hints: [
          'Reemplaza `<` por `&lt;`.',
          'Reemplaza `>` por `&gt;`.',
          'Resultado esperado: `&lt;b&gt;Hola&lt;/b&gt;`.',
        ],
        feedbackCorrect: '¡Excelente! La etiqueta quedó convertida en texto inofensivo.',
        feedbackWrong: 'Completa `.replaceAll("<", "&lt;")` y `.replaceAll(">", "&gt;")`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l2-ex4',
        type: 'find_bug',
        language: 'javascript',
        prompt: 'Toca la línea que introduce un riesgo de XSS al mostrar el nombre del cliente.',
        lines: [
          'function mostrarSaludo(nombreUsuario) {',
          '  const titulo = document.getElementById("saludo");',
          '  titulo.innerHTML = "Hola " + nombreUsuario;',
          '}',
        ],
        bugLineIndex: 2,
        fixedLine: '  titulo.textContent = "Hola " + nombreUsuario;',
        hints: [
          'Busca dónde se usa `innerHTML` con un dato del usuario.',
          'Está en la línea 3.',
          'Debe ser `titulo.textContent`.',
        ],
        feedbackCorrect: '¡Atrapado! Cambiar `innerHTML` por `textContent` cierra ese riesgo de XSS.',
        feedbackWrong: 'En la línea 3 cambia `titulo.innerHTML` por `titulo.textContent`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l2-ex5',
        type: 'tap_fill',
        language: 'javascript',
        prompt: 'Completa la línea segura para escribir un comentario de cliente dentro de un elemento.',
        codeTemplate: 'comentarioElemento.___ = textoDelUsuario;',
        options: ['textContent', 'innerHTML', 'outerHTML', 'eval'],
        answer: 'textContent',
        hints: [
          'Queremos que se muestre como texto puro.',
          'Evita `innerHTML` y `outerHTML`.',
          'Elige `textContent`.',
        ],
        feedbackCorrect: '¡Bien! Así ningún símbolo se convierte en etiqueta activa.',
        feedbackWrong: 'Usa `textContent` para insertar texto de usuarios.',
        xp: 10,
      },
      {
        id: 'sec-u2-l2-ex6',
        type: 'predict_output',
        language: 'javascript',
        prompt: '¿Qué texto inofensivo imprime `escaparHtml("2 < 5")` si escapa `<` a `&lt;`?',
        code: 'escaparHtml("2 < 5")',
        options: ['2 &lt; 5', '2 5', 'Error de sintaxis'],
        correctOutput: '2 &lt; 5',
        hints: [
          'Solo `<` se reemplaza por `&lt;`.',
          'Los números `2` y `5` no cambian.',
          'Devuelve `2 &lt; 5`.',
        ],
        feedbackCorrect: '¡Exacto! El navegador dibujará `2 < 5` en pantalla sin abrir ninguna etiqueta.',
        feedbackWrong: 'Al escapar `<`, `"2 < 5"` se convierte en `"2 &lt; 5"`.',
        xp: 10,
      },
      {
        id: 'sec-u2-l2-ex7',
        type: 'multiple_choice',
        prompt: '¿Cómo se relacionan la defensa contra XSS y la bandera `HttpOnly` en cookies?',
        options: [
          {
            id: 'a',
            label: 'Escapar texto previene XSS, y `HttpOnly` añade una segunda capa evitando que un script lea la cookie de sesión',
            explanation: '¡Exacto! Dos capas distintas que se refuerzan mutuamente.',
          },
          {
            id: 'b',
            label: 'Si usas `HttpOnly` ya no hace falta escapar el texto de los usuarios',
            explanation: 'Aunque la cookie esté protegida, XSS igual puede alterar la página o engañar al usuario.',
          },
          {
            id: 'c',
            label: 'Son incompatibles y solo se puede usar una',
            explanation: 'Se usan siempre juntas como defensa en capas.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en defensa en capas.',
          'Una previene la inyección de script; la otra limita el daño si ocurriera.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Muy bien! Así trabajan juntas las capas de seguridad.',
        feedbackWrong: 'Escapar salida previene XSS y `HttpOnly` agrega una segunda capa sobre la cookie.',
        xp: 10,
      },
      {
        id: 'sec-u2-l2-ex8',
        type: 'type_code',
        language: 'javascript',
        prompt: 'Escapa también las comillas dobles (`"` → `&quot;`) en `escaparHtml` y prueba con `Dijo "hola"`.',
        starterCode: `function escaparHtml(texto) {\n  return texto\n    .replaceAll('&', '&amp;')\n    .replaceAll('<', '&lt;')\n    .replaceAll('>', '&gt;')\n    .replaceAll('"', '');\n}\nconsole.log(escaparHtml('Dijo "hola"'));`,
        solutionCode: `function escaparHtml(texto) {\n  return texto\n    .replaceAll('&', '&amp;')\n    .replaceAll('<', '&lt;')\n    .replaceAll('>', '&gt;')\n    .replaceAll('"', '&quot;');\n}\nconsole.log(escaparHtml('Dijo "hola"'));`,
        tests: [
          { id: 't1', description: 'Escapa comillas a &quot;', expectedStdout: 'Dijo &quot;hola&quot;' },
        ],
        hints: [
          'Pon `&quot;` en el último `replaceAll`.',
          'Pulsa "Comprobar".',
          'Salida: `Dijo &quot;hola&quot;`.',
        ],
        feedbackCorrect: '¡Listo! Ya escapas las cuatro entidades esenciales.',
        feedbackWrong: 'Reemplaza `"` por `&quot;` en la última línea de `escaparHtml`.',
        xp: 15,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U2): Secretos, .env y rotación de claves
  // =========================================================================
  {
    id: 'sec-u2-l3',
    courseId: 'auth-seguridad',
    unitId: 'sec-u2',
    order: 3,
    title: 'Secretos, .env y rotación de claves',
    subtitle: 'Guarda claves fuera del código, ignora `.env` en Git y actúa bien si se filtra una clave.',
    gancho:
      'Si subes tu código a GitHub con la clave real pegada, cualquiera que vea el repositorio podrá entrar.',
    paraQue:
      'Sirve para separar secretos del código fuente y reaccionar rápido ante una filtración.',
    conceptAnalogy:
      'Tu código es el plano del edificio; `.env` es el llavero privado. El plano se comparte, el llavero nunca sube a Git.',
    dondeDejaDeParecerse:
      'Ojo: borrar una clave filtrada en un commit nuevo NO la borra del historial. Revócala y rótala de inmediato.',
    analogiaAlternativa:
      'Si pierdes una llave en la calle, no basta esconder la foto. Tienes que cambiar la cerradura (rotar la clave).',
    contextoLocal: 'Proteger claves de pago y firma de tokens de la bodega',
    ejemploComentado: {
      title: 'Separar claves en .env y protegerlo con .gitignore',
      language: 'pseudocode',
      lines: [
        {
          code: '# Archivo .env (SOLO local, nunca en Git)',
          explanation: 'Guarda tus secretos reales en tu equipo o servidor.',
        },
        {
          code: 'JWT_SECRETO=clave-larga-generada-al-azar',
          explanation: 'Variable de entorno que lee tu app al arrancar.',
        },
        {
          code: '# Archivo .gitignore (SÍ va en Git)',
          explanation: 'Lista de archivos que Git debe ignorar.',
        },
        {
          code: '.env',
          explanation: 'Evita subir el archivo .env por accidente.',
        },
      ],
    },
    erroresComunes: [
      'Borrar una clave filtrada en un commit nuevo y creer que ya está a salvo: sigue visible en el historial de Git.',
      'Olvidar crear un `.env.example` sin valores reales para que otros sepan qué variables necesita el proyecto.',
    ],
    terminosGlosario: [
      {
        term: 'Variable de entorno (.env)',
        simpleDefinition: 'Dato de configuración o secreto que vive fuera del código fuente y se carga al iniciar la app.',
        example: 'JWT_SECRETO=...',
      },
      {
        term: 'Rotar una clave',
        simpleDefinition: 'Anular la clave filtrada y generar una nueva inmediatamente para que la anterior deje de funcionar.',
        example: 'Revocar clave antigua -> crear nueva -> actualizar servidor.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Nunca escribas claves reales dentro del código ni las subas a Git.',
        'Guarda secretos en `.env` e incluye `.env` dentro de `.gitignore`.',
        'Si una clave se filtra, revócala y rótala de inmediato (no basta con borrarla en otro commit).',
      ],
      nextLessonTeaser: 'En la próxima lección evitarás que un usuario acceda a pedidos ajenos validando permisos en el servidor.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'sec-u2-l3-ex1',
        type: 'multiple_choice',
        prompt: 'Subiste por accidente una clave secreta real a un repositorio público de Git. ¿Cuál es la primera acción obligatoria?',
        options: [
          {
            id: 'a',
            label: 'Revocar y rotar esa clave inmediatamente para que deje de servir',
            explanation: '¡Exacto! Una vez expuesta, asume que ya fue copiada y cámbiala de inmediato.',
          },
          {
            id: 'b',
            label: 'Solo borrar la línea en un nuevo commit y dejar la misma clave activa',
            explanation: 'El historial de Git conserva el commit anterior con la clave visible.',
          },
          {
            id: 'c',
            label: 'Cambiar el nombre del archivo `.env` a `claves.txt` y subirlo',
            explanation: 'Seguiría siendo público en el repositorio.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de perder la llave en la calle.',
          'Debes cambiar la cerradura.',
          'Revocar y rotar la clave de inmediato.',
        ],
        feedbackCorrect: '¡Correcto! Rotar la clave anula el daño al instante.',
        feedbackWrong: 'Si una clave se filtró, debes revocarla y rotarla inmediatamente.',
        xp: 10,
      },
      {
        id: 'sec-u2-l3-ex2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el archivo `.gitignore` para evitar subir tus secretos locales.',
        codeTemplate: 'node_modules/\n___',
        options: ['.env', 'package.json', 'README.md', '.env.example'],
        answer: '.env',
        hints: [
          'El archivo con secretos locales reales es `.env`.',
          '`.env.example` sin claves reales sí puede subirse como guía.',
          'Elige `.env`.',
        ],
        feedbackCorrect: '¡Bien! Git ignorará tu archivo `.env` local.',
        feedbackWrong: 'Agrega `.env` a `.gitignore`.',
        xp: 10,
      },
      {
        id: 'sec-u2-l3-ex3',
        type: 'match_pairs',
        prompt: 'Indica qué archivo SÍ va en Git y cuál NO debe subirse nunca.',
        pairs: [
          { id: 'p1', left: '.env (con claves reales)', right: 'NO subir a Git (ignorar)' },
          { id: 'p2', left: '.env.example (solo nombres sin claves)', right: 'SÍ subir como plantilla' },
          { id: 'p3', left: '.gitignore', right: 'SÍ subir para proteger al equipo' },
        ],
        hints: [
          '`.env` tiene claves reales → nunca va a Git.',
          '`.env.example` y `.gitignore` no llevan secretos → sí van a Git.',
          'Empareja los tres.',
        ],
        feedbackCorrect: '¡Clarísimo! Así mantienes limpio y seguro tu repositorio.',
        feedbackWrong: 'Solo `.env` con valores reales queda fuera de Git; `.gitignore` y `.env.example` sí se suben.',
        xp: 15,
      },
      {
        id: 'sec-u2-l3-ex4',
        type: 'find_bug',
        language: 'javascript',
        prompt: 'Toca la línea que deja un secreto real escrito directo en el código fuente.',
        lines: [
          'const configuracion = {',
          '  puerto: 3000,',
          '  secretoJwt: "sk_live_clave_real_998877",',
          '};',
        ],
        bugLineIndex: 2,
        fixedLine: '  secretoJwt: obtenerSecretoDesdeEnv("JWT_SECRETO"),',
        hints: [
          'Busca la clave pegada entre comillas.',
          'Está en la línea 3.',
          'Debe venir de una variable de entorno, nunca fija en el código.',
        ],
        feedbackCorrect: '¡Atrapado! Ninguna clave real debe quedar escrita en el código.',
        feedbackWrong: 'La línea 3 tiene la clave secreta fija en el archivo.',
        xp: 15,
      },
      {
        id: 'sec-u2-l3-ex5',
        type: 'multiple_choice',
        prompt: '¿Para qué sirve subir un archivo `.env.example` al repositorio?',
        options: [
          {
            id: 'a',
            label: 'Documenta qué variables necesita el proyecto usando valores vacíos o ficticios, sin exponer secretos',
            explanation: '¡Exacto! Ayuda a otros a configurar su `.env` local sin compartir claves.',
          },
          {
            id: 'b',
            label: 'Guarda una copia de respaldo de todas las contraseñas reales',
            explanation: 'Nunca lleva contraseñas reales.',
          },
          {
            id: 'c',
            label: 'Reemplaza al archivo `.gitignore`',
            explanation: '`.gitignore` cumple otra función.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Es una plantilla vacía para el equipo.',
          'Solo muestra nombres como `JWT_SECRETO=`.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Muy bien! `.env.example` es una gran práctica de equipo.',
        feedbackWrong: '`.env.example` sirve de plantilla sin valores reales.',
        xp: 10,
      },
      {
        id: 'sec-u2-l3-ex6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos correctos al detectar que una clave secreta se subió a Git.',
        items: [
          'Guardar la clave nueva en .env (ignorado por .gitignore)',
          'Revocar la clave filtrada y generar una nueva en el servicio',
          'Quitar la clave fija del código fuente',
        ],
        correctOrder: [
          'Revocar la clave filtrada y generar una nueva en el servicio',
          'Quitar la clave fija del código fuente',
          'Guardar la clave nueva en .env (ignorado por .gitignore)',
        ],
        hints: [
          'Lo más urgente es anular la clave expuesta.',
          'Luego limpias el código fuente.',
          'Al final colocas la nueva clave en `.env` ignorado.',
        ],
        feedbackCorrect: '¡Protocolo perfecto! Primero anulas el riesgo, luego limpias y reconfiguras.',
        feedbackWrong: 'Primero revoca/rota la clave, luego quítala del código y pon la nueva en `.env`.',
        xp: 10,
      },
      {
        id: 'sec-u2-l3-ex7',
        type: 'multiple_choice',
        prompt: '¿Es seguro colocar una clave secreta privada de servidor dentro del código JavaScript que corre en el navegador (frontend)?',
        options: [
          {
            id: 'a',
            label: 'No, porque cualquier persona puede inspeccionar todo el código que llega al navegador',
            explanation: '¡Exacto! Las claves secretas privadas deben vivir únicamente en el servidor.',
          },
          {
            id: 'b',
            label: 'Sí, si la guardas en una variable llamada `secreto`',
            explanation: 'El nombre de la variable no oculta nada en el navegador.',
          },
          {
            id: 'c',
            label: 'Sí, si minimizas el archivo con Vite',
            explanation: 'Minimizar cambia nombres, pero el texto de la clave sigue visible.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Todo lo que baja al navegador puede ser visto en las herramientas de desarrollo.',
          'Las claves privadas solo viven en el backend.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Correcto! El navegador es público; los secretos viven en el servidor.',
        feedbackWrong: 'Nunca pongas claves privadas en el frontend porque el navegador las expone.',
        xp: 10,
      },
      {
        id: 'sec-u2-l3-ex8',
        type: 'multiple_choice',
        prompt: '¿Por qué en ejemplos educativos (como este curso) se usan valores ficticios como `serpixes-demo-token`?',
        options: [
          {
            id: 'a',
            label: 'Para practicar sin arriesgar jamás una clave real de producción',
            explanation: '¡Exacto! Nunca se pegan credenciales reales en ejemplos ni capturas.',
          },
          {
            id: 'b',
            label: 'Porque los tokens reales siempre se llaman `demo`',
            explanation: 'Los tokens reales son cadenas largas aleatorias o firmadas.',
          },
          {
            id: 'c',
            label: 'Porque Express rechaza claves largas',
            explanation: 'Express acepta cualquier cadena válida.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Nunca compartas claves reales en ejemplos o tutoriales.',
          'Los valores ficticios evitan fugas accidentales.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Buen hábito profesional!',
        feedbackWrong: 'Se usan valores ficticios para nunca exponer credenciales reales.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U2): Control de acceso por dueño (IDOR)
  // =========================================================================
  {
    id: 'sec-u2-l4',
    courseId: 'auth-seguridad',
    unitId: 'sec-u2',
    order: 4,
    title: 'Control de acceso por dueño (IDOR)',
    subtitle: 'Comprueba en el servidor que cada usuario solo vea o edite sus propios recursos.',
    gancho:
      'Rosa ve su pedido en `/api/pedidos/101`. Si cambia la URL a `/api/pedidos/102` (que es de Luis), el servidor no debe mostrárselo.',
    paraQue:
      'Sirve para evitar fugas de datos entre clientes comprobando siempre la propiedad del recurso.',
    conceptAnalogy:
      'No basta tener llave del edificio. El recepcionista debe revisar que el casillero `102` esté a tu nombre.',
    dondeDejaDeParecerse:
      'Ojo: ocultar un botón en el frontend no protege el recurso. La comprobación `pedido.dueno === usuario` debe vivir siempre en el backend.',
    analogiaAlternativa:
      'Es como recoger un paquete: te piden tu nombre y confirman que coincida con el destinatario del paquete.',
    contextoLocal: 'Evitar que un cliente vea pedidos de otro vecino en la bodega',
    ejemploComentado: {
      title: 'Comprobar que el pedido pertenece al usuario actual',
      language: 'express',
      lines: [
        {
          code: "app.get('/api/pedidos/:id', (req, res) => {",
          explanation: 'Busca un pedido específico por :id.',
        },
        {
          code: "  const usuario = req.headers['x-usuario'];",
          explanation: 'Identifica quién hace la petición.',
        },
        {
          code: '  const pedido = pedidos.find((p) => p.id === req.params.id);',
          explanation: 'Encuentra el pedido solicitado.',
        },
        {
          code: "  if (!pedido) return res.status(404).json({ error: 'No existe' });",
          explanation: 'Si no existe, devuelve 404.',
        },
        {
          code: '  if (pedido.dueno !== usuario) {',
          explanation: 'Comprueba que el dueño sea exactamente quien pide.',
        },
        {
          code: "    return res.status(403).json({ error: 'Pedido de otro usuario' });",
          explanation: 'Si es de otra persona, bloquea con 403.',
        },
        {
          code: '  }',
          explanation: 'Cierra la validación de propiedad.',
        },
        {
          code: '  res.json(pedido);',
          explanation: 'Solo entrega el pedido a su dueño.',
        },
      ],
    },
    erroresComunes: [
      'Revisar solo que el usuario haya iniciado sesión, sin comprobar que el recurso le pertenezca.',
      'Confiar en el `usuarioId` enviado en `req.body` en lugar del usuario verificado en la sesión o token.',
    ],
    terminosGlosario: [
      {
        term: 'IDOR (acceso directo inseguro)',
        simpleDefinition: 'Fallo donde un usuario accede a recursos de otra persona cambiando un identificador en la URL sin que el servidor verifique propiedad.',
        example: 'Cambiar `/pedidos/101` a `/pedidos/102` y recibir datos ajenos.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Verificar sesión (`401`) no alcanza: comprueba también que el recurso pertenezca al usuario (`403`).',
        'Usa la identidad verificada en sesión/token, nunca un campo editable del cuerpo.',
        'La comprobación de dueño va siempre en el servidor.',
      ],
      nextLessonTeaser: 'En la próxima lección verás un mapa claro de los riesgos más comunes y la defensa en capas.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'sec-u2-l4-ex1',
        type: 'multiple_choice',
        prompt: 'Rosa inició sesión correctamente, pero pide `/api/pedidos/102` que pertenece a Luis. ¿Qué debe responder el servidor?',
        options: [
          {
            id: 'a',
            label: '`403` (o `404` para no revelar existencia), nunca entregar los datos de Luis',
            explanation: '¡Exacto! El servidor verifica propiedad antes de devolver cualquier dato.',
          },
          {
            id: 'b',
            label: '`200` con el pedido de Luis porque Rosa sí inició sesión',
            explanation: 'Eso sería una fuga IDOR.',
          },
          {
            id: 'c',
            label: '`201` creando una copia del pedido de Luis',
            explanation: 'Nunca se copian ni entregan datos de otro usuario.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Comprueba que el casillero esté a nombre de Rosa.',
          'Como pertenece a Luis, debe rechazarse.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Exacto! Verificar la propiedad cierra el fallo IDOR.',
        feedbackWrong: 'El servidor debe rechazar el acceso al pedido de Luis con `403` (o `404`).',
        xp: 10,
      },
      {
        id: 'sec-u2-l4-ex2',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa `GET /api/pedidos/:id` para devolver `403` si `pedido.dueno !== usuario` y `200` solo a su dueño.',
        starterCode: `const express = require('express');\nconst app = express();\nconst pedidos = [\n  { id: '101', dueno: 'rosa', total: 13.5 },\n  { id: '102', dueno: 'luis', total: 14.0 }\n];\n\napp.get('/api/pedidos/:id', (req, res) => {\n  const usuario = req.headers['x-usuario'];\n  if (!usuario) return res.status(401).json({ error: 'Sin sesión' });\n  const pedido = pedidos.find((p) => p.id === req.params.id);\n  if (!pedido) return res.status(404).json({ error: 'No existe' });\n  // Agrega aquí el control pedido.dueno !== usuario -> 403\n  res.json(pedido);\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\nconst pedidos = [\n  { id: '101', dueno: 'rosa', total: 13.5 },\n  { id: '102', dueno: 'luis', total: 14.0 }\n];\n\napp.get('/api/pedidos/:id', (req, res) => {\n  const usuario = req.headers['x-usuario'];\n  if (!usuario) return res.status(401).json({ error: 'Sin sesión' });\n  const pedido = pedidos.find((p) => p.id === req.params.id);\n  if (!pedido) return res.status(404).json({ error: 'No existe' });\n  if (pedido.dueno !== usuario) {\n    return res.status(403).json({ error: 'No es tu pedido' });\n  }\n  res.json(pedido);\n});`,
        requiredTokens: ['pedido.dueno', 'status(403)'],
        testCases: [
          {
            id: 'tc-propio',
            description: 'Rosa puede ver su pedido 101 (200)',
            request: {
              method: 'GET',
              path: '/api/pedidos/101',
              headers: { 'X-Usuario': 'rosa' },
            },
            expectedStatus: 200,
            expectedJsonIncludes: ['13.5'],
          },
          {
            id: 'tc-ajeno',
            description: 'Rosa recibe 403 al pedir el 102 de Luis',
            request: {
              method: 'GET',
              path: '/api/pedidos/102',
              headers: { 'X-Usuario': 'rosa' },
            },
            expectedStatus: 403,
          },
        ],
        hints: [
          'Agrega `if (pedido.dueno !== usuario) { return res.status(403).json({ error: "No es tu pedido" }); }`.',
          'Prueba ambos casos con "Probar rutas".',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡IDOR cerrado! Rosa solo puede ver su propio pedido.',
        feedbackWrong: 'Comprueba `if (pedido.dueno !== usuario) return res.status(403).json(...);`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l4-ex3',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que confía en un campo modificable de `req.body` en vez del usuario autenticado.',
        lines: [
          "app.delete('/api/pedidos/:id', (req, res) => {",
          '  const dueno = req.body.usuario;',
          '  const pedido = pedidos.find((p) => p.id === req.params.id);',
          '  if (pedido.dueno !== dueno) return res.status(403).end();',
          '  res.json({ borrado: true });',
          '});',
        ],
        bugLineIndex: 1,
        fixedLine: '  const dueno = req.usuarioAutenticado;',
        hints: [
          'Cualquier cliente puede escribir otro nombre en `req.body.usuario`.',
          'La identidad debe venir de la sesión o token verificado.',
          'El error está en la línea 2.',
        ],
        feedbackCorrect: '¡Buen ojo! Nunca tomes la identidad del usuario desde `req.body`.',
        feedbackWrong: 'En la línea 2, `req.body.usuario` puede ser manipulado por el cliente.',
        xp: 15,
      },
      {
        id: 'sec-u2-l4-ex4',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa la verificación de propiedad antes de permitir cancelar un pedido.',
        codeTemplate: "if (pedido.___ !== usuarioActual) {\n  return res.status(___).json({ error: 'Sin permiso' });\n}",
        options: ['dueno', '403', '200', 'precio'],
        answer: ['dueno', '403'],
        hints: [
          'Comparamos el campo `dueno`.',
          'El rechazo por falta de permiso es `403`.',
          'Completa con `dueno` y `403`.',
        ],
        feedbackCorrect: '¡Exacto! Solo el dueño puede cancelar su pedido.',
        feedbackWrong: 'Compara `pedido.dueno !== usuarioActual` y devuelve `403`.',
        xp: 10,
      },
      {
        id: 'sec-u2-l4-ex5',
        type: 'multiple_choice',
        prompt: '¿Basta con ocultar el botón "Eliminar pedido" en la pantalla web para evitar que otro usuario borre pedidos ajenos?',
        options: [
          {
            id: 'a',
            label: 'No: cualquiera puede enviar `DELETE /api/pedidos/102` directo al servidor; el control debe estar en el backend',
            explanation: '¡Exacto! Ocultar botones mejora la interfaz, pero nunca reemplaza la seguridad del servidor.',
          },
          {
            id: 'b',
            label: 'Sí: si no hay botón visible, nadie puede enviar peticiones HTTP',
            explanation: 'Cualquier herramienta HTTP puede enviar `DELETE` sin usar el botón.',
          },
          {
            id: 'c',
            label: 'Sí, siempre que el botón sea de color rojo',
            explanation: 'El diseño visual no bloquea peticiones HTTP.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'El frontend ayuda al usuario, pero el backend decide los permisos.',
          'Se pueden enviar peticiones directas al servidor.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Exacto! Toda regla de permisos vive en el servidor.',
        feedbackWrong: 'Ocultar botones no protege la API; el backend debe verificar permisos.',
        xp: 10,
      },
      {
        id: 'sec-u2-l4-ex6',
        type: 'express_handler',
        language: 'express',
        prompt: 'En `PATCH /api/pedidos/:id`, permite editar `estado` si `usuario === pedido.dueno` O si `rol === "admin"`; si no, devuelve `403`.',
        starterCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\nconst pedidos = [{ id: '101', dueno: 'rosa', estado: 'pendiente' }];\n\napp.patch('/api/pedidos/:id', (req, res) => {\n  const usuario = req.headers['x-usuario'];\n  const rol = req.headers['x-rol'];\n  const p = pedidos.find((x) => x.id === req.params.id);\n  if (!p) return res.status(404).json({ error: 'No existe' });\n  if (p.dueno !== usuario && rol !== 'admin') {\n    return res.status(403).json({ error: 'Prohibido' });\n  }\n  p.estado = req.body.estado;\n  res.json(p);\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\napp.use(express.json());\nconst pedidos = [{ id: '101', dueno: 'rosa', estado: 'pendiente' }];\n\napp.patch('/api/pedidos/:id', (req, res) => {\n  const usuario = req.headers['x-usuario'];\n  const rol = req.headers['x-rol'];\n  const p = pedidos.find((x) => x.id === req.params.id);\n  if (!p) return res.status(404).json({ error: 'No existe' });\n  if (p.dueno !== usuario && rol !== 'admin') {\n    return res.status(403).json({ error: 'Prohibido' });\n  }\n  p.estado = req.body.estado;\n  res.json(p);\n});`,
        requiredTokens: ['p.dueno', 'admin', 'status(403)'],
        testCases: [
          {
            id: 'tc-otro',
            description: 'Luis (cliente) recibe 403',
            request: {
              method: 'PATCH',
              path: '/api/pedidos/101',
              headers: { 'X-Usuario': 'luis', 'X-Rol': 'cliente' },
              body: '{"estado":"cancelado"}',
            },
            expectedStatus: 403,
          },
          {
            id: 'tc-admin',
            description: 'Admin puede actualizar a entregado (200)',
            request: {
              method: 'PATCH',
              path: '/api/pedidos/101',
              headers: { 'X-Usuario': 'carmen', 'X-Rol': 'admin' },
              body: '{"estado":"entregado"}',
            },
            expectedStatus: 200,
            expectedJsonIncludes: ['entregado'],
          },
        ],
        hints: [
          'Pulsa "Probar rutas" para ver el 403 de Luis y el 200 de Carmen (admin).',
          'Observa la condición `p.dueno !== usuario && rol !== "admin"`.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Perfecto! Combinaste regla de dueño + excepción de rol admin.',
        feedbackWrong: 'Comprueba `p.dueno !== usuario && rol !== "admin"` devolviendo `403`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l4-ex7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena las comprobaciones al abrir un recurso privado `GET /api/pedidos/:id`.',
        items: [
          'Verificar que pedido.dueno === usuario (si no, 403)',
          'Verificar que haya sesión válida (si no, 401)',
          'Buscar el pedido (si no existe, 404)',
        ],
        correctOrder: [
          'Verificar que haya sesión válida (si no, 401)',
          'Buscar el pedido (si no existe, 404)',
          'Verificar que pedido.dueno === usuario (si no, 403)',
        ],
        hints: [
          'Primero confirmas identidad (`401`).',
          'Luego buscas el pedido (`404`).',
          'Después verificas si pertenece al usuario (`403`).',
        ],
        feedbackCorrect: '¡Orden claro y seguro!',
        feedbackWrong: 'Orden: sesión (401) → existencia (404) → propiedad (403).',
        xp: 10,
      },
      {
        id: 'sec-u2-l4-ex8',
        type: 'multiple_choice',
        prompt: '¿Qué significa el principio de "mínimo privilegio" al asignar permisos en una app?',
        options: [
          {
            id: 'a',
            label: 'Dar a cada persona o proceso solo los permisos estrictamente necesarios para su tarea',
            explanation: '¡Exacto! Si una cuenta se ve comprometida, el alcance del daño queda muy reducido.',
          },
          {
            id: 'b',
            label: 'Dar rol de administrador a todos los clientes por comodidad',
            explanation: 'Eso multiplica el riesgo innecesariamente.',
          },
          {
            id: 'c',
            label: 'No dejar que nadie inicie sesión',
            explanation: 'Significa ajustar permisos al mínimo necesario, no bloquear la app.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en dar a un repartidor llave del depósito, pero no de la caja fuerte.',
          'Solo lo estrictamente necesario.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Excelente! Mínimo privilegio es una regla de oro en backend.',
        feedbackWrong: 'Mínimo privilegio significa otorgar solo los permisos necesarios para cada rol.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U2): Riesgos comunes y defensa en capas
  // =========================================================================
  {
    id: 'sec-u2-l5',
    courseId: 'auth-seguridad',
    unitId: 'sec-u2',
    order: 5,
    title: 'Riesgos comunes y defensa en capas',
    subtitle: 'Reconoce los fallos web más frecuentes sin memorizar rankings que caducan.',
    gancho:
      'Una casa segura no depende solo de una puerta gruesa. También cierra ventanas y no deja llaves ocultas.',
    paraQue:
      'Sirve para tener un mapa estable de los riesgos web frecuentes y cómo reducirlos.',
    conceptAnalogy:
      'La defensa en capas es un castillo con varios anillos. Si una barrera falla, la siguiente contiene el golpe.',
    dondeDejaDeParecerse:
      'Ojo: ninguna medida garantiza protección total. Mantén tus librerías actualizadas y cuida tus mensajes de error.',
    analogiaAlternativa:
      'Nunca envíes rutas de disco ni SQL en un error. Muestra un aviso simple y guarda el detalle solo en el servidor.',
    contextoLocal: 'Lista de verificación defensiva antes de publicar la app de la bodega',
    ejemploComentado: {
      title: 'Respuesta de error segura frente a error que filtra detalles',
      language: 'express',
      lines: [
        {
          code: 'app.use((err, req, res, next) => {',
          explanation: 'Manejador central de errores.',
        },
        {
          code: "  // MAL: res.status(500).json({ sql: err.sql, stack: err.stack });",
          explanation: 'Nunca envíes trazas internas ni consultas SQL al cliente.',
        },
        {
          code: "  res.status(500).json({ error: 'Ocurrió un error interno. Intenta luego.' });",
          explanation: 'Al cliente se le entrega un aviso claro y genérico.',
        },
        {
          code: '});',
          explanation: 'El detalle técnico se registra solo en el servidor.',
        },
      ],
    },
    erroresComunes: [
      'Enviar `err.stack` o detalles internos de la base de datos en respuestas `500` de producción.',
      'Dejar librerías y dependencias sin actualizar durante años.',
    ],
    terminosGlosario: [
      {
        term: 'Defensa en capas',
        simpleDefinition: 'Estrategia de combinar múltiples controles independientes (HTTPS, hash, permisos, validación, límites) para reducir riesgos.',
        example: 'Si falla una capa, las demás siguen protegiendo.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Riesgos web frecuentes: control de acceso roto, inyecciones, XSS, secretos expuestos, dependencias viejas y errores detallados.',
        'Nunca devuelvas `err.stack` ni detalles internos al cliente en producción.',
        'Ninguna medida sola da seguridad total: combina capas y actualiza dependencias.',
      ],
      nextLessonTeaser: 'Cierra el curso realizando una auditoría defensiva completa en el mini proyecto final.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'sec-u2-l5-ex1',
        type: 'match_pairs',
        prompt: 'Relaciona cada riesgo web común con su defensa directa.',
        pairs: [
          { id: 'p1', left: 'Control de acceso roto (IDOR)', right: 'Verificar dueño y rol en el servidor' },
          { id: 'p2', left: 'Inyección SQL', right: 'Consultas parametrizadas (?)' },
          { id: 'p3', left: 'XSS en comentarios', right: 'Escapar salida / textContent' },
          { id: 'p4', left: 'Secretos filtrados', right: '.env en .gitignore y rotación inmediata' },
        ],
        hints: [
          'IDOR → verificar dueño/rol.',
          'SQL → parametrizar.',
          'XSS → escapar salida; secretos → `.env` + rotar.',
        ],
        feedbackCorrect: '¡Mapa defensivo completo!',
        feedbackWrong: 'Revisa los cuatro pares riesgo → defensa.',
        xp: 15,
      },
      {
        id: 'sec-u2-l5-ex2',
        type: 'multiple_choice',
        prompt: 'En producción, ocurre un fallo inesperado en la base de datos. ¿Qué debe devolver el servidor al cliente?',
        options: [
          {
            id: 'a',
            label: 'Un código `500` con un mensaje genérico amable, guardando el detalle técnico solo en los registros del servidor',
            explanation: '¡Exacto! Así ayudas al usuario sin revelar nombres de tablas ni rutas internas.',
          },
          {
            id: 'b',
            label: 'El `err.stack` completo y la consulta SQL exacta que falló',
            explanation: 'Eso filtra información interna útil para un atacante.',
          },
          {
            id: 'c',
            label: 'Las variables del archivo `.env` para depurar más rápido',
            explanation: 'Jamás se exponen variables de entorno.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el ejemplo comentado de esta lección.',
          'El detalle técnico se queda en el servidor.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Correcto! Errores sobrios hacia afuera, registros completos hacia adentro.',
        feedbackWrong: 'En producción responde `500` con mensaje genérico y registra el detalle solo en servidor.',
        xp: 10,
      },
      {
        id: 'sec-u2-l5-ex3',
        type: 'express_handler',
        language: 'express',
        prompt: 'Corrige el manejador de errores para que NO devuelva `err.stack`, sino `{ error: "Error interno" }` con código `500`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/fallo', (req, res, next) => {\n  next(new Error('SELECT * FROM secretos fallo en /srv/app'));\n});\n\napp.use((err, req, res, next) => {\n  res.status(500).json({ detalle: err.message });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/fallo', (req, res, next) => {\n  next(new Error('SELECT * FROM secretos fallo en /srv/app'));\n});\n\napp.use((err, req, res, next) => {\n  res.status(500).json({ error: 'Error interno' });\n});`,
        requiredTokens: ['Error interno', 'status(500)'],
        testCases: [
          {
            id: 'tc-safe-500',
            description: 'Responde 500 con { error: "Error interno" } sin filtrar SQL',
            request: { method: 'GET', path: '/api/fallo' },
            expectedStatus: 500,
            expectedJsonIncludes: ['Error interno'],
          },
        ],
        hints: [
          'Cambia `{ detalle: err.message }` por `{ error: "Error interno" }`.',
          'Prueba con "Probar rutas".',
          'Solución: `res.status(500).json({ error: "Error interno" });`',
        ],
        feedbackCorrect: '¡Muy bien! El cliente recibe un aviso limpio y tus rutas internas quedan protegidas.',
        feedbackWrong: 'Responde `res.status(500).json({ error: "Error interno" })` sin exponer `err.message`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l5-ex4',
        type: 'multiple_choice',
        prompt: '¿Por qué es importante mantener actualizadas las librerías (dependencias) que usa tu proyecto?',
        options: [
          {
            id: 'a',
            label: 'Porque las actualizaciones corrigen fallos de seguridad descubiertos en versiones anteriores',
            explanation: '¡Exacto! Usar dependencias antiguas deja abiertos fallos ya conocidos.',
          },
          {
            id: 'b',
            label: 'Porque las versiones antiguas dejan de funcionar todos los lunes',
            explanation: 'Siguen corriendo, pero acumulan vulnerabilidades conocidas.',
          },
          {
            id: 'c',
            label: 'No hace falta actualizar nunca una librería que ya compila',
            explanation: 'Mantener dependencias al día es una capa básica de higiene de seguridad.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en parches de seguridad publicados por los autores de cada paquete.',
          'Las versiones nuevas cierran huecos descubiertos.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Correcto! Revisar y actualizar dependencias es parte esencial del mantenimiento.',
        feedbackWrong: 'Actualizar dependencias corrige fallos de seguridad conocidos.',
        xp: 10,
      },
      {
        id: 'sec-u2-l5-ex5',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que filtra detalles internos sensibles en una respuesta de error.',
        lines: [
          'app.use((err, req, res, next) => {',
          '  console.error(err.message);',
          '  res.status(500).json({ error: "Error", traza: err.stack });',
          '});',
        ],
        bugLineIndex: 2,
        fixedLine: '  res.status(500).json({ error: "Error interno" });',
        hints: [
          '`console.error` registra en el servidor (eso está bien).',
          'Mira qué se envía en `res.status(500).json(...)`.',
          'El problema está en la línea 3 (`err.stack`).',
        ],
        feedbackCorrect: '¡Atrapado! `err.stack` se registra en el servidor, nunca se envía al cliente.',
        feedbackWrong: 'La línea 3 expone `err.stack` en la respuesta JSON.',
        xp: 15,
      },
      {
        id: 'sec-u2-l5-ex6',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el principio clave de seguridad web.',
        codeTemplate: 'Ninguna medida aislada da seguridad total; por eso aplicamos defensa en ___.',
        options: ['capas', 'texto', 'duplicado', 'memoria'],
        answer: 'capas',
        hints: [
          'Recuerda la analogía del castillo con varios anillos.',
          'Es defensa en...',
          'Elige `capas`.',
        ],
        feedbackCorrect: '¡Exacto! Defensa en capas.',
        feedbackWrong: 'La estrategia se llama defensa en `capas`.',
        xp: 10,
      },
      {
        id: 'sec-u2-l5-ex7',
        type: 'multiple_choice',
        prompt: 'Si tu app usa HTTPS, ¿aún necesitas validar entradas en el servidor y parametrizar tus consultas SQL?',
        options: [
          {
            id: 'a',
            label: 'Sí: HTTPS protege el viaje por la red, pero no impide que alguien envíe datos maliciosos dentro de la petición',
            explanation: '¡Exacto! HTTPS cifra el transporte; la validación y parametrización protegen el contenido.',
          },
          {
            id: 'b',
            label: 'No: HTTPS bloquea automáticamente la inyección SQL y XSS',
            explanation: 'HTTPS cifra el túnel, pero deja pasar intacto cualquier texto que envíe el cliente.',
          },
          {
            id: 'c',
            label: 'Solo si usas Chrome',
            explanation: 'Aplica a cualquier cliente o navegador.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'HTTPS protege el camino, no lo que el visitante escribe en el formulario.',
          'Necesitas ambas capas.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Clarísimo! HTTPS cifra el sobre; tu backend revisa el contenido.',
        feedbackWrong: 'HTTPS protege el transporte, pero igual debes validar entradas y parametrizar SQL.',
        xp: 10,
      },
      {
        id: 'sec-u2-l5-ex8',
        type: 'multiple_choice',
        prompt: 'Antes de publicar una nueva ruta en tu backend, ¿qué revisión defensiva tiene sentido hacer siempre?',
        options: [
          {
            id: 'a',
            label: 'Revisar permisos (`401`/`403`), validación de entradas, consultas parametrizadas, escape de salida y ausencia de secretos en el código',
            explanation: '¡Exacto! Una guía corta y práctica que cubre los frentes más comunes.',
          },
          {
            id: 'b',
            label: 'Probar solo si la pantalla se ve bonita y publicar sin revisar permisos',
            explanation: 'El diseño visual no reemplaza las comprobaciones de backend.',
          },
          {
            id: 'c',
            label: 'Desactivar HTTPS para que cargue más rápido',
            explanation: 'Nunca se desactiva HTTPS en producción.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Reúne todas las capas vistas en el curso.',
          'Permisos, entradas, SQL, salida y secretos.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Guía de verificación lista para cualquier proyecto!',
        feedbackWrong: 'Revisa permisos, entradas, SQL parametrizado, escape de salida y secretos.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (U2 - MINI PROYECTO): Auditoría defensiva de la bodega
  // =========================================================================
  {
    id: 'sec-u2-l6',
    courseId: 'auth-seguridad',
    unitId: 'sec-u2',
    order: 6,
    title: 'Mini proyecto: auditoría defensiva',
    subtitle: 'Cierra los huecos de la app de la bodega aplicando todas las defensas del curso.',
    gancho:
      'Mañana se lanza la app de pedidos de la bodega. Haces una última auditoría defensiva para cerrar cada frente antes de abrir.',
    paraQue:
      'Sirve para integrar SQL parametrizado, escape XSS, control IDOR, cookies seguras, 429 y manejo limpio de errores.',
    conceptAnalogy:
      'Recorres cada puerta del edificio con tu guía de revisión: cerraduras, casilleros, notas plastificadas y llavero guardado.',
    dondeDejaDeParecerse:
      'Ojo: este curso es educativo y defensivo (no asesoría legal). Recuerda practicar siempre solo en proyectos propios o con permiso.',
    analogiaAlternativa:
      'Cada estación cierra un riesgo distinto del proyecto antes del lanzamiento.',
    contextoLocal: 'Auditoría defensiva final de la app de bodega y delivery',
    ejemploComentado: {
      title: 'Resumen de defensas clave en un backend',
      language: 'express',
      lines: [
        {
          code: '// 1. Contraseñas: Argon2/bcrypt + sal única (nunca MD5/SHA simple)',
          explanation: 'Protege cuentas ante filtraciones.',
        },
        {
          code: '// 2. Acceso: 401/403 + verificar dueño + 429 en login',
          explanation: 'Protege identidad, propiedad y fuerza bruta.',
        },
        {
          code: '// 3. Datos: SQL con ? + escapar HTML + .env en .gitignore',
          explanation: 'Protege base de datos, navegador y secretos.',
        },
      ],
    },
    erroresComunes: [
      'Olvidar una capa pensando que otra ya cubre todo.',
      'Dejar trazas internas `err.stack` en respuestas `500`.',
    ],
    terminosGlosario: [
      {
        term: 'Checklist de seguridad',
        simpleDefinition: 'Lista breve de controles que se revisan antes de publicar cualquier cambio en una aplicación.',
        example: 'Auth, IDOR, SQL ?, XSS, .env, 429, errores limpios.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Auditaste y cerraste frentes de autenticación, IDOR, SQL, XSS, cookies, 429, errores y secretos.',
        'Trabajaste siempre con enfoque 100 % defensivo sobre simuladores locales.',
        'Recuerda: ninguna medida sola da seguridad total; la defensa en capas es continua.',
      ],
      nextLessonTeaser: '¡Felicitaciones! Completaste Autenticación y seguridad básica y toda la ruta Backend disponible.',
    },
    estimatedMinutes: 7,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'sec-u2-l6-ex1',
        type: 'type_code',
        language: 'javascript',
        prompt: 'Estación 1 (XSS): completa `escaparHtml` para convertir `<`, `>` y `"` en texto seguro.',
        starterCode: `function escaparHtml(texto) {\n  return texto\n    .replaceAll('&', '&amp;')\n    .replaceAll('<', '&lt;')\n    .replaceAll('>', '&gt;')\n    .replaceAll('"', '');\n}\nconsole.log(escaparHtml('<a title="x">ok</a>'));`,
        solutionCode: `function escaparHtml(texto) {\n  return texto\n    .replaceAll('&', '&amp;')\n    .replaceAll('<', '&lt;')\n    .replaceAll('>', '&gt;')\n    .replaceAll('"', '&quot;');\n}\nconsole.log(escaparHtml('<a title="x">ok</a>'));`,
        tests: [
          {
            id: 't1',
            description: 'Escapa etiquetas y comillas',
            expectedStdout: '&lt;a title=&quot;x&quot;&gt;ok&lt;/a&gt;',
          },
        ],
        hints: [
          'Completa `.replaceAll(\'"\', \'&quot;\')`.',
          'Pulsa "Comprobar".',
          'El resultado no contiene `<` ni `>` crudos.',
        ],
        feedbackCorrect: '¡Estación 1 cerrada! Reseñas de usuarios protegidas contra XSS.',
        feedbackWrong: 'Reemplaza `"` por `&quot;` en `escaparHtml`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l6-ex2',
        type: 'express_handler',
        language: 'express',
        prompt: 'Estación 2 (IDOR): protege `GET /api/pedidos/:id` devolviendo `401` sin usuario y `403` si `p.dueno !== usuario`.',
        starterCode: `const express = require('express');\nconst app = express();\nconst pedidos = [{ id: '1', dueno: 'rosa', total: 10 }];\n\napp.get('/api/pedidos/:id', (req, res) => {\n  const usuario = req.headers['x-usuario'];\n  if (!usuario) return res.status(401).json({ error: 'Sin sesión' });\n  const p = pedidos.find((x) => x.id === req.params.id);\n  if (!p) return res.status(404).json({ error: 'No existe' });\n  // Agrega aquí el control de dueño -> 403\n  res.json(p);\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\nconst pedidos = [{ id: '1', dueno: 'rosa', total: 10 }];\n\napp.get('/api/pedidos/:id', (req, res) => {\n  const usuario = req.headers['x-usuario'];\n  if (!usuario) return res.status(401).json({ error: 'Sin sesión' });\n  const p = pedidos.find((x) => x.id === req.params.id);\n  if (!p) return res.status(404).json({ error: 'No existe' });\n  if (p.dueno !== usuario) return res.status(403).json({ error: 'Prohibido' });\n  res.json(p);\n});`,
        requiredTokens: ['p.dueno', 'status(403)'],
        testCases: [
          {
            id: 'tc-401',
            description: 'Sin usuario devuelve 401',
            request: { method: 'GET', path: '/api/pedidos/1' },
            expectedStatus: 401,
          },
          {
            id: 'tc-403',
            description: 'Luis recibe 403 sobre pedido de Rosa',
            request: {
              method: 'GET',
              path: '/api/pedidos/1',
              headers: { 'X-Usuario': 'luis' },
            },
            expectedStatus: 403,
          },
          {
            id: 'tc-200',
            description: 'Rosa accede a su pedido (200)',
            request: {
              method: 'GET',
              path: '/api/pedidos/1',
              headers: { 'X-Usuario': 'rosa' },
            },
            expectedStatus: 200,
            expectedJsonIncludes: ['rosa'],
          },
        ],
        hints: [
          'Agrega `if (p.dueno !== usuario) return res.status(403).json({ error: "Prohibido" });`.',
          'Prueba los 3 casos.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Estación 2 cerrada! Cada cliente ve únicamente sus propios pedidos.',
        feedbackWrong: 'Comprueba `if (p.dueno !== usuario) return res.status(403).json(...);`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l6-ex3',
        type: 'express_handler',
        language: 'express',
        prompt: 'Estación 3 (Errores limpios): corrige el middleware de error para devolver `500` con `{ error: "Error interno" }` sin filtrar el mensaje SQL.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/boom', (req, res, next) => {\n  next(new Error('SQLITE_ERROR: tabla privada'));\n});\n\napp.use((err, req, res, next) => {\n  res.status(500).json({ error: err.message });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/boom', (req, res, next) => {\n  next(new Error('SQLITE_ERROR: tabla privada'));\n});\n\napp.use((err, req, res, next) => {\n  res.status(500).json({ error: 'Error interno' });\n});`,
        requiredTokens: ['Error interno', 'status(500)'],
        testCases: [
          {
            id: 'tc-e',
            description: 'Devuelve 500 con Error interno',
            request: { method: 'GET', path: '/api/boom' },
            expectedStatus: 500,
            expectedJsonIncludes: ['Error interno'],
          },
        ],
        hints: [
          'Cambia `err.message` por `"Error interno"`.',
          'Prueba con "Probar rutas".',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Estación 3 cerrada! Los detalles internos ya no se filtran.',
        feedbackWrong: 'Responde `res.status(500).json({ error: "Error interno" })`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l6-ex4',
        type: 'http_request',
        language: 'http',
        prompt: 'Estación 4 (429): verifica en el simulador que `GET /api/limite-demo` devuelve `429`.',
        initialMethod: 'GET',
        initialPath: '/api/limite-demo',
        expectedMethod: 'GET',
        expectedPath: '/api/limite-demo',
        expectedStatus: 429,
        solutionRequest: { method: 'GET', path: '/api/limite-demo' },
        hints: [
          'Pulsa "Enviar" sobre `/api/limite-demo`.',
          'Confirma el código `429`.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Estación 4 cerrada! Límite de intentos activo.',
        feedbackWrong: 'Envía `GET /api/limite-demo` para comprobar `429`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l6-ex5',
        type: 'type_code',
        language: 'sql',
        prompt: 'Estación 5 (SQL seguro): ejecuta la consulta limpia sobre `estudiantes` ficticios filtrando `nombre = \'Mateo\'`.',
        starterCode: `SELECT nombre, puntos FROM estudiantes WHERE nombre = '';`,
        solutionCode: `SELECT nombre, puntos FROM estudiantes WHERE nombre = 'Mateo';`,
        tests: [
          { id: 't1', description: 'Devuelve la fila de Mateo', expectedStdout: 'Mateo', assertionCode: "WHERE nombre = 'Mateo'" },
        ],
        hints: [
          'Escribe `Mateo` entre comillas simples.',
          'Recuerda que en tu backend ese valor entra vía parámetro `?`.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Estación 5 cerrada! Consulta limpia sobre datos ficticios.',
        feedbackWrong: 'Completa `WHERE nombre = \'Mateo\'`.',
        xp: 15,
      },
      {
        id: 'sec-u2-l6-ex6',
        type: 'multiple_choice',
        prompt: 'Estación 6 (Secretos): durante la auditoría ves que una API key estuvo en un commit viejo de Git. ¿Qué haces?',
        options: [
          {
            id: 'a',
            label: 'La revocas y generas una nueva (rotación inmediata) y la pones en `.env` ignorado por `.gitignore`',
            explanation: '¡Exacto! Rotar la clave garantiza que la antigua ya no sirva.',
          },
          {
            id: 'b',
            label: 'La dejas activa porque el commit fue hace dos semanas',
            explanation: 'El historial de Git sigue accesible; debe rotarse siempre.',
          },
          {
            id: 'c',
            label: 'La mueves al frontend en JavaScript',
            explanation: 'En el frontend queda aún más expuesta.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda cambiar la cerradura cuando se expone una llave.',
          'Revocar, rotar y guardar en `.env`.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Estación 6 cerrada! Secreto rotado y fuera de Git.',
        feedbackWrong: 'Revoca y rota la clave inmediatamente y guárdala en `.env` ignorado.',
        xp: 10,
      },
      {
        id: 'sec-u2-l6-ex7',
        type: 'match_pairs',
        prompt: 'Estación 7 (Resumen global): une cada elemento con su regla defensiva correcta.',
        pairs: [
          { id: 'p1', left: 'Contraseñas', right: 'Argon2 / bcrypt + sal única' },
          { id: 'p2', left: 'Cookies de sesión', right: 'HttpOnly + Secure + SameSite' },
          { id: 'p3', left: 'Payload de JWT', right: 'Codificado (legible), sin secretos' },
          { id: 'p4', left: 'Consultas SQL', right: 'Parametrizadas con ? o $1' },
        ],
        hints: [
          'Contraseñas → Argon2/bcrypt.',
          'Cookies → 3 candados; JWT → legible sin secretos; SQL → `?`.',
          'Empareja los cuatro.',
        ],
        feedbackCorrect: '¡Estación 7 cerrada! Los cuatro pilares grabados a fuego.',
        feedbackWrong: 'Revisa los cuatro pares de defensa.',
        xp: 15,
      },
      {
        id: 'sec-u2-l6-ex8',
        type: 'multiple_choice',
        prompt: 'Cierre defensivo: ¿cuál de estas afirmaciones coincide con las reglas de seguridad de este curso?',
        options: [
          {
            id: 'a',
            label: 'Aplicar defensa en capas, probar solo sistemas propios o con permiso y recordar que ninguna medida garantiza seguridad total',
            explanation: '¡Exacto! Ética, humildad técnica y defensa continua.',
          },
          {
            id: 'b',
            label: 'Instalar un solo paquete de seguridad y olvidarse para siempre',
            explanation: 'La seguridad es un hábito continuo, no un botón mágico.',
          },
          {
            id: 'c',
            label: 'Probar vulnerabilidades en páginas ajenas para practicar',
            explanation: 'Nunca se prueban sistemas sin permiso.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Combina defensa en capas, permiso explícito y realismo.',
          'Ninguna medida aislada garantiza seguridad total.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Curso Autenticación y seguridad básica completado! Ya aplicas buenas prácticas defensivas reales.',
        feedbackWrong: 'La postura correcta es defensa en capas, pruebas solo con permiso y mejora continua.',
        xp: 20,
      },
    ],
  },
];
