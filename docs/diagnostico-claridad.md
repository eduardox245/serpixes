# Diagnóstico de Claridad Pedagógica — Serpixes

**Persona de referencia**: adulto de 55 años que nunca ha programado y solo usa WhatsApp y Excel básico. Si no entiende una frase en la primera lectura, la lección necesita reescritura.

---

## 1. Resumen de métricas automáticas por curso (59 lecciones jugables)

| Curso | Lecciones | Nota media (1–5) | Promedio palabras/frase (meta ≤ 14) | Frases > 20 palabras (meta 0) | Términos técnicos sin glosario |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Fundamentos** | 12 | **4.17** | 13.0 | 28 | 4 |
| **Python** | 12 | **3.83** | 13.6 | 29 | 17 |
| **Terminal y Git** | 12 | **4.67** | 11.4 | 16 | 13 |
| **HTML y CSS** | 9 | **3.00** | 10.4 | 2 | 21 |
| **JavaScript** | 8 | **2.88** | 11.3 | 7 | 21 |
| **SQL** | 6 | **3.33** | 11.3 | 3 | 12 |

---

## 2. Analogías débiles o riesgosas detectadas

1. **"Bloque de Lego" en HTML (`html-u1-l1`)**: explica forma pero no *para qué* sirve cada parte de una página; la analogía de **estructura de una casa** (cimientos, paredes, título = cartel, párrafo = texto) es mucho más clara.
2. **"Cajas fijas y cambiantes" sin límite en JS y Fundamentos (`js-u1-l1`, `fund-u1-l3`)**: ninguna lección aclara explícitamente **dónde deja de parecerse** (una caja física guarda varias cosas; una variable guarda UNA sola y reemplaza la anterior).
3. **Mezcla de metáforas dentro de la misma unidad**: en Fundamentos U1 y Python U2 se salta entre bodega, recibos, sobres y recetas sin mantener un solo hilo conductor por unidad ni retomar la analogía en las pistas.
4. **Ausencia de "Esto sirve para..." antes del código**: en HTML/CSS, JavaScript y SQL (migrados en Beta) se entra casi directo a sintaxis (`<form>`, `=>`, `.filter`, `SELECT *`) sin el problema cotidiano previo ni ejemplo comentado línea por línea.
5. **Frases largas (> 20 palabras) en Fundamentos (28) y Python (29)**: cargan dos o tres ideas en una sola oración y fatigan al lector principiante.

---

## 3. Las 15 lecciones más confusas (prioridad de reescritura)

| # | Lección | Curso | Nota | Prom. pal/frase | >20 pal | Palabras sin explicar | Motivo principal |
| ---: | --- | --- | ---: | ---: | ---: | --- | --- |
| 1 | `js-u1-l2` — Plantillas de texto (Template strings) | JavaScript U1 | **1/5** | 13.4 | 2 | variable, string, f-string, template | Sin gancho ni "para qué"; Sin ejemplo comentado; 4 términos sin glosario; 2 frase(s) > 20 palabras |
| 2 | `html-u1-l4` — Formularios simples (<form> e <input>) | HTML y CSS U1 | **2/5** | 11 | 1 | html, etiqueta, formulario, input | Sin gancho ni "para qué"; Sin ejemplo comentado; 4 términos sin glosario; 1 frase(s) > 20 palabras |
| 3 | `js-u1-l7` — Funciones flecha (=>) | JavaScript U1 | **2/5** | 11.1 | 1 | función, return, const, flecha | Sin gancho ni "para qué"; Sin ejemplo comentado; 4 términos sin glosario; 1 frase(s) > 20 palabras; Muletilla: simplemente |
| 4 | `sql-u1-l6` — Proyecto Final: Reporte filtrado y ordenado | SQL U1 | **2/5** | 11.8 | 1 | sql, select, where, order by | Sin gancho ni "para qué"; Sin ejemplo comentado; 4 términos sin glosario; 1 frase(s) > 20 palabras |
| 5 | `html-u1-l9` — Proyecto Final: Tablero en cuadrícula (CSS Grid) | HTML y CSS U1 | **2/5** | 10.3 | 0 | grid, css, html, template | Sin gancho ni "para qué"; Sin ejemplo comentado; 4 términos sin glosario |
| 6 | `py-u2-l2` — Recorrer una lista con for | Python U2 | **3/5** | 14 | 2 | string, consola, sangría, lista, f-string | 5 términos sin glosario; 2 frase(s) > 20 palabras |
| 7 | `py-u2-l4` — Crear tus propias funciones con def | Python U2 | **3/5** | 15 | 3 | sintaxis, consola, sangría | 3 términos sin glosario; 3 frase(s) > 20 palabras |
| 8 | `html-u1-l5` — Dar color y fondo (Primeros estilos CSS) | HTML y CSS U1 | **3/5** | 11.9 | 1 | css, html, etiqueta | Sin gancho ni "para qué"; Sin ejemplo comentado; 3 términos sin glosario; 1 frase(s) > 20 palabras |
| 9 | `js-u1-l1` — Cajas fijas y cambiantes (const y let) | JavaScript U1 | **3/5** | 11.3 | 1 | variable, const, let | Sin gancho ni "para qué"; Sin ejemplo comentado; 3 términos sin glosario; 1 frase(s) > 20 palabras |
| 10 | `js-u1-l6` — Recorrer listas con for...of | JavaScript U1 | **3/5** | 12.7 | 1 | bucle, lista, const | Sin gancho ni "para qué"; Sin ejemplo comentado; 3 términos sin glosario; 1 frase(s) > 20 palabras |
| 11 | `js-u1-l8` — Proyecto Final: Filtrar listas (.filter) | JavaScript U1 | **3/5** | 11.1 | 1 | lista, flecha, filter | Sin gancho ni "para qué"; Sin ejemplo comentado; 3 términos sin glosario; 1 frase(s) > 20 palabras |
| 12 | `sql-u1-l5` — Contar filas automáticamente (COUNT) | SQL U1 | **3/5** | 12.3 | 1 | sql, select, count | Sin gancho ni "para qué"; Sin ejemplo comentado; 3 términos sin glosario; 1 frase(s) > 20 palabras |
| 13 | `html-u1-l7` — Clases en CSS (Estilos con nombre propio) | HTML y CSS U1 | **3/5** | 10.7 | 0 | css, html, etiqueta | Sin gancho ni "para qué"; Sin ejemplo comentado; 3 términos sin glosario |
| 14 | `js-u1-l4` — Listas y agregar elementos (.push) | JavaScript U1 | **3/5** | 10 | 0 | lista, const, push | Sin gancho ni "para qué"; Sin ejemplo comentado; 3 términos sin glosario |
| 15 | `html-u1-l1` — Tu primer título y párrafo (HTML puro) | HTML y CSS U1 | **3/5** | 9 | 0 | html, etiqueta | Sin gancho ni "para qué"; Sin ejemplo comentado; 2 términos sin glosario |

---

## 4. Tabla completa de las 59 lecciones

| ID | Curso / Unidad | Título | Nota | Prom. pal/frase | Frases > 20 | Términos sin glosario | Gancho / Ejemplo comentado |
| --- | --- | --- | ---: | ---: | ---: | --- | --- |
| `fund-u1-l1` | Fundamentos U1 | Pensar paso a paso (Algoritmos) | 4/5 | 14 | 2 | — | Sí / Sí |
| `fund-u1-l2` | Fundamentos U1 | Mostrar un mensaje en pantalla (print) | 5/5 | 10.1 | 0 | — | Sí / Sí |
| `fund-u1-l3` | Fundamentos U1 | Guardar datos con nombre (Variables) | 4/5 | 12.5 | 3 | etiqueta | Sí / Sí |
| `fund-u1-l4` | Fundamentos U1 | Texto y números: cada dato en su lugar | 4/5 | 14.1 | 3 | — | Sí / Sí |
| `fund-u1-l5` | Fundamentos U1 | Hacer cuentas reales (+, -, *) | 4/5 | 11.9 | 2 | etiqueta | Sí / Sí |
| `fund-u1-l6` | Fundamentos U1 | Repaso y mini proyecto: Caja de la bodega | 4/5 | 12.3 | 2 | — | Sí / Sí |
| `fund-u2-l1` | Fundamentos U2 | Preguntas de sí o no (Booleanos) | 5/5 | 13.2 | 1 | — | Sí / Sí |
| `fund-u2-l2` | Fundamentos U2 | Tomar decisiones (if y else) | 4/5 | 12.8 | 2 | — | Sí / Sí |
| `fund-u2-l3` | Fundamentos U2 | Elegir entre varias opciones (elif) | 4/5 | 13.4 | 3 | — | Sí / Sí |
| `fund-u2-l4` | Fundamentos U2 | Repetir tareas automáticamente (Bucle for) | 4/5 | 14.7 | 3 | sintaxis | Sí / Sí |
| `fund-u2-l5` | Fundamentos U2 | Guardar tus propias recetas (Funciones) | 4/5 | 13.1 | 3 | — | Sí / Sí |
| `fund-u2-l6` | Fundamentos U2 | Repaso y mini proyecto: Caja inteligente | 4/5 | 13.6 | 4 | variable | Sí / Sí |
| `py-u1-l1` | Python U1 | Tu primer mensaje con print() | 4/5 | 13.2 | 2 | — | Sí / Sí |
| `py-u1-l2` | Python U1 | Guardar datos en variables | 4/5 | 13.9 | 3 | etiqueta | Sí / Sí |
| `py-u1-l3` | Python U1 | Mensajes personalizados con f-strings | 4/5 | 12.5 | 2 | — | Sí / Sí |
| `py-u1-l4` | Python U1 | Decisiones en Python con if y else | 4/5 | 14 | 2 | — | Sí / Sí |
| `py-u1-l5` | Python U1 | Listas: guardar varios datos juntos | 4/5 | 13.2 | 2 | — | Sí / Sí |
| `py-u1-l6` | Python U1 | Repaso y mini proyecto: Recibo de bodega | 4/5 | 13.9 | 3 | — | Sí / Sí |
| `py-u2-l1` | Python U2 | Varios caminos con elif | 4/5 | 14.1 | 3 | sintaxis | Sí / Sí |
| `py-u2-l2` | Python U2 | Recorrer una lista con for | 3/5 | 14 | 2 | string, consola, sangría, lista, f-string | Sí / Sí |
| `py-u2-l3` | Python U2 | Repetir mientras se cumpla (while) | 4/5 | 13.7 | 2 | variable, lista | Sí / Sí |
| `py-u2-l4` | Python U2 | Crear tus propias funciones con def | 3/5 | 15 | 3 | sintaxis, consola, sangría | Sí / Sí |
| `py-u2-l5` | Python U2 | Parámetros y return en funciones | 4/5 | 12.4 | 2 | variable, return | Sí / Sí |
| `py-u2-l6` | Python U2 | Repaso y mini proyecto: Presupuesto de compras | 4/5 | 13.6 | 3 | variable, lista, return | Sí / Sí |
| `git-u1-l1` | Terminal y Git U1 | Tu brújula en la terminal: pwd | 5/5 | 11 | 1 | — | Sí / Sí |
| `git-u1-l2` | Terminal y Git U1 | Mirar adentro de la carpeta: ls | 5/5 | 11.2 | 1 | lista | Sí / Sí |
| `git-u1-l3` | Terminal y Git U1 | Caminar entre carpetas: cd y cd .. | 5/5 | 8.9 | 1 | — | Sí / Sí |
| `git-u1-l4` | Terminal y Git U1 | Crear carpetas y archivos: mkdir y touch | 5/5 | 10.2 | 1 | lista | Sí / Sí |
| `git-u1-l5` | Terminal y Git U1 | Copiar y mover archivos: cp y mv | 5/5 | 9.8 | 1 | etiqueta | Sí / Sí |
| `git-u1-l6` | Terminal y Git U1 | Mini proyecto: Cuentas de la casa | 4/5 | 12 | 2 | etiqueta | Sí / Sí |
| `git-u2-l1` | Terminal y Git U2 | Tu cuaderno de versiones: git init | 5/5 | 11.7 | 1 | comando | Sí / Sí |
| `git-u2-l2` | Terminal y Git U2 | Mirar el estado actual: git status | 5/5 | 11.2 | 0 | comando | Sí / Sí |
| `git-u2-l3` | Terminal y Git U2 | Guardar una foto: git add y git commit | 4/5 | 13.4 | 2 | objeto, etiqueta, comando | Sí / Sí |
| `git-u2-l4` | Terminal y Git U2 | Abrir el álbum de versiones: git log | 5/5 | 11.2 | 1 | comando | Sí / Sí |
| `git-u2-l5` | Terminal y Git U2 | Probar sin miedo: ramas en Git | 4/5 | 12.2 | 2 | comando | Sí / Sí |
| `git-u2-l6` | Terminal y Git U2 | Mini proyecto: Tu primer flujo con Git | 4/5 | 13.8 | 3 | terminal, comando | Sí / Sí |
| `html-u1-l1` | HTML y CSS U1 | Tu primer título y párrafo (HTML puro) | 3/5 | 9 | 0 | html, etiqueta | No / No |
| `html-u1-l2` | HTML y CSS U1 | Subtítulos y enlaces (<h2> y <a>) | 4/5 | 10.3 | 0 | — | No / No |
| `html-u1-l3` | HTML y CSS U1 | Listas y botones (HTML puro) | 3/5 | 10.4 | 0 | lista, html | No / No |
| `html-u1-l4` | HTML y CSS U1 | Formularios simples (<form> e <input>) | 2/5 | 11 | 1 | html, etiqueta, formulario, input | No / No |
| `html-u1-l5` | HTML y CSS U1 | Dar color y fondo (Primeros estilos CSS) | 3/5 | 11.9 | 1 | css, html, etiqueta | No / No |
| `html-u1-l6` | HTML y CSS U1 | Espaciado y bordes redondeados | 4/5 | 9.6 | 0 | css | No / No |
| `html-u1-l7` | HTML y CSS U1 | Clases en CSS (Estilos con nombre propio) | 3/5 | 10.7 | 0 | css, html, etiqueta | No / No |
| `html-u1-l8` | HTML y CSS U1 | Alinear elementos en fila (Flexbox) | 3/5 | 10.2 | 0 | flexbox, html | No / No |
| `html-u1-l9` | HTML y CSS U1 | Proyecto Final: Tablero en cuadrícula (CSS Grid) | 2/5 | 10.3 | 0 | grid, css, html, template | No / No |
| `js-u1-l1` | JavaScript U1 | Cajas fijas y cambiantes (const y let) | 3/5 | 11.3 | 1 | variable, const, let | No / No |
| `js-u1-l2` | JavaScript U1 | Plantillas de texto (Template strings) | 1/5 | 13.4 | 2 | variable, string, f-string, template | No / No |
| `js-u1-l3` | JavaScript U1 | Combinar condiciones (&& y ||) | 4/5 | 9.6 | 0 | — | No / No |
| `js-u1-l4` | JavaScript U1 | Listas y agregar elementos (.push) | 3/5 | 10 | 0 | lista, const, push | No / No |
| `js-u1-l5` | JavaScript U1 | Fichas de datos (Objetos { }) | 4/5 | 11.5 | 1 | objeto | No / No |
| `js-u1-l6` | JavaScript U1 | Recorrer listas con for...of | 3/5 | 12.7 | 1 | bucle, lista, const | No / No |
| `js-u1-l7` | JavaScript U1 | Funciones flecha (=>) | 2/5 | 11.1 | 1 | función, return, const, flecha | No / No |
| `js-u1-l8` | JavaScript U1 | Proyecto Final: Filtrar listas (.filter) | 3/5 | 11.1 | 1 | lista, flecha, filter | No / No |
| `sql-u1-l1` | SQL U1 | Ver toda una tabla (SELECT *) | 3/5 | 11.3 | 0 | sql, select | No / No |
| `sql-u1-l2` | SQL U1 | Elegir columnas específicas | 4/5 | 11.6 | 1 | select | No / No |
| `sql-u1-l3` | SQL U1 | Filtrar resultados (WHERE) | 4/5 | 10.5 | 0 | where | No / No |
| `sql-u1-l4` | SQL U1 | Ordenar de mayor a menor (ORDER BY) | 4/5 | 10.6 | 0 | order by | No / No |
| `sql-u1-l5` | SQL U1 | Contar filas automáticamente (COUNT) | 3/5 | 12.3 | 1 | sql, select, count | No / No |
| `sql-u1-l6` | SQL U1 | Proyecto Final: Reporte filtrado y ordenado | 2/5 | 11.8 | 1 | sql, select, where, order by | No / No |
