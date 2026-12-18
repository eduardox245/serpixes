import type { Lesson } from '@/features/exercises/schema';

export const JAVASCRIPT_UNIT1_LESSONS: Lesson[] = [
  {
    "id": "js-u1-l1",
    "courseId": "javascript",
    "unitId": "js-u1",
    "order": 1,
    "title": "Cajas fijas y cambiantes (const y let)",
    "subtitle": "¡Bienvenido a JavaScript! Es el lenguaje que le da vida a las páginas web. Empecemos entendiendo la diferencia entre `const` (un dato fijo) ",
    "conceptAnalogy": "Usa `const` cuando un dato no va a cambiar (como el nombre del juego) y `let` cuando sí va a subir o bajar (como tus vidas o monedas).",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "js-u1-l1-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Cajas fijas y cambiantes (const y let)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`const` protege valores que no deberían cambiar por accidente.",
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
          "La respuesta correcta es: `const` protege valores que no deberían cambiar por accidente."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `const` protege valores que no deberían cambiar por accidente.",
        "xp": 10
      },
      {
        "id": "js-u1-l1-e2",
        "type": "tap_fill",
        "language": "javascript",
        "prompt": "Suma `10` a la variable `vidas` (que empieza en `3`) para que termine valiendo `13`.",
        "codeTemplate": "const jugador = ___",
        "options": [
          "\"Alex\";",
          "var_error",
          "0"
        ],
        "answer": "\"Alex\";",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Debajo de `let vidas = 3;` escribe `vidas = vidas + 10;`.",
          "La pieza que completa la línea es: \"Alex\";"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"\"Alex\";\".",
        "xp": 15
      },
      {
        "id": "js-u1-l1-e3",
        "type": "predict_output",
        "language": "javascript",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "const jugador = \"Alex\";\nlet vidas = 3;\nvidas = vidas + 10;\nconsole.log(jugador, \"tiene\", vidas, \"vidas\");",
        "options": [
          "Suma `10` a la variable `vidas` (que empieza en `3`) para que termine valiendo `13`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Suma `10` a la variable `vidas` (que empieza en `3`) para que termine valiendo `13`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Suma `10` a la variable `vidas` (que empieza en `3`) para que termine valiendo `"
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "js-u1-l1-e4",
        "type": "reorder",
        "language": "javascript",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "let vidas = 3;",
          "const jugador = \"Alex\";"
        ],
        "correctOrder": [
          "const jugador = \"Alex\";",
          "let vidas = 3;"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: const jugador = \"Alex\";",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"const jugador = \"Alex\";\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "js-u1-l2",
    "courseId": "javascript",
    "unitId": "js-u1",
    "order": 2,
    "title": "Plantillas de texto (Template strings)",
    "subtitle": "Igual que las f-strings en Python, JavaScript tiene una forma comodísima de meter variables dentro de un texto usando comillas invertidas ``",
    "conceptAnalogy": "En lugar de pegar textos con `+`, usa comillas invertidas `` `Hola ${nombre}` `` y coloca cada variable dentro de `${...}`.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "js-u1-l2-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Plantillas de texto (Template strings)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "Usa comillas invertidas `` ` `` (no comillas normales) para que `${...}` funcione.",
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
          "La respuesta correcta es: Usa comillas invertidas `` ` `` (no comillas normales) para que `${...}` funcion"
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: Usa comillas invertidas `` ` `` (no comillas normales) para que `${...}` funcione.",
        "xp": 10
      },
      {
        "id": "js-u1-l2-e2",
        "type": "tap_fill",
        "language": "javascript",
        "prompt": "Guarda en `mensaje` el texto `\"Hola Alex, tienes 50 monedas\"` usando una plantilla con `${nombre}` y `${monedas}`.",
        "codeTemplate": "const nombre = ___",
        "options": [
          "\"Alex\";",
          "var_error",
          "0"
        ],
        "answer": "\"Alex\";",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Escribe: ``const mensaje = `Hola ${nombre}, tienes ${monedas} monedas`;``",
          "La pieza que completa la línea es: \"Alex\";"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"\"Alex\";\".",
        "xp": 15
      },
      {
        "id": "js-u1-l2-e3",
        "type": "predict_output",
        "language": "javascript",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "const nombre = \"Alex\";\nconst monedas = 50;\nconst mensaje = `Hola ${nombre}, tienes ${monedas} monedas`;\nconsole.log(mensaje);",
        "options": [
          "Guarda en `mensaje` el texto `\"Hola Alex, tienes 50 monedas\"` usando una plantilla con `${nombre}` y `${moneda",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Guarda en `mensaje` el texto `\"Hola Alex, tienes 50 monedas\"` usando una plantilla con `${nombre}` y `${moneda",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Guarda en `mensaje` el texto `\"Hola Alex, tienes 50 monedas\"` usando una plantil"
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "js-u1-l2-e4",
        "type": "reorder",
        "language": "javascript",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "const monedas = 50;",
          "const nombre = \"Alex\";"
        ],
        "correctOrder": [
          "const nombre = \"Alex\";",
          "const monedas = 50;"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: const nombre = \"Alex\";",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"const nombre = \"Alex\";\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "js-u1-l3",
    "courseId": "javascript",
    "unitId": "js-u1",
    "order": 3,
    "title": "Combinar condiciones (&& y ||)",
    "subtitle": "Muchas veces necesitas comprobar dos cosas a la vez: por ejemplo, \"tiene boleto Y es mayor de edad\". Para eso existen `&&` y `||`.",
    "conceptAnalogy": "`&&` significa \"Y\" (ambas condiciones deben ser verdaderas). `||` significa \"O\" (basta con que una sola sea verdadera).",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "js-u1-l3-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Combinar condiciones (&& y ||)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`true && true` es `true`; si una falla, el resultado es `false`.",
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
          "La respuesta correcta es: `true && true` es `true`; si una falla, el resultado es `false`."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `true && true` es `true`; si una falla, el resultado es `false`.",
        "xp": 10
      },
      {
        "id": "js-u1-l3-e2",
        "type": "tap_fill",
        "language": "javascript",
        "prompt": "En `puedeJugar`, comprueba que `tieneInternet && bateriaAlta` sean ambos verdaderos.",
        "codeTemplate": "const tieneInternet = ___",
        "options": [
          "true;",
          "var_error",
          "0"
        ],
        "answer": "true;",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Cambia `const puedeJugar = false;` por `const puedeJugar = tieneInternet && bateriaAlta;`.",
          "La pieza que completa la línea es: true;"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"true;\".",
        "xp": 15
      },
      {
        "id": "js-u1-l3-e3",
        "type": "predict_output",
        "language": "javascript",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "const tieneInternet = true;\nconst bateriaAlta = true;\nconst puedeJugar = tieneInternet && bateriaAlta;\nconsole.log(\"¿Puede jugar?\", puedeJugar);",
        "options": [
          "En `puedeJugar`, comprueba que `tieneInternet && bateriaAlta` sean ambos verdaderos.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "En `puedeJugar`, comprueba que `tieneInternet && bateriaAlta` sean ambos verdaderos.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: En `puedeJugar`, comprueba que `tieneInternet && bateriaAlta` sean ambos verdade"
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "js-u1-l3-e4",
        "type": "reorder",
        "language": "javascript",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "const bateriaAlta = true;",
          "const tieneInternet = true;"
        ],
        "correctOrder": [
          "const tieneInternet = true;",
          "const bateriaAlta = true;"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: const tieneInternet = true;",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"const tieneInternet = true;\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "js-u1-l4",
    "courseId": "javascript",
    "unitId": "js-u1",
    "order": 4,
    "title": "Listas y agregar elementos (.push)",
    "subtitle": "En JavaScript, una lista de elementos se llama arreglo y se escribe entre corchetes `[ ]`. Podemos agregar cosas nuevas al final con `.push(",
    "conceptAnalogy": "Si tienes una lista como `const compras = [\"Pan\", \"Leche\"]`, escribir `compras.push(\"Fruta\")` agrega `\"Fruta\"` al final. `.length` te dice cuántos elementos tiene.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "js-u1-l4-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Listas y agregar elementos (.push)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`.push(elemento)` agrega un dato al final de la lista.",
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
          "La respuesta correcta es: `.push(elemento)` agrega un dato al final de la lista."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `.push(elemento)` agrega un dato al final de la lista.",
        "xp": 10
      },
      {
        "id": "js-u1-l4-e2",
        "type": "tap_fill",
        "language": "javascript",
        "prompt": "Usa `tareas.push(...)` para agregar `\"Practicar JS\"` a la lista `tareas`.",
        "codeTemplate": "const tareas = [\"Leer\", ___",
        "options": [
          "\"Descansar\"];",
          "var_error",
          "0"
        ],
        "answer": "\"Descansar\"];",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Agrega esta línea: `tareas.push(\"Practicar JS\");`",
          "La pieza que completa la línea es: \"Descansar\"];"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"\"Descansar\"];\".",
        "xp": 15
      },
      {
        "id": "js-u1-l4-e3",
        "type": "predict_output",
        "language": "javascript",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "const tareas = [\"Leer\", \"Descansar\"];\ntareas.push(\"Practicar JS\");\nconsole.log(\"Total de tareas:\", tareas.length);",
        "options": [
          "Usa `tareas.push(...)` para agregar `\"Practicar JS\"` a la lista `tareas`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Usa `tareas.push(...)` para agregar `\"Practicar JS\"` a la lista `tareas`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Usa `tareas.push(...)` para agregar `\"Practicar JS\"` a la lista `tareas`."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "js-u1-l4-e4",
        "type": "reorder",
        "language": "javascript",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "tareas.push(\"Practicar JS\");",
          "const tareas = [\"Leer\", \"Descansar\"];"
        ],
        "correctOrder": [
          "const tareas = [\"Leer\", \"Descansar\"];",
          "tareas.push(\"Practicar JS\");"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: const tareas = [\"Leer\", \"Descansar\"];",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"const tareas = [\"Leer\", \"Descansar\"];\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "js-u1-l5",
    "courseId": "javascript",
    "unitId": "js-u1",
    "order": 5,
    "title": "Fichas de datos (Objetos { })",
    "subtitle": "Si quieres guardar varios datos de una misma persona o personaje (su nombre, nivel y puntos) juntos en una sola ficha, en JavaScript usas un",
    "conceptAnalogy": "Un objeto guarda parejas `propiedad: valor` (como una tarjeta de contacto). Para leer o cambiar una propiedad usas un punto: `jugador.nivel`.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "js-u1-l5-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Fichas de datos (Objetos { })\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "Cada propiedad dentro de `{ }` se separa con una coma `,`.",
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
          "La respuesta correcta es: Cada propiedad dentro de `{ }` se separa con una coma `,`."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: Cada propiedad dentro de `{ }` se separa con una coma `,`.",
        "xp": 10
      },
      {
        "id": "js-u1-l5-e2",
        "type": "tap_fill",
        "language": "javascript",
        "prompt": "Cambia `perfil.nivel` para que valga `2` (sube de nivel al personaje).",
        "codeTemplate": "const perfil = { nombre: \"Ana\", nivel: 1 ___",
        "options": [
          "};",
          "var_error",
          "0"
        ],
        "answer": "};",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Escribe `perfil.nivel = 2;` y `const nombreJugador = perfil.nombre;`.",
          "La pieza que completa la línea es: };"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"};\".",
        "xp": 15
      },
      {
        "id": "js-u1-l5-e3",
        "type": "predict_output",
        "language": "javascript",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "const perfil = { nombre: \"Ana\", nivel: 1 };\nperfil.nivel = 2;\nconst nombreJugador = perfil.nombre;\nconsole.log(nombreJugador, \"Nivel:\", perfil.nivel);",
        "options": [
          "Cambia `perfil.nivel` para que valga `2` (sube de nivel al personaje).",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Cambia `perfil.nivel` para que valga `2` (sube de nivel al personaje).",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Cambia `perfil.nivel` para que valga `2` (sube de nivel al personaje)."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "js-u1-l5-e4",
        "type": "reorder",
        "language": "javascript",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "perfil.nivel = 2;",
          "const perfil = { nombre: \"Ana\", nivel: 1 };"
        ],
        "correctOrder": [
          "const perfil = { nombre: \"Ana\", nivel: 1 };",
          "perfil.nivel = 2;"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: const perfil = { nombre: \"Ana\", nivel: 1 };",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"const perfil = { nombre: \"Ana\", nivel: 1 };\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "js-u1-l6",
    "courseId": "javascript",
    "unitId": "js-u1",
    "order": 6,
    "title": "Recorrer listas con for...of",
    "subtitle": "Cuando tienes una lista de números, `for (const n of lista)` te permite recorrerlos uno por uno de forma súper clara.",
    "conceptAnalogy": "`for (const valor of lista)` pasa por cada elemento de la lista automáticamente, sin preocuparte por índices.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "js-u1-l6-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Recorrer listas con for...of\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "Empieza tu acumulador `let total = 0;` antes del bucle.",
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
          "La respuesta correcta es: Empieza tu acumulador `let total = 0;` antes del bucle."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: Empieza tu acumulador `let total = 0;` antes del bucle.",
        "xp": 10
      },
      {
        "id": "js-u1-l6-e2",
        "type": "tap_fill",
        "language": "javascript",
        "prompt": "Completa el bucle `for (const p of precios)` para sumar todos los valores en `total` (debe dar `60`).",
        "codeTemplate": "const precios = [15, 25, ___",
        "options": [
          "20];",
          "var_error",
          "0"
        ],
        "answer": "20];",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Dentro del bucle escribe `total = total + p;`.",
          "La pieza que completa la línea es: 20];"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"20];\".",
        "xp": 15
      },
      {
        "id": "js-u1-l6-e3",
        "type": "predict_output",
        "language": "javascript",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "const precios = [15, 25, 20];\nlet total = 0;\nfor (const p of precios) {\n  total = total + p;\n}\nconsole.log(\"Total:\", total);",
        "options": [
          "Completa el bucle `for (const p of precios)` para sumar todos los valores en `total` (debe dar `60`).",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Completa el bucle `for (const p of precios)` para sumar todos los valores en `total` (debe dar `60`).",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Completa el bucle `for (const p of precios)` para sumar todos los valores en `to"
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "js-u1-l6-e4",
        "type": "reorder",
        "language": "javascript",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "let total = 0;",
          "const precios = [15, 25, 20];"
        ],
        "correctOrder": [
          "const precios = [15, 25, 20];",
          "let total = 0;"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: const precios = [15, 25, 20];",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"const precios = [15, 25, 20];\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "js-u1-l7",
    "courseId": "javascript",
    "unitId": "js-u1",
    "order": 7,
    "title": "Funciones flecha (=>)",
    "subtitle": "En JavaScript moderno hay una forma corta y elegante de escribir funciones usando una flecha `=>`.",
    "conceptAnalogy": "En lugar de escribir `function doble(n) { return n * 2; }`, puedes escribir simplemente `const doble = (n) => n * 2;`. ¡Hace exactamente lo mismo en una línea!",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "js-u1-l7-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Funciones flecha (=>)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "Si es una sola operación, ni siquiera necesitas escribir llaves `{}` ni `return`.",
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
          "La respuesta correcta es: Si es una sola operación, ni siquiera necesitas escribir llaves `{}` ni `return`"
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: Si es una sola operación, ni siquiera necesitas escribir llaves `{}` ni `return`.",
        "xp": 10
      },
      {
        "id": "js-u1-l7-e2",
        "type": "tap_fill",
        "language": "javascript",
        "prompt": "Completa la función flecha `doble` para que devuelva `n * 2`.",
        "codeTemplate": "const doble = (n) => n * ___",
        "options": [
          "2;",
          "var_error",
          "0"
        ],
        "answer": "2;",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Escribe: `const doble = (n) => n * 2;`",
          "La pieza que completa la línea es: 2;"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"2;\".",
        "xp": 15
      },
      {
        "id": "js-u1-l7-e3",
        "type": "predict_output",
        "language": "javascript",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "const doble = (n) => n * 2;\nconsole.log(\"Doble de 7:\", doble(7));",
        "options": [
          "Completa la función flecha `doble` para que devuelva `n * 2`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Completa la función flecha `doble` para que devuelva `n * 2`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Completa la función flecha `doble` para que devuelva `n * 2`."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "js-u1-l7-e4",
        "type": "reorder",
        "language": "javascript",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "console.log(\"Doble de 7:\", doble(7));",
          "const doble = (n) => n * 2;"
        ],
        "correctOrder": [
          "const doble = (n) => n * 2;",
          "console.log(\"Doble de 7:\", doble(7));"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: const doble = (n) => n * 2;",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"const doble = (n) => n * 2;\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "js-u1-l8",
    "courseId": "javascript",
    "unitId": "js-u1",
    "order": 8,
    "title": "Proyecto Final: Filtrar listas (.filter)",
    "subtitle": "¡Proyecto final de JavaScript! Combina listas y funciones flecha usando `.filter(...)` para quedarte solo con los números grandes de una lis",
    "conceptAnalogy": "`.filter(...)` funciona como un colador de cocina: revisa cada número de la lista y deja pasar solo los que cumplen tu condición.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": true,
    "exercises": [
      {
        "id": "js-u1-l8-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Proyecto Final: Filtrar listas (.filter)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`n => n >= 10` significa: \"deja pasar cada número que sea mayor o igual a 10\".",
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
          "La respuesta correcta es: `n => n >= 10` significa: \"deja pasar cada número que sea mayor o igual a 10\"."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `n => n >= 10` significa: \"deja pasar cada número que sea mayor o igual a 10\".",
        "xp": 10
      },
      {
        "id": "js-u1-l8-e2",
        "type": "tap_fill",
        "language": "javascript",
        "prompt": "Completa `mayores` usando `numeros.filter(...)` para quedarte solo con los números `>= 10`.",
        "codeTemplate": "const numeros = [4, 12, 8, 25, ___",
        "options": [
          "10];",
          "var_error",
          "0"
        ],
        "answer": "10];",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Escribe: `const mayores = numeros.filter(n => n >= 10);`",
          "La pieza que completa la línea es: 10];"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"10];\".",
        "xp": 15
      },
      {
        "id": "js-u1-l8-e3",
        "type": "predict_output",
        "language": "javascript",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "const numeros = [4, 12, 8, 25, 10];\nconst mayores = numeros.filter(n => n >= 10);\nconsole.log(\"Mayores o iguales a 10:\", mayores);",
        "options": [
          "Completa `mayores` usando `numeros.filter(...)` para quedarte solo con los números `>= 10`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Completa `mayores` usando `numeros.filter(...)` para quedarte solo con los números `>= 10`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Completa `mayores` usando `numeros.filter(...)` para quedarte solo con los númer"
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "js-u1-l8-e4",
        "type": "reorder",
        "language": "javascript",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "const mayores = numeros.filter(n => n >= 10);",
          "const numeros = [4, 12, 8, 25, 10];"
        ],
        "correctOrder": [
          "const numeros = [4, 12, 8, 25, 10];",
          "const mayores = numeros.filter(n => n >= 10);"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: const numeros = [4, 12, 8, 25, 10];",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"const numeros = [4, 12, 8, 25, 10];\".",
        "xp": 15
      }
    ]
  }
];
