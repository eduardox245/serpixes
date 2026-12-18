import type { Lesson } from '@/features/exercises/schema';

export const SQL_UNIT1_LESSONS: Lesson[] = [
  {
    "id": "sql-u1-l1",
    "courseId": "sql",
    "unitId": "sql-u1",
    "order": 1,
    "title": "Ver toda una tabla (SELECT *)",
    "subtitle": "Una base de datos es como una hoja de cálculo ordenada en columnas y filas. Con SQL le pides información en inglés sencillo.",
    "conceptAnalogy": "`SELECT *` significa \"muéstrame todas las columnas\" y `FROM clientes;` significa \"de la tabla llamada `clientes`\".",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "sql-u1-l1-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Ver toda una tabla (SELECT *)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "El asterisco `*` significa \"todo\".",
            "explanation": "Correcto: resume la idea principal de esta lección."
          },
          {
            "id": "b",
            "label": "El orden y la escritura exacta no importan al programar.",
            "explanation": "La computadora necesita instrucciones claras y bien escritas."
          },
          {
            "id": "c",
            "label": "Solo funciona si copias todo en mayúsculas.",
            "explanation": "Las mayúsculas no son obligatorias en todos los casos."
          }
        ],
        "correctOptionId": "a",
        "hints": [
          "Recuerda el resumen que acabas de leer.",
          "Busca la regla concreta que explica esta lección.",
          "La respuesta correcta es: El asterisco `*` significa \"todo\"."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: El asterisco `*` significa \"todo\".",
        "xp": 10
      },
      {
        "id": "sql-u1-l1-e2",
        "type": "tap_fill",
        "language": "sql",
        "prompt": "Escribe `SELECT * FROM clientes;` para ver todas las filas y columnas de la tabla `clientes`.",
        "codeTemplate": "SELECT * FROM ___",
        "options": [
          "clientes;",
          "DELETE",
          "DROP"
        ],
        "answer": "clientes;",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Escribe exactamente: `SELECT * FROM clientes;`",
          "La pieza que completa la línea es: clientes;"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"clientes;\".",
        "xp": 15
      },
      {
        "id": "sql-u1-l1-e3",
        "type": "predict_output",
        "language": "sql",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "SELECT * FROM clientes;",
        "options": [
          "Escribe `SELECT * FROM clientes;` para ver todas las filas y columnas de la tabla `clientes`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Escribe `SELECT * FROM clientes;` para ver todas las filas y columnas de la tabla `clientes`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Escribe `SELECT * FROM clientes;` para ver todas las filas y columnas de la tabl"
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "sql-u1-l1-e4",
        "type": "reorder",
        "language": "sql",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "Probar el resultado",
          "SELECT * FROM clientes;"
        ],
        "correctOrder": [
          "SELECT * FROM clientes;",
          "Probar el resultado"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: SELECT * FROM clientes;",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"SELECT * FROM clientes;\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "sql-u1-l2",
    "courseId": "sql",
    "unitId": "sql-u1",
    "order": 2,
    "title": "Elegir columnas específicas",
    "subtitle": "A veces una tabla tiene demasiadas columnas y solo quieres ver dos: el `nombre` y el `nivel`.",
    "conceptAnalogy": "En lugar de `*`, escribe los nombres de las columnas que quieres separados por una coma: `SELECT nombre, sector FROM clientes;`.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "sql-u1-l2-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Elegir columnas específicas\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "Separa cada columna con una coma `,`.",
            "explanation": "Correcto: resume la idea principal de esta lección."
          },
          {
            "id": "b",
            "label": "El orden y la escritura exacta no importan al programar.",
            "explanation": "La computadora necesita instrucciones claras y bien escritas."
          },
          {
            "id": "c",
            "label": "Solo funciona si copias todo en mayúsculas.",
            "explanation": "Las mayúsculas no son obligatorias en todos los casos."
          }
        ],
        "correctOptionId": "a",
        "hints": [
          "Recuerda el resumen que acabas de leer.",
          "Busca la regla concreta que explica esta lección.",
          "La respuesta correcta es: Separa cada columna con una coma `,`."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: Separa cada columna con una coma `,`.",
        "xp": 10
      },
      {
        "id": "sql-u1-l2-e2",
        "type": "tap_fill",
        "language": "sql",
        "prompt": "Consulta únicamente las columnas `nombre` y `nivel` de la tabla `clientes`.",
        "codeTemplate": "SELECT nombre, nivel FROM ___",
        "options": [
          "clientes;",
          "DELETE",
          "DROP"
        ],
        "answer": "clientes;",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Cambia `*` por `nombre, nivel`: `SELECT nombre, nivel FROM clientes;`",
          "La pieza que completa la línea es: clientes;"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"clientes;\".",
        "xp": 15
      },
      {
        "id": "sql-u1-l2-e3",
        "type": "predict_output",
        "language": "sql",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "SELECT nombre, nivel FROM clientes;",
        "options": [
          "Consulta únicamente las columnas `nombre` y `nivel` de la tabla `clientes`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Consulta únicamente las columnas `nombre` y `nivel` de la tabla `clientes`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Consulta únicamente las columnas `nombre` y `nivel` de la tabla `clientes`."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "sql-u1-l2-e4",
        "type": "reorder",
        "language": "sql",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "Probar el resultado",
          "SELECT nombre, nivel FROM clientes;"
        ],
        "correctOrder": [
          "SELECT nombre, nivel FROM clientes;",
          "Probar el resultado"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: SELECT nombre, nivel FROM clientes;",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"SELECT nombre, nivel FROM clientes;\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "sql-u1-l3",
    "courseId": "sql",
    "unitId": "sql-u1",
    "order": 3,
    "title": "Filtrar resultados (WHERE)",
    "subtitle": "Para encontrar solo a los personajes de un lugar específico (por ejemplo, del sector `Barrio`), usamos la palabra `WHERE` (\"donde...\").",
    "conceptAnalogy": "`WHERE` funciona como un filtro. Si buscas un texto, ponlo entre comillas simples, por ejemplo `WHERE sector = 'Barrio'`.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "sql-u1-l3-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Filtrar resultados (WHERE)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "En SQL los textos van entre comillas simples `'Barrio'`.",
            "explanation": "Correcto: resume la idea principal de esta lección."
          },
          {
            "id": "b",
            "label": "El orden y la escritura exacta no importan al programar.",
            "explanation": "La computadora necesita instrucciones claras y bien escritas."
          },
          {
            "id": "c",
            "label": "Solo funciona si copias todo en mayúsculas.",
            "explanation": "Las mayúsculas no son obligatorias en todos los casos."
          }
        ],
        "correctOptionId": "a",
        "hints": [
          "Recuerda el resumen que acabas de leer.",
          "Busca la regla concreta que explica esta lección.",
          "La respuesta correcta es: En SQL los textos van entre comillas simples `'Barrio'`."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: En SQL los textos van entre comillas simples `'Barrio'`.",
        "xp": 10
      },
      {
        "id": "sql-u1-l3-e2",
        "type": "tap_fill",
        "language": "sql",
        "prompt": "Selecciona `nombre` de `clientes` filtrando solo quienes estén en `WHERE sector = 'Barrio'`.",
        "codeTemplate": "SELECT nombre FROM clientes WHERE sector = ___",
        "options": [
          "'Barrio';",
          "DELETE",
          "DROP"
        ],
        "answer": "'Barrio';",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Escribe: `SELECT nombre FROM clientes WHERE sector = 'Barrio';`",
          "La pieza que completa la línea es: 'Barrio';"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"'Barrio';\".",
        "xp": 15
      },
      {
        "id": "sql-u1-l3-e3",
        "type": "predict_output",
        "language": "sql",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "SELECT nombre FROM clientes WHERE sector = 'Barrio';",
        "options": [
          "Selecciona `nombre` de `clientes` filtrando solo quienes estén en `WHERE sector = 'Barrio'`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Selecciona `nombre` de `clientes` filtrando solo quienes estén en `WHERE sector = 'Barrio'`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Selecciona `nombre` de `clientes` filtrando solo quienes estén en `WHERE sector "
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "sql-u1-l3-e4",
        "type": "reorder",
        "language": "sql",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "Probar el resultado",
          "SELECT nombre FROM clientes WHERE sector = 'Barrio';"
        ],
        "correctOrder": [
          "SELECT nombre FROM clientes WHERE sector = 'Barrio';",
          "Probar el resultado"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: SELECT nombre FROM clientes WHERE sector = 'Barrio';",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"SELECT nombre FROM clientes WHERE sector = 'Barrio';\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "sql-u1-l4",
    "courseId": "sql",
    "unitId": "sql-u1",
    "order": 4,
    "title": "Ordenar de mayor a menor (ORDER BY)",
    "subtitle": "Si quieres hacer una tabla de clasificación (ranking) con el nivel más alto arriba, usamos `ORDER BY`.",
    "conceptAnalogy": "`ORDER BY nivel DESC` ordena las filas de mayor a menor (`DESC` = descendente). Si quieres de menor a mayor, usas `ASC`.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "sql-u1-l4-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Ordenar de mayor a menor (ORDER BY)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`DESC` pone primero el número más grande.",
            "explanation": "Correcto: resume la idea principal de esta lección."
          },
          {
            "id": "b",
            "label": "El orden y la escritura exacta no importan al programar.",
            "explanation": "La computadora necesita instrucciones claras y bien escritas."
          },
          {
            "id": "c",
            "label": "Solo funciona si copias todo en mayúsculas.",
            "explanation": "Las mayúsculas no son obligatorias en todos los casos."
          }
        ],
        "correctOptionId": "a",
        "hints": [
          "Recuerda el resumen que acabas de leer.",
          "Busca la regla concreta que explica esta lección.",
          "La respuesta correcta es: `DESC` pone primero el número más grande."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `DESC` pone primero el número más grande.",
        "xp": 10
      },
      {
        "id": "sql-u1-l4-e2",
        "type": "tap_fill",
        "language": "sql",
        "prompt": "Selecciona `nombre` y `nivel` de `clientes` ordenados por `nivel DESC`.",
        "codeTemplate": "SELECT nombre, nivel FROM clientes ORDER BY nivel ___",
        "options": [
          "DESC;",
          "DELETE",
          "DROP"
        ],
        "answer": "DESC;",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Agrega `ORDER BY nivel DESC` al final de la consulta.",
          "La pieza que completa la línea es: DESC;"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"DESC;\".",
        "xp": 15
      },
      {
        "id": "sql-u1-l4-e3",
        "type": "predict_output",
        "language": "sql",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "SELECT nombre, nivel FROM clientes ORDER BY nivel DESC;",
        "options": [
          "Selecciona `nombre` y `nivel` de `clientes` ordenados por `nivel DESC`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Selecciona `nombre` y `nivel` de `clientes` ordenados por `nivel DESC`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Selecciona `nombre` y `nivel` de `clientes` ordenados por `nivel DESC`."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "sql-u1-l4-e4",
        "type": "reorder",
        "language": "sql",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "Probar el resultado",
          "SELECT nombre, nivel FROM clientes ORDER BY nivel DESC;"
        ],
        "correctOrder": [
          "SELECT nombre, nivel FROM clientes ORDER BY nivel DESC;",
          "Probar el resultado"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: SELECT nombre, nivel FROM clientes ORDER BY nivel DESC;",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"SELECT nombre, nivel FROM clientes ORDER BY nivel DESC;\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "sql-u1-l5",
    "courseId": "sql",
    "unitId": "sql-u1",
    "order": 5,
    "title": "Contar filas automáticamente (COUNT)",
    "subtitle": "Cuando una tabla tiene miles de filas, no las cuentas a mano: le pides a SQL que las cuente al instante con `COUNT(*)`.",
    "conceptAnalogy": "`SELECT COUNT(*) FROM clientes;` devuelve un solo número con el total de filas que cumplen la consulta.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "sql-u1-l5-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Contar filas automáticamente (COUNT)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`COUNT(*)` cuenta cuántas filas hay en total.",
            "explanation": "Correcto: resume la idea principal de esta lección."
          },
          {
            "id": "b",
            "label": "El orden y la escritura exacta no importan al programar.",
            "explanation": "La computadora necesita instrucciones claras y bien escritas."
          },
          {
            "id": "c",
            "label": "Solo funciona si copias todo en mayúsculas.",
            "explanation": "Las mayúsculas no son obligatorias en todos los casos."
          }
        ],
        "correctOptionId": "a",
        "hints": [
          "Recuerda el resumen que acabas de leer.",
          "Busca la regla concreta que explica esta lección.",
          "La respuesta correcta es: `COUNT(*)` cuenta cuántas filas hay en total."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `COUNT(*)` cuenta cuántas filas hay en total.",
        "xp": 10
      },
      {
        "id": "sql-u1-l5-e2",
        "type": "tap_fill",
        "language": "sql",
        "prompt": "Usa `SELECT COUNT(*) FROM clientes;` para contar cuántos clientes existen en la tabla.",
        "codeTemplate": "SELECT COUNT(*) FROM ___",
        "options": [
          "clientes;",
          "DELETE",
          "DROP"
        ],
        "answer": "clientes;",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Cambia `*` por `COUNT(*)`: `SELECT COUNT(*) FROM clientes;`",
          "La pieza que completa la línea es: clientes;"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"clientes;\".",
        "xp": 15
      },
      {
        "id": "sql-u1-l5-e3",
        "type": "predict_output",
        "language": "sql",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "SELECT COUNT(*) FROM clientes;",
        "options": [
          "Usa `SELECT COUNT(*) FROM clientes;` para contar cuántos clientes existen en la tabla.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Usa `SELECT COUNT(*) FROM clientes;` para contar cuántos clientes existen en la tabla.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Usa `SELECT COUNT(*) FROM clientes;` para contar cuántos clientes existen en la "
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "sql-u1-l5-e4",
        "type": "reorder",
        "language": "sql",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "Probar el resultado",
          "SELECT COUNT(*) FROM clientes;"
        ],
        "correctOrder": [
          "SELECT COUNT(*) FROM clientes;",
          "Probar el resultado"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: SELECT COUNT(*) FROM clientes;",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"SELECT COUNT(*) FROM clientes;\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "sql-u1-l6",
    "courseId": "sql",
    "unitId": "sql-u1",
    "order": 6,
    "title": "Proyecto Final: Reporte filtrado y ordenado",
    "subtitle": "¡Proyecto final de SQL! Combina todo lo aprendido: `SELECT`, `FROM`, `WHERE` y `ORDER BY DESC` en una sola consulta limpia.",
    "conceptAnalogy": "El orden en SQL siempre es: primero `SELECT`, luego `FROM`, después `WHERE` para filtrar y al final `ORDER BY` para ordenar.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": true,
    "exercises": [
      {
        "id": "sql-u1-l6-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Proyecto Final: Reporte filtrado y ordenado\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "Recuerda el orden: `SELECT` → `FROM` → `WHERE` → `ORDER BY`.",
            "explanation": "Correcto: resume la idea principal de esta lección."
          },
          {
            "id": "b",
            "label": "El orden y la escritura exacta no importan al programar.",
            "explanation": "La computadora necesita instrucciones claras y bien escritas."
          },
          {
            "id": "c",
            "label": "Solo funciona si copias todo en mayúsculas.",
            "explanation": "Las mayúsculas no son obligatorias en todos los casos."
          }
        ],
        "correctOptionId": "a",
        "hints": [
          "Recuerda el resumen que acabas de leer.",
          "Busca la regla concreta que explica esta lección.",
          "La respuesta correcta es: Recuerda el orden: `SELECT` → `FROM` → `WHERE` → `ORDER BY`."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: Recuerda el orden: `SELECT` → `FROM` → `WHERE` → `ORDER BY`.",
        "xp": 10
      },
      {
        "id": "sql-u1-l6-e2",
        "type": "tap_fill",
        "language": "sql",
        "prompt": "Selecciona `nombre` y `nivel` de `clientes`, filtra `WHERE nivel >= 5` y ordena con `ORDER BY nivel DESC`.",
        "codeTemplate": "SELECT nombre, nivel FROM clientes WHERE nivel >= 5 ORDER BY nivel ___",
        "options": [
          "DESC;",
          "DELETE",
          "DROP"
        ],
        "answer": "DESC;",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Escribe: `SELECT nombre, nivel FROM clientes WHERE nivel >= 5 ORDER BY nivel DESC;`",
          "La pieza que completa la línea es: DESC;"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"DESC;\".",
        "xp": 15
      },
      {
        "id": "sql-u1-l6-e3",
        "type": "predict_output",
        "language": "sql",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "SELECT nombre, nivel FROM clientes WHERE nivel >= 5 ORDER BY nivel DESC;",
        "options": [
          "Selecciona `nombre` y `nivel` de `clientes`, filtra `WHERE nivel >= 5` y ordena con `ORDER BY nivel DESC`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Selecciona `nombre` y `nivel` de `clientes`, filtra `WHERE nivel >= 5` y ordena con `ORDER BY nivel DESC`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Selecciona `nombre` y `nivel` de `clientes`, filtra `WHERE nivel >= 5` y ordena "
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "sql-u1-l6-e4",
        "type": "reorder",
        "language": "sql",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "Probar el resultado",
          "SELECT nombre, nivel FROM clientes WHERE nivel >= 5 ORDER BY nivel DESC;"
        ],
        "correctOrder": [
          "SELECT nombre, nivel FROM clientes WHERE nivel >= 5 ORDER BY nivel DESC;",
          "Probar el resultado"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: SELECT nombre, nivel FROM clientes WHERE nivel >= 5 ORDER BY nivel DESC;",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"SELECT nombre, nivel FROM clientes WHERE nivel >= 5 ORDER BY nivel DESC;\".",
        "xp": 15
      }
    ]
  }
];
