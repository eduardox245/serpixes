# Plan Maestro de Expansión del Catálogo — 18 Cursos Pendientes (Serpixes)

> **Rama de trabajo**: `cursos-y-animaciones`  
> **Estado base actual**: 6 cursos `disponible` (Fundamentos, Terminal y Git, HTML y CSS, JavaScript Moderno, Python desde Cero, Bases de Datos SQL) — **60 lecciones · 480 ejercicios**, todos en claridad 5/5.  
> **Objetivo**: incorporar los **18 cursos** que hoy figuran como `proximamente` en `content/catalog.ts`, priorizando **calidad pedagógica** (`docs/CONTEXTO.md` + `docs/guia-explicaciones.md`) sobre velocidad. Ningún curso pasa a `disponible` sin superar Zod, `validateLessonClarity`, pruebas de runners/simuladores y prueba real en navegador; si falla algún criterio no bloqueante, entra como **Beta (`en_mejora`)** estudiable con normalidad.

---

## 1. Estándar de calidad común a los 18 cursos

Cada curso nuevo cumplirá obligatoriamente:
1. **Estructura**: 2 unidades × 6 lecciones = **12 lecciones** por curso (216 lecciones nuevas en total, ~1 728–1 944 ejercicios). Cada unidad cierra con una lección de **mini proyecto** integrador.
2. **Claridad pedagógica (`validateLessonClarity`)**:
   - Persona de referencia: adulto sin base de programación (usa WhatsApp y Excel básico).
   - Orden fijo: *gancho cotidiano* → *para qué sirve* → *analogía única* → *código mínimo línea por línea (`ejemploComentado` + `camaraLenta`)* → *dónde deja de parecerse* + *errores comunes* → *resumen*.
   - Máximo 50 palabras por pantalla de teoría, promedio ≤ 14 palabras/frase, 0 frases > 20 palabras, sin muletillas (*"obviamente"*, *"simplemente"*, *"como vimos"*).
   - Ejemplos locales reales: bodega, soles y vueltos (`S/`), mototaxi, delivery, grupo de WhatsApp, recibos y citas médicas. Prohibido `foo`/`bar`.
3. **Ejercicios**: 8 a 10 por lección, mínimo 3 tipos distintos, primer ejercicio casi imposible de fallar, única respuesta correcta sin ambigüedad, 3 niveles de pista progresiva y `feedbackWrong` que explica *por qué* falló retomando la analogía.
4. **Identidad visual única**: portada de cuaderno en `CourseCoverArt.tsx` con color propio, lomo, brillo cerámico y **emblema SVG único** (nunca repetido entre cursos). Al ir saliendo cursos de *"Próximamente"*, se añaden las secciones de categoría `IA` y `Otros lenguajes` en `CourseSelectorModal.tsx` manteniendo intacto el diseño aprobado de Galería de portadas y la lógica de progreso.
5. **Rendimiento**: carga diferida por curso vía `UNIT_LOADERS` en `content/catalog.ts`. El arranque inicial sigue cargando únicamente `fundamentos`; se medirá tamaño del bundle inicial y tiempo de arranque antes y después de cada lote.
6. **Validación y cierre**: `npm run typecheck`, `npm test`, `npm run test:content`, `npm run build`, prueba manual en navegador integrado de 3 lecciones (acertando y fallando a propósito) y **un commit por curso**, actualizando glosario global, insignias, rutas sugeridas y `docs/CONTEXTO.md`.

---

## 2. Soluciones técnicas para cursos con práctica especial (100 % offline)

| Modalidad | Cursos que la usan | Solución técnica propuesta (sin internet ni procesos externos) |
| --- | --- | --- |
| **Runner real JS/TS + chequeo de tipos ligero** | `typescript` | Reutilizar `JsTsCodeRunner` (`sucrase` en Web Worker). Como `sucrase` solo transpila y no valida tipos estáticamente, añadir una función ligera de verificación de anotaciones/tipos en los tests del ejercicio + mensajes de error traducidos al español (evitando meter el compilador completo de `typescript` en el bundle de arranque). |
| **Runner real `sql.js`** | `modelado-bd` | Reutilizar `SqlCodeRunner` (ya empaquetado local sin CDN) para ejecutar `CREATE TABLE`, `PRIMARY KEY`, `FOREIGN KEY`, `PRAGMA foreign_keys = ON` e inserciones que comprueben integridad referencial en vivo. |
| **Simulador HTTP / API Mock en Worker** | `apis-rest`, `consumir-apis-ia` | Crear un `MockHttpRunner` offline en Web Worker con un servidor simulado en memoria (bodega/delivery para `apis-rest` y respuestas deterministas de un asistente IA con conteo de tokens, `401`, `429` y JSON estructurado para `consumir-apis-ia`). El alumno envía peticiones (`GET`, `POST`, `PUT`, `DELETE`, headers, body) y ve código de estado, cabeceras y JSON reales sin usar red. |
| **Simulador Express en memoria (Worker JS)** | `node-express` | Crear un mini-adaptador `createMockExpress()` inyectado en el sandbox del Worker JS: el alumno escribe `app.get('/productos', (req, res) => ...)` y los tests invocan el manejador simulado con `req`/`res` en memoria, verificando status y JSON sin abrir puertos TCP ni necesitar Node instalado. |
| **Simulador de Colecciones NoSQL (Worker JS)** | `nosql` | Mini-motor `db` en memoria dentro del Worker JS que soporta `insertOne`, `find`, `updateOne`, `deleteOne` con filtros básicos (`$gt`, `$lt`, `$in`) sobre documentos JSON locales, devolviendo resultados reales y errores traducidos. |
| **Sandbox ligero de componentes React** | `react` | Extender `HtmlCssCodeRunner` (o un preview sandbox dedicado con `sucrase` transform `['jsx']` en carga diferida) para renderizar pequeños componentes funcionales con estado (`useState`) en un iframe aislado y validar el DOM resultante, combinado con práctica guiada. |
| **Demos interactivas visuales** | `como-funciona-internet` | Micro-simuladores interactivos embebidos en la teoría/práctica (100 % offline): (1) viaje de un paquete en bloques desde el celular hasta la tienda, (2) agenda DNS que traduce dominio → IP, (3) inspector de candado HTTPS vs HTTP abierto. |
| **Laboratorio guiado de ataque y defensa** | `auth-seguridad` | Ejercicios guiados y simuladores seguros en memoria: medidor de fuerza de contraseñas + efecto de *hash* con sal, inspector de sesión/token (sin criptografía real expuesta), y tarjetas de defensa contra inyección SQL, XSS y phishing sin ejecutar código malicioso. |
| **Laboratorio de criterio y prompts (IA)** | `ia-principiantes`, `prompts-efectivos`, `etica-ia` | Práctica guiada con comparador determinista de prompts (vago vs estructurado con rol, contexto y formato), detector de alucinaciones/sesgos en ejemplos cotidianos y rúbricas de verificación humana, 100 % offline. |
| **Práctica guiada sin runner** | `java`, `csharp`, `cpp`, `php`, `go`, `kotlin` | Uso rico de los 6 tipos guiados ya validados (`tap_fill`, `reorder`, `predict_output`, `find_bug`, `multiple_choice`, `match_pairs`) + `mini_project` guiado paso a paso con *Cámara lenta* y *Mira cómo se traduce*. Sin compiladores externos ni peso extra en el instalador. |

---

## 3. Inventario completo de los 18 cursos pendientes

> Ordenado según el **orden de trabajo recomendado** (de mayor impacto inmediato y menor riesgo técnico hacia simuladores especializados y finalmente los 6 lenguajes de práctica guiada). Todos los 18 cursos provienen directamente de `content/catalog.ts`.

### 1. Cómo funciona internet (`como-funciona-internet`)
- **Categoría**: Herramientas (`herramientas`) · **Prerrequisitos**: Ninguno · **Orden catálogo**: 3
- **A quién va dirigido**: Adultos y principiantes absolutos que usan internet a diario (WhatsApp, bancos, tiendas) y quieren entender qué pasa "detrás de la pantalla" antes de programar para la web.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Cómo viaja un mensaje (6 lecciones)*: 1. Qué es internet realmente (red de caminos, no una nube mágica); 2. Direcciones IP: la dirección postal de cada equipo; 3. DNS: la agenda telefónica de dominios; 4. Paquetes de datos: dividir una carta en sobres numerados; 5. Cliente y servidor: quién pide y quién atiende; 6. Mini proyecto U1: Traza el viaje completo de un pedido a tu bodega online.
  - *Unidad 2 — Navegadores, rutas y candados (6 lecciones)*: 7. Qué es una URL y cada una de sus partes; 8. HTTP: el idioma común de pedidos y respuestas; 9. Códigos de estado (200, 404, 500) explicados en español; 10. HTTPS y el candado verde: sobres sellados; 11. Caché y cookies: por qué una web "te recuerda"; 12. Mini proyecto U2: Diagnostica por qué no carga una página paso a paso.
- **Forma de práctica y por qué**: **Simulador interactivo + práctica guiada**. No hay código que compilar; se aprende mejor viendo viajar sobres/paquetes, traduciendo un dominio en DNS e inspeccionando partes de una URL.
- **Riesgo**: Bajo. El principal cuidado es que las demos interactivas respeten `reducedMotion`, contraste AA y áreas táctiles de 48 px en móvil.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio (contenido + 3 micro-demos visuales).

### 2. TypeScript Práctico (`typescript`)
- **Categoría**: Frontend (`frontend`) · **Prerrequisitos**: `javascript` · **Orden catálogo**: 6
- **A quién va dirigido**: Quienes ya terminaron JavaScript Moderno y quieren evitar errores tontos (sumar texto con número, leer propiedades que no existen) antes de ejecutar.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Etiquetas con regla de tipo (6 lecciones)*: 1. Por qué TypeScript: revisar la lista antes de salir a comprar; 2. Tipos básicos (`string`, `number`, `boolean`); 3. Inferencia de tipos: cuando el asistente deduce solo; 4. Arreglos tipados y tuplas simples; 5. Funciones con parámetros y retorno tipados; 6. Mini proyecto U1: Calculadora de boleta de bodega a prueba de tipos.
  - *Unidad 2 — Moldes de datos y casos reales (6 lecciones)*: 7. `interface` y `type`: el molde de un producto o cliente; 8. Propiedades opcionales (`?`) y valores por defecto; 9. Tipos unión (`"pagado" | "pendiente"`) para estados claros; 10. Narrowing (`typeof`): comprobar antes de usar; 11. Genéricos simples sin miedo (`Caja<T>`); 12. Mini proyecto U2: Registro de pedidos de delivery con estados seguros.
- **Forma de práctica y por qué**: **Ejecutando código en el navegador** (`JsTsCodeRunner` con `sucrase` en Web Worker) + verificación de anotaciones de tipo en los tests.
- **Riesgo**: Medio. `sucrase` elimina tipos sin hacer type-checking estático real; si el alumno escribe un tipo erróneo que igual corre en JS, podría pasar si no agregamos aserciones de tipo/sintaxis claras y traductor de errores TS.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio.

### 3. Modelado de bases de datos (`modelado-bd`)
- **Categoría**: Datos (`datos`) · **Prerrequisitos**: `sql` · **Orden catálogo**: 13
- **A quién va dirigido**: Estudiantes que ya saben consultar tablas en SQL y necesitan diseñar sus propias tablas sin duplicar información ni romper datos.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Diseñar tablas limpias (6 lecciones)*: 1. De libreta en papel a entidades y atributos; 2. Claves primarias (`PRIMARY KEY`): el DNI de cada fila; 3. Tipos de columnas y restricciones (`NOT NULL`, `UNIQUE`, `CHECK`); 4. Por qué no repetir datos (1FN y 2FN con ejemplo de bodega); 5. Crear tablas reales con `CREATE TABLE`; 6. Mini proyecto U1: Diseña la base de datos de una veterinaria barrial.
  - *Unidad 2 — Conectar tablas con sentido (6 lecciones)*: 7. Claves foráneas (`FOREIGN KEY`): el hilo entre tablas; 8. Relación uno a muchos (1:N): un cliente, varios pedidos; 9. Relación muchos a muchos (N:M) y tabla puente (pedidos ↔ productos); 10. Integridad referencial: qué pasa si borras un cliente con pedidos; 11. Índices: el índice alfabético de un libro para buscar rápido; 12. Mini proyecto U2: Esquema completo de pedidos de delivery con tablas relacionadas.
- **Forma de práctica y por qué**: **Ejecutando SQL real en el navegador** (`sql.js` local) + ejercicios guiados de diseño de relaciones.
- **Riesgo**: Bajo. `sql.js` ya funciona offline y validado en `test:content`; solo hay que activar `PRAGMA foreign_keys = ON` en los ejercicios de claves foráneas.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio.

### 4. APIs REST y HTTP (`apis-rest`)
- **Categoría**: Backend (`backend`) · **Prerrequisitos**: `fundamentos` · **Orden catálogo**: 10
- **A quién va dirigido**: Principiantes que quieren entender cómo su celular habla con un servidor para pedir precios, registrar compras o consultar el clima.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — El mesero entre tu app y la cocina (6 lecciones)*: 1. Qué es una API: el mesero y el menú; 2. JSON: la comanda ordenada en clave y valor; 3. Rutas (endpoints) y recursos en plural (`/productos`); 4. `GET`: pedir información sin cambiar nada; 5. Parámetros de ruta y filtros (`?categoria=bebidas`); 6. Mini proyecto U1: Consulta el catálogo de una bodega usando `GET` y filtros.
  - *Unidad 2 — Crear, actualizar y leer respuestas (6 lecciones)*: 7. `POST`: enviar un pedido nuevo en el cuerpo (`body`); 8. `PUT` y `PATCH`: cambiar todo o corregir un solo dato; 9. `DELETE`: dar de baja un recurso con cuidado; 10. Códigos de estado (`200`, `201`, `400`, `404`, `500`); 11. Cabeceras (`Headers`) y paginación básica; 12. Mini proyecto U2: Ciclo completo (CRUD) de un pedido de mototaxi en el servidor simulado.
- **Forma de práctica y por qué**: **Simulador interactivo HTTP/Mock en Worker** (100 % offline) + práctica guiada. Permite enviar peticiones reales a un servidor simulado local y ver respuestas JSON y códigos HTTP al instante.
- **Riesgo**: Medio. Requiere construir el `MockHttpRunner` offline y probar sus casos de error traducidos al español.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Alto (contenido + `MockHttpRunner` reutilizable también para `consumir-apis-ia`).

### 5. Node.js y Express (`node-express`)
- **Categoría**: Backend (`backend`) · **Prerrequisitos**: `javascript` · **Orden catálogo**: 9
- **A quién va dirigido**: Estudiantes de JavaScript que quieren pasar del navegador al lado del servidor y construir sus primeras rutas backend.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Tu primer servidor paso a paso (6 lecciones)*: 1. Qué es Node.js: JavaScript fuera del navegador; 2. Qué es Express: la recepción organizada de un edificio; 3. Tu primera ruta `app.get()` con `req` y `res`; 4. Leer datos de la URL (`req.params` y `req.query`); 5. Responder en JSON y elegir códigos de estado; 6. Mini proyecto U1: Servidor de consulta de menú y precios de pollería.
  - *Unidad 2 — Recibir datos, validar y ordenar (6 lecciones)*: 7. Recibir datos con `app.post()` y `req.body`; 8. Middlewares: los controles de seguridad antes de pasar; 9. Validar entradas del usuario antes de guardar; 10. Manejo centralizado de errores sin colgar el servidor; 11. Organizar rutas por archivo (`Router`); 12. Mini proyecto U2: Mini API de pedidos de bodega con validación y respuestas claras.
- **Forma de práctica y por qué**: **Simulador Express en memoria (Worker JS)** + práctica guiada. Permite escribir código Express real sin abrir sockets ni depender de Node en el dispositivo del usuario.
- **Riesgo**: Alto. Node/Express **no** puede ejecutarse como servidor TCP real dentro de Android/iOS/navegador. El simulador en memoria debe imitar fielmente `app.get/post`, `req.params/query/body` y `res.status().json()`, dejando claro en *"dónde deja de parecerse"* que en un proyecto real se ejecuta con `node server.js`.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Alto (contenido + adaptador Express simulado en Worker).

### 6. Autenticación y seguridad básica (`auth-seguridad`)
- **Categoría**: Backend (`backend`) · **Prerrequisitos**: `apis-rest` · **Orden catálogo**: 11
- **A quién va dirigido**: Quienes construyen apps o APIs y necesitan proteger cuentas, contraseñas y datos personales con buenos hábitos desde el primer día.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Identidad: quién eres y qué puedes hacer (6 lecciones)*: 1. Autenticación vs autorización (portero vs pase VIP); 2. Contraseñas seguras y por qué nunca se guardan en texto plano; 3. Hashing con sal: la licuadora irreversible; 4. Sesiones vs Tokens (ticket de guardarropa vs pulsera firmada); 5. Variables de entorno (`.env`): por qué las claves nunca van al código; 6. Mini proyecto U1: Revisa y corrige el flujo de registro e inicio de sesión de una app.
  - *Unidad 2 — Defender tu app de ataques comunes (6 lecciones)*: 7. Inyección SQL: cómo evitar que un texto se vuelva orden; 8. XSS: limpiar lo que escribe el usuario antes de mostrarlo; 9. HTTPS, cookies `HttpOnly` y robo de sesiones; 10. Límites de intentos (rate limiting) contra fuerza bruta; 11. Principio de mínimo privilegio y datos mínimos; 12. Mini proyecto U2: Auditoría de seguridad guiada a una tienda barrial online.
- **Forma de práctica y por qué**: **Ejercicios guiados de ataque y defensa inofensivos** + simuladores locales seguros (fuerza de contraseña, inspector de token, defensa de consultas).
- **Riesgo**: Medio. Nunca se debe ejecutar código peligroso ni enseñar explotación ofensiva; todo se enfoca en **comprender el fallo y aplicar la defensa** en casos simulados.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio-Alto.

### 7. React (introducción) (`react`)
- **Categoría**: Frontend (`frontend`) · **Prerrequisitos**: `javascript` · **Orden catálogo**: 7
- **A quién va dirigido**: Quienes ya manejan HTML/CSS y JavaScript y quieren crear interfaces modernas con piezas reutilizables que se actualizan solas.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Piezas reutilizables (6 lecciones)*: 1. Por qué React: armar una pantalla como bloques reutilizables; 2. Tu primer componente y JSX (HTML con superpoderes); 3. `props`: personalizar una misma tarjeta con datos distintos; 4. Mostrar listas con `.map()` y la importancia de `key`; 5. Renderizado condicional: mostrar u ocultar según el caso; 6. Mini proyecto U1: Catálogo visual de productos de una bodega con tarjetas reutilizables.
  - *Unidad 2 — Memoria e interactividad (6 lecciones)*: 7. Eventos (`onClick`, `onChange`): responder al toque del usuario; 8. `useState`: la memoria propia de un componente; 9. Formularios controlados: leer lo que escribe la persona; 10. Elevar el estado: cuando dos componentes comparten un dato; 11. `useEffect` básico: sincronizar con el exterior sin bucles infinitos; 12. Mini proyecto U2: Carrito de compras simple con contador y total automático.
- **Forma de práctica y por qué**: **Sandbox ligero de componentes JSX en iframe** (reutilizando `sucrase` en carga diferida) + práctica guiada (`tap_fill`, `find_bug`, `predict_output`).
- **Riesgo**: Alto. Renderizar JSX de forma segura y estable en móvil/WebView sin inflar el bundle inicial requiere aislar bien el iframe y traducir errores comunes de JSX/React al español. Si el sandbox presentara inestabilidad en móvil, el curso puede lanzarse como **Beta** con práctica guiada mientras se pule el preview.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Alto.

### 8. NoSQL y MongoDB (`nosql`)
- **Categoría**: Datos (`datos`) · **Prerrequisitos**: `modelado-bd` · **Orden catálogo**: 14
- **A quién va dirigido**: Estudiantes que ya conocen tablas SQL y quieren saber cuándo conviene guardar documentos flexibles en formato JSON.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Documentos y colecciones (6 lecciones)*: 1. SQL vs NoSQL: archivero de tablas vs carpetas con fichas flexibles; 2. Documentos JSON y colecciones en MongoDB; 3. Insertar documentos (`insertOne`, `insertMany`); 4. Consultar con `find()` y filtros simples; 5. Operadores de comparación (`$gt`, `$lt`, `$in`) y proyecciones; 6. Mini proyecto U1: Catálogo flexible de productos con atributos distintos por rubro.
  - *Unidad 2 — Actualizar y modelar documentos (6 lecciones)*: 7. Actualizar con `updateOne` y `$set` / `$inc`; 8. Eliminar con `deleteOne` y buenas prácticas; 9. Documentos anidados y arreglos dentro de una ficha; 10. Embeber vs referenciar: cuándo juntar y cuándo separar; 11. Ordenar, limitar y contar resultados (`sort`, `limit`, `countDocuments`); 12. Mini proyecto U2: Historial de pedidos de delivery con ítems anidados.
- **Forma de práctica y por qué**: **Simulador de colecciones NoSQL en Worker JS** (100 % offline) + práctica guiada.
- **Riesgo**: Bajo-Medio. Un motor de colecciones en memoria con 8–10 operadores básicos de MongoDB es compacto (< 150 líneas) y determinista.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio.

### 9. IA para principiantes (`ia-principiantes`)
- **Categoría**: IA (`ia`) · **Prerrequisitos**: Ninguno · **Orden catálogo**: 15
- **A quién va dirigido**: Cualquier persona adulta curiosa por la inteligencia artificial que quiere entender cómo funciona de verdad, sin humo ni tecnicismos.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Qué es y cómo aprende una IA (6 lecciones)*: 1. Qué es IA (y qué no es): software que reconoce patrones; 2. Reglas fijas vs aprendizaje a partir de ejemplos; 3. Datos de entrenamiento: por qué la calidad de los ejemplos importa; 4. Clasificación y predicción en tu vida diaria (spam, mapas, recomendaciones); 5. Qué es un modelo de lenguaje (LLM): predecir la siguiente palabra; 6. Mini proyecto U1: Identifica qué tareas conviene resolver con reglas y cuáles con IA.
  - *Unidad 2 — Capacidades y límites reales (6 lecciones)*: 7. Tokens y ventana de contexto: la "mesa de trabajo" del modelo; 8. Por qué una IA inventa datos (alucinaciones) con tono seguro; 9. Temperatura y creatividad: respuestas predecibles vs variadas; 10. IA multimodal: texto, imagen y audio; 11. El rol humano: la IA propone, tú decides y verificas; 12. Mini proyecto U2: Evalúa 4 salidas de IA en casos reales y detecta qué es confiable.
- **Forma de práctica y por qué**: **Práctica guiada + mini-simuladores conceptuales** (ej. deslizador de contexto/temperatura visual y verificador de casos). No requiere ejecutar código.
- **Riesgo**: Bajo. El reto principal es mantener rigor sin caer en jerga matemática ni exageraciones.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio-Bajo.

### 10. Prompts efectivos (`prompts-efectivos`)
- **Categoría**: IA (`ia`) · **Prerrequisitos**: `ia-principiantes` · **Orden catálogo**: 16
- **A quién va dirigido**: Usuarios y estudiantes que quieren obtener respuestas útiles, claras y verificables al trabajar con herramientas de IA sin dejar de aprender.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Anatomía de una buena instrucción (6 lecciones)*: 1. Por qué un pedido vago da una respuesta vaga; 2. Los 4 bloques: objetivo, contexto, formato y límites; 3. Dar ejemplos concretos (*few-shot*) para mostrar el estilo deseado; 4. Pedir pasos ordenados y evitar suposiciones; 5. Iterar y corregir: conversar en rondas cortas; 6. Mini proyecto U1: Mejora un prompt para redactar un aviso y lista de precios de tu negocio.
  - *Unidad 2 — Usar IA para estudiar y programar mejor (6 lecciones)*: 7. Pedir explicaciones con analogías en vez de copiar y pegar; 8. Usar IA para depurar errores paso a paso; 9. Pedir formatos estructurados (tablas, listas, JSON); 10. Verificar hechos, números y fuentes (regla del doble chequeo); 11. Plantillas reutilizables para tareas repetitivas; 12. Mini proyecto U2: Diseña un prompt de tutoría que te guíe con pistas sin darte la respuesta directa.
- **Forma de práctica y por qué**: **Práctica guiada + comparador interactivo de prompts** (100 % offline, comparando prompt pobre vs mejorado y armando bloques).
- **Riesgo**: Bajo. Evitar ejercicios subjetivos: cada ejercicio debe tener criterios claros e inequívocos (falta de contexto, formato faltante, etc.).
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio-Bajo.

### 11. Ética y límites de la IA (`etica-ia`)
- **Categoría**: IA (`ia`) · **Prerrequisitos**: `ia-principiantes` · **Orden catálogo**: 18
- **A quién va dirigido**: Personas que usan o integrarán herramientas de IA y quieren proteger su privacidad, detectar sesgos y actuar con criterio responsable.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Privacidad, datos y sesgos (6 lecciones)*: 1. Qué datos nunca debes pegar en una IA pública (DNI, claves, salud); 2. Qué es un sesgo en los datos y cómo aparece sin mala intención; 3. Alucinaciones en decisiones críticas (salud, leyes, finanzas); 4. Deepfakes y desinformación: señales básicas de alerta; 5. Derechos de autor y atribución honesta; 6. Mini proyecto U1: Revisa 5 escenarios cotidianos y decide qué datos anonimizar.
  - *Unidad 2 — Uso responsable en estudio y trabajo (6 lecciones)*: 7. Aprender vs delegar: cuándo la IA te ayuda y cuándo te estanca; 8. Transparencia: avisar cuándo algo fue asistido por IA; 9. Supervisión humana (*human-in-the-loop*) en procesos reales; 10. Impacto y consumo responsable (no usar un cañón para un cálculo simple); 11. Checklist ético antes de publicar o enviar un resultado; 12. Mini proyecto U2: Elabora una guía breve de uso responsable de IA para un equipo pequeño.
- **Forma de práctica y por qué**: **Práctica guiada basada en dilemas y casos cotidianos** (`multiple_choice`, `match_pairs`, `find_bug` en escenarios/políticas, `reorder` de protocolos).
- **Riesgo**: Bajo. Cuidar tono cercano, objetivo y práctico, sin sermones ni ambigüedad en las respuestas correctas.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Bajo-Medio.

### 12. Consumir APIs de IA (`consumir-apis-ia`)
- **Categoría**: IA (`ia`) · **Prerrequisitos**: `python`, `apis-rest` · **Orden catálogo**: 17
- **A quién va dirigido**: Estudiantes que ya manejan Python y APIs REST y quieren conectar un programa a un modelo de IA controlando costos, errores y formato de salida.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Tu primera llamada a una API de IA (6 lecciones)*: 1. De chat web a API: automatizar respuestas en tu app; 2. Claves de API (`API Key`) en variables de entorno, nunca en el código; 3. Estructura de una petición: modelo, mensajes (`system`/`user`) y respuesta; 4. Leer el texto devuelto y revisar los tokens usados; 5. Controlar longitud y costo (`max_tokens`, presupuesto); 6. Mini proyecto U1: Clasificador automático de mensajes de clientes de una bodega.
  - *Unidad 2 — Respuestas confiables en producción (6 lecciones)*: 7. Pedir salida estructurada en JSON y validarla; 8. Manejar errores reales: `401` (clave), `429` (límite), timeouts; 9. Reintentos con espera (*backoff*) sin saturar el servicio; 10. Proteger contra *prompt injection* en entradas del usuario; 11. Cuándo guardar respuestas en caché para ahorrar; 12. Mini proyecto U2: Asistente de resumen de pedidos con salida JSON validada y manejo de fallos.
- **Forma de práctica y por qué**: **Simulador HTTP/IA Mock en Worker** (extensión del `MockHttpRunner` creado en `apis-rest`, 100 % offline, sin claves reales ni costo) + práctica guiada.
- **Riesgo**: Medio. Debe ser 100 % agnóstico de marca/proveedor (cumpliendo la regla de `docs/CONTEXTO.md` de cero menciones a proveedores de IA específicos) y 100 % offline.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio.

### 13. Java (práctica guiada) (`java`)
- **Categoría**: Otros lenguajes (`lenguajes`) · **Prerrequisitos**: `fundamentos` · **Orden catálogo**: 19
- **A quién va dirigido**: Principiantes que quieren leer y entender Java (muy usado en empresas, bancos y backend) sin instalar JDK ni IDEs pesados.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Sintaxis estricta sin miedo (6 lecciones)*: 1. Qué es Java y anatomía de `main` y `System.out.println`; 2. Variables con tipo fijo (`int`, `double`, `String`, `boolean`); 3. Operaciones, concatenación y conversiones; 4. Decisiones con `if`, `else if` y `switch`; 5. Bucles `for` y `while` con contadores; 6. Mini proyecto U1: Calculadora de vuelto y descuento en caja.
  - *Unidad 2 — Clases, objetos y listas (6 lecciones)*: 7. Métodos: parámetros y tipo de retorno (`void` vs valor); 8. Qué es una clase y un objeto (el molde y las galletas); 9. Constructores y atributos (`this`); 10. Encapsulamiento básico (`private` y getters); 11. Arreglos y `ArrayList` para listas dinámicas; 12. Mini proyecto U2: Molde `Producto` y lista de compras de bodega en Java.
- **Forma de práctica y por qué**: **Práctica guiada sin ejecución** (`tap_fill`, `reorder`, `predict_output`, `find_bug`, `multiple_choice`, `match_pairs`). Ejecutar JVM en navegador/móvil offline no es viable por peso y memoria.
- **Riesgo**: Bajo. Cuidar que cada fragmento de código Java sea 100 % válido sintácticamente y sin ambigüedad.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio-Bajo.

### 14. C# (práctica guiada) (`csharp`)
- **Categoría**: Otros lenguajes (`lenguajes`) · **Prerrequisitos**: `fundamentos` · **Orden catálogo**: 20
- **A quién va dirigido**: Principiantes interesados en apps de escritorio Windows, backend .NET o videojuegos con Unity que buscan una entrada clara a C#.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Bases modernas de C# (6 lecciones)*: 1. `Console.WriteLine` y estructura limpia de C# moderno; 2. Tipos (`int`, `decimal` para dinero, `string`, `bool`) y `var`; 3. Interpolación de texto (`$"Total: S/ {total}"`); 4. Condicionales `if/else` y `switch`; 5. Bucles `for` y `foreach`; 6. Mini proyecto U1: Generador de boleta simple con `decimal`.
  - *Unidad 2 — Métodos, clases y colecciones (6 lecciones)*: 7. Métodos con retorno y parámetros claros; 8. Clases, propiedades (`get; set;`) y constructores; 9. `List<T>`: listas flexibles con tipo seguro; 10. Nulos seguros (`string?` y `??`); 11. Consultas expresivas con LINQ básico (`Where`, `Select`); 12. Mini proyecto U2: Filtro de pedidos pendientes con `List` y LINQ.
- **Forma de práctica y por qué**: **Práctica guiada sin ejecución** (6 tipos guiados + *Cámara lenta*). No es viable incluir el runtime .NET offline en la app.
- **Riesgo**: Bajo. Diferenciar bien su enfoque práctico de Java (uso de `decimal`, propiedades y LINQ).
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio-Bajo.

### 15. Kotlin (práctica guiada) (`kotlin`)
- **Categoría**: Otros lenguajes (`lenguajes`) · **Prerrequisitos**: `fundamentos` · **Orden catálogo**: 24
- **A quién va dirigido**: Personas que quieren acercarse al desarrollo Android moderno con un lenguaje conciso, legible y seguro contra errores de nulos.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Conciso y seguro desde el día 1 (6 lecciones)*: 1. `fun main()` y `println`: menos ceremonia que otros lenguajes; 2. `val` (fijo) vs `var` (cambiable) e inferencia de tipos; 3. Plantillas de texto (`"Hola, $nombre"`); 4. `if` como expresión y `when` (el menú limpio); 5. Seguridad contra nulos (`String?`, `?.` y `?:` Elvis); 6. Mini proyecto U1: Perfil de cliente de bodega a prueba de campos vacíos.
  - *Unidad 2 — Funciones, listas y data classes (6 lecciones)*: 7. Funciones con parámetros por defecto y nombrados; 8. Listas inmutables (`listOf`) vs mutables (`mutableListOf`); 9. Recorrer y filtrar con `for`, `filter` y `map`; 10. `data class`: guardar datos en una sola línea; 11. Rangos (`1..5`) y bucles legibles; 12. Mini proyecto U2: Resumen de ventas del día usando `data class` y `filter`.
- **Forma de práctica y por qué**: **Práctica guiada sin ejecución** (6 tipos guiados + *Cámara lenta*). No requiere JVM ni compilador Kotlin.
- **Riesgo**: Bajo. La seguridad contra nulos (`?.`, `?:`) necesita analogías muy claras (ej. *"caja con etiqueta: puede venir vacía"*).
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio-Bajo.

### 16. PHP (práctica guiada) (`php`)
- **Categoría**: Otros lenguajes (`lenguajes`) · **Prerrequisitos**: `fundamentos` · **Orden catálogo**: 22
- **A quién va dirigido**: Principiantes que quieren entender cómo funcionan miles de sitios web, tiendas y WordPress por detrás.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — PHP paso a paso (6 lecciones)*: 1. Etiquetas `<?php ?>` y `echo`: generar texto para la web; 2. Variables con `$` y tipos básicos; 3. Cadenas, concatenación con `.` e interpolación; 4. Condicionales `if/else` y comparación estricta (`===`); 5. Arreglos indexados y asociativos (`"pan" => 2.50`); 6. Mini proyecto U1: Lista de precios de bodega con arreglo asociativo.
  - *Unidad 2 — Funciones y formularios web (6 lecciones)*: 7. Recorrer datos con `foreach ($lista as $clave => $valor)`; 8. Funciones propias con tipos en PHP moderno; 9. Recibir datos de un formulario (`$_GET` y `$_POST`); 10. Limpiar salidas con `htmlspecialchars()` para evitar fallos; 11. Separar código en archivos con `require`; 12. Mini proyecto U2: Procesador seguro de un formulario de pedido de delivery.
- **Forma de práctica y por qué**: **Práctica guiada sin ejecución** (6 tipos guiados + *Cámara lenta*).
- **Riesgo**: Bajo. Enseñar PHP 8 moderno y buenas prácticas desde el inicio (comparación estricta `===` y escape básico, nunca patrones obsoletos).
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio-Bajo.

### 17. Go (práctica guiada) (`go`)
- **Categoría**: Otros lenguajes (`lenguajes`) · **Prerrequisitos**: `fundamentos` · **Orden catálogo**: 23
- **A quién va dirigido**: Estudiantes que quieren conocer un lenguaje rápido, simple y directo, muy valorado para servidores modernos y herramientas de consola.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Simplicidad radical (6 lecciones)*: 1. `package main`, `fmt.Println` y por qué Go tiene pocas reglas; 2. Declarar variables con `var` y atajo `:=`; 3. Tipos básicos y cero sorpresa (valores cero por defecto); 4. `if` y `switch` sin paréntesis innecesarios; 5. Un solo bucle para todo: `for` (clásico, tipo while y `range`); 6. Mini proyecto U1: Contador de entregas y total de pasajes de mototaxi.
  - *Unidad 2 — Estructuras, errores explícitos y concurrencia básica (6 lecciones)*: 7. Slices (listas dinámicas con `append`) y `map`; 8. Funciones con múltiples retornos (`valor, err`); 9. Manejo explícito de errores (`if err != nil`); 10. `struct`: agrupar datos de un producto o pedido; 11. Qué es una *goroutine* (hacer dos tareas a la vez con analogía de cocina); 12. Mini proyecto U2: Validador de pedido con `struct` y retorno `(total, err)`.
- **Forma de práctica y por qué**: **Práctica guiada sin ejecución** (6 tipos guiados + *Cámara lenta*).
- **Riesgo**: Bajo-Medio. Explicar `err != nil` y goroutines con analogías cotidianas muy limpias para no intimidar.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio-Bajo.

### 18. C++ (práctica guiada) (`cpp`)
- **Categoría**: Otros lenguajes (`lenguajes`) · **Prerrequisitos**: `fundamentos` · **Orden catálogo**: 21
- **A quién va dirigido**: Principiantes con curiosidad por entender cómo funciona la memoria de cerca, videojuegos, robótica o sistemas de alto rendimiento.
- **Temario propuesto (2 unidades · 12 lecciones)**:
  - *Unidad 1 — Fundamentos de C++ moderno (6 lecciones)*: 1. `#include <iostream>`, `main()` y `std::cout`; 2. Tipos estrictos (`int`, `double`, `bool`, `std::string`); 3. Constantes (`const`) y entrada/salida básica; 4. Condicionales `if/else` y operadores lógicos; 5. Bucles `for`, `while` y `for` de rango; 6. Mini proyecto U1: Calculadora de tarifas y descuentos con `const`.
  - *Unidad 2 — Funciones, vectores y referencias (6 lecciones)*: 7. Funciones con tipo de retorno y parámetros; 8. `std::vector`: la lista segura de C++ moderno; 9. Pasar por valor vs por referencia (`&`): fotocopia vs documento original; 10. Qué es una dirección de memoria (analogía del casillero numerado); 11. `struct` para modelar datos agrupados; 12. Mini proyecto U2: Inventario pequeño usando `struct`, `std::vector` y paso por referencia.
- **Forma de práctica y por qué**: **Práctica guiada sin ejecución** (6 tipos guiados + *Cámara lenta*). Compilar C++ offline en móvil no es viable.
- **Riesgo**: Medio. Referencias y memoria suelen ser el mayor obstáculo para principiantes; se enseñará **C++ moderno** (`std::string`, `std::vector`, `&`) evitando aritmética de punteros crudos.
- **Estimación**: 12 lecciones (~96 ejercicios) · **Trabajo**: Medio.

---

## 4. Plan de ejecución por lotes (orden aprobado + piloto)

Trabajaremos **un curso a la vez dentro de cada lote**, haciendo commit por curso y **deteniéndonos al cerrar cada lote** para revisión (lista de lecciones, 3 lecciones de muestra completas, resultados de validaciones y métricas de arranque/instalador/APK).

### Reglas operativas aprobadas
- **Piloto inicial**: completar primero **solo `como-funciona-internet`** (12 lecciones, portada única, 3 demos interactivas, validaciones, prueba de lectura con la persona de referencia y métricas) y **detenerse** antes de seguir con el resto del Lote 1.
- **Verificación de código con compiladores reales**: en lenguajes sin runner y en todo `predict_output`, verificar cada fragmento y su salida esperada con el compilador/intérprete real disponible en desarrollo (`node`, `python`, `javac`, `dotnet`, `g++`, `go`, `kotlinc`, `php`). Lo que no se pueda verificar se registra en `docs/codigo-sin-verificar.md` y el curso queda en **Beta** (nunca `disponible`).
- **TypeScript**: antes de implementar `typescript`, medir peso y tiempo de carga del compilador real de TypeScript en carga diferida local frente a verificación ligera y presentar cifras + recomendación. Si resulta demasiado pesado, sale como **Beta** con práctica guiada.
- **APIs REST y APIs de IA**: en `apis-rest`, la práctica principal es una **herramienta visual de peticiones** (método, ruta, cabeceras, cuerpo, respuesta) sin exigir JavaScript (`fetch` solo al final). Para `consumir-apis-ia`, diseñar un módulo `requests` simulado dentro de Pyodide conectado al `MockHttpRunner` y estimar esfuerzo antes de implementarlo.
- **Marcas y emblemas**: prohibido usar logos oficiales o mascotas de terceros (Java, Go, Kotlin, React, MongoDB, etc.); todas las portadas llevan emblemas genéricos propios en estilo Cerámica Botánica.
- **Contenido sensible (IA y Seguridad)**: evitar datos que caduquen (tamaños de contexto, precios, nombres de modelos comerciales) y recomendar prácticas vigentes (**bcrypt** o **Argon2** para contraseñas, nunca MD5 ni SHA simple).
- **Prerrequisitos y plan**: los prerrequisitos son **solo recomendados** (nunca bloquean abrir un curso). Cada `config.ts` incluye `plan: 'free' | 'pro'` (todos `'free'` por ahora, sin lógica de bloqueo).
- **Prueba móvil y tamaños**: los simuladores/runners nuevos se prueban también en WebView Android (APK debug) cuando haya dispositivo/emulador; si no, se marcan como *"no probado en móvil"* con checklist manual. Se mide tamaño de bundle, arranque, instalador Windows y APK antes y después de cada lote.

| Lote | Cursos / tareas incluidas | Lecciones | Infraestructura adicional necesaria | Complejidad estimada |
| --- | --- | :---: | --- | --- |
| **Piloto (inicio Lote 1)** | 1. `como-funciona-internet` | 12 | 3 micro-demos visuales interactivas (lazy) + `plan: 'free'` en los 24 configs. | Media |
| **Resto Lote 1** | 2. `ia-principiantes`<br>3. `modelado-bd` | 24 | Simulador conceptual IA + `PRAGMA foreign_keys = ON` en `sql.js` + categoría `IA` en selector. | Media |
| **Lote 2** | 4. `prompts-efectivos`<br>5. `etica-ia`<br>6. `typescript` | 36 | Comparador de prompts offline + medición previa de compilador TS lazy vs verificación ligera. | Media |
| **Lote 3** | 0. `MockHttpRunner` (tarea aparte con tests)<br>7. `apis-rest`<br>8. `nosql` | 24 | `MockHttpRunner` + herramienta visual de peticiones HTTP + simulador de colecciones NoSQL en Worker. | Alta |
| **Lote 4** | 9. `node-express`<br>10. `auth-seguridad`<br>11. `consumir-apis-ia` | 36 | Adaptador Express en memoria + laboratorio seguro (bcrypt/Argon2, tokens) + módulo `requests` simulado en Pyodide (con estimación previa). | Alta |
| **Lote 5** | 12. `react` | 12 | Sandbox ligero de componentes JSX en iframe (lazy). | Alta |
| **Lote 6 — Lenguajes Guiados I** | 13. `java`<br>14. `csharp`<br>15. `php` | 36 | Contenido + portadas propias + verificación con compiladores reales + categoría `Otros lenguajes`. | Media-Baja |
| **Lote 7 — Lenguajes Guiados II y Cierre** | 16. `kotlin`<br>17. `go`<br>18. `cpp` | 36 | Contenido + portadas propias + verificación con compiladores reales + ajuste de franja *"Próximamente"* + auditoría final. | Media-Baja |

**Total acumulado al finalizar los 7 lotes**: **24 cursos** (6 actuales + 18 nuevos) · **276 lecciones** · **~2 208 ejercicios**, con carga diferida por curso y cobertura completa de las 4 rutas sugeridas (`Desarrollador web`, `Backend`, `Datos`, `IA aplicada`).

---

## 5. Impacto en selector, glosario, insignias y rendimiento

- **Selector (`CourseSelectorModal.tsx` y `CourseCoverArt.tsx`)**:
  - Se conserva intacto el diseño de *Galería de portadas* (panel `960 px`, Hero *Curso actual*, fila *Tu ruta*, cuadrícula por categorías, hoja inferior en móvil).
  - Se añaden 18 identidades visuales únicas en `COURSE_VISUALS` + 18 emblemas SVG en relieve en `CourseEmblemSvg` (colores diferenciados y sin repetir ningún emblema).
  - Al habilitar el primer curso de `ia` (Lote 4) y el primero de `lenguajes` (Lote 6), se agregan sus respectivos grupos en `CATEGORY_GROUPS`.
  - Cuando no queden cursos en `proximamente` (Lote 7), la franja *"Próximamente"* oculta el contador vacío y muestra un mensaje limpio de catálogo completo (o se oculta limpiamente según prefieras).
- **Glosario, insignias y rutas**: cada curso agrega sus términos al glosario acumulado, su insignia de finalización de curso y se integra en `LEARNING_ROUTES` (`content/categories.ts`).
- **Rendimiento (arranque)**: antes del Lote 1 se tomará la línea base (`npm run build` — tamaño del chunk inicial `index-*.js` y tiempo de carga inicial en navegador), verificando tras cada lote que los nuevos cursos queden en chunks separados vía `UNIT_LOADERS` sin degradar el arranque.
