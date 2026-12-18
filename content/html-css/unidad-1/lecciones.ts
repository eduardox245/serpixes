import type { Lesson } from '@/features/exercises/schema';

export const HTML_CSS_UNIT1_LESSONS: Lesson[] = [
  {
    "id": "html-u1-l1",
    "courseId": "html-css",
    "unitId": "html-u1",
    "order": 1,
    "title": "Tu primer título y párrafo (HTML puro)",
    "subtitle": "¡Bienvenido a HTML! Todas las páginas de internet empiezan con bloques de texto sencillos llamados etiquetas. Mira la pestaña \"Vista previa\"",
    "conceptAnalogy": "Una etiqueta en HTML es como un bloque de Lego escrito entre `< >`. Usamos `<h1>...</h1>` para el título principal y `<p>...</p>` para un párrafo de texto.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "html-u1-l1-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Tu primer título y párrafo (HTML puro)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "Cada etiqueta se abre (`<h1>`) y se cierra con una barra (`</h1>`).",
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
          "La respuesta correcta es: Cada etiqueta se abre (`<h1>`) y se cierra con una barra (`</h1>`)."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: Cada etiqueta se abre (`<h1>`) y se cierra con una barra (`</h1>`).",
        "xp": 10
      },
      {
        "id": "html-u1-l1-e2",
        "type": "tap_fill",
        "language": "html",
        "prompt": "Escribe un título principal usando `<h1>...</h1>`.",
        "codeTemplate": "<h1>Mi primera ___",
        "options": [
          "web</h1>",
          "<div>",
          "<span/>"
        ],
        "answer": "web</h1>",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Puedes escribir:\n<h1>Mi primera web</h1>\n<p>Estoy aprendiendo HTML desde cero.</p>",
          "La pieza que completa la línea es: web</h1>"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"web</h1>\".",
        "xp": 15
      },
      {
        "id": "html-u1-l1-e3",
        "type": "predict_output",
        "language": "html",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "<h1>Mi primera web</h1>\n<p>Estoy aprendiendo HTML desde cero.</p>",
        "options": [
          "Escribe un título principal usando `<h1>...</h1>`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Escribe un título principal usando `<h1>...</h1>`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Escribe un título principal usando `<h1>...</h1>`."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "html-u1-l1-e4",
        "type": "reorder",
        "language": "html",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "<p>Estoy aprendiendo HTML desde cero.</p>",
          "<h1>Mi primera web</h1>"
        ],
        "correctOrder": [
          "<h1>Mi primera web</h1>",
          "<p>Estoy aprendiendo HTML desde cero.</p>"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: <h1>Mi primera web</h1>",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"<h1>Mi primera web</h1>\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "html-u1-l2",
    "courseId": "html-css",
    "unitId": "html-u1",
    "order": 2,
    "title": "Subtítulos y enlaces (<h2> y <a>)",
    "subtitle": "Una página suele tener secciones con subtítulos (`<h2>`) y enlaces clicables (`<a>`) que llevan a otro sitio.",
    "conceptAnalogy": "`<h2>...</h2>` crea un subtítulo más pequeño que `<h1>`. Para crear un enlace usamos `<a href=\"https://ejemplo.com\">Texto del enlace</a>`, donde `href` indica la dirección destino.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "html-u1-l2-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Subtítulos y enlaces (<h2> y <a>)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`href=\"...\"` va dentro de la etiqueta de apertura `<a>`.",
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
          "La respuesta correcta es: `href=\"...\"` va dentro de la etiqueta de apertura `<a>`."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `href=\"...\"` va dentro de la etiqueta de apertura `<a>`.",
        "xp": 10
      },
      {
        "id": "html-u1-l2-e2",
        "type": "tap_fill",
        "language": "html",
        "prompt": "Agrega un subtítulo `<h2>...</h2>` con texto adentro.",
        "codeTemplate": "<h1>Mi ___",
        "options": [
          "perfil</h1>",
          "<div>",
          "<span/>"
        ],
        "answer": "perfil</h1>",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Escribe:\n<h2>Enlaces útiles</h2>\n<a href=\"https://example.com\">Visitar sitio</a>",
          "La pieza que completa la línea es: perfil</h1>"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"perfil</h1>\".",
        "xp": 15
      },
      {
        "id": "html-u1-l2-e3",
        "type": "predict_output",
        "language": "html",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "<h1>Mi perfil</h1>\n<h2>Enlaces útiles</h2>\n<a href=\"https://example.com\">Visitar sitio</a>",
        "options": [
          "Agrega un subtítulo `<h2>...</h2>` con texto adentro.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Agrega un subtítulo `<h2>...</h2>` con texto adentro.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Agrega un subtítulo `<h2>...</h2>` con texto adentro."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "html-u1-l2-e4",
        "type": "reorder",
        "language": "html",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "<h2>Enlaces útiles</h2>",
          "<h1>Mi perfil</h1>"
        ],
        "correctOrder": [
          "<h1>Mi perfil</h1>",
          "<h2>Enlaces útiles</h2>"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: <h1>Mi perfil</h1>",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"<h1>Mi perfil</h1>\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "html-u1-l3",
    "courseId": "html-css",
    "unitId": "html-u1",
    "order": 3,
    "title": "Listas y botones (HTML puro)",
    "subtitle": "Las páginas web usan listas (como una lista del súper con viñetas) y botones para que la gente haga clic.",
    "conceptAnalogy": "Para crear una lista con viñetas usamos `<ul>...</ul>` y dentro ponemos cada punto con `<li>...</li>`. Para un botón usamos `<button>...</button>`.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "html-u1-l3-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Listas y botones (HTML puro)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`<ul>` envuelve toda la lista y cada elemento va en `<li>...</li>`.",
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
          "La respuesta correcta es: `<ul>` envuelve toda la lista y cada elemento va en `<li>...</li>`."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `<ul>` envuelve toda la lista y cada elemento va en `<li>...</li>`.",
        "xp": 10
      },
      {
        "id": "html-u1-l3-e2",
        "type": "tap_fill",
        "language": "html",
        "prompt": "Agrega al menos 2 elementos `<li>...</li>` dentro de `<ul>`.",
        "codeTemplate": "<h1>Mis ___",
        "options": [
          "metas</h1>",
          "<div>",
          "<span/>"
        ],
        "answer": "metas</h1>",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Dentro de `<ul>` escribe dos `<li>` (ej. `<li>HTML</li>` y `<li>CSS</li>`) y debajo añade `<button>Empezar</bu",
          "La pieza que completa la línea es: metas</h1>"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"metas</h1>\".",
        "xp": 15
      },
      {
        "id": "html-u1-l3-e3",
        "type": "predict_output",
        "language": "html",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "<h1>Mis metas</h1>\n<ul>\n  <li>Aprender HTML</li>\n  <li>Crear mi primera página</li>\n</ul>\n<button>Empezar</button>",
        "options": [
          "Agrega al menos 2 elementos `<li>...</li>` dentro de `<ul>`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Agrega al menos 2 elementos `<li>...</li>` dentro de `<ul>`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Agrega al menos 2 elementos `<li>...</li>` dentro de `<ul>`."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "html-u1-l3-e4",
        "type": "reorder",
        "language": "html",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "<ul>",
          "<h1>Mis metas</h1>"
        ],
        "correctOrder": [
          "<h1>Mis metas</h1>",
          "<ul>"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: <h1>Mis metas</h1>",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"<h1>Mis metas</h1>\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "html-u1-l4",
    "courseId": "html-css",
    "unitId": "html-u1",
    "order": 4,
    "title": "Formularios simples (<form> e <input>)",
    "subtitle": "Para pedirle información a un visitante (como su nombre o correo), HTML nos da cajas de texto llamadas `<input>` dentro de un `<form>`.",
    "conceptAnalogy": "`<form>` agrupa un formulario. Adentro colocamos `<label>` (la etiqueta de texto), `<input type=\"text\">` (la caja para escribir) y `<button>` (el botón de enviar).",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "html-u1-l4-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Formularios simples (<form> e <input>)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`<input />` no necesita etiqueta de cierre.",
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
          "La respuesta correcta es: `<input />` no necesita etiqueta de cierre."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `<input />` no necesita etiqueta de cierre.",
        "xp": 10
      },
      {
        "id": "html-u1-l4-e2",
        "type": "tap_fill",
        "language": "html",
        "prompt": "Dentro de `<form>`, agrega un `<input type=\"text\" />`.",
        "codeTemplate": "___",
        "options": [
          "<form>",
          "<div>",
          "<span/>"
        ],
        "answer": "<form>",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Debajo de `<label>Tu nombre</label>` añade `<input type=\"text\" />` y `<button>Enviar</button>`.",
          "La pieza que completa la línea es: <form>"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"<form>\".",
        "xp": 15
      },
      {
        "id": "html-u1-l4-e3",
        "type": "predict_output",
        "language": "html",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "<form>\n  <label>Tu nombre</label>\n  <input type=\"text\" placeholder=\"Tu nombre\" />\n  <button>Enviar</button>\n</form>",
        "options": [
          "Dentro de `<form>`, agrega un `<input type=\"text\" />`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Dentro de `<form>`, agrega un `<input type=\"text\" />`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Dentro de `<form>`, agrega un `<input type=\"text\" />`."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "html-u1-l4-e4",
        "type": "reorder",
        "language": "html",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "<label>Tu nombre</label>",
          "<form>"
        ],
        "correctOrder": [
          "<form>",
          "<label>Tu nombre</label>"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: <form>",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"<form>\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "html-u1-l5",
    "courseId": "html-css",
    "unitId": "html-u1",
    "order": 5,
    "title": "Dar color y fondo (Primeros estilos CSS)",
    "subtitle": "Ya sabes armar toda la estructura en HTML puro. Ahora llega CSS: las reglas de color y diseño que van dentro de `<style>...</style>`.",
    "conceptAnalogy": "En CSS escribes el nombre de la etiqueta que quieres pintar (`body` o `h1`) y entre llaves `{ }` pones qué cambiar: `background` cambia el fondo y `color` cambia el color de las letras.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "html-u1-l5-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Dar color y fondo (Primeros estilos CSS)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "Cada regla CSS termina con punto y coma `;`.",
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
          "La respuesta correcta es: Cada regla CSS termina con punto y coma `;`."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: Cada regla CSS termina con punto y coma `;`.",
        "xp": 10
      },
      {
        "id": "html-u1-l5-e2",
        "type": "tap_fill",
        "language": "html",
        "prompt": "Dentro de `body { ... }`, agrega un color de fondo con `background: #0f172a;`.",
        "codeTemplate": "___",
        "options": [
          "<style>",
          "<div>",
          "<span/>"
        ],
        "answer": "<style>",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Agrega `background: #0f172a;` dentro de `body` y `color: #38bdf8;` dentro de `h1`.",
          "La pieza que completa la línea es: <style>"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"<style>\".",
        "xp": 15
      },
      {
        "id": "html-u1-l5-e3",
        "type": "predict_output",
        "language": "html",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "<style>\n  body {\n    background: #0f172a;\n    color: white;\n    font-family: sans-serif;\n    padding: 20px;\n  }\n  h1 {\n    color: #38bdf8;\n  }\n</style>\n\n<h1>Mi página con estilo</h1>\n<p>Ahora tiene colores propios gracias a CSS.</p>",
        "options": [
          "Dentro de `body { ... }`, agrega un color de fondo con `background: #0f172a;`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Dentro de `body { ... }`, agrega un color de fondo con `background: #0f172a;`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Dentro de `body { ... }`, agrega un color de fondo con `background: #0f172a;`."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "html-u1-l5-e4",
        "type": "reorder",
        "language": "html",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "body {",
          "<style>"
        ],
        "correctOrder": [
          "<style>",
          "body {"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: <style>",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"<style>\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "html-u1-l6",
    "courseId": "html-css",
    "unitId": "html-u1",
    "order": 6,
    "title": "Espaciado y bordes redondeados",
    "subtitle": "Para que una caja no se vea apretada ni cuadrada, en CSS usamos espacio interior (`padding`) y esquinas redondeadas (`border-radius`).",
    "conceptAnalogy": "`padding: 20px;` crea un colchón de aire adentro de la caja para que el texto respire. `border-radius: 12px;` redondea las esquinas.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "html-u1-l6-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Espaciado y bordes redondeados\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "Las medidas en pantalla suelen escribirse en píxeles (`px`).",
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
          "La respuesta correcta es: Las medidas en pantalla suelen escribirse en píxeles (`px`)."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: Las medidas en pantalla suelen escribirse en píxeles (`px`).",
        "xp": 10
      },
      {
        "id": "html-u1-l6-e2",
        "type": "tap_fill",
        "language": "html",
        "prompt": "Dentro de `div { ... }`, agrega `padding: 20px;` y `border-radius: 12px;`.",
        "codeTemplate": "___",
        "options": [
          "<style>",
          "<div>",
          "<span/>"
        ],
        "answer": "<style>",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Añade `padding: 20px;` y `border-radius: 12px;` dentro del bloque `div { ... }`.",
          "La pieza que completa la línea es: <style>"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"<style>\".",
        "xp": 15
      },
      {
        "id": "html-u1-l6-e3",
        "type": "predict_output",
        "language": "html",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "<style>\n  body { background: #0d111c; color: #f8fafc; font-family: sans-serif; padding: 20px; }\n  div {\n    background: #141a29;\n    border: 1px solid #38bdf8;\n    padding: 20px;\n    border-radius: 12px;\n  }\n</style>\n\n<div>\n  <h2>Caja con estilo</h2>\n  <p>Con ",
        "options": [
          "Dentro de `div { ... }`, agrega `padding: 20px;` y `border-radius: 12px;`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Dentro de `div { ... }`, agrega `padding: 20px;` y `border-radius: 12px;`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Dentro de `div { ... }`, agrega `padding: 20px;` y `border-radius: 12px;`."
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "html-u1-l6-e4",
        "type": "reorder",
        "language": "html",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "body { background: #0d111c; color: #f8fafc; font-family: sans-serif; padding: 20px; }",
          "<style>"
        ],
        "correctOrder": [
          "<style>",
          "body { background: #0d111c; color: #f8fafc; font-family: sans-serif; padding: 20px; }"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: <style>",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"<style>\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "html-u1-l7",
    "courseId": "html-css",
    "unitId": "html-u1",
    "order": 7,
    "title": "Clases en CSS (Estilos con nombre propio)",
    "subtitle": "Si tienes varios párrafos o cajas pero solo quieres pintar uno en especial, le pones un apodo llamado clase (`class=\"destacado\"`).",
    "conceptAnalogy": "En HTML escribes `class=\"tarjeta\"` en la etiqueta. Luego, en CSS pones un punto adelante (`.tarjeta { ... }`) para darle estilo únicamente a ese elemento.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "html-u1-l7-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Clases en CSS (Estilos con nombre propio)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "En HTML NO se pone el punto (`class=\"tarjeta\"`).",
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
          "La respuesta correcta es: En HTML NO se pone el punto (`class=\"tarjeta\"`)."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: En HTML NO se pone el punto (`class=\"tarjeta\"`).",
        "xp": 10
      },
      {
        "id": "html-u1-l7-e2",
        "type": "tap_fill",
        "language": "html",
        "prompt": "Crea una regla `.tarjeta` en `<style>` con un `border` (por ejemplo `border: 2px solid #34d399;`).",
        "codeTemplate": "___",
        "options": [
          "<style>",
          "<div>",
          "<span/>"
        ],
        "answer": "<style>",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "En `<style>` escribe `.tarjeta { border: 2px solid #34d399; padding: 16px; }` y cambia `<div>` por `<div class",
          "La pieza que completa la línea es: <style>"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"<style>\".",
        "xp": 15
      },
      {
        "id": "html-u1-l7-e3",
        "type": "predict_output",
        "language": "html",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "<style>\n  body { background: #0d111c; color: #f8fafc; font-family: sans-serif; padding: 20px; }\n  .tarjeta {\n    border: 2px solid #34d399;\n    padding: 16px;\n    border-radius: 10px;\n  }\n</style>\n\n<div class=\"tarjeta\">\n  <h2>Tarjeta destacada</h2>\n  <p>Aplíca",
        "options": [
          "Crea una regla `.tarjeta` en `<style>` con un `border` (por ejemplo `border: 2px solid #34d399;`).",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Crea una regla `.tarjeta` en `<style>` con un `border` (por ejemplo `border: 2px solid #34d399;`).",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Crea una regla `.tarjeta` en `<style>` con un `border` (por ejemplo `border: 2px"
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "html-u1-l7-e4",
        "type": "reorder",
        "language": "html",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "body { background: #0d111c; color: #f8fafc; font-family: sans-serif; padding: 20px; }",
          "<style>"
        ],
        "correctOrder": [
          "<style>",
          "body { background: #0d111c; color: #f8fafc; font-family: sans-serif; padding: 20px; }"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: <style>",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"<style>\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "html-u1-l8",
    "courseId": "html-css",
    "unitId": "html-u1",
    "order": 8,
    "title": "Alinear elementos en fila (Flexbox)",
    "subtitle": "Por defecto, las cajas en HTML se apilan una debajo de otra. Para poner una barra de menú en una sola fila ordenada usamos Flexbox.",
    "conceptAnalogy": "Al poner `display: flex;` en `.barra`, todos sus hijos se acomodan en fila. Con `justify-content: space-between;` se reparten de lado a lado y con `align-items: center;` se centran verticalmente.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": false,
    "exercises": [
      {
        "id": "html-u1-l8-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Alinear elementos en fila (Flexbox)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`display: flex;` acomoda los elementos uno al lado del otro.",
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
          "La respuesta correcta es: `display: flex;` acomoda los elementos uno al lado del otro."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `display: flex;` acomoda los elementos uno al lado del otro.",
        "xp": 10
      },
      {
        "id": "html-u1-l8-e2",
        "type": "tap_fill",
        "language": "html",
        "prompt": "Dentro de `.barra { ... }`, agrega `display: flex;`, `justify-content: space-between;` y `align-items: center;`.",
        "codeTemplate": "___",
        "options": [
          "<style>",
          "<div>",
          "<span/>"
        ],
        "answer": "<style>",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Copia las 3 propiedades del ejemplo dentro de `.barra { ... }`.",
          "La pieza que completa la línea es: <style>"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"<style>\".",
        "xp": 15
      },
      {
        "id": "html-u1-l8-e3",
        "type": "predict_output",
        "language": "html",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "<style>\n  body { background: #0d111c; color: #fff; font-family: sans-serif; padding: 20px; }\n  .barra {\n    background: #141a29;\n    border: 1px solid #38bdf8;\n    border-radius: 10px;\n    padding: 14px 18px;\n    display: flex;\n    justify-content: space-betwe",
        "options": [
          "Dentro de `.barra { ... }`, agrega `display: flex;`, `justify-content: space-between;` y `align-items: center;",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "Dentro de `.barra { ... }`, agrega `display: flex;`, `justify-content: space-between;` y `align-items: center;",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: Dentro de `.barra { ... }`, agrega `display: flex;`, `justify-content: space-bet"
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "html-u1-l8-e4",
        "type": "reorder",
        "language": "html",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "body { background: #0d111c; color: #fff; font-family: sans-serif; padding: 20px; }",
          "<style>"
        ],
        "correctOrder": [
          "<style>",
          "body { background: #0d111c; color: #fff; font-family: sans-serif; padding: 20px; }"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: <style>",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"<style>\".",
        "xp": 15
      }
    ]
  },
  {
    "id": "html-u1-l9",
    "courseId": "html-css",
    "unitId": "html-u1",
    "order": 9,
    "title": "Proyecto Final: Tablero en cuadrícula (CSS Grid)",
    "subtitle": "¡Proyecto final de HTML y CSS! Vamos a acomodar 6 tarjetas de mochila en 3 columnas ordenadas usando una cuadrícula (`grid`).",
    "conceptAnalogy": "`display: grid;` convierte una caja en una cuadrícula. `grid-template-columns: repeat(3, 1fr);` crea 3 columnas del mismo ancho y `gap: 12px;` agrega espacio entre cada tarjeta.",
    "estimatedMinutes": 4,
    "xpReward": 25,
    "isMiniProject": true,
    "exercises": [
      {
        "id": "html-u1-l9-e1",
        "type": "multiple_choice",
        "prompt": "Idea clave de \"Proyecto Final: Tablero en cuadrícula (CSS Grid)\": ¿cuál de estas afirmaciones es correcta?",
        "options": [
          {
            "id": "a",
            "label": "`repeat(3, 1fr)` significa: \"haz 3 columnas del mismo tamaño\".",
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
          "La respuesta correcta es: `repeat(3, 1fr)` significa: \"haz 3 columnas del mismo tamaño\"."
        ],
        "feedbackCorrect": "¡Muy bien! Ya tienes clara la idea principal antes de practicar.",
        "feedbackWrong": "Vuelve a leer la idea clave: `repeat(3, 1fr)` significa: \"haz 3 columnas del mismo tamaño\".",
        "xp": 10
      },
      {
        "id": "html-u1-l9-e2",
        "type": "tap_fill",
        "language": "html",
        "prompt": "En `.inventario`, agrega `display: grid;`, `grid-template-columns: repeat(3, 1fr);` y `gap: 12px;`.",
        "codeTemplate": "___",
        "options": [
          "<style>",
          "<div>",
          "<span/>"
        ],
        "answer": "<style>",
        "hints": [
          "Fíjate en la última pieza que falta en la línea.",
          "Copia las tres líneas del ejemplo dentro de `.inventario { ... }`.",
          "La pieza que completa la línea es: <style>"
        ],
        "feedbackCorrect": "¡Excelente! Completaste la estructura con precisión.",
        "feedbackWrong": "Revisa la sintaxis: la pieza que encaja en el hueco es \"<style>\".",
        "xp": 15
      },
      {
        "id": "html-u1-l9-e3",
        "type": "predict_output",
        "language": "html",
        "prompt": "Observa este ejemplo resuelto. ¿Qué logra este bloque de código?",
        "code": "<style>\n  body { background: #0d111c; color: #e2e8f0; font-family: sans-serif; padding: 18px; }\n  .inventario {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 12px;\n  }\n  .slot { background: #141a29; border: 1px solid #a78bfa; border-ra",
        "options": [
          "En `.inventario`, agrega `display: grid;`, `grid-template-columns: repeat(3, 1fr);` y `gap: 12px;`.",
          "Borra todos los datos guardados en la computadora",
          "No produce ningún resultado ni cambio"
        ],
        "correctOutput": "En `.inventario`, agrega `display: grid;`, `grid-template-columns: repeat(3, 1fr);` y `gap: 12px;`.",
        "hints": [
          "Lee el código línea por línea con calma.",
          "Piensa en el objetivo principal de esta lección.",
          "Este código cumple: En `.inventario`, agrega `display: grid;`, `grid-template-columns: repeat(3, 1fr"
        ],
        "feedbackCorrect": "¡Exacto! Leer código y entender qué hace es la mitad de programar.",
        "feedbackWrong": "Vuelve a leer el ejemplo: está diseñado justo para cumplir el objetivo de esta lección.",
        "xp": 15
      },
      {
        "id": "html-u1-l9-e4",
        "type": "reorder",
        "language": "html",
        "prompt": "Ordena los pasos para aplicar lo aprendido en esta lección:",
        "items": [
          "body { background: #0d111c; color: #e2e8f0; font-family: sans-serif; padding: 18px; }",
          "<style>"
        ],
        "correctOrder": [
          "<style>",
          "body { background: #0d111c; color: #e2e8f0; font-family: sans-serif; padding: 18px; }"
        ],
        "hints": [
          "Piensa qué debe ejecutarse o escribirse primero.",
          "Empieza con: <style>",
          "Coloca primero la declaración inicial y luego el paso siguiente."
        ],
        "feedbackCorrect": "¡Listo! Completaste la práctica guiada de esta lección.",
        "feedbackWrong": "Revisa el orden: primero va \"<style>\".",
        "xp": 15
      }
    ]
  }
];
