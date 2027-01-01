# Serpixes · Auditoría "¿se nota que es IA?" + Plan de mejora con prompts

> Auditoría hecha sobre el código real de `serpixes_mobile/` (26 194 líneas en `src/`, 24 cursos, 249 lecciones, 1 992 ejercicios).
> Los números salen de mediciones, no de opiniones. Puedes repetirlas cuando quieras:
> `node scripts/audit-content.mjs`

**Nota de honestidad:** buena parte de este proyecto se construyó con un asistente de IA, y quien escribe esto es ese mismo asistente. No soy un juez neutral, así que me apoyo solo en cifras. El objetivo de este documento no es "esconder" nada, sino que el resultado tenga **criterio, voz e identidad propias**. Cuando algo tiene criterio propio, deja de importar con qué herramientas se hizo. Tampoco conviene afirmar cosas falsas en la ficha de tienda (por ejemplo "100 % hecho a mano"); si te preguntan, "usé asistentes de IA como herramienta y yo decidí el producto" es cierto y no te resta.

---

## 1. Veredicto

**Sí: a simple vista, y sobre todo con una revisión de 10 minutos, puede parecer hecho con IA.** No por la idea, que es buena, sino por la **uniformidad**. Lo humano tiene irregularidades; lo generado en masa tiene simetría.

| Capa | Riesgo | Por qué (evidencia) |
|---|---|---|
| **Contenido de cursos** | 🔴 Alto | Las 249 lecciones tienen **exactamente 8 ejercicios** (249 × 8 = 1 992). El 89 % de los "para qué sirve" empieza con *"Esto sirve para…"*. |
| **Textos / microcopy** | 🔴 Alto | Frases de plantilla: *"¡Excelente ritmo!"*, *"sin límites"*, *"Desbloquea…"*, *"¡Dominaste…!"*. Exclamaciones en casi cada aviso. |
| **Mensajes de feedback** | 🔴 Alto | Hay 4 mensajes de acierto repetidos **48 veces cada uno**. Un mensaje de error ("Primero prepara los datos y al final imprime el resultado.") se repite 48 veces aunque el ejercicio no tenga nada que ver. |
| **Historial de Git** | 🟠 Medio-alto | Los últimos 14 commits son todos `ci(ios): …` larguísimos y con formato idéntico; 96 commits seguidos en una sola rama. |
| **Diseño visual** | 🟠 Medio | Mismo molde en todas las pantallas (hero + lista + cuadrícula), bordes 3D inferiores en 41 sitios, iconos por defecto de `lucide`, pastel/degradados genéricos. Se parece demasiado a Duolingo/Mimo. |
| **Código** | 🟠 Medio | 5 archivos de 1 000–1 270 líneas, **376 colores hex distintos** metidos a mano, **0 tests**, sin README, nombres `mimo*`, comentarios tipo folleto. |
| **Assets** | 🟢 Bajo | **Byte (la mascota) es tu activo más original.** Los 4 MP3 de logros también. Los efectos `sfx-*.wav` sí suenan a "pitidos sintéticos". |

### Lo que más delata (top 6, en orden)

1. **`8 ejercicios × 249 lecciones`**: ninguna lección tiene 5, 7 o 11. Ningún autor humano es tan regular.
2. **`"Esto sirve para…"` en 222 de 249 lecciones** y analogías con la fórmula *"X es un/una/como…"* en 131.
3. **Feedback genérico repetido** (48 veces el mismo texto, y el de error no explica el fallo concreto).
4. **Referencias a otras apps dentro del código**: ~40 menciones a *Mimo / Duolingo / Kahoot…* en 7 archivos y 30 usos de `styles.mimo…`. Además de delatar la inspiración, es un riesgo de imagen y de propiedad intelectual.
5. **Un solo escenario repetido**: *bodega / Don Pepe / pan francés* aparece **607 veces** en todo el contenido, incluso en lecciones de Go, Rust o Kotlin donde queda forzado.
6. **Tono de folleto** en comentarios y textos: *"Port fiel"*, *"100 % en hilo nativo"*, *"60 fps constantes"*, *"Suite de Código Oscura"*.

### Lo que ya juega a tu favor (no lo toques)
- Byte, su personalidad y sus animaciones.
- Los 4 MP3 de medallas.
- Funciones con criterio real: Terminal Git virtual, Rayos X de memoria, modo 100 % offline, 8 motores de ejecución.
- Muy pocos emojis en la UI (solo 5 líneas). Eso es buena señal.

---

## 2. Cómo usar este documento

1. Trabaja **por prioridad** (P0 → P3). Lo que más baja la sensación "IA" es el **contenido (P0)**, no los colores.
2. Cada prompt es independiente: cópialo tal cual en tu asistente favorito (o dáselo a un amigo/escritor). Incluye contexto, restricciones y **criterio de aceptación medible**.
3. Después de cada bloque, corre `node scripts/audit-content.mjs` y compara con la línea base:

```
Línea base (1 ene 2027)
  Ejercicios por lección ......... {"8": 249}           META: variado (5–12)
  "Esto sirve para…" ............. 89 %                META: < 15 %
  Analogías "X es un/una/como" ... 53 %                META: < 30 %
  Feedback correcto repetido ..... 17 %                META: < 5 %
  Feedback incorrecto repetido ... 7 %                 META: < 5 %
  Opción múltiple ................ 27 %                META: < 20 %
```

4. **Regla de oro:** después de cualquier generación con IA, **léelo en voz alta**. Si suena a anuncio, reescríbelo con tus palabras.

---

## 3. P0 — Contenido de los cursos (el mayor impacto)

### 3.1 Crear una "Guía de voz" de Serpixes (haz esto primero)

Sin una voz definida, cualquier texto nuevo saldrá genérico. Define quién habla.

```text
Actúa como editor de estilo de una app educativa en español para adultos que nunca han programado.

Contexto: la app se llama Serpixes y su guía es Byte, una serpiente pequeña, curiosa y un poco
bromista. Tú eres el editor, no el autor: vas a ayudarme a definir MI voz, no a imponer una.

Hazme 12 preguntas (una por una, esperando mi respuesta) para descubrir:
- cómo hablo yo de verdad (mexicanismos/peruanismos/etc., humor, nivel de formalidad),
- 5 cosas que Byte NUNCA diría,
- 5 frases que Byte diría seguro,
- cómo reacciona Byte cuando el usuario se equivoca (sin sonar condescendiente),
- cuánta "emoción" tiene sentido (¿cuándo sí una exclamación y cuándo no?).

Con mis respuestas, redacta un documento `docs/GUIA_DE_VOZ.md` de máximo 1 página con:
1) descripción de la voz en 3 líneas,
2) lista "Sí / No" con ejemplos,
3) 10 frases modelo para acierto, error, racha rota, logro, bienvenida,
4) una lista de palabras y frases PROHIBIDAS (p. ej. "sin límites", "desbloquea", "increíble",
   "al instante", "Esto sirve para", "¡Excelente!" genérico).
No inventes datos sobre mí; si no sé algo, pregúntame.
```

### 3.2 Reescribir `paraQue` (el "para qué sirve")

```text
Te paso un archivo JSON de un curso de Serpixes (adjunto). Cada lección tiene el campo "paraQue".
Problema: 89 % empiezan con "Esto sirve para…". Suena a plantilla.

Tarea: reescribe SOLO el campo "paraQue" de cada lección siguiendo docs/GUIA_DE_VOZ.md.

Reglas:
- Prohibido empezar con "Esto sirve para", "Sirve para", "Permite", "Te ayuda a".
- Cada "paraQue" debe empezar de forma distinta; alterna entre estos 5 enfoques:
  (a) una situación real ("Cuando quieras que tu app recuerde el nombre de alguien…"),
  (b) un problema que evita ("Sin esto, tu programa se rompe cuando…"),
  (c) una pregunta ("¿Alguna vez copiaste el mismo texto veinte veces?"),
  (d) un resultado concreto ("Al terminar, tu programa ya podrá…"),
  (e) una mini-anécdota de una línea.
- Máximo 2 frases, máximo 28 palabras. Sin signos de exclamación.
- No cambies ningún otro campo ni el orden del JSON. Devuélvelo válido.

Criterio de aceptación: ninguna pareja de lecciones del mismo curso comparte las 3 primeras palabras.
```

### 3.3 Reescribir analogías con más variedad

```text
Adjunto un curso de Serpixes. El campo "conceptAnalogy" sigue casi siempre la fórmula
"X es un/una/como Y". Quiero variedad real, como la escribiría un profesor con oficio.

Reescribe "conceptAnalogy" (y deja "analogiaAlternativa" como segunda mirada distinta):
- Usa al menos 6 estructuras distintas en cada curso: comparación, contraste ("A diferencia de…"),
  mini-escena, pregunta retórica, "imagina que…", definición directa sin metáfora.
- NO todas las analogías son necesarias. Si el concepto se explica mejor sin metáfora
  (p. ej. `print()`), explícalo directo y sin adornos.
- Evita el escenario "bodega / Don Pepe / pan francés" salvo en máximo 1 de cada 8 lecciones.
  Usa el escenario que mejor encaje con ESE curso (ver 3.5).
- Precisión técnica primero: la analogía no puede enseñar algo falso. Si una analogía se rompe,
  dilo en "dondeDejaDeParecerse".
- Español claro para principiante adulto; sin tecnicismos no definidos.

Criterio de aceptación: menos del 30 % empiezan con "X es un/una/como".
```

### 3.4 Feedback de ejercicios: que explique el error concreto

```text
Adjunto un curso de Serpixes. Cada ejercicio tiene "feedbackCorrect" y "feedbackWrong".
Hoy hay mensajes repetidos decenas de veces que no hablan del ejercicio en cuestión.

Reescribe ambos campos para CADA ejercicio, usando su "prompt", opciones y respuesta correcta:

feedbackCorrect (1 frase, máx. 14 palabras):
- Confirma QUÉ concepto acertó (no "¡Excelente!" vacío).
- Varía el tono; sin exclamaciones en más del 20 % de los casos.

feedbackWrong (2 frases, máx. 30 palabras):
- Frase 1: por qué la respuesta del usuario NO funciona (el error típico de principiante).
- Frase 2: la pista para acertar sin dar la respuesta literal.
- Nunca culpes al usuario ("te equivocaste"). Habla del código ("ese valor es texto, no número").

Prohibido reutilizar un mismo texto en dos ejercicios distintos.
Criterio de aceptación: 0 duplicados exactos en todo el curso (`node scripts/audit-content.mjs`).
```

### 3.5 Un escenario distinto por curso (rompe la monotonía de la bodega)

```text
Necesito un "mundo" temático distinto para cada uno de estos 24 cursos de Serpixes, para que
los ejemplos no giren todos alrededor de una bodega. Lista de cursos: fundamentos, terminal-git,
como-funciona-internet, html-css, javascript, typescript, react, python, node-express, apis-rest,
auth-seguridad, sql, modelado-bd, nosql, ia-principiantes, prompts-efectivos, consumir-apis-ia,
etica-ia, java, csharp, cpp, php, go, kotlin.

Para cada curso propón:
- un escenario cotidiano que encaje de forma NATURAL con ese tema (no forzado),
- 6 nombres de ejemplo (personas, productos, lugares) que un hispanohablante reconozca,
- 3 situaciones reales donde ese concepto se usa fuera de un tutorial.
Evita clichés (pizzería, biblioteca, tienda de mascotas) salvo que realmente encajen.
Salida: tabla Markdown. Yo elegiré y ajustaré antes de reescribir nada.
```

### 3.6 Romper la regularidad de "8 ejercicios por lección"

```text
Adjunto la estructura de una lección de Serpixes (8 ejercicios, tipos mezclados).
Hoy TODAS las lecciones tienen exactamente 8 ejercicios y el mismo reparto de tipos.

Propón una regla de diseño pedagógico (no al azar) para variar:
- Lecciones de introducción: 5–6 ejercicios, más multiple_choice y match_pairs.
- Lecciones prácticas: 9–12 ejercicios, más tap_fill / type_code / find_bug.
- Lecciones de repaso o "jefe de unidad": 10–14 ejercicios con 1 mini_project.
- Una lección corta de solo 4 ejercicios por unidad (para ritmo).
Dime cuántas lecciones de cada tipo por curso y cómo decidir cuál es cuál.
NO escribas ejercicios todavía; solo el plan y los cambios que harían falta en
`scripts/sync-content.mjs` y en `splitExercisesIntoBlocks` para soportar cantidades variables.
```

---

## 4. P1 — Identidad visual propia

### 4.1 Eliminar referencias a otras apps (hazlo tú, es mecánico)

- Renombrar estilos `mimo*` → nombres propios (`courseRow`, `courseTile`…) en `CourseSelectorModal.tsx`.
- Borrar comentarios *"estilo Mimo / Duolingo / Kahoot / Nintendo / Headspace"* (≈ 40 líneas, 7 archivos).
- Los comentarios deben explicar **por qué**, no "a quién copia".

```text
En el repositorio adjunto, haz una refactorización SIN cambiar comportamiento visual:
1) Renombra cualquier identificador, clase de estilo o comentario que mencione marcas de
   otras apps (Mimo, Duolingo, Kahoot, Nintendo, Headspace, Brilliant).
2) Reemplaza los comentarios tipo "estilo X" por comentarios que expliquen la decisión
   de diseño en términos propios.
3) Corre `npx tsc --noEmit` y confirma que compila. Muéstrame el diff.
```

### 4.2 Definir una identidad (en lugar de cambiar de paleta cada semana)

En esta conversación la paleta cambió de morado oscuro → obsidiana → Nube y Menta → pastel kawaii. Eso indica que **falta una decisión de marca**. Antes de tocar colores:

```text
Actúa como director de arte. Voy a lanzar Serpixes, una app para aprender a programar desde cero
en español, con una serpiente mascota llamada Byte (verde menta, gorro violeta, ojos felices).

NO me des una paleta genérica. Hazme estas 8 preguntas, una por una:
1. ¿Qué app o marca (de cualquier rubro, no solo educación) me da una sensación visual que SÍ quiero?
2. ¿Qué sensación NO quiero (infantil, corporativa, gamer, académica…)?
3. ¿Quién es mi usuario real (edad, por qué aprende, cuánto tiempo tiene)?
4. ¿Qué elemento físico o cultural podría dar identidad (papel cuadriculado, terminales antiguas, cuadernos, señalética…)?
5. ¿Modo claro o oscuro como protagonista?
6. ¿Qué 3 adjetivos definen la app?
7. ¿Qué NO puede faltar en pantalla de inicio?
8. ¿Cuánta decoración tolero?

Con mis respuestas entrégame UNA dirección (no tres) en `docs/IDENTIDAD_VISUAL.md`:
- 1 color principal y 1 de acento con su justificación (no "porque combina"),
- 1 regla de forma (radios, bordes, sombras) aplicada de manera consistente,
- 1 regla de movimiento (qué se anima y qué nunca),
- 3 cosas que la app NO hará visualmente.
```

### 4.3 Disciplina de color: de 376 hex a un sistema

```text
En el proyecto adjunto (React Native), hay 376 colores hexadecimales distintos escritos
directamente en 26 mil líneas. Ya existe `src/shared/theme/tokens.ts` con la paleta.

Tarea:
1) Lista los hex más usados fuera de tokens.ts y agrúpalos por rol (fondo, superficie, texto, acento,
   éxito, peligro, decorativo).
2) Propón un mapeo a tokens existentes; si falta un token, propón el nombre (no el hex nuevo).
3) Aplica el reemplazo archivo por archivo, SIN cambiar el aspecto visible más allá de
   diferencias de 1–2 tonos. Deja un `// TODO(color)` donde dudes.
4) Añade una regla de lint (o un script `scripts/check-colors.mjs`) que falle si aparece un hex
   nuevo fuera de tokens.ts.
Criterio de aceptación: < 60 hex distintos fuera de tokens.ts (los de arte: auras, medallas).
```

### 4.4 Romper el molde "hero + lista + cuadrícula"

```text
Adjunto capturas de las 5 pestañas de Serpixes (Inicio, Práctica, Tienda, Logros, Perfil).
Todas siguen la misma receta: tarjeta hero arriba, lista agrupada y cuadrícula 2×2 con bordes 3D.

Actúa como diseñador de producto. Para CADA pestaña propón una composición con un enfoque
distinto que respete la identidad de docs/IDENTIDAD_VISUAL.md:
- Inicio: ¿mapa, cuaderno, escritorio de trabajo?
- Práctica: ¿taller, mesa de herramientas, terminal?
- Tienda: ¿vestidor, vitrina, armario de Byte?
- Logros: ¿repisa de trofeos, álbum de estampas, línea de tiempo?
- Perfil: ¿carnet, pasaporte, bitácora?
Entrega un wireframe en texto (ASCII) y 3 líneas de justificación por pantalla.
Regla: no más de 2 pantallas pueden usar cuadrícula de tarjetas iguales.
```

### 4.5 Iconografía propia

Los iconos `lucide` por defecto se reconocen al instante. No hace falta rehacerlos todos:

```text
Necesito un set de 12 iconos propios para Serpixes (en SVG, viewBox 24×24, trazo 2 px,
terminaciones redondeadas, 1 solo color + 1 acento opcional). Temas: terminal, laboratorio,
rayos X, duelo, bug, repaso, guía, glosario, racha, gema, cofre, medalla.
Estilo: ligeramente "hecho a mano" (ángulos no perfectos, 1 detalle distintivo por icono,
coherente con la mascota Byte). Evita cliché de ojo/cohete/rayo genérico.
Entrega cada SVG por separado con su nombre de archivo. Luego crea un componente
`<SerpixesIcon name="…" />` con `react-native-svg` que los use.
```

### 4.6 Sonido con personalidad

Los `sfx-*.wav` actuales son senoidales generadas por código (suenan a "pitido"). Tus MP3 de medallas son lo mejor que tienes.

```text
Necesito 4 efectos de sonido cortos para una app educativa (acierto, error suave, combo, cofre)
con sensación FÍSICA y cálida, no sintetizada: madera, marimba, click mecánico de teclado,
campanita, papel. Duración 0.2–0.6 s. Sin voz. Sin música comercial.
Dime 3 fuentes con LICENCIA CLARA (CC0 o comercial permitida) para cada uno y cómo atribuirlos.
No propongas samples "de memoria" sin licencia verificable.
```

### 4.7 Microcopy con criterio (pasada final de textos de UI)

```text
Adjunto la lista de textos de la interfaz de Serpixes (extraídos con
`Select-String -Pattern "Text" src\**\*.tsx`). Reescríbelos siguiendo docs/GUIA_DE_VOZ.md.
Reglas:
- Máximo 1 signo de exclamación por pantalla.
- Prohibido: "sin límites", "desbloquea", "increíble", "al instante", "espectacular", "¡Excelente ritmo!".
- Los botones son verbos concretos ("Abrir terminal", no "Comenzar la aventura").
- Los títulos dicen qué hay, no lo que "sientes".
- Conserva el significado y la longitud aproximada (no rompas el diseño).
Devuélvelo como tabla: archivo | texto actual | texto nuevo.
```

---

## 5. P2 — Código y repositorio

### 5.1 Partir los archivos gigantes

`LearningPathScreen.tsx` (1 270), `ShopScreen.tsx` (1 125), `database.ts` (1 119), `LessonPlayerScreen.tsx` (1 068), `ByteWidget.tsx` (994).

```text
Refactoriza `src/features/learning-path/LearningPathScreen.tsx` en archivos más pequeños SIN
cambiar comportamiento ni apariencia:
- Extrae `StudioPathNode`, `FloatingCodeAtmosphere` y los estilos a archivos propios.
- Máximo ~350 líneas por archivo.
- Mantén los mismos nombres exportados para no romper imports.
- Después de cada extracción corre `npx tsc --noEmit`.
Haz commits pequeños (uno por extracción) con mensajes cortos en primera persona del plural
("separamos el nodo del camino"), sin adjetivos ni listas.
```

(Repite el mismo prompt cambiando el archivo.)

### 5.2 README y documentación humana

```text
Escribe `serpixes_mobile/README.md` en español, tono de desarrollador a desarrollador,
máximo 120 líneas. Incluye: qué es Serpixes y por qué existe (te daré 3 frases mías),
cómo correrlo (`npx expo start --go`), estructura de carpetas REAL (léela del repo),
decisiones técnicas que importan (modo offline con SQLite, motores de ejecución en WebView,
canales de tienda `personal` / `amazon_appstore`) y "cosas que aún no funcionan".
Prohibido usar adjetivos de marketing. Incluye una sección "Lo que aprendí construyéndolo"
que yo rellenaré a mano.
```

### 5.3 Pruebas de la lógica que SÍ importa

Hoy hay **0 tests**. Un proyecto con tests parece mantenido por una persona que se preocupa por no romper cosas.

```text
Añade pruebas unitarias (Vitest o Jest) para la lógica pura de
`src/core/storage/database.ts`: cálculo de racha (`computeNextStreakState`), congelado de racha,
recompensas de cofres, y el flag `notif_prompt_seen`. Mockea `expo-sqlite`.
Cubre los casos límite reales: cambio de huso horario, saltar 2 días con y sin congelación,
primer día de uso. No generes tests triviales; cada caso debe poder fallar si hay un bug.
```

### 5.4 Historial de Git legible

Los últimos 14 commits son ruido de CI con mensajes largos idénticos.

- **No reescribas la historia publicada de `cursos-y-animaciones`.** La rama `ios-mobile-build` es de trabajo: allí sí puedes aplastar (`squash`) los commits de ajustes de CI.
- Convención sugerida para lo nuevo: mensajes de **una línea**, en presente, concretos: `corrige permiso de notificaciones en iOS`, sin prefijo `feat(...)` si no usas herramientas que lo necesiten.
- Commits atómicos (una idea por commit), y en cada release una nota `CHANGELOG.md` escrita por ti (ver 6.2).

### 5.5 Limpieza de metadatos

- `package.json`: `"name": "serpixes_mobile"`, `"version": "1.0.0"` no coincide con la app (1.5.0). Sincronízalos.
- `android.adaptiveIcon.backgroundColor: "#E6F4FE"` es el color por defecto de la plantilla de Expo; cámbialo por el de tu icono.
- Tras el parche de iOS (`scripts/patch-ios-swift62.mjs`): documenta **por qué existe** en el README para que no parezca magia negra.

---

## 6. P3 — Señales de "detrás hay una persona"

### 6.1 Probar con personas reales (5 es suficiente)

```text
Redacta un guion de prueba de usabilidad de 15 minutos para 5 personas que nunca han programado.
Incluye: 5 tareas concretas (instalar, completar la lección 1, equivocarse a propósito,
encontrar el glosario, abrir el Pase Pro), qué observar (dónde dudan, qué no leen),
3 preguntas finales abiertas y una hoja para anotar citas textuales.
Sin preguntas que induzcan la respuesta.
```

Después **cambia cosas por lo que observes**, y menciónalo ("a raíz de las pruebas quitamos…"). Eso nadie lo puede atribuir a una plantilla.

### 6.2 Notas de versión con tu voz

```text
Te paso la lista de cambios técnicos de la versión X (commits). Escribe notas de versión de
4–6 líneas dirigidas al usuario, en primera persona del singular ("arreglé…", "añadí…"),
contando SOLO lo que el usuario notará. Sin "mejoras de rendimiento y corrección de errores"
genérico: di qué mejoró y cómo se nota. Tono de la guía de voz.
```

### 6.3 Ficha de tienda y capturas

- Capturas **reales** de la app (no mockups HTML), con 1 frase tuya por captura.
- Descripción con tu historia: por qué la hiciste, para quién, qué NO hace.
- Una foto/ilustración tuya o de tu equipo en la página "Acerca de" de la app.

---

## 7. Plan sugerido (en orden)

| Semana | Qué | Impacto |
|---|---|---|
| 1 | 3.1 Guía de voz + 4.1 quitar referencias a otras apps + 5.5 metadatos | 🔴 alto / 1 día |
| 2 | 3.2, 3.3, 3.4 (un curso por día, empieza por `fundamentos` y `python`) | 🔴 muy alto |
| 3 | 3.5, 3.6 + 4.7 microcopy de UI | 🔴 alto |
| 4 | 4.2 identidad visual → 4.4 una pantalla a la vez | 🟠 medio-alto |
| 5 | 4.5 iconos + 4.6 sonidos + 5.1 dividir archivos | 🟠 medio |
| 6 | 5.2 README + 5.3 tests + 6.1 pruebas con 5 personas | 🟢 credibilidad |

### Checklist final antes de publicar en Google Play
- [ ] `node scripts/audit-content.mjs` cumple todas las METAS.
- [ ] Ninguna mención a otras marcas en el código (`Select-String -Pattern "Duolingo|Mimo|Kahoot"`).
- [ ] Hay una persona real que ha leído 10 lecciones completas en voz alta sin tropezar.
- [ ] El README explica decisiones que solo tú sabrías explicar.
- [ ] Las capturas de la ficha son de la app real.
- [ ] Las licencias de los sonidos e imágenes externas están anotadas.
