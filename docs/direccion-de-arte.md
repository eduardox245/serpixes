# Dirección de Arte — Serpixes

## 1. Análisis: qué hace excelente a una app de aprendizaje (y qué la vuelve genérica)

Las aplicaciones de aprendizaje de primer nivel (de idioma, música, diseño o código) se sienten adictivas y tranquilas a la vez porque resuelven cinco problemas antes de decorar un solo píxel:

1. **Jerarquía inequívoca (una sola cosa manda)**: al abrir la pantalla, el ojo sabe en menos de medio segundo dónde tocar. No compiten cinco tarjetas del mismo peso: hay un protagonista claro (la siguiente lección) y todo lo demás acompaña con menor contraste.
2. **Ritmo visual y respiro**: alternan zonas densas (acción, contenido) con zonas abiertas (espacio en blanco o ilustración serena). El minimalismo de alto nivel no es "dejar la pantalla vacía", sino quitar ruido para que cada detalle —un icono, una curva, la mascota, un cofre— tenga peso y sentido.
3. **Recompensa tangible, no solo números**: completar una lección debe *sentirse* físicamente en el mundo de la pantalla. Un camino que se ilumina, un sello que se estampa, una pieza que encaja o una mascota que reacciona dan satisfacción inmediata; sumar `+20 XP` en texto plano no.
4. **Claridad sin infantilizar**: un adulto que aprende desde cero necesita textos legibles, contraste alto (AA), botones generosos (≥ 48 px) y cero jerga innecesaria, envueltos en una estética cuidada que le dé orgullo abrir en público.
5. **Personalidad propia y coherente**: el personaje, el camino, la tipografía y el color hablan el mismo idioma. Si quitas el logotipo, sigues reconociendo de qué app se trata.

### Qué convierte una interfaz en genérica (o "hecha con plantilla")
- **Paleta "tech por defecto"**: fondo azul marino oscuro con bordes turquesa/morado neón y resplandores (`box-shadow` luminoso) en cada tarjeta.
- **Tableros bento de tarjetas iguales**: rectángulos del mismo radio, mismo borde de 1 px y mismo fondo compitiendo entre sí sin jerarquía.
- **Camino desconectado**: círculos idénticos unidos por una línea fina que podría ser de cualquier app.
- **Ilustración pegada**: dibujos tipo clip-art o fondos con corte recto horizontal que no dialogan con el lienzo.
- **3D inflado de plástico**: volúmenes exagerados tipo globo que chocan con la tipografía limpia y envejecen rápido.

---

## 2. Tres propuestas conceptuales para Serpixes

En las tres propuestas se conserva intacta a **Byte** (serpiente joven menta `#38DAA0`, barriga crema `#FFF3D4`, gorro morado `#7B5CE6` con parche naranja) y la arquitectura funcional de Serpixes. Todas funcionan en modo claro y oscuro, en móvil (`390×844`), tablet y escritorio (`1280×800`), a 60 fps y con áreas táctiles de 48 px.

---

### Concepto A — **Cuaderno Botánico** *(Editorial táctil y orgánico)*

- **Idea en 3 frases**: Serpixes se siente como un cuaderno de campo ilustrado en papel crema de algodón, donde aprender a programar es tan cercano y agradable como abrir un libro hermoso. El camino es una senda orgánica de arena y tinta que florece con pequeñas hojas y sellos cerámicos conforme avanzas. Byte habita el cuaderno como tu compañera de escritorio, destacando de forma natural sobre los tonos cálidos de papel y botánica.
- **Camino de lecciones**: Senda serpenteante ancha con textura sutil de papel y borde de tinta suave. El tramo recorrido se tiñe de verde esmeralda con trazos botánicos discretos; el pendiente queda en arena clara. Los nodos son **sellos de cerámica mate** con base táctil (no 3D inflado), icono grabado único por lección y título limpio sin truncar en el nodo activo.
- **Unidades y cursos**: Cada unidad abre con una **viñeta panorámica en gouache editorial** con borde orgánico fundido al papel (sin cortes rectos): claro del bosque, invernadero de vidrio, taller de tinta. Cada curso cambia el sello de color natural (salvia, terracota, índigo tinta, ocre miel, ciruela) y su pequeña flora característica.
- **Al completar una lección**: El sello se estampa con rebote elástico, un trazo líquido de tinta verde avanza por la senda hasta el siguiente nodo, brotan 3 hojitas doradas y Byte celebra con un salto junto al nuevo sello.
- **Paleta**:
  - *Claro*: Lienzo papel lino `#FAF5EC`, superficie `#FFFDF9`, senda vacía `#E8DFCE`, progreso esmeralda `#1E9E6E`, CTA terracota `#E05A3F` (texto blanco), texto carbón `#1F2421`, secundario `#5E665F`, acento miel `#E5A92E`.
  - *Oscuro*: Pizarra musgo `#161B18`, superficie `#1F2622`, senda vacía `#2E3731`, progreso menta `#38D69A`, CTA coral `#F27057` (texto `#240D08`), texto marfil `#F5F1E8`, secundario `#9CA69E`, acento miel `#F2BA49`.
- **Tipografía**: `Bricolage Grotesque` (títulos con calidez editorial) + `Figtree` (lectura sin fatiga) + `JetBrains Mono` (código).
- **Estilo de ilustración**: Gouache editorial plano con micro-grano de papel y líneas finas cálidas.
- **Por qué encaja con Byte y adultos principiantes**: Elimina la frialdad intimidating del "código oscuro" y hace que estudiar se sienta cálido, maduro y placentero; además, el menta y morado de Byte brillan sobre papel crema sin saturar la vista.

---

### Concepto B — **Serpiente de Cerámica** *(Escamas modulares / Bauhaus lúdico)*

- **Idea en 3 frases**: El propio camino *es* una serpiente estilizada y arquitectónica hecha de segmentos suaves que serpentean por la pantalla. Cada lección es una escama modular que encaja físicamente en el cuerpo, convirtiendo el avance del usuario en una pieza de diseño viva y coleccionable. Combina la limpieza del diseño gráfico suizo con la calidez táctil de piezas de cerámica mate.
- **Camino de lecciones**: Un cuerpo continuo y serpenteante formado por **segmentos/escamas redondeadas** en curva S. Las escamas completadas lucen esmalte turquesa-menta con un patrón geométrico discreto y marca de verificación; la escama actual sobresale en **mandarina cálido** con Byte posada encima; las bloqueadas son piezas de arcilla clara sin ruido visual. Entre unidades aparecen **anillos dorados de "Muda de piel"** como cofres de recompensa.
- **Unidades y cursos**: Cada unidad comienza con una cabecera arquitectónica limpia y una mini-composición geométrica integrada (arcos, bloques y líneas limpias, sin clip-art). Cada curso tiene su propia firma cromática de esmalte (esmeralda, cobalto limpio, mandarina, ciruela, ocre, jade).
- **Al completar una lección**: La escama encaja con un "clic" táctil, una onda de brillo recorre las escamas previas como el movimiento real de una serpiente, el siguiente anillo se desbloquea girando suavemente y Byte se desliza hacia el nuevo tramo.
- **Paleta**:
  - *Claro*: Lienzo arena limpia `#F6F4EF`, superficie blanco tiza `#FFFFFF`, arcilla vacía `#E4E0D5`, progreso esmalte `#0FA97F`, CTA mandarina `#F46B2A` (texto blanco), texto grafito `#181A20`, secundario `#636875`, acento sol `#F5B727`.
  - *Oscuro*: Grafito cálido `#14151A`, superficie `#1E2028`, arcilla oscura `#2E313D`, progreso menta `#2FE0A8`, CTA mandarina `#FF7E42` (texto `#241005`), texto tiza `#F5F6FA`, secundario `#989EAA`, acento sol `#FFC43D`.
- **Tipografía**: `Bricolage Grotesque` (peso semibold/extrabold) + `Figtree` + `JetBrains Mono`.
- **Estilo de ilustración**: Geometría editorial limpia, formas puras, sombreado plano de dos tonos y acabado mate de cerámica/madera (cero 3D plástico).
- **Por qué encaja con Byte y adultos principiantes**: Es la identidad más inconfundible de las tres —el camino *es* una serpiente sin parecer un dibujo infantil— y su claridad geométrica transmite orden y precisión, ideal para aprender lógica y programación.

---

### Concepto C — **Terrario Solar** *(Sendero de piedra y luz / Aventura serena)*

- **Idea en 3 frases**: Un mundo luminoso de terrazas de piedra clara, musgo vivo y luz de sol cálida donde Byte recorre un sendero real en cada curso. Minimalista en la interfaz y vivo en la atmósfera: la luz direccional y pequeños farolillos marcan tu recorrido sin saturar la pantalla con tarjetas. En modo oscuro se transforma en una noche tibia iluminada por farolillos ámbar, nunca en un tablero azul neón.
- **Camino de lecciones**: Un **sendero ancho de losas de piedra cálida** que serpentea con perspectiva suave. El tramo completado se llena de luz jade y musgo fresco con un pequeño farolillo encendido a un lado; la losa actual destaca en coral solar con sombra proyectada limpia y Byte animada junto a ella; las pendientes son losas de piedra arena en calma.
- **Unidades y cursos**: Cada unidad es una **terraza del paisaje** con cielo suave fundido sin cortes al lienzo y un hito arquitectónico mínimo (un arco de piedra, un puente, un invernadero). Cada curso tiene su propia atmósfera de luz natural (mañana clara, tarde dorada, oasis verde, atardecer terracota).
- **Al completar una lección**: La losa se ilumina con un destello cálido, el farolillo lateral prende su luz dorada, la estela de jade avanza suavemente por la piedra y Byte salta celebrando sobre la terraza.
- **Paleta**:
  - *Claro*: Lienzo marfil solar `#FBF8F1`, superficie `#FFFFFF`, piedra arena `#E9E2D2`, progreso jade `#1CA87B`, CTA coral solar `#F06449` (texto blanco), texto tinta `#1E2530`, secundario `#5D6775`, acento sol `#F2B738`.
  - *Oscuro*: Basalto cálido `#17191E`, superficie `#21242B`, piedra sombra `#323742`, progreso menta luna `#36D6A2`, CTA coral `#FF785E` (texto `#260D09`), texto marfil `#F6F2E9`, secundario `#A3ABB8`, acento farol `#F5C04A`.
- **Tipografía**: `Bricolage Grotesque` + `Figtree` + `JetBrains Mono`.
- **Estilo de ilustración**: Planos limpios de luz y sombra direccional cálida (inspirado en arquitectura mediterránea e ilustración de paisajes minimalistas), bordes nítidos y cero ruido.
- **Por qué encaja con Byte y adultos principiantes**: Transmite calma, aventura y recompensa diaria; la sensación de "encender el camino" convierte el hábito de practicar 5 minutos al día en un ritual visual muy gratificante.

---

## 3. Recomendación del Director de Arte

**Recomendación principal: Concepto B ("Serpiente de Cerámica") con un toque de calidez editorial del Concepto A ("Cuaderno Botánico").**

¿Por qué?
- El **Concepto B** resuelve el problema más difícil de una app de aprendizaje: tener un camino que nadie más tiene. Hacer que el propio camino sea una serpiente estilizada de escamas modulares da identidad instantánea, encaja al 100 % con Byte y se mantiene impecable en móvil y escritorio sin depender de paisajes complejos que puedan cortarse.
- Tomar la **calidez de papel crema y la suavidad orgánica del Concepto A** (para las cabeceras de unidad y los detalles de recompensa) evita que el diseño geométrico se sienta frío.
- El **Concepto C** es una gran alternativa si prefieres priorizar una atmósfera de viaje/paisaje más escénica sobre el minimalismo gráfico.
