import { LevelNode } from '../../types/game';

export const WORLD3_LEVELS: LevelNode[] = [
  {
    id: 'w3-1',
    worldId: 3,
    order: 1,
    title: 'Tu primer título y párrafo (HTML puro)',
    kind: 'lesson',
    language: 'html',
    x: 12,
    y: 74,
    connectsTo: ['w3-2'],
    xpReward: 60,
    coinReward: 35,
    speaker: 'kael',
    story:
      '¡Bienvenido a HTML! Todas las páginas de internet empiezan con bloques de texto sencillos llamados **etiquetas**. Mira la pestaña "Vista previa" abajo para ver tu página al instante.',
    theory: {
      summary:
        'Una **etiqueta** en HTML es como un bloque de Lego escrito entre `< >`. Usamos `<h1>...</h1>` para el título principal y `<p>...</p>` para un párrafo de texto.',
      exampleTitle: 'Ejemplo: un título y un párrafo',
      exampleCode: `<h1>Hola, soy Alex</h1>\n<p>Esta es mi primera página web.</p>`,
      keyTakeaways: [
        'Cada etiqueta se abre (`<h1>`) y se cierra con una barra (`</h1>`).',
        'En estas primeras lecciones escribimos HTML puro, sin colores todavía.',
      ],
    },
    objectives: [
      'Escribe un título principal usando `<h1>...</h1>`.',
      'Debajo, escribe un párrafo usando `<p>...</p>`.',
    ],
    hints: [
      'Puedes escribir:\n<h1>Mi primera web</h1>\n<p>Estoy aprendiendo HTML desde cero.</p>',
    ],
    starterCode: `<!-- Escribe aquí tu título <h1> y tu párrafo <p> -->\n<h1></h1>\n<p></p>`,
    solutionCode: `<h1>Mi primera web</h1>\n<p>Estoy aprendiendo HTML desde cero.</p>`,
    tests: [
      {
        id: 't1',
        name: 'Tiene un título <h1> con texto adentro',
        assertion: String.raw`return /<h1[^>]*>\s*[^<\s][^<]*<\/h1>/i.test(code);`,
        failMessage: 'Escribe un texto dentro de las etiquetas <h1>...</h1>.',
      },
      {
        id: 't2',
        name: 'Tiene un párrafo <p> con texto adentro',
        assertion: String.raw`return /<p[^>]*>\s*[^<\s][^<]*<\/p>/i.test(code);`,
        failMessage: 'Escribe un texto dentro de las etiquetas <p>...</p>.',
      },
    ],
  },
  {
    id: 'w3-2',
    worldId: 3,
    order: 2,
    title: 'Subtítulos y enlaces (<h2> y <a>)',
    kind: 'lesson',
    language: 'html',
    x: 22,
    y: 52,
    connectsTo: ['w3-3'],
    xpReward: 65,
    coinReward: 35,
    speaker: 'kael',
    story:
      'Una página suele tener secciones con subtítulos (`<h2>`) y enlaces clicables (`<a>`) que llevan a otro sitio.',
    theory: {
      summary:
        '`<h2>...</h2>` crea un subtítulo más pequeño que `<h1>`. Para crear un enlace usamos `<a href="https://ejemplo.com">Texto del enlace</a>`, donde `href` indica la dirección destino.',
      exampleTitle: 'Ejemplo: subtítulo y enlace',
      exampleCode: `<h2>Mis recursos</h2>\n<a href="https://developer.mozilla.org">Ver guía web</a>`,
      keyTakeaways: [
        '`href="..."` va dentro de la etiqueta de apertura `<a>`.',
        'El texto visible para el usuario va entre `<a>` y `</a>`.',
      ],
    },
    objectives: [
      'Agrega un subtítulo `<h2>...</h2>` con texto adentro.',
      'Agrega un enlace `<a href="...">...</a>` con un texto visible.',
    ],
    hints: [
      'Escribe:\n<h2>Enlaces útiles</h2>\n<a href="https://example.com">Visitar sitio</a>',
    ],
    starterCode: `<h1>Mi perfil</h1>\n<!-- Agrega un subtítulo <h2> y un enlace <a href="..."> aquí -->`,
    solutionCode: `<h1>Mi perfil</h1>\n<h2>Enlaces útiles</h2>\n<a href="https://example.com">Visitar sitio</a>`,
    tests: [
      {
        id: 't1',
        name: 'Incluye un subtítulo <h2> con texto',
        assertion: String.raw`return /<h2[^>]*>\s*[^<\s][\s\S]*?<\/h2>/i.test(code);`,
        failMessage: 'Agrega un subtítulo `<h2>...</h2>` con texto adentro.',
      },
      {
        id: 't2',
        name: 'Incluye un enlace <a href="..."> con texto',
        assertion: String.raw`return /<a[^>]*href=["'][^"']+["'][^>]*>\s*[^<\s][\s\S]*?<\/a>/i.test(code);`,
        failMessage: 'Agrega un enlace `<a href="https://example.com">Visitar</a>`.',
      },
    ],
  },
  {
    id: 'w3-3',
    worldId: 3,
    order: 3,
    title: 'Listas y botones (HTML puro)',
    kind: 'lesson',
    language: 'html',
    x: 32,
    y: 34,
    connectsTo: ['w3-4'],
    xpReward: 75,
    coinReward: 40,
    speaker: 'kael',
    story:
      'Las páginas web usan **listas** (como una lista del súper con viñetas) y **botones** para que la gente haga clic.',
    theory: {
      summary:
        'Para crear una lista con viñetas usamos `<ul>...</ul>` y dentro ponemos cada punto con `<li>...</li>`. Para un botón usamos `<button>...</button>`.',
      exampleTitle: 'Ejemplo: lista de 2 elementos y botón',
      exampleCode: `<ul>\n  <li>Aprender HTML</li>\n  <li>Practicar CSS</li>\n</ul>\n<button>Empezar</button>`,
      keyTakeaways: [
        '`<ul>` envuelve toda la lista y cada elemento va en `<li>...</li>`.',
        '`<button>Texto</button>` dibuja un botón real.',
      ],
    },
    objectives: [
      'Agrega al menos 2 elementos `<li>...</li>` dentro de `<ul>`.',
      'Debajo de la lista, agrega un botón `<button>...</button>`.',
    ],
    hints: [
      'Dentro de `<ul>` escribe dos `<li>` (ej. `<li>HTML</li>` y `<li>CSS</li>`) y debajo añade `<button>Empezar</button>`.',
    ],
    starterCode: `<h1>Mis metas</h1>\n<ul>\n  <!-- Agrega aquí al menos dos elementos <li> -->\n</ul>\n<!-- Agrega aquí un <button> -->`,
    solutionCode: `<h1>Mis metas</h1>\n<ul>\n  <li>Aprender HTML</li>\n  <li>Crear mi primera página</li>\n</ul>\n<button>Empezar</button>`,
    tests: [
      {
        id: 't1',
        name: 'Lista <ul> con al menos 2 elementos <li>',
        assertion: String.raw`const m = code.match(/<li[^>]*>\s*[^<\s][\s\S]*?<\/li>/gi); return /<ul[\s\S]*?<\/ul>/i.test(code) && Array.isArray(m) && m.length >= 2;`,
        failMessage: 'Agrega al menos dos `<li>...</li>` con texto dentro de `<ul>...</ul>`.',
      },
      {
        id: 't2',
        name: 'Incluye un botón <button>',
        assertion: String.raw`return /<button[^>]*>\s*[^<\s][\s\S]*?<\/button>/i.test(code);`,
        failMessage: 'Agrega un botón `<button>Empezar</button>` debajo de la lista.',
      },
    ],
  },
  {
    id: 'w3-4',
    worldId: 3,
    order: 4,
    title: 'Formularios simples (<form> e <input>)',
    kind: 'lesson',
    language: 'html',
    x: 42,
    y: 62,
    connectsTo: ['w3-5'],
    xpReward: 80,
    coinReward: 45,
    speaker: 'kael',
    story:
      'Para pedirle información a un visitante (como su nombre o correo), HTML nos da cajas de texto llamadas `<input>` dentro de un `<form>`.',
    theory: {
      summary:
        '`<form>` agrupa un formulario. Adentro colocamos `<label>` (la etiqueta de texto), `<input type="text">` (la caja para escribir) y `<button>` (el botón de enviar).',
      exampleTitle: 'Ejemplo: formulario sencillo en HTML puro',
      exampleCode: `<form>\n  <label>Tu nombre</label>\n  <input type="text" placeholder="Escribe aquí" />\n  <button>Enviar</button>\n</form>`,
      keyTakeaways: [
        '`<input />` no necesita etiqueta de cierre.',
        '`placeholder="..."` muestra un texto gris de ayuda dentro de la caja.',
      ],
    },
    objectives: [
      'Dentro de `<form>`, agrega un `<input type="text" />`.',
      'Agrega también un `<button>Enviar</button>` dentro del mismo `<form>`.',
    ],
    hints: [
      'Debajo de `<label>Tu nombre</label>` añade `<input type="text" />` y `<button>Enviar</button>`.',
    ],
    starterCode: `<form>\n  <label>Tu nombre</label>\n  <!-- Agrega aquí un <input type="text" /> y un <button> -->\n</form>`,
    solutionCode: `<form>\n  <label>Tu nombre</label>\n  <input type="text" placeholder="Tu nombre" />\n  <button>Enviar</button>\n</form>`,
    tests: [
      {
        id: 't1',
        name: 'El <form> contiene un <input>',
        assertion: String.raw`return /<form[\s\S]*?<input[^>]*>[\s\S]*?<\/form>/i.test(code);`,
        failMessage: 'Agrega un `<input type="text" />` dentro de `<form>...</form>`.',
      },
      {
        id: 't2',
        name: 'El <form> contiene un <button>',
        assertion: String.raw`return /<form[\s\S]*?<button[\s\S]*?<\/button>[\s\S]*?<\/form>/i.test(code);`,
        failMessage: 'Agrega un `<button>Enviar</button>` dentro de `<form>...</form>`.',
      },
    ],
  },
  {
    id: 'w3-5',
    worldId: 3,
    order: 5,
    title: 'Dar color y fondo (Primeros estilos CSS)',
    kind: 'lesson',
    language: 'html',
    x: 52,
    y: 36,
    connectsTo: ['w3-6'],
    xpReward: 90,
    coinReward: 50,
    speaker: 'kael',
    story:
      'Ya sabes armar toda la estructura en HTML puro. Ahora llega **CSS**: las reglas de color y diseño que van dentro de `<style>...</style>`.',
    theory: {
      summary:
        'En CSS escribes el nombre de la etiqueta que quieres pintar (`body` o `h1`) y entre llaves `{ }` pones qué cambiar: `background` cambia el fondo y `color` cambia el color de las letras.',
      exampleTitle: 'Ejemplo: pintar fondo y título',
      exampleCode: `<style>\n  body {\n    background: #0f172a;\n    color: white;\n  }\n  h1 {\n    color: #38bdf8;\n  }\n</style>`,
      keyTakeaways: [
        'Cada regla CSS termina con punto y coma `;`.',
        'Puedes usar nombres de colores en inglés (`white`, `skyblue`) o códigos como `#38bdf8`.',
      ],
    },
    objectives: [
      'Dentro de `body { ... }`, agrega un color de fondo con `background: #0f172a;`.',
      'Dentro de `h1 { ... }`, agrega un color de texto con `color: #38bdf8;`.',
    ],
    hints: [
      'Agrega `background: #0f172a;` dentro de `body` y `color: #38bdf8;` dentro de `h1`.',
    ],
    starterCode: `<style>\n  body {\n    /* Agrega aquí background */\n    font-family: sans-serif;\n    padding: 20px;\n  }\n  h1 {\n    /* Agrega aquí color */\n  }\n</style>\n\n<h1>Mi página con estilo</h1>\n<p>Ahora tiene colores propios gracias a CSS.</p>`,
    solutionCode: `<style>\n  body {\n    background: #0f172a;\n    color: white;\n    font-family: sans-serif;\n    padding: 20px;\n  }\n  h1 {\n    color: #38bdf8;\n  }\n</style>\n\n<h1>Mi página con estilo</h1>\n<p>Ahora tiene colores propios gracias a CSS.</p>`,
    tests: [
      {
        id: 't1',
        name: 'Aplica background a body',
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /body\s*\{[^}]*background(-color)?\s*:\s*[^;\s][^;]*;/i.test(clean);`,
        failMessage: 'Agrega `background: #0f172a;` dentro de `body { ... }`.',
      },
      {
        id: 't2',
        name: 'Aplica color a h1',
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /h1\s*\{[^}]*color\s*:\s*[^;\s][^;]*;/i.test(clean);`,
        failMessage: 'Agrega `color: #38bdf8;` dentro de `h1 { ... }`.',
      },
    ],
  },
  {
    id: 'w3-6',
    worldId: 3,
    order: 6,
    title: 'Espaciado y bordes redondeados',
    kind: 'lesson',
    language: 'html',
    x: 62,
    y: 66,
    connectsTo: ['w3-7'],
    xpReward: 95,
    coinReward: 55,
    speaker: 'kael',
    story:
      'Para que una caja no se vea apretada ni cuadrada, en CSS usamos espacio interior (`padding`) y esquinas redondeadas (`border-radius`).',
    theory: {
      summary:
        '`padding: 20px;` crea un colchón de aire adentro de la caja para que el texto respire. `border-radius: 12px;` redondea las esquinas.',
      exampleTitle: 'Ejemplo: dar aire y esquinas suaves',
      exampleCode: `div {\n  padding: 20px;\n  border-radius: 12px;\n}`,
      keyTakeaways: [
        'Las medidas en pantalla suelen escribirse en píxeles (`px`).',
        'A mayor `border-radius`, más redondas son las esquinas.',
      ],
    },
    objectives: [
      'Dentro de `div { ... }`, agrega `padding: 20px;` y `border-radius: 12px;`.',
    ],
    hints: [
      'Añade `padding: 20px;` y `border-radius: 12px;` dentro del bloque `div { ... }`.',
    ],
    starterCode: `<style>\n  body { background: #0d111c; color: #f8fafc; font-family: sans-serif; padding: 20px; }\n  div {\n    background: #141a29;\n    border: 1px solid #38bdf8;\n    /* Agrega padding y border-radius aquí */\n  }\n</style>\n\n<div>\n  <h2>Caja con estilo</h2>\n  <p>Con padding el texto respira mucho mejor.</p>\n</div>`,
    solutionCode: `<style>\n  body { background: #0d111c; color: #f8fafc; font-family: sans-serif; padding: 20px; }\n  div {\n    background: #141a29;\n    border: 1px solid #38bdf8;\n    padding: 20px;\n    border-radius: 12px;\n  }\n</style>\n\n<div>\n  <h2>Caja con estilo</h2>\n  <p>Con padding el texto respira mucho mejor.</p>\n</div>`,
    tests: [
      {
        id: 't1',
        name: 'Aplica padding en div',
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /div\s*\{[^}]*padding\s*:\s*[^;\s][^;]*;/i.test(clean);`,
        failMessage: 'Agrega `padding: 20px;` dentro de `div { ... }`.',
      },
      {
        id: 't2',
        name: 'Aplica border-radius en div',
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /div\s*\{[^}]*border-radius\s*:\s*[^;\s][^;]*;/i.test(clean);`,
        failMessage: 'Agrega `border-radius: 12px;` dentro de `div { ... }`.',
      },
    ],
  },
  {
    id: 'w3-7',
    worldId: 3,
    order: 7,
    title: 'Clases en CSS (Estilos con nombre propio)',
    kind: 'lesson',
    language: 'html',
    x: 72,
    y: 40,
    connectsTo: ['w3-8'],
    xpReward: 100,
    coinReward: 60,
    speaker: 'nova',
    story:
      'Si tienes varios párrafos o cajas pero solo quieres pintar uno en especial, le pones un apodo llamado **clase** (`class="destacado"`).',
    theory: {
      summary:
        'En HTML escribes `class="tarjeta"` en la etiqueta. Luego, en CSS pones un punto adelante (`.tarjeta { ... }`) para darle estilo únicamente a ese elemento.',
      exampleTitle: 'Ejemplo: selector de clase con punto',
      exampleCode: `<style>\n  .aviso {\n    color: #fbbf24;\n    font-weight: bold;\n  }\n</style>\n<p class="aviso">¡Mensaje importante!</p>`,
      keyTakeaways: [
        'En HTML NO se pone el punto (`class="tarjeta"`).',
        'En CSS SÍ se pone el punto al inicio (`.tarjeta`).',
      ],
    },
    objectives: [
      'Crea una regla `.tarjeta` en `<style>` con un `border` (por ejemplo `border: 2px solid #34d399;`).',
      'Aplica `class="tarjeta"` al `<div>` de abajo.',
    ],
    hints: [
      'En `<style>` escribe `.tarjeta { border: 2px solid #34d399; padding: 16px; }` y cambia `<div>` por `<div class="tarjeta">`.',
    ],
    starterCode: `<style>\n  body { background: #0d111c; color: #f8fafc; font-family: sans-serif; padding: 20px; }\n  /* Crea aquí tu regla .tarjeta con border */\n</style>\n\n<div>\n  <h2>Tarjeta destacada</h2>\n  <p>Aplícale class="tarjeta" a este div.</p>\n</div>`,
    solutionCode: `<style>\n  body { background: #0d111c; color: #f8fafc; font-family: sans-serif; padding: 20px; }\n  .tarjeta {\n    border: 2px solid #34d399;\n    padding: 16px;\n    border-radius: 10px;\n  }\n</style>\n\n<div class="tarjeta">\n  <h2>Tarjeta destacada</h2>\n  <p>Aplícale class="tarjeta" a este div.</p>\n</div>`,
    tests: [
      {
        id: 't1',
        name: 'Define la clase .tarjeta con border en CSS',
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /\.tarjeta\s*\{[^}]*border\s*:\s*[^;\s][^;]*;/i.test(clean);`,
        failMessage: 'Define `.tarjeta { border: 2px solid #34d399; }` dentro de `<style>`.',
      },
      {
        id: 't2',
        name: 'Aplica class="tarjeta" en el HTML',
        assertion: String.raw`return /class=["'][^"']*tarjeta[^"']*["']/i.test(code);`,
        failMessage: 'Agrega `class="tarjeta"` a la etiqueta `<div class="tarjeta">`.',
      },
    ],
  },
  {
    id: 'w3-8',
    worldId: 3,
    order: 8,
    title: 'Alinear elementos en fila (Flexbox)',
    kind: 'lesson',
    language: 'html',
    x: 82,
    y: 66,
    connectsTo: ['w3-9'],
    xpReward: 110,
    coinReward: 65,
    speaker: 'nova',
    story:
      'Por defecto, las cajas en HTML se apilan una debajo de otra. Para poner una barra de menú en una sola fila ordenada usamos **Flexbox**.',
    theory: {
      summary:
        'Al poner `display: flex;` en `.barra`, todos sus hijos se acomodan en fila. Con `justify-content: space-between;` se reparten de lado a lado y con `align-items: center;` se centran verticalmente.',
      exampleTitle: 'Ejemplo: barra en fila ordenada',
      exampleCode: `.barra {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}`,
      keyTakeaways: [
        '`display: flex;` acomoda los elementos uno al lado del otro.',
        '`justify-content: space-between;` reparte el espacio horizontal.',
      ],
    },
    objectives: [
      'Dentro de `.barra { ... }`, agrega `display: flex;`, `justify-content: space-between;` y `align-items: center;`.',
    ],
    hints: [
      'Copia las 3 propiedades del ejemplo dentro de `.barra { ... }`.',
    ],
    starterCode: `<style>\n  body { background: #0d111c; color: #fff; font-family: sans-serif; padding: 20px; }\n  .barra {\n    background: #141a29;\n    border: 1px solid #38bdf8;\n    border-radius: 10px;\n    padding: 14px 18px;\n    /* Agrega tus 3 propiedades Flexbox aquí */\n  }\n  .item { background: #1e293b; padding: 6px 12px; border-radius: 8px; color: #7dd3fc; }\n</style>\n\n<div class="barra">\n  <span class="item">Inicio</span>\n  <span class="item">Cursos</span>\n  <span class="item">Perfil</span>\n</div>`,
    solutionCode: `<style>\n  body { background: #0d111c; color: #fff; font-family: sans-serif; padding: 20px; }\n  .barra {\n    background: #141a29;\n    border: 1px solid #38bdf8;\n    border-radius: 10px;\n    padding: 14px 18px;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n  }\n  .item { background: #1e293b; padding: 6px 12px; border-radius: 8px; color: #7dd3fc; }\n</style>\n\n<div class="barra">\n  <span class="item">Inicio</span>\n  <span class="item">Cursos</span>\n  <span class="item">Perfil</span>\n</div>`,
    tests: [
      {
        id: 't1',
        name: 'Activa display: flex en .barra',
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /\.barra\s*\{[^}]*display\s*:\s*flex/i.test(clean);`,
        failMessage: 'Agrega `display: flex;` dentro de `.barra { ... }`.',
      },
      {
        id: 't2',
        name: 'Reparte el espacio con justify-content: space-between',
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /\.barra\s*\{[^}]*justify-content\s*:\s*space-between/i.test(clean);`,
        failMessage: 'Agrega `justify-content: space-between;` dentro de `.barra { ... }`.',
      },
      {
        id: 't3',
        name: 'Centra verticalmente con align-items: center',
        hidden: true,
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /\.barra\s*\{[^}]*align-items\s*:\s*center/i.test(clean);`,
        failMessage: 'Agrega `align-items: center;` dentro de `.barra { ... }`.',
      },
    ],
  },
  {
    id: 'w3-9',
    worldId: 3,
    order: 9,
    title: 'Proyecto Final: Tablero en cuadrícula (CSS Grid)',
    kind: 'boss',
    language: 'html',
    x: 90,
    y: 44,
    xpReward: 210,
    coinReward: 150,
    gemReward: 6,
    badgeId: 'badge_world_3',
    speaker: 'kael',
    story:
      '¡Proyecto final de HTML y CSS! Vamos a acomodar 6 tarjetas de mochila en 3 columnas ordenadas usando una **cuadrícula** (`grid`).',
    theory: {
      summary:
        '`display: grid;` convierte una caja en una cuadrícula. `grid-template-columns: repeat(3, 1fr);` crea 3 columnas del mismo ancho y `gap: 12px;` agrega espacio entre cada tarjeta.',
      exampleTitle: 'Ejemplo: cuadrícula de 3 columnas',
      exampleCode: `.tablero {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}`,
      keyTakeaways: [
        '`repeat(3, 1fr)` significa: "haz 3 columnas del mismo tamaño".',
        '`gap` controla la separación entre tarjetas.',
      ],
    },
    objectives: [
      'En `.inventario`, agrega `display: grid;`, `grid-template-columns: repeat(3, 1fr);` y `gap: 12px;`.',
    ],
    hints: [
      'Copia las tres líneas del ejemplo dentro de `.inventario { ... }`.',
    ],
    starterCode: `<style>\n  body { background: #0d111c; color: #e2e8f0; font-family: sans-serif; padding: 18px; }\n  .inventario {\n    /* Agrega aquí tus 3 propiedades de Grid */\n  }\n  .slot { background: #141a29; border: 1px solid #a78bfa; border-radius: 10px; padding: 16px; text-align: center; }\n</style>\n\n<div class="inventario">\n  <div class="slot">⚡ Rayo</div>\n  <div class="slot">🛡️ Escudo</div>\n  <div class="slot">💎 Gema</div>\n  <div class="slot">🔑 Llave</div>\n  <div class="slot">🧪 Poción</div>\n  <div class="slot">👑 Corona</div>\n</div>`,
    solutionCode: `<style>\n  body { background: #0d111c; color: #e2e8f0; font-family: sans-serif; padding: 18px; }\n  .inventario {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 12px;\n  }\n  .slot { background: #141a29; border: 1px solid #a78bfa; border-radius: 10px; padding: 16px; text-align: center; }\n</style>\n\n<div class="inventario">\n  <div class="slot">⚡ Rayo</div>\n  <div class="slot">🛡️ Escudo</div>\n  <div class="slot">💎 Gema</div>\n  <div class="slot">🔑 Llave</div>\n  <div class="slot">🧪 Poción</div>\n  <div class="slot">👑 Corona</div>\n</div>`,
    tests: [
      {
        id: 't1',
        name: 'Activa display: grid en .inventario',
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /\.inventario\s*\{[^}]*display\s*:\s*grid/i.test(clean);`,
        failMessage: 'Agrega `display: grid;` dentro de `.inventario { ... }`.',
      },
      {
        id: 't2',
        name: 'Define 3 columnas con grid-template-columns',
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /grid-template-columns\s*:\s*(repeat\(\s*3\s*,|1fr\s+1fr\s+1fr)/i.test(clean);`,
        failMessage: 'Agrega `grid-template-columns: repeat(3, 1fr);` dentro de `.inventario`.',
      },
      {
        id: 't3',
        name: 'Agrega separación con gap',
        hidden: true,
        assertion: String.raw`const clean = code.replace(/\/\*[\s\S]*?\*\//g, ''); return /\.inventario\s*\{[^}]*gap\s*:/i.test(clean);`,
        failMessage: 'Agrega `gap: 12px;` dentro de `.inventario`.',
      },
    ],
  },
];
