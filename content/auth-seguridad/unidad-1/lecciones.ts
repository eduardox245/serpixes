import type { Lesson } from '@/features/exercises/schema';

export const AUTH_SEGURIDAD_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U1): Seguridad defensiva y 401 frente a 403
  // =========================================================================
  {
    id: 'sec-u1-l1',
    courseId: 'auth-seguridad',
    unitId: 'sec-u1',
    order: 1,
    title: 'Seguridad defensiva: 401 frente a 403',
    subtitle: 'Distingue quién entra (`401`) de qué puede hacer (`403`) con enfoque 100 % defensivo.',
    gancho:
      'En una bodega, el portero primero revisa tu carné y luego mira si puedes entrar al almacén. No es lo mismo entrar que abrir la caja.',
    paraQue:
      'Sirve para separar autenticación (identidad) de autorización (permisos) y devolver el código correcto.',
    conceptAnalogy:
      'Autenticación es mostrar tu carné en la puerta (`401` si falta). Autorización es tener llave de esa oficina (`403` si no tienes permiso).',
    dondeDejaDeParecerse:
      'Ojo ético: practica solo en sistemas propios o con permiso escrito. Este curso es educativo, no asesoría legal, y ninguna medida garantiza seguridad total.',
    analogiaAlternativa:
      '`401` dice "no sé quién eres". `403` dice "sé quién eres, pero no tienes permiso para esta sala".',
    contextoLocal: 'Controlar el acceso al resumen administrativo de la bodega',
    ejemploComentado: {
      title: 'Separar 401 (sin pase) y 403 (sin permiso)',
      language: 'express',
      lines: [
        {
          code: "app.get('/api/admin', (req, res) => {",
          explanation: 'Ruta reservada solo para administradores.',
        },
        {
          code: "  if (!req.headers['x-usuario']) return res.status(401).json({ error: 'Inicia sesión' });",
          explanation: 'Si falta identidad, responde 401.',
        },
        {
          code: "  if (req.headers['x-rol'] !== 'admin') return res.status(403).json({ error: 'Sin permiso' });",
          explanation: 'Si ya se identificó pero no es admin, responde 403.',
        },
        {
          code: "  res.json({ panel: 'admin' });",
          explanation: 'Solo pasa si cumplió ambos controles.',
        },
        {
          code: '});',
          explanation: 'Cierra la ruta.',
        },
      ],
    },
    erroresComunes: [
      'Confundir `401` con `403`: usa `401` si falta sesión o credencial válida, y `403` si el rol no tiene permiso.',
      'Probar técnicas de seguridad en webs ajenas sin permiso: haz pruebas únicamente en entornos propios o simuladores.',
    ],
    terminosGlosario: [
      {
        term: 'Autenticación',
        simpleDefinition: 'Comprobar quién es la persona que pide acceso, como revisar su carné o sesión.',
        example: 'Sin identificación válida -> HTTP 401',
      },
      {
        term: 'Autorización',
        simpleDefinition: 'Verificar si una persona ya identificada tiene permiso para realizar una acción.',
        example: 'Cliente intentando borrar catálogo -> HTTP 403',
      },
    ],
    resumen: {
      learnedPoints: [
        'Autenticación verifica identidad (`401`); autorización verifica permisos (`403`).',
        'Todo aprendizaje de seguridad aquí es defensivo: prueba solo sistemas propios o con permiso.',
        'Ninguna medida aislada garantiza seguridad total; siempre trabajamos en capas.',
      ],
      nextLessonTeaser: 'En la próxima lección verás cómo proteger contraseñas con hash, sal y algoritmos actuales.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'sec-u1-l1-ex1',
        type: 'multiple_choice',
        prompt: 'Rosa ya inició sesión como cliente, pero intenta abrir el panel exclusivo de administradores. ¿Qué código corresponde?',
        options: [
          {
            id: 'a',
            label: '`403` (Forbidden — identificada, pero sin permiso)',
            explanation: '¡Exacto! El servidor sabe quién es, pero su rol no puede entrar ahí.',
          },
          {
            id: 'b',
            label: '`401` (Unauthorized — no se sabe quién es)',
            explanation: 'Rosa ya inició sesión; el problema es de permisos, no de identidad.',
          },
          {
            id: 'c',
            label: '`201` (Created)',
            explanation: '`201` indica que se creó un recurso nuevo.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Rosa ya mostró su carné, pero no tiene llave de esa oficina.',
          'Falta de permisos es `403`.',
          'Elige `403`.',
        ],
        feedbackCorrect: '¡Correcto! `403` separa claramente permisos de identidad.',
        feedbackWrong: 'Como Rosa ya inició sesión pero no tiene permiso, corresponde `403`.',
        xp: 10,
      },
      {
        id: 'sec-u1-l1-ex2',
        type: 'multiple_choice',
        prompt: '¿En qué entorno es ético y responsable practicar las pruebas de seguridad que aprendes?',
        options: [
          {
            id: 'a',
            label: 'Solo en sistemas propios, simuladores locales o entornos con permiso explícito',
            explanation: '¡Exacto! Nunca se prueban sitios de terceros sin autorización.',
          },
          {
            id: 'b',
            label: 'En cualquier tienda pública de internet para avisarles después',
            explanation: 'Probar sitios ajenos sin permiso no es ético y puede ser ilegal.',
          },
          {
            id: 'c',
            label: 'Solo si usas modo incógnito en el navegador',
            explanation: 'El modo incógnito no te da permiso sobre un servidor ajeno.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el aviso "Ojo ético".',
          'Siempre se requiere propiedad o permiso explícito.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Excelente principio! La seguridad profesional empieza por el permiso y la defensa.',
        feedbackWrong: 'Solo se deben probar sistemas propios, simuladores o entornos con permiso.',
        xp: 10,
      },
      {
        id: 'sec-u1-l1-ex3',
        type: 'match_pairs',
        prompt: 'Relaciona cada concepto con su pregunta clave.',
        pairs: [
          { id: 'p1', left: 'Autenticación (401)', right: '¿Quién eres?' },
          { id: 'p2', left: 'Autorización (403)', right: '¿Tienes permiso para esto?' },
          { id: 'p3', left: 'Defensa en capas', right: 'Combinar varios controles porque ninguno es 100 % infalible' },
        ],
        hints: [
          'Autenticación pregunta quién eres.',
          'Autorización pregunta qué puedes hacer.',
          'Defensa en capas combina controles.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya distingues identidad, permisos y defensa en capas.',
        feedbackWrong: 'Revisa: 401 = identidad, 403 = permisos, defensa en capas = varios controles.',
        xp: 10,
      },
      {
        id: 'sec-u1-l1-ex4',
        type: 'http_request',
        language: 'http',
        prompt: 'Envía un `GET /api/admin/resumen` sin cabecera de autorización para comprobar el `401` del servidor simulado.',
        initialMethod: 'GET',
        initialPath: '/api/admin/resumen',
        expectedMethod: 'GET',
        expectedPath: '/api/admin/resumen',
        expectedStatus: 401,
        solutionRequest: { method: 'GET', path: '/api/admin/resumen' },
        hints: [
          'Deja el método en `GET` y la ruta en `/api/admin/resumen`.',
          'No agregues ninguna cabecera y pulsa "Enviar".',
          'Verifica el código `401` y pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Exacto! Sin credencial, la puerta responde `401` antes de revisar permisos.',
        feedbackWrong: 'Envía `GET /api/admin/resumen` sin cabecera para observar el `401`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l1-ex5',
        type: 'http_request',
        language: 'http',
        prompt: 'Ahora envía `GET /api/admin/resumen` con la cabecera `Authorization: Bearer serpixes-demo-token` (usuario normal) para comprobar el `403`.',
        initialMethod: 'GET',
        initialPath: '/api/admin/resumen',
        initialHeaders: { Authorization: 'Bearer serpixes-demo-token' },
        expectedMethod: 'GET',
        expectedPath: '/api/admin/resumen',
        requiredHeaders: { Authorization: 'Bearer serpixes-demo-token' },
        expectedStatus: 403,
        solutionRequest: {
          method: 'GET',
          path: '/api/admin/resumen',
          headers: { Authorization: 'Bearer serpixes-demo-token' },
        },
        hints: [
          'La cabecera de demostración ya está cargada.',
          'Pulsa "Enviar" para ver cómo un token válido sin rol admin recibe `403`.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Perfecto! El servidor te reconoció, pero negó el acceso administrativo con `403`.',
        feedbackWrong: 'Envía `GET /api/admin/resumen` con `Authorization: Bearer serpixes-demo-token`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l1-ex6',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa los dos códigos HTTP en este control de acceso.',
        codeTemplate: "if (!req.headers['x-usuario']) return res.status(___).json({ error: 'Identifícate' });\nif (req.headers['x-rol'] !== 'admin') return res.status(___).json({ error: 'Prohibido' });",
        options: ['401', '403', '200', '404'],
        answer: ['401', '403'],
        hints: [
          'Falta usuario → `401`.',
          'Rol sin permiso → `403`.',
          'Completa con `401` y `403`.',
        ],
        feedbackCorrect: '¡Exacto! Primero identidad (`401`), luego permiso (`403`).',
        feedbackWrong: 'Usa `401` cuando falta usuario y `403` cuando el rol no es admin.',
        xp: 10,
      },
      {
        id: 'sec-u1-l1-ex7',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa `GET /api/caja` para devolver `401` si falta `x-usuario`, `403` si `x-rol !== "cajero"`, y `200` si cumple ambos.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/caja', (req, res) => {\n  if (!req.headers['x-usuario']) return res.status(401).json({ error: 'Sin sesión' });\n  if (req.headers['x-rol'] !== 'cajero') return res.status(200).json({ error: 'Sin permiso' });\n  res.json({ caja: 'autorizada' });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/caja', (req, res) => {\n  if (!req.headers['x-usuario']) return res.status(401).json({ error: 'Sin sesión' });\n  if (req.headers['x-rol'] !== 'cajero') return res.status(403).json({ error: 'Sin permiso' });\n  res.json({ caja: 'autorizada' });\n});`,
        requiredTokens: ['status(401)', 'status(403)'],
        testCases: [
          {
            id: 'tc-401',
            description: 'Sin usuario devuelve 401',
            request: { method: 'GET', path: '/api/caja' },
            expectedStatus: 401,
          },
          {
            id: 'tc-403',
            description: 'Con usuario cliente devuelve 403',
            request: {
              method: 'GET',
              path: '/api/caja',
              headers: { 'X-Usuario': 'Rosa', 'X-Rol': 'cliente' },
            },
            expectedStatus: 403,
          },
          {
            id: 'tc-200',
            description: 'Con usuario cajero devuelve 200',
            request: {
              method: 'GET',
              path: '/api/caja',
              headers: { 'X-Usuario': 'Luis', 'X-Rol': 'cajero' },
            },
            expectedStatus: 200,
            expectedJsonIncludes: ['autorizada'],
          },
        ],
        hints: [
          'Cambia `status(200)` en la línea del rol por `status(403)`.',
          'Prueba los 3 casos con "Probar rutas".',
          'Solución: `return res.status(403).json({ error: "Sin permiso" });`',
        ],
        feedbackCorrect: '¡Excelente! Control completo: 401, 403 y 200 en su lugar.',
        feedbackWrong: 'Cambia el código del rechazo por rol a `403`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l1-ex8',
        type: 'multiple_choice',
        prompt: '¿Cuál de estas afirmaciones sobre seguridad en aplicaciones es verdadera?',
        options: [
          {
            id: 'a',
            label: 'Ninguna medida aislada garantiza seguridad total; se reducen riesgos combinando capas',
            explanation: '¡Exacto! La seguridad es un proceso continuo en capas, nunca una garantía absoluta.',
          },
          {
            id: 'b',
            label: 'Si pones un código `403` tu app ya es 100 % invulnerable',
            explanation: 'Un solo control nunca cubre todos los riesgos posibles.',
          },
          {
            id: 'c',
            label: 'Un curso técnico reemplaza la asesoría legal en protección de datos',
            explanation: 'Un curso educativo nunca sustituye asesoría legal profesional.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el principio de defensa en capas.',
          'No existe la seguridad 100 % garantizada.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Criterio maduro y realista desde la primera lección!',
        feedbackWrong: 'Ninguna medida aislada garantiza seguridad total; siempre se aplican capas.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U1): Contraseñas: hash, sal y hábitos actuales
  // =========================================================================
  {
    id: 'sec-u1-l2',
    courseId: 'auth-seguridad',
    unitId: 'sec-u1',
    order: 2,
    title: 'Contraseñas: hash, sal y buenos hábitos',
    subtitle: 'Por qué nunca guardar claves en texto plano y qué algoritmos usar hoy.',
    gancho:
      'Si alguien roba la base de datos de tu tienda y las contraseñas están escritas tal cual, podrá entrar a todas las cuentas.',
    paraQue:
      'Sirve para guardar contraseñas de forma irreversible y aconsejar hábitos modernos a tus usuarios.',
    conceptAnalogy:
      'El hash es una licuadora irreversible: convierte la fruta en jugo, pero del jugo no vuelves a sacar la fruta. La sal es una pizca distinta en cada vaso.',
    dondeDejaDeParecerse:
      'Ojo: para contraseñas usa algoritmos lentos diseñados para eso (`bcrypt`, `scrypt` o `Argon2`). Nunca uses `MD5` ni `SHA` simple; son demasiado rápidos.',
    analogiaAlternativa:
      'Sin sal, dos clientes con la misma clave tendrían el mismo jugo. Con sal única por usuario, dos claves iguales producen resultados distintos.',
    contextoLocal: 'Proteger las cuentas de clientes en una tienda de barrio',
    ejemploComentado: {
      title: 'Cómo se guarda y verifica una contraseña con hash y sal',
      language: 'javascript',
      lines: [
        {
          code: '// Al registrar (en servidor real con bcrypt/Argon2):',
          explanation: 'Nunca guardes "miClave123" en texto plano.',
        },
        {
          code: '// sal = generarSalAleatoriaUnica()',
          explanation: 'Cada cuenta recibe su propia sal aleatoria.',
        },
        {
          code: '// hashGuardado = argon2Hash(claveUsuario, sal)',
          explanation: 'Solo se guarda el resultado irreversible + la sal.',
        },
        {
          code: '// Al iniciar sesión: comparar hash(intento, sal) === hashGuardado',
          explanation: 'Nunca "descifras" la contraseña: licúas el intento y comparas.',
        },
      ],
    },
    erroresComunes: [
      'Usar `MD5` o `SHA-256` simple para contraseñas: son tan rápidos que permiten probar miles de millones de claves por segundo.',
      'Exigir a los usuarios cambiar la contraseña cada 30 días o reglas absurdas: hoy se recomiendan frases largas, gestor de contraseñas y verificación en dos pasos.',
    ],
    terminosGlosario: [
      {
        term: 'Hash',
        simpleDefinition: 'Huella digital irreversible de un texto; del resultado no puedes reconstruir la entrada original.',
        example: 'Argon2 / bcrypt generan hashes seguros para contraseñas.',
      },
      {
        term: 'Sal (salt)',
        simpleDefinition: 'Dato aleatorio único agregado a cada contraseña antes de hacer el hash para evitar resultados idénticos.',
        example: 'Dos usuarios con la misma clave obtienen hashes distintos.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Nunca guardes contraseñas en texto plano; usa hash con sal única por usuario.',
        'Usa `bcrypt`, `scrypt` o `Argon2` para contraseñas; nunca `MD5` ni `SHA` simple.',
        'Buenos hábitos hoy: frases largas, gestor de contraseñas y verificación en dos pasos (2FA).',
      ],
      nextLessonTeaser: 'En la siguiente lección aprenderás cómo funcionan las sesiones y las cookies seguras.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'sec-u1-l2-ex1',
        type: 'multiple_choice',
        prompt: '¿Qué familia de algoritmos está diseñada específicamente para guardar contraseñas hoy?',
        options: [
          {
            id: 'a',
            label: '`bcrypt`, `scrypt` o `Argon2`',
            explanation: '¡Exacto! Son lentos a propósito y manejan sal única.',
          },
          {
            id: 'b',
            label: '`MD5`',
            explanation: '`MD5` es obsoleto y demasiado rápido para contraseñas.',
          },
          {
            id: 'c',
            label: '`Base64`',
            explanation: '`Base64` solo codifica y cualquiera lo revierte en un segundo.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el aviso "Ojo" de esta lección.',
          'Nunca uses MD5 ni Base64.',
          'Son `bcrypt`, `scrypt` o `Argon2`.',
        ],
        feedbackCorrect: '¡Correcto! `bcrypt`, `scrypt` y `Argon2` son las opciones recomendadas.',
        feedbackWrong: 'Para contraseñas usa `bcrypt`, `scrypt` o `Argon2`, nunca MD5 ni Base64.',
        xp: 10,
      },
      {
        id: 'sec-u1-l2-ex2',
        type: 'multiple_choice',
        prompt: '¿Para qué sirve agregar una **sal única** a cada contraseña antes de calcular el hash?',
        options: [
          {
            id: 'a',
            label: 'Para que dos usuarios con la misma contraseña guarden hashes completamente distintos',
            explanation: '¡Exacto! Así nadie puede detectar claves repetidas ni usar tablas precalculadas.',
          },
          {
            id: 'b',
            label: 'Para poder descifrar y leer la contraseña original del usuario',
            explanation: 'Un hash es irreversible; nunca se descifra.',
          },
          {
            id: 'c',
            label: 'Para acortar la contraseña a 4 letras',
            explanation: 'La sal no acorta la contraseña.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de los dos vasos con la misma fruta.',
          'La pizca distinta cambia el resultado final.',
          'Hace que dos claves iguales den hashes distintos.',
        ],
        feedbackCorrect: '¡Muy bien! La sal única protege contra comparaciones masivas.',
        feedbackWrong: 'La sal única logra que dos contraseñas iguales produzcan hashes distintos.',
        xp: 10,
      },
      {
        id: 'sec-u1-l2-ex3',
        type: 'multiple_choice',
        prompt: 'Según las prácticas modernas de seguridad, ¿qué hábito conviene recomendar a los usuarios?',
        options: [
          {
            id: 'a',
            label: 'Frases largas únicas por sitio, un gestor de contraseñas y verificación en dos pasos',
            explanation: '¡Exacto! La longitud, la unicidad y el 2FA protegen mucho más que reglas rebuscadas.',
          },
          {
            id: 'b',
            label: 'Obligar a cambiar la clave cada 15 días cambiando solo el número final',
            explanation: 'Las rotaciones frecuentes llevan a claves débiles y predecibles.',
          },
          {
            id: 'c',
            label: 'Usar la misma contraseña corta en todos los servicios',
            explanation: 'Si un sitio se filtra, compromete todas las demás cuentas.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en longitud, unicidad y segundo factor.',
          'Las rotaciones obligatorias frecuentes ya no se recomiendan.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Excelente! Buenos hábitos reales sin frustrar al usuario.',
        feedbackWrong: 'Se recomiendan frases largas, gestor de contraseñas y verificación en dos pasos.',
        xp: 10,
      },
      {
        id: 'sec-u1-l2-ex4',
        type: 'match_pairs',
        prompt: 'Relaciona cada término con su explicación cotidiana.',
        pairs: [
          { id: 'p1', left: 'Texto plano', right: 'Guardar "cafe2026" tal cual (nunca hacerlo)' },
          { id: 'p2', left: 'Hash', right: 'Licuadora irreversible que deja una huella fija' },
          { id: 'p3', left: 'Sal (salt)', right: 'Dato aleatorio único por cuenta' },
          { id: 'p4', left: '2FA', right: 'Segundo código además de la contraseña' },
        ],
        hints: [
          'Texto plano es guardar la clave sin transformar.',
          'Hash es la licuadora irreversible.',
          '2FA suma un segundo paso de verificación.',
        ],
        feedbackCorrect: '¡Perfecto! Tienes claros los 4 pilares de las contraseñas.',
        feedbackWrong: 'Revisa los pares: texto plano, hash irreversible, sal única y 2FA.',
        xp: 15,
      },
      {
        id: 'sec-u1-l2-ex5',
        type: 'type_code',
        language: 'javascript',
        prompt: 'Demostración educativa (NO usar en producción; para claves reales usa Argon2/bcrypt): comprueba que dos textos iguales con sal distinta producen resultados distintos.',
        starterCode: `// SOLO DEMOSTRACIÓN DIDÁCTICA (en producción usa bcrypt/scrypt/Argon2)\nfunction resumenDemo(texto) {\n  let h = 0;\n  for (const ch of texto) h = (h * 31 + ch.charCodeAt(0)) % 100000;\n  return h;\n}\nconst a = resumenDemo('sal_rosa:' + 'mi-frase-larga');\nconst b = resumenDemo('sal_luis:' + 'mi-frase-larga');\nconsole.log(a !== b ? 'DISTINTOS' : 'IGUALES');`,
        solutionCode: `// SOLO DEMOSTRACIÓN DIDÁCTICA (en producción usa bcrypt/scrypt/Argon2)\nfunction resumenDemo(texto) {\n  let h = 0;\n  for (const ch of texto) h = (h * 31 + ch.charCodeAt(0)) % 100000;\n  return h;\n}\nconst a = resumenDemo('sal_rosa:' + 'mi-frase-larga');\nconst b = resumenDemo('sal_luis:' + 'mi-frase-larga');\nconsole.log(a !== b ? 'DISTINTOS' : 'IGUALES');`,
        tests: [
          { id: 't1', description: 'Imprime DISTINTOS gracias a la sal única', expectedStdout: 'DISTINTOS' },
        ],
        hints: [
          'Observa que la contraseña es la misma, pero la sal cambia.',
          'Pulsa "Comprobar" para ejecutar la demostración.',
          'Debe imprimir `DISTINTOS`.',
        ],
        feedbackCorrect: '¡Visto en acción! Misma contraseña + distinta sal = huellas diferentes. Recuerda usar bcrypt/Argon2 en producción.',
        feedbackWrong: 'Comprueba que `a` y `b` usen sales distintas para imprimir `DISTINTOS`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l2-ex6',
        type: 'find_bug',
        language: 'javascript',
        prompt: 'Toca la línea que comete el grave error de guardar la contraseña en texto plano.',
        lines: [
          'function registrarUsuario(correo, clave) {',
          '  const usuario = {',
          '    correo,',
          '    passwordPlano: clave,',
          '  };',
          '  return usuario;',
          '}',
        ],
        bugLineIndex: 3,
        fixedLine: '    passwordHash: hashSeguroConSal(clave),',
        hints: [
          'Busca dónde se guarda `clave` sin transformar.',
          'Está dentro del objeto `usuario`.',
          'Es la línea 4.',
        ],
        feedbackCorrect: '¡Atrapado! Jamás guardes `clave` en texto plano; guarda solo su hash con sal.',
        feedbackWrong: 'En la línea 4 se guarda `clave` tal cual en `passwordPlano`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l2-ex7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos para verificar una contraseña cuando un usuario inicia sesión.',
        items: [
          'Comparar el resultado con el hash guardado',
          'Buscar al usuario y obtener su sal y hash guardado',
          'Aplicar el mismo algoritmo (ej. Argon2) al intento + sal',
        ],
        correctOrder: [
          'Buscar al usuario y obtener su sal y hash guardado',
          'Aplicar el mismo algoritmo (ej. Argon2) al intento + sal',
          'Comparar el resultado con el hash guardado',
        ],
        hints: [
          'Primero buscas la ficha del usuario.',
          'Luego calculas el hash del intento usando su sal.',
          'Al final comparas ambos hashes.',
        ],
        feedbackCorrect: '¡Exacto! Nunca se descifra; siempre se recalcula y se compara.',
        feedbackWrong: 'Orden: buscar usuario → calcular hash con su sal → comparar.',
        xp: 10,
      },
      {
        id: 'sec-u1-l2-ex8',
        type: 'multiple_choice',
        prompt: '¿Por qué NO se debe usar `SHA-256` simple para guardar contraseñas de usuarios?',
        options: [
          {
            id: 'a',
            label: 'Porque está diseñado para ser rapidísimo y facilita probar millones de contraseñas por segundo',
            explanation: '¡Exacto! `SHA-256` sirve para verificar archivos, no para frenar fuerza bruta en contraseñas.',
          },
          {
            id: 'b',
            label: 'Porque `SHA-256` es reversible y se puede descifrar',
            explanation: 'No es reversible, pero su altísima velocidad lo hace débil frente a intentos masivos.',
          },
          {
            id: 'c',
            label: 'Porque solo acepta números del 0 al 9',
            explanation: 'Acepta cualquier texto; el problema es su velocidad.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Para contraseñas queremos un algoritmo lento a propósito.',
          '`SHA-256` fue creado para ser muy veloz.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Muy bien! Por eso usamos `bcrypt`, `scrypt` o `Argon2` para contraseñas.',
        feedbackWrong: '`SHA-256` simple es demasiado rápido; para contraseñas usa `bcrypt`, `scrypt` o `Argon2`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U1): Sesiones, HTTPS y cookies seguras
  // =========================================================================
  {
    id: 'sec-u1-l3',
    courseId: 'auth-seguridad',
    unitId: 'sec-u1',
    order: 3,
    title: 'Sesiones, HTTPS y cookies seguras',
    subtitle: 'Cómo recuerda el servidor quién eres usando un ticket y tres candados en la cookie.',
    gancho:
      'Cuando entras a un teatro, entregas tu abrigo y te dan un ticket con un número. Cada vez que vuelves al mostrador, muestras ese ticket.',
    paraQue:
      'Sirve para mantener sesiones activas sin pedir la contraseña en cada clic y proteger la cookie contra robos.',
    conceptAnalogy:
      'Una sesión es el guardarropa del servidor. La cookie es el ticket numerado que guarda tu navegador y enseña automáticamente en cada visita.',
    dondeDejaDeParecerse:
      'Ojo: una cookie sin candados puede ser leída por scripts o viajar sin cifrar. Por eso se activan `HttpOnly`, `Secure` y `SameSite` sobre HTTPS.',
    analogiaAlternativa:
      '`HttpOnly` guarda el ticket en un sobre cerrado que JavaScript no puede abrir; `Secure` exige viajar solo por túnel cifrado (HTTPS).',
    contextoLocal: 'Mantener la sesión de un cliente comprando en la bodega online',
    ejemploComentado: {
      title: 'Cabecera Set-Cookie con los tres candados',
      language: 'http',
      lines: [
        {
          code: 'Set-Cookie: sesion_id=abc987;',
          explanation: 'Entrega el identificador aleatorio de sesión (nunca datos sensibles).',
        },
        {
          code: '  HttpOnly;',
          explanation: 'Impide que JavaScript de la página lea la cookie.',
        },
        {
          code: '  Secure;',
          explanation: 'Obliga a enviarla únicamente por HTTPS cifrado.',
        },
        {
          code: '  SameSite=Lax',
          explanation: 'Reduce envíos accidentales desde sitios externos.',
        },
      ],
    },
    erroresComunes: [
      'Enviar cookies de sesión por HTTP sin cifrar (`Secure` faltante): cualquiera en un Wi-Fi público podría copiar el ticket.',
      'Dejar una cookie de sesión sin `HttpOnly`: si hubiera un fallo de script en la página, podría leer el ticket.',
    ],
    terminosGlosario: [
      {
        term: 'HttpOnly',
        simpleDefinition: 'Candado de cookie que impide que el código JavaScript del navegador la lea.',
        example: 'Set-Cookie: sid=abc; HttpOnly',
      },
      {
        term: 'Secure',
        simpleDefinition: 'Candado de cookie que exige enviarla solo a través de conexiones HTTPS cifradas.',
        example: 'Set-Cookie: sid=abc; Secure',
      },
      {
        term: 'SameSite',
        simpleDefinition: 'Regla de cookie que controla cuándo se envía al llegar desde otro sitio web.',
        example: 'SameSite=Lax o SameSite=Strict',
      },
    ],
    resumen: {
      learnedPoints: [
        'En sesiones clásicas, el servidor guarda el estado y el navegador guarda un ticket (`cookie`).',
        'Activa `HttpOnly` (oculta a JS), `Secure` (solo HTTPS) y `SameSite` (control entre sitios).',
        'HTTPS cifra el viaje para que nadie en la misma red copie el ticket.',
      ],
      nextLessonTeaser: 'En la siguiente lección verás tokens firmados (como JWT) y por qué codificado no es cifrado.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'sec-u1-l3-ex1',
        type: 'match_pairs',
        prompt: 'Relaciona cada candado de cookie con lo que protege.',
        pairs: [
          { id: 'p1', left: 'HttpOnly', right: 'Evita que JavaScript de la página lea la cookie' },
          { id: 'p2', left: 'Secure', right: 'Exige que la cookie viaje solo por HTTPS' },
          { id: 'p3', left: 'SameSite', right: 'Limita el envío de la cookie desde otros sitios' },
        ],
        hints: [
          '`HttpOnly` bloquea lectura desde JS.',
          '`Secure` exige HTTPS.',
          '`SameSite` regula peticiones entre sitios.',
        ],
        feedbackCorrect: '¡Exacto! Tres palabras cortas que elevan mucho la protección de una sesión.',
        feedbackWrong: 'Recuerda: HttpOnly (sin JS), Secure (solo HTTPS), SameSite (entre sitios).',
        xp: 15,
      },
      {
        id: 'sec-u1-l3-ex2',
        type: 'multiple_choice',
        prompt: 'En el modelo de sesiones con guardarropa, ¿qué ocurre si el servidor borra el registro de sesión cuando el usuario pulsa "Cerrar sesión"?',
        options: [
          {
            id: 'a',
            label: 'Ese ticket deja de servir inmediatamente aunque alguien guardara una copia',
            explanation: '¡Exacto! Revocar sesiones al instante es una gran ventaja del modelo con guardarropa.',
          },
          {
            id: 'b',
            label: 'El ticket sigue siendo válido para siempre',
            explanation: 'Al borrarlo en el servidor, el ticket se invalida al momento.',
          },
          {
            id: 'c',
            label: 'Se borra la cuenta entera del usuario',
            explanation: 'Solo se cierra la sesión actual, no se borra la cuenta.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el guardarropa: si anulan tu número, ya no entregan nada.',
          'El servidor controla la lista de tickets válidos.',
          'El ticket deja de servir de inmediato.',
        ],
        feedbackCorrect: '¡Correcto! Revocar sesiones al instante es un punto fuerte de las sesiones.',
        feedbackWrong: 'Al borrar la sesión en el servidor, ese ticket queda inválido al momento.',
        xp: 10,
      },
      {
        id: 'sec-u1-l3-ex3',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa los dos candados que ocultan la cookie a JavaScript y exigen HTTPS.',
        codeTemplate: 'Set-Cookie: sid=xyz123; ___; ___; SameSite=Lax',
        options: ['HttpOnly', 'Secure', 'Public', 'Plain'],
        answer: ['HttpOnly', 'Secure'],
        hints: [
          'Para ocultarla a JS usa `HttpOnly`.',
          'Para exigir HTTPS usa `Secure`.',
          'Completa con `HttpOnly` y `Secure`.',
        ],
        feedbackCorrect: '¡Bien! Esa cabecera aplica los tres candados recomendados.',
        feedbackWrong: 'Usa `HttpOnly` y `Secure` junto a `SameSite=Lax`.',
        xp: 10,
      },
      {
        id: 'sec-u1-l3-ex4',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que expone un dato sensible dentro de la cookie en vez de un ID aleatorio.',
        lines: [
          'HTTP/1.1 200 OK',
          'Set-Cookie: clave=miContrasena123; Path=/',
          'Content-Type: application/json',
        ],
        bugLineIndex: 1,
        fixedLine: 'Set-Cookie: sesion_id=aleatorio987; HttpOnly; Secure; SameSite=Lax',
        hints: [
          'Mira el valor que viaja dentro de `Set-Cookie`.',
          'Nunca pongas la contraseña dentro de una cookie.',
          'El error está en la línea 2.',
        ],
        feedbackCorrect: '¡Atrapado! La cookie solo debe llevar un ID aleatorio, nunca la contraseña.',
        feedbackWrong: 'La línea 2 guarda la contraseña en la cookie y sin candados.',
        xp: 15,
      },
      {
        id: 'sec-u1-l3-ex5',
        type: 'express_handler',
        language: 'express',
        prompt: 'En `POST /api/login`, agrega la cabecera `Set-Cookie` con `sid=demo987; HttpOnly; Secure; SameSite=Lax` usando `res.set()`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.post('/api/login', (req, res) => {\n  res.set('Set-Cookie', 'sid=demo987');\n  res.json({ sesion: 'activa' });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.post('/api/login', (req, res) => {\n  res.set('Set-Cookie', 'sid=demo987; HttpOnly; Secure; SameSite=Lax');\n  res.json({ sesion: 'activa' });\n});`,
        requiredTokens: ['HttpOnly', 'Secure', 'SameSite=Lax'],
        testCases: [
          {
            id: 'tc-cookie',
            description: 'Responde 200 con HttpOnly, Secure y SameSite=Lax',
            request: { method: 'POST', path: '/api/login' },
            expectedStatus: 200,
            expectedHeaderIncludes: {
              'set-cookie': 'httponly; secure; samesite=lax',
            },
          },
        ],
        hints: [
          'Agrega `; HttpOnly; Secure; SameSite=Lax` al valor de `Set-Cookie`.',
          'Revisa las mayúsculas y puntos y coma.',
          'Solución: `res.set("Set-Cookie", "sid=demo987; HttpOnly; Secure; SameSite=Lax");`',
        ],
        feedbackCorrect: '¡Perfecto! Tu servidor entrega el ticket con los tres candados.',
        feedbackWrong: 'Incluye `HttpOnly; Secure; SameSite=Lax` en la cabecera `Set-Cookie`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l3-ex6',
        type: 'multiple_choice',
        prompt: '¿Qué protege HTTPS cuando un usuario inicia sesión desde el Wi-Fi de una cafetería?',
        options: [
          {
            id: 'a',
            label: 'Cifra el contenido que viaja (contraseña y cookie) para que nadie en la red lo lea',
            explanation: '¡Exacto! Sin HTTPS, las credenciales viajan abiertas por la red.',
          },
          {
            id: 'b',
            label: 'Garantiza que la contraseña del usuario sea larga',
            explanation: 'HTTPS protege el transporte, no la elección de contraseña.',
          },
          {
            id: 'c',
            label: 'Impide que el usuario olvide su contraseña',
            explanation: 'HTTPS solo cifra la conexión entre navegador y servidor.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'HTTPS es el túnel cifrado del viaje.',
          'Oculta el contenido a quien escucha en la misma red.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Correcto! HTTPS protege los datos mientras viajan por la red.',
        feedbackWrong: 'HTTPS cifra el contenido del viaje (credenciales y cookies) frente a la red local.',
        xp: 10,
      },
      {
        id: 'sec-u1-l3-ex7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena el ciclo de vida de una sesión con cookie.',
        items: [
          'El navegador envía la cookie automáticamente en siguientes peticiones',
          'El usuario envía correo y contraseña por HTTPS',
          'El servidor crea la sesión y responde Set-Cookie con HttpOnly y Secure',
        ],
        correctOrder: [
          'El usuario envía correo y contraseña por HTTPS',
          'El servidor crea la sesión y responde Set-Cookie con HttpOnly y Secure',
          'El navegador envía la cookie automáticamente en siguientes peticiones',
        ],
        hints: [
          'Primero el usuario inicia sesión.',
          'Luego el servidor entrega el ticket.',
          'Después el navegador enseña el ticket en cada visita.',
        ],
        feedbackCorrect: '¡Ciclo completo y claro!',
        feedbackWrong: 'Orden: login por HTTPS → servidor entrega Set-Cookie → navegador la reenvía.',
        xp: 10,
      },
      {
        id: 'sec-u1-l3-ex8',
        type: 'multiple_choice',
        prompt: '¿Qué bandera evita que un script malicioso ejecutado en la página lea `document.cookie` para robar el ID de sesión?',
        options: [
          {
            id: 'a',
            label: '`HttpOnly`',
            explanation: '¡Exacto! Oculta la cookie al código JavaScript del navegador.',
          },
          {
            id: 'b',
            label: '`Content-Type`',
            explanation: '`Content-Type` indica el formato del cuerpo, no protege cookies.',
          },
          {
            id: 'c',
            label: '`Retry-After`',
            explanation: '`Retry-After` indica cuántos segundos esperar tras un 429.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Su nombre indica que solo viaja por HTTP, no a JS.',
          'Es uno de los tres candados vistos hoy.',
          'Es `HttpOnly`.',
        ],
        feedbackCorrect: '¡Correcto! `HttpOnly` deja la cookie fuera del alcance de `document.cookie`.',
        feedbackWrong: 'La bandera que bloquea la lectura desde JavaScript es `HttpOnly`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U1): Tokens firmados: codificado no es cifrado
  // =========================================================================
  {
    id: 'sec-u1-l4',
    courseId: 'auth-seguridad',
    unitId: 'sec-u1',
    order: 4,
    title: 'Tokens firmados: codificado no es cifrado',
    subtitle: 'Cómo funciona un token firmado (JWT), por qué se puede leer y por qué no se puede alterar.',
    gancho:
      'Una pulsera de concierto lleva impreso tu nombre y un sello oficial. Cualquiera puede leer tu nombre, pero si la tachas se nota el fraude.',
    paraQue:
      'Sirve para entender qué protege la firma de un token y por qué nunca debes meter secretos dentro de su cuerpo.',
    conceptAnalogy:
      'Una sesión es un ticket numerado en guardarropa. Un token firmado (JWT) es una pulsera sellada con tres partes: cabecera, datos legibles y firma.',
    dondeDejaDeParecerse:
      'Ojo: el cuerpo de un JWT está codificado en Base64url, NO cifrado. Cualquiera puede leerlo, pero si cambia `"cliente"` por `"admin"`, la firma deja de coincidir.',
    analogiaAlternativa:
      'Dónde guardar el token tiene pros y riesgos: cookie `HttpOnly` reduce robo por scripts pero exige cuidar `SameSite`; `localStorage` es simple pero un script podría leerlo; memoria dura solo mientras la pestaña está abierta.',
    contextoLocal: 'Validar una pulsera digital de acceso en la app de la bodega',
    ejemploComentado: {
      title: 'Las 3 partes de un token firmado (separadas por punto)',
      language: 'javascript',
      lines: [
        {
          code: '// cabecera.datos.firma',
          explanation: 'Tres bloques separados por dos puntos.',
        },
        {
          code: '// datos (codificados en Base64url): { "usuario": "rosa", "rol": "cliente" }',
          explanation: 'Legible por cualquiera: nunca pongas contraseñas aquí.',
        },
        {
          code: '// firma: sello creado con la clave secreta del servidor',
          explanation: 'Si alguien cambia "cliente" a "admin", la firma ya no coincide.',
        },
      ],
    },
    erroresComunes: [
      'Creer que Base64 oculta secretos: Base64 es solo un formato de transporte legible por cualquiera.',
      'Guardar contraseñas o tarjetas dentro del payload de un JWT.',
    ],
    terminosGlosario: [
      {
        term: 'JWT (token firmado)',
        simpleDefinition: 'Credencial de 3 partes (`cabecera.datos.firma`) donde los datos son legibles pero la firma detecta cualquier alteración.',
        example: 'eyJ0eXAiOiJKV1QifQ.eyJyb2wiOiJjbGllbnRlIn0.firma',
      },
      {
        term: 'Codificado frente a cifrado',
        simpleDefinition: 'Codificar cambia el formato sin clave (todos lo leen); cifrar oculta el contenido con una clave secreta.',
        example: 'Base64 codifica; HTTPS cifra.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Codificado (Base64url) NO es cifrado: el cuerpo de un JWT es legible.',
        'La firma del servidor detecta cualquier alteración en los datos del token.',
        'Guardar tokens en cookie `HttpOnly`, memoria o `localStorage` tiene ventajas y riesgos distintos según la app.',
      ],
      nextLessonTeaser: 'En la próxima lección frenarás intentos repetidos con `429 Too Many Requests`.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'sec-u1-l4-ex1',
        type: 'multiple_choice',
        prompt: '¿Qué ocurre si alguien abre el cuerpo (payload) de un token JWT estándar y cambia `"rol": "cliente"` por `"rol": "admin"`?',
        options: [
          {
            id: 'a',
            label: 'Puede leer el texto, pero al enviarlo la firma no coincide y el servidor lo rechaza',
            explanation: '¡Exacto! La firma garantiza integridad, no secreto.',
          },
          {
            id: 'b',
            label: 'No puede leerlo porque Base64 es un cifrado militar',
            explanation: 'Base64 es solo codificación; cualquiera puede leerlo.',
          },
          {
            id: 'c',
            label: 'El servidor acepta el rol admin automáticamente',
            explanation: 'Al verificar la firma, el servidor detecta el cambio y lo rechaza.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la pulsera con sello oficial.',
          'Se puede leer, pero no alterar sin romper el sello.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Correcto! Un JWT se puede leer, pero no alterar sin que el servidor lo note.',
        feedbackWrong: 'El cuerpo es legible (codificado), pero cualquier cambio rompe la firma.',
        xp: 10,
      },
      {
        id: 'sec-u1-l4-ex2',
        type: 'type_code',
        language: 'javascript',
        prompt: 'Demostración en vivo: comprueba que el payload del token se puede leer, pero si alteras `"cliente"` a `"admin"` la firma falla.',
        starterCode: `// Simulación didáctica de verificación de firma\nfunction firmarDemo(datos, secreto) {\n  return datos + '|' + secreto.length;\n}\nconst datosOriginales = JSON.stringify({ usuario: 'rosa', rol: 'cliente' });\nconst firmaOriginal = firmarDemo(datosOriginales, 'clave-secreta-bodega');\nconst datosAlterados = JSON.stringify({ usuario: 'rosa', rol: 'admin' });\nconst esValido = firmarDemo(datosAlterados, 'clave-secreta-bodega') === firmaOriginal;\nconsole.log(esValido ? 'ACEPTADO' : 'ALTERACION_DETECTADA');`,
        solutionCode: `// Simulación didáctica de verificación de firma\nfunction firmarDemo(datos, secreto) {\n  return datos + '|' + secreto.length;\n}\nconst datosOriginales = JSON.stringify({ usuario: 'rosa', rol: 'cliente' });\nconst firmaOriginal = firmarDemo(datosOriginales, 'clave-secreta-bodega');\nconst datosAlterados = JSON.stringify({ usuario: 'rosa', rol: 'admin' });\nconst esValido = firmarDemo(datosAlterados, 'clave-secreta-bodega') === firmaOriginal;\nconsole.log(esValido ? 'ACEPTADO' : 'ALTERACION_DETECTADA');`,
        tests: [
          {
            id: 't1',
            description: 'Detecta la alteración cuando cambia el rol',
            expectedStdout: 'ALTERACION_DETECTADA',
          },
        ],
        hints: [
          'Compara la firma recalculada con `firmaOriginal`.',
          'Pulsa "Comprobar" para ver el resultado.',
          'Debe imprimir `ALTERACION_DETECTADA`.',
        ],
        feedbackCorrect: '¡Exacto! El servidor recalcula la firma y detecta al instante que tocaron el rol.',
        feedbackWrong: 'Al cambiar `"cliente"` por `"admin"`, la firma deja de coincidir.',
        xp: 15,
      },
      {
        id: 'sec-u1-l4-ex3',
        type: 'match_pairs',
        prompt: 'Relaciona cada lugar de almacenamiento de un token en el navegador con su ventaja o riesgo real.',
        pairs: [
          { id: 'p1', left: 'Cookie HttpOnly', right: 'Oculta a JS, pero exige cuidar SameSite' },
          { id: 'p2', left: 'localStorage', right: 'Fácil de usar, pero un script XSS podría leerlo' },
          { id: 'p3', left: 'Memoria (variable JS)', right: 'No queda en disco, pero se pierde al recargar' },
        ],
        hints: [
          'Cookie `HttpOnly` protege de lectura JS.',
          '`localStorage` es accesible desde cualquier script de la página.',
          'La memoria se limpia al recargar la pestaña.',
        ],
        feedbackCorrect: '¡Excelente criterio! Cada opción tiene pros y riesgos; se elige según el diseño de la app.',
        feedbackWrong: 'Revisa las ventajas y riesgos de cookie HttpOnly, localStorage y memoria.',
        xp: 15,
      },
      {
        id: 'sec-u1-l4-ex4',
        type: 'multiple_choice',
        prompt: '¿Qué dato NUNCA debe guardarse dentro del payload de un JWT estándar?',
        options: [
          {
            id: 'a',
            label: 'La contraseña o el número de tarjeta del usuario',
            explanation: '¡Exacto! Porque el payload solo está codificado y cualquiera puede leerlo.',
          },
          {
            id: 'b',
            label: 'El identificador público del usuario (`sub`)',
            explanation: 'El identificador y fecha de expiración son datos normales en un JWT.',
          },
          {
            id: 'c',
            label: 'La fecha de expiración (`exp`)',
            explanation: '`exp` es un campo estándar y necesario para que el token caduque.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda que cualquiera puede decodificar el payload.',
          'Nunca pongas secretos privados ahí.',
          'Elige contraseñas o tarjetas.',
        ],
        feedbackCorrect: '¡Correcto! En el payload solo van datos no confidenciales como ID, rol y expiración.',
        feedbackWrong: 'Nunca guardes contraseñas ni tarjetas en un JWT porque cualquiera puede leer el payload.',
        xp: 10,
      },
      {
        id: 'sec-u1-l4-ex5',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa las tres partes de un token JWT separadas por puntos.',
        codeTemplate: 'cabecera.___.___',
        options: ['datos', 'firma', 'clave', 'puerto'],
        answer: ['datos', 'firma'],
        hints: [
          'En el medio van los datos (payload).',
          'Al final va la firma.',
          'Completa con `datos` y `firma`.',
        ],
        feedbackCorrect: '¡Exacto! `cabecera.datos.firma`.',
        feedbackWrong: 'Un JWT se compone de `cabecera.datos.firma`.',
        xp: 10,
      },
      {
        id: 'sec-u1-l4-ex6',
        type: 'multiple_choice',
        prompt: '¿Cuál es la diferencia clave entre una sesión en servidor (guardarropa) y un token firmado (pulsera)?',
        options: [
          {
            id: 'a',
            label: 'La sesión guarda el estado en el servidor y se revoca al instante; el token lleva los datos firmados y suele durar hasta expirar',
            explanation: '¡Exacto! Por eso los tokens suelen llevar tiempos de expiración cortos.',
          },
          {
            id: 'b',
            label: 'La sesión nunca usa cookies y el token nunca expira',
            explanation: 'Las sesiones suelen usar cookies y los tokens siempre deben tener expiración.',
          },
          {
            id: 'c',
            label: 'Son exactamente lo mismo con distinto nombre',
            explanation: 'Tienen arquitecturas y formas de revocación distintas.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Compara guardarropa en servidor frente a pulsera que llevas puesta.',
          'En guardarropa puedes anular el ticket al segundo.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Muy bien! Así eliges la arquitectura adecuada para cada app.',
        feedbackWrong: 'La sesión vive en el servidor (revocación inmediata); el token viaja firmado con expiración.',
        xp: 10,
      },
      {
        id: 'sec-u1-l4-ex7',
        type: 'find_bug',
        language: 'javascript',
        prompt: 'Toca la línea que mete un secreto prohibido dentro de los datos de un token.',
        lines: [
          'const payloadToken = {',
          '  sub: "u-101",',
          '  rol: "cliente",',
          '  password: "mi-clave-secreta",',
          '};',
        ],
        bugLineIndex: 3,
        fixedLine: '  exp: 1800,',
        hints: [
          'Busca el dato que nunca debe viajar legible.',
          'Está en la cuarta línea.',
          'Quita `password` del payload.',
        ],
        feedbackCorrect: '¡Atrapado! El payload nunca lleva contraseñas.',
        feedbackWrong: 'La línea 4 incluye `password` en un token legible.',
        xp: 15,
      },
      {
        id: 'sec-u1-l4-ex8',
        type: 'multiple_choice',
        prompt: '¿Qué diferencia exacta hay entre "codificado" y "cifrado"?',
        options: [
          {
            id: 'a',
            label: 'Codificado cambia el formato sin clave (cualquiera lo lee); cifrado oculta el contenido con una clave secreta',
            explanation: '¡Exacto! Base64 codifica; HTTPS cifra.',
          },
          {
            id: 'b',
            label: 'Codificado es más seguro que cifrado',
            explanation: 'Codificar no aporta confidencialidad alguna.',
          },
          {
            id: 'c',
            label: 'Significan exactamente lo mismo',
            explanation: 'Confundirlos causa fugas de datos muy comunes.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Base64 no usa clave secreta.',
          'El cifrado sí necesita clave para leer.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Grabado! Codificado nunca es cifrado.',
        feedbackWrong: 'Codificado es formato sin clave (legible); cifrado protege con clave secreta.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U1): Límite de intentos (429) y protección contra fuerza bruta
  // =========================================================================
  {
    id: 'sec-u1-l5',
    courseId: 'auth-seguridad',
    unitId: 'sec-u1',
    order: 5,
    title: 'Límite de intentos (429)',
    subtitle: 'Frena pruebas automáticas de contraseñas con `429 Too Many Requests` y `Retry-After`.',
    gancho:
      'Si alguien intenta 500 contraseñas por minuto en la puerta de tu app, necesitas poner una pausa automática antes de que siga probando.',
    paraQue:
      'Sirve para frenar ataques de fuerza bruta y evitar que un cliente sature tu servidor.',
    conceptAnalogy:
      'El límite de intentos (rate limit) es un torniquete en la entrada: deja pasar 5 visitas por minuto y, si insistes, te muestra un cartel de "espera 5 segundos" (`429`).',
    dondeDejaDeParecerse:
      'Ojo: el límite de intentos reduce mucho la fuerza bruta, pero siempre se combina con contraseñas fuertes y 2FA (defensa en capas).',
    analogiaAlternativa:
      'Es igual que un cajero automático que bloquea temporalmente tras varios PIN incorrectos.',
    contextoLocal: 'Limitar intentos de inicio de sesión en la app de la bodega',
    ejemploComentado: {
      title: 'Responder 429 con cabecera Retry-After',
      language: 'express',
      lines: [
        {
          code: 'let intentos = 0;',
          explanation: 'Contador en memoria (en producción se guarda por usuario/IP).',
        },
        {
          code: "app.post('/api/login', (req, res) => {",
          explanation: 'Ruta sensible a fuerza bruta.',
        },
        {
          code: '  intentos++;',
          explanation: 'Suma cada intento recibido.',
        },
        {
          code: '  if (intentos > 2) {',
          explanation: 'Si supera el cupo permitido...',
        },
        {
          code: "    res.set('Retry-After', '5');",
          explanation: 'Avisa cuántos segundos esperar antes de reintentar.',
        },
        {
          code: "    return res.status(429).json({ error: 'Demasiados intentos' });",
          explanation: 'Rechaza con código 429.',
        },
        {
          code: '  }',
          explanation: 'Cierra el bloqueo.',
        },
        {
          code: "  res.json({ ok: true });",
          explanation: 'Atiende intentos dentro del límite.',
        },
      ],
    },
    erroresComunes: [
      'Responder `500` cuando se supera el límite: el código correcto es `429` acompañado de `Retry-After`.',
      'No poner límite en rutas de inicio de sesión o recuperación de contraseña.',
    ],
    terminosGlosario: [
      {
        term: 'Límite de intentos (rate limit)',
        simpleDefinition: 'Control que restringe cuántas peticiones puede hacer un cliente en un tiempo dado.',
        example: 'HTTP 429 + Retry-After: 5',
      },
    ],
    resumen: {
      learnedPoints: [
        '`429 Too Many Requests` avisa que se superó el cupo de peticiones.',
        'La cabecera `Retry-After` indica cuántos segundos esperar.',
        'Protege especialmente login, recuperación de clave y creación de cuentas.',
      ],
      nextLessonTeaser: 'Cierra la Unidad 1 asegurando la puerta completa de la bodega en el mini proyecto.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'sec-u1-l5-ex1',
        type: 'http_request',
        language: 'http',
        prompt: 'Envía `GET /api/limite-demo` contra el servidor local para observar la respuesta `429` y la cabecera `Retry-After`.',
        initialMethod: 'GET',
        initialPath: '/api/limite-demo',
        expectedMethod: 'GET',
        expectedPath: '/api/limite-demo',
        expectedStatus: 429,
        solutionRequest: { method: 'GET', path: '/api/limite-demo' },
        hints: [
          'Deja `GET` y `/api/limite-demo`.',
          'Pulsa "Enviar" y mira el código `429` y `Retry-After`.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Exacto! Así responde un servidor cuando el torniquete frena demasiadas peticiones.',
        feedbackWrong: 'Envía `GET /api/limite-demo` para recibir `429`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l5-ex2',
        type: 'multiple_choice',
        prompt: '¿Qué indica la cabecera `Retry-After: 5` en una respuesta `429`?',
        options: [
          {
            id: 'a',
            label: 'Cuántos segundos debe esperar el cliente antes de volver a intentar',
            explanation: '¡Exacto! Le da una instrucción clara a la app cliente.',
          },
          {
            id: 'b',
            label: 'Que la cuenta fue eliminada definitivamente',
            explanation: 'Es una pausa temporal, no un borrado de cuenta.',
          },
          {
            id: 'c',
            label: 'Que debe enviar 5 peticiones más al instante',
            explanation: 'Al contrario: pide pausar 5 segundos.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Traduce `Retry-After` literalmente: reintentar después de...',
          'El número `5` está en segundos.',
          'Indica cuántos segundos esperar.',
        ],
        feedbackCorrect: '¡Correcto! `Retry-After` evita que el cliente siga golpeando la puerta.',
        feedbackWrong: '`Retry-After: 5` indica esperar 5 segundos antes de reintentar.',
        xp: 10,
      },
      {
        id: 'sec-u1-l5-ex3',
        type: 'tap_fill',
        language: 'express',
        prompt: 'Completa el rechazo por límite de intentos en Express.',
        codeTemplate: "res.set('___', '5');\nreturn res.status(___).json({ error: 'Espera unos segundos' });",
        options: ['Retry-After', '429', '404', 'Set-Cookie'],
        answer: ['Retry-After', '429'],
        hints: [
          'La cabecera de pausa es `Retry-After`.',
          'El código de demasiadas peticiones es `429`.',
          'Completa con `Retry-After` y `429`.',
        ],
        feedbackCorrect: '¡Bien! Código y cabecera estándar juntos.',
        feedbackWrong: 'Usa `Retry-After` y código `429`.',
        xp: 10,
      },
      {
        id: 'sec-u1-l5-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Completa el límite de intentos en `POST /api/login`: permite los 2 primeros y rechaza el 3.º con `429` y cabecera `Retry-After: 5`.',
        starterCode: `const express = require('express');\nconst app = express();\nlet intentos = 0;\n\napp.post('/api/login', (req, res) => {\n  intentos++;\n  if (intentos > 2) {\n    res.set('Retry-After', '5');\n    return res.status(200).json({ error: 'Demasiados intentos' });\n  }\n  res.json({ intento: intentos });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\nlet intentos = 0;\n\napp.post('/api/login', (req, res) => {\n  intentos++;\n  if (intentos > 2) {\n    res.set('Retry-After', '5');\n    return res.status(429).json({ error: 'Demasiados intentos' });\n  }\n  res.json({ intento: intentos });\n});`,
        requiredTokens: ['status(429)', 'Retry-After'],
        testCases: [
          {
            id: 'tc-1',
            description: 'Intento 1 pasa (200)',
            request: { method: 'POST', path: '/api/login' },
            expectedStatus: 200,
          },
          {
            id: 'tc-2',
            description: 'Intento 2 pasa (200)',
            request: { method: 'POST', path: '/api/login' },
            expectedStatus: 200,
          },
          {
            id: 'tc-3',
            description: 'Intento 3 se frena con 429 y Retry-After: 5',
            request: { method: 'POST', path: '/api/login' },
            expectedStatus: 429,
            expectedHeaderIncludes: { 'retry-after': '5' },
          },
        ],
        hints: [
          'Cambia `status(200)` dentro del `if` por `status(429)`.',
          'Prueba las 3 peticiones con "Probar rutas".',
          'Solución: `return res.status(429).json({ error: "Demasiados intentos" });`',
        ],
        feedbackCorrect: '¡Torniquete funcionando! Los 2 primeros pasan y el 3.º recibe `429`.',
        feedbackWrong: 'Cambia el código dentro del `if (intentos > 2)` a `429`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l5-ex5',
        type: 'find_bug',
        language: 'express',
        prompt: 'Toca la línea que usa el código equivocado para demasiadas peticiones.',
        lines: [
          'if (intentos > 5) {',
          "  res.set('Retry-After', '10');",
          "  return res.status(500).json({ error: 'Demasiados intentos' });",
          '}',
        ],
        bugLineIndex: 2,
        fixedLine: "  return res.status(429).json({ error: 'Demasiados intentos' });",
        hints: [
          '`500` significa fallo interno del servidor, no límite de intentos.',
          'El código correcto es `429`.',
          'El error está en la línea 3.',
        ],
        feedbackCorrect: '¡Atrapado! `429` evita confundir un límite normal con una caída del servidor.',
        feedbackWrong: 'En la línea 3 cambia `500` por `429`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l5-ex6',
        type: 'match_pairs',
        prompt: 'Une cada código de rechazo en la puerta con su causa exacta.',
        pairs: [
          { id: 'p1', left: '401', right: 'Falta identificación o credencial válida' },
          { id: 'p2', left: '403', right: 'Identificado, pero sin permiso para esta acción' },
          { id: 'p3', left: '429', right: 'Superó el límite de intentos permitidos' },
        ],
        hints: [
          '401 = identidad, 403 = permiso, 429 = demasiados intentos.',
          'Empareja cada código con su causa.',
          'Comprueba los tres.',
        ],
        feedbackCorrect: '¡Trío de seguridad dominado: 401, 403 y 429!',
        feedbackWrong: 'Recuerda: 401 identidad, 403 permiso, 429 exceso de intentos.',
        xp: 10,
      },
      {
        id: 'sec-u1-l5-ex7',
        type: 'multiple_choice',
        prompt: '¿Qué ruta de una app necesita límite de intentos con mayor prioridad?',
        options: [
          {
            id: 'a',
            label: '`POST /api/login` y recuperación de contraseña',
            explanation: '¡Exacto! Son los blancos principales de pruebas automáticas de claves.',
          },
          {
            id: 'b',
            label: 'Un archivo CSS de colores de la página',
            explanation: 'Un CSS público no guarda contraseñas.',
          },
          {
            id: 'c',
            label: 'Un ícono decorativo del pie de página',
            explanation: 'La prioridad está en rutas de acceso y credenciales.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa dónde alguien intentaría adivinar claves o códigos.',
          'Login y recuperación de contraseña.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Exacto! Proteger login y recuperación frena la fuerza bruta.',
        feedbackWrong: 'La prioridad está en `POST /api/login` y recuperación de contraseñas.',
        xp: 10,
      },
      {
        id: 'sec-u1-l5-ex8',
        type: 'multiple_choice',
        prompt: 'Si activas un límite de intentos (`429`), ¿ya puedes guardar contraseñas sin hash?',
        options: [
          {
            id: 'a',
            label: 'No: el límite protege la puerta, pero si se filtra la base de datos necesitas hash con sal',
            explanation: '¡Exacto! Cada capa protege un frente distinto.',
          },
          {
            id: 'b',
            label: 'Sí: con `429` ya no hace falta usar hash',
            explanation: 'Ninguna medida aislada sustituye a las demás.',
          },
          {
            id: 'c',
            label: 'Sí, siempre que uses `MD5`',
            explanation: 'Nunca se recomienda `MD5` para contraseñas.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el principio de defensa en capas.',
          '`429` frena la puerta; el hash protege la base de datos.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Criterio de defensa en capas aplicado al 100 %!',
        feedbackWrong: 'El `429` protege la puerta, pero el hash con sal protege la base de datos.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (U1 - MINI PROYECTO): Puerta segura de la bodega
  // =========================================================================
  {
    id: 'sec-u1-l6',
    courseId: 'auth-seguridad',
    unitId: 'sec-u1',
    order: 6,
    title: 'Mini proyecto: puerta segura',
    subtitle: 'Integra 401/403, cookies seguras, tokens firmados y límite 429 en un caso local.',
    gancho:
      'La bodega abre su portal de clientes y empleados. Vas a revisar la puerta completa antes de lanzar.',
    paraQue:
      'Sirve para unir identidad, permisos, cookies, tokens y límites en una sola práctica guiada.',
    conceptAnalogy:
      'Ahora auditas la entrada entera: carné (`401`), llave (`403`), ticket seguro (`HttpOnly`/`Secure`), pulsera firmada y torniquete (`429`).',
    dondeDejaDeParecerse:
      'Ojo: recuerda que todo corre en simuladores locales con datos ficticios. Nunca pruebes nada contra sitios externos sin permiso.',
    analogiaAlternativa:
      'Cada paso revisa una capa distinta de la puerta del edificio.',
    contextoLocal: 'Auditoría defensiva de acceso para el portal de la bodega',
    ejemploComentado: {
      title: 'Capas de acceso en orden',
      language: 'express',
      lines: [
        {
          code: '// 1. Límite de intentos (429 + Retry-After)',
          explanation: 'Frena ráfagas antes de procesar.',
        },
        {
          code: '// 2. Autenticación (401) y autorización (403)',
          explanation: 'Comprueba identidad y rol por separado.',
        },
        {
          code: '// 3. Cookie segura (HttpOnly; Secure; SameSite=Lax)',
          explanation: 'Protege el ticket en el navegador.',
        },
      ],
    },
    erroresComunes: [
      'Mezclar `401` y `403` o devolver `200` ante un rechazo.',
      'Guardar contraseñas en texto plano o dentro de un JWT.',
    ],
    terminosGlosario: [
      {
        term: 'Auditoría defensiva',
        simpleDefinition: 'Revisión ordenada de controles de seguridad propios para encontrar y cerrar huecos.',
        example: 'Revisar 401, 403, cookies, hash y 429.',
      },
    ],
    resumen: {
      learnedPoints: [
        'Combinaste `401`, `403`, `429`, cookies con 3 candados y verificación de firma.',
        'Elegiste algoritmos modernos (`bcrypt`/`scrypt`/`Argon2`) y hábitos seguros para usuarios.',
        'Aplicaste el enfoque defensivo en capas.',
      ],
      nextLessonTeaser: 'En la Unidad 2 defenderás tu app contra inyección SQL, XSS y filtración de secretos.',
    },
    estimatedMinutes: 6,
    xpReward: 40,
    isMiniProject: true,
    exercises: [
      {
        id: 'sec-u1-l6-ex1',
        type: 'http_request',
        language: 'http',
        prompt: 'Paso 1: verifica en el simulador que `GET /api/admin/resumen` con `Authorization: Bearer serpixes-demo-token` responde `403`.',
        initialMethod: 'GET',
        initialPath: '/api/admin/resumen',
        initialHeaders: { Authorization: 'Bearer serpixes-demo-token' },
        expectedMethod: 'GET',
        expectedPath: '/api/admin/resumen',
        requiredHeaders: { Authorization: 'Bearer serpixes-demo-token' },
        expectedStatus: 403,
        solutionRequest: {
          method: 'GET',
          path: '/api/admin/resumen',
          headers: { Authorization: 'Bearer serpixes-demo-token' },
        },
        hints: [
          'Pulsa "Enviar" para comprobar el `403`.',
          'Revisa el mensaje del servidor.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Paso 1 verificado! El panel admin rechaza roles sin permiso con `403`.',
        feedbackWrong: 'Envía `GET /api/admin/resumen` con la cabecera de demostración.',
        xp: 15,
      },
      {
        id: 'sec-u1-l6-ex2',
        type: 'http_request',
        language: 'http',
        prompt: 'Paso 2: verifica el torniquete enviando `GET /api/limite-demo` y comprobando `429`.',
        initialMethod: 'GET',
        initialPath: '/api/limite-demo',
        expectedMethod: 'GET',
        expectedPath: '/api/limite-demo',
        expectedStatus: 429,
        solutionRequest: { method: 'GET', path: '/api/limite-demo' },
        hints: [
          'Pulsa "Enviar" sobre `/api/limite-demo`.',
          'Comprueba el código `429`.',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Paso 2 verificado! El límite de intentos responde `429`.',
        feedbackWrong: 'Envía `GET /api/limite-demo` para verificar `429`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l6-ex3',
        type: 'express_handler',
        language: 'express',
        prompt: 'Paso 3: protege `GET /api/reportes` devolviendo `401` sin `x-usuario`, `403` si `x-rol !== "gerente"` y `200` si cumple ambos.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/reportes', (req, res) => {\n  if (!req.headers['x-usuario']) return res.status(401).json({ error: 'Sin sesión' });\n  if (req.headers['x-rol'] !== 'gerente') {\n    // Devuelve 403 aquí\n  }\n  res.json({ reporte: 'ok' });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.get('/api/reportes', (req, res) => {\n  if (!req.headers['x-usuario']) return res.status(401).json({ error: 'Sin sesión' });\n  if (req.headers['x-rol'] !== 'gerente') {\n    return res.status(403).json({ error: 'Solo gerentes' });\n  }\n  res.json({ reporte: 'ok' });\n});`,
        requiredTokens: ['status(401)', 'status(403)'],
        testCases: [
          {
            id: 'tc-r401',
            description: 'Sin usuario devuelve 401',
            request: { method: 'GET', path: '/api/reportes' },
            expectedStatus: 401,
          },
          {
            id: 'tc-r403',
            description: 'Rol cliente devuelve 403',
            request: {
              method: 'GET',
              path: '/api/reportes',
              headers: { 'X-Usuario': 'Ana', 'X-Rol': 'cliente' },
            },
            expectedStatus: 403,
          },
          {
            id: 'tc-r200',
            description: 'Rol gerente devuelve 200',
            request: {
              method: 'GET',
              path: '/api/reportes',
              headers: { 'X-Usuario': 'Carmen', 'X-Rol': 'gerente' },
            },
            expectedStatus: 200,
            expectedJsonIncludes: ['ok'],
          },
        ],
        hints: [
          'Agrega `return res.status(403).json({ error: "Solo gerentes" });`.',
          'No olvides el `return`.',
          'Prueba los 3 casos.',
        ],
        feedbackCorrect: '¡Paso 3 listo! Autenticación y autorización separadas.',
        feedbackWrong: 'Devuelve `return res.status(403).json(...)` cuando el rol no sea `"gerente"`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l6-ex4',
        type: 'express_handler',
        language: 'express',
        prompt: 'Paso 4: en `POST /api/sesion`, entrega `Set-Cookie` con `sid=tok55; HttpOnly; Secure; SameSite=Strict`.',
        starterCode: `const express = require('express');\nconst app = express();\n\napp.post('/api/sesion', (req, res) => {\n  res.set('Set-Cookie', 'sid=tok55');\n  res.status(201).json({ ok: true });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\n\napp.post('/api/sesion', (req, res) => {\n  res.set('Set-Cookie', 'sid=tok55; HttpOnly; Secure; SameSite=Strict');\n  res.status(201).json({ ok: true });\n});`,
        requiredTokens: ['HttpOnly', 'Secure', 'SameSite=Strict'],
        testCases: [
          {
            id: 'tc-s-cookie',
            description: 'Set-Cookie incluye los 3 candados',
            request: { method: 'POST', path: '/api/sesion' },
            expectedStatus: 201,
            expectedHeaderIncludes: {
              'set-cookie': 'httponly; secure; samesite=strict',
            },
          },
        ],
        hints: [
          'Añade `; HttpOnly; Secure; SameSite=Strict` a `Set-Cookie`.',
          'Prueba con "Probar rutas".',
          'Pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Paso 4 listo! Cookie blindada con sus tres candados.',
        feedbackWrong: 'Incluye `HttpOnly; Secure; SameSite=Strict` en `Set-Cookie`.',
        xp: 15,
      },
      {
        id: 'sec-u1-l6-ex5',
        type: 'multiple_choice',
        prompt: 'En tu base de datos de usuarios, ¿qué combinación es la correcta para guardar contraseñas?',
        options: [
          {
            id: 'a',
            label: 'Hash con `Argon2` o `bcrypt` + sal aleatoria única por cuenta',
            explanation: '¡Exacto! Nunca texto plano ni MD5/SHA simple.',
          },
          {
            id: 'b',
            label: 'Hash `MD5` sin sal',
            explanation: '`MD5` sin sal es obsoleto e inseguro.',
          },
          {
            id: 'c',
            label: 'Codificado en `Base64` dentro del JWT',
            explanation: 'Base64 es legible por cualquiera.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda los algoritmos hechos para contraseñas.',
          'Requiere sal única por cuenta.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Correcto! Así proteges las claves incluso ante una filtración de base de datos.',
        feedbackWrong: 'Usa `Argon2`, `bcrypt` o `scrypt` con sal única por usuario.',
        xp: 10,
      },
      {
        id: 'sec-u1-l6-ex6',
        type: 'match_pairs',
        prompt: 'Une cada riesgo de la Unidad 1 con la defensa que lo reduce.',
        pairs: [
          { id: 'p1', left: 'Robo de base de datos', right: 'Hash con Argon2/bcrypt y sal única' },
          { id: 'p2', left: 'Script intentando leer la cookie', right: 'Bandera HttpOnly' },
          { id: 'p3', left: 'Pruebas masivas de contraseñas', right: 'Límite de intentos (429) + 2FA' },
        ],
        hints: [
          'Base de datos → Argon2/bcrypt.',
          'Script leyendo cookie → HttpOnly.',
          'Pruebas masivas → 429 + 2FA.',
        ],
        feedbackCorrect: '¡Cada capa cubriendo su frente!',
        feedbackWrong: 'Revisa los tres pares de defensa.',
        xp: 10,
      },
      {
        id: 'sec-u1-l6-ex7',
        type: 'multiple_choice',
        prompt: 'Un compañero dice: "Guardé el correo y la contraseña en el JWT porque está en Base64 y nadie lo entiende". ¿Qué debes corregirle?',
        options: [
          {
            id: 'a',
            label: 'Base64 es solo codificación (cualquiera lo lee); nunca se ponen contraseñas en un JWT',
            explanation: '¡Exacto! La firma evita alteraciones, pero no oculta el contenido.',
          },
          {
            id: 'b',
            label: 'Tiene razón, Base64 cifra igual que HTTPS',
            explanation: 'Base64 no cifra nada.',
          },
          {
            id: 'c',
            label: 'Solo falta quitar la firma del JWT para que sea secreto',
            explanation: 'Quitar la firma además permitiría falsificar el token.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda: codificado no es cifrado.',
          'Cualquiera puede decodificar Base64.',
          'Elige la opción A.',
        ],
        feedbackCorrect: '¡Bien corregido! Evitaste una fuga de contraseñas.',
        feedbackWrong: 'Base64 es codificación legible; nunca se guardan contraseñas en un JWT.',
        xp: 10,
      },
      {
        id: 'sec-u1-l6-ex8',
        type: 'express_handler',
        language: 'express',
        prompt: 'Reto final U1: limita `POST /api/acceso` a 1 intento (`429` + `Retry-After: 5` en el segundo) y responde `200` en el primero.',
        starterCode: `const express = require('express');\nconst app = express();\nlet conteo = 0;\n\napp.post('/api/acceso', (req, res) => {\n  conteo++;\n  if (conteo > 1) {\n    // Fija Retry-After: 5 y devuelve 429\n  }\n  res.json({ ok: true });\n});`,
        solutionCode: `const express = require('express');\nconst app = express();\nlet conteo = 0;\n\napp.post('/api/acceso', (req, res) => {\n  conteo++;\n  if (conteo > 1) {\n    res.set('Retry-After', '5');\n    return res.status(429).json({ error: 'Espera 5 segundos' });\n  }\n  res.json({ ok: true });\n});`,
        requiredTokens: ['Retry-After', 'status(429)'],
        testCases: [
          {
            id: 'tc-a1',
            description: 'Primer intento responde 200',
            request: { method: 'POST', path: '/api/acceso' },
            expectedStatus: 200,
          },
          {
            id: 'tc-a2',
            description: 'Segundo intento responde 429 con Retry-After: 5',
            request: { method: 'POST', path: '/api/acceso' },
            expectedStatus: 429,
            expectedHeaderIncludes: { 'retry-after': '5' },
          },
        ],
        hints: [
          'Dentro del `if`, escribe `res.set("Retry-After", "5");`.',
          'Luego `return res.status(429).json({ error: "Espera 5 segundos" });`.',
          'Prueba y pulsa "Comprobar".',
        ],
        feedbackCorrect: '¡Unidad 1 completada! Tu puerta ya combina identidad, permisos, cookies y límites.',
        feedbackWrong: 'Dentro del `if` fija `Retry-After: 5` y devuelve `return res.status(429).json(...)`.',
        xp: 20,
      },
    ],
  },
];
