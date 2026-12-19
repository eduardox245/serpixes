# Guía de Estilo — Serpixes ("Cerámica Botánica")

> Dirección visual aprobada: mezcla de **Serpiente de Cerámica** (estructura modular de escamas en curva S con acabado mate táctil) y **Cuaderno Botánico** (papel crema de algodón cálido, tinta esmeralda y pequeños brotes orgánicos que celebran el avance).

---

## 1. Paleta de color (Claro y Oscuro)

### Modo Claro — *Papel de Algodón y Cerámica*
| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--bg-canvas` | `#FAF5EC` | Lienzo principal (papel crema cálido, nunca blanco puro) |
| `--bg-sidebar` | `#F3EBDD` | Barra lateral estrecha de escritorio |
| `--bg-surface` | `#FFFDF8` | Tarjetas suaves, modales, sellos completados |
| `--bg-surface-muted` | `#EFE6D6` | Controles secundarios, campos inactivos |
| `--border-subtle` | `#E3D8C5` | Separadores mínimos |
| `--trail-empty` | `#E5DCCB` | Segmentos de arcilla mate pendientes |
| `--trail-empty-depth` | `#CFC3AE` | Borde inferior táctil de arcilla |
| `--trail-progress` | `#169E74` | Escamas esmaltadas completadas y progreso |
| `--trail-progress-depth` | `#0F7A59` | Borde inferior táctil de cerámica esmeralda |
| `--trail-locked` | `#D7CCB8` | Nodos bloqueados |
| `--action-primary` | `#E85D3B` | **Único CTA principal** (terracota-mandarina vivo) |
| `--action-primary-depth` | `#BD4225` | Borde inferior táctil del CTA (3–4 px) |
| `--action-primary-text` | `#FFFFFF` | Texto sobre CTA principal (contraste AA+) |
| `--accent-warm` | `#EBB134` | Anillo "Muda de piel", estrellas y miel botánica |
| `--accent-warm-depth` | `#BD8719` | Borde inferior dorado mate |
| `--text-primary` | `#1E2220` | Tinta carbón cálida (contraste > 12:1 sobre `#FAF5EC`) |
| `--text-secondary` | `#5B625D` | Texto secundario (contraste > 5.4:1 AA) |
| `--text-muted` | `#7A807B` | Etiquetas discretas y metadatos |

### Modo Oscuro — *Pizarra Musgo y Esmalte Nocturno*
*(Diseñado independientemente; nunca es el modo claro invertido ni azul marino neón.)*
| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--bg-canvas` | `#151817` | Lienzo principal basalto-musgo cálido |
| `--bg-sidebar` | `#101312` | Barra lateral estrecha |
| `--bg-surface` | `#1E2220` | Superficies elevadas limpias |
| `--bg-surface-muted` | `#262B28` | Controles secundarios |
| `--border-subtle` | `#303733` | Separadores mínimos |
| `--trail-empty` | `#2C322F` | Arcilla oscura mate |
| `--trail-empty-depth` | `#1F2422` | Borde inferior táctil oscuro |
| `--trail-progress` | `#32D69D` | Esmalte menta vivo en modo oscuro |
| `--trail-progress-depth` | `#1FA375` | Borde inferior esmeralda |
| `--trail-locked` | `#3B423E` | Nodos bloqueados |
| `--action-primary` | `#F57352` | CTA principal coral-mandarina |
| `--action-primary-depth` | `#C74D30` | Borde inferior táctil |
| `--action-primary-text` | `#240C06` | Texto oscuro de alto contraste sobre CTA |
| `--accent-warm` | `#F2BE49` | Dorado cálido de hitos y estrellas |
| `--text-primary` | `#F4EFE6` | Tinta marfil cálida |
| `--text-secondary` | `#A4ADA7` | Texto secundario AA |

### Colores funcionales fijos
- **Acierto**: `#169E74` (claro) / `#32D69D` (oscuro)
- **Error**: `#DF434F`
- **Racha**: `#F07C22`
- **Gemas**: `#2F86EB`
- **Vidas**: `#E85468`

---

## 2. Tipografía (woff2 locales)
- **Títulos y marca (`--font-display`)**: `Bricolage Grotesque` (pesos 700–800, tracking `-0.02em`). Marca `Serpixes` siempre en formato normal (sin mayúsculas con degradado).
- **Cuerpo e interfaz (`--font-sans`)**: `Figtree` (pesos 500–800). Tamaño base ≥ 14–16 px; respeta el tamaño de fuente del sistema.
- **Código (`--font-mono`)**: `JetBrains Mono` (pesos 500–700).

---

## 3. Formas, Luz, Sombra y Grosor de Línea
- **Radios**: botones y pastillas `14–16 px`, tarjetas `20–24 px`, sellos y anillos `9999px` (o cuadrado redondeado `18 px` para el segmento activo).
- **Luz y volumen**: acabado **cerámica mate** (máximo 2 tonos planos + brillo especular sutil de 1.5 px en el borde superior; **prohibido** el 3D inflado tipo globo, los resplandores neón y los gradientes decorativos).
- **Tactilidad**: los botones principales y segmentos interactivos tienen un borde inferior plano más oscuro de `4 px` que se hunde `2 px` al presionar (`active:translate-y-[2px]`).
- **Grosor de línea**: iconos de interfaz en `2.0–2.2 px` con remates redondeados (`strokeLinecap="round"`, `strokeLinejoin="round"`). Ilustraciones cerámicas con contorno uniforme `2 px` en un tono más oscuro del propio material.

---

## 4. El Camino: "Serpiente de Cerámica Botánica"
- **Geometría**: una curva S continua dividida en **segmentos modulares de cerámica** que encajan con juntas limpias de `4 px` (como las vértebras/escamas de una serpiente estilizada).
- **Tramo completado**: segmentos esmaltados en `--trail-progress` con incrustaciones geométricas de rombo en relieve suave y pequeños **brotes botánicos** (hojas en salvia y miel) asomando en los codos exteriores de la curva.
- **Lección actual**: pieza cerámica cuadrada-redondeada (`74×68 px`) en `--action-primary` con icono propio de la lección, pulso discreto, título completo debajo (nunca truncado) y **Byte** (`118 px`) descansando justo al costado.
- **Hitos**: anillo dorado tallado **"Muda de piel"** entre unidades y **Cofre de cerámica** / **Meta del curso** al cierre.
- **Segmentos bloqueados**: arcilla mate `--trail-empty` con candado minimalista y cero texto distractor.

---

## 5. Movimiento y Sonido
- **Física**: resortes suaves (`stiffness: 300–360, damping: 24–28`) únicamente sobre `transform` y `opacity` a 60 fps.
- **Respeto a accesibilidad**: todas las animaciones continuas (pulso, entrada escalonada, onda en escamas) se desactivan automáticamente si `reducedMotion` o `prefers-reduced-motion: reduce` están activos.
- **Sonido y háptica**: clic cerámico seco al seleccionar, acorde cálido al completar y vibración háptica corta en móvil.

---

## 6. Reglas de uso (Qué SÍ y qué NO)
- **SÍ**: máximo 3 colores vivos simultáneos por pantalla; un solo botón principal coral; separación mediante espacio en blanco y tono de superficie; áreas táctiles ≥ `48 px`; contraste mínimo AA.
- **NO**: fondos azul marino, acentos neón, bordes con resplandor, tableros bento de tarjetas idénticas, tarjetas dentro de tarjetas, emojis como iconos de UI, textos cortados con `…` en el nodo actual.
