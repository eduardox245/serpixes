# Identidad Visual Oficial — Serpixes

**Dirección única:** *Cartas y Stickers sobre Modo Oscuro Limpio*
**Público:** Jóvenes de 12 a 18 años que quieren aprender a programar para crear sistemas útiles en la vida diaria, en sesiones cortas.
**Sensación:** Divertida, clara y sincera — el orden y contraste en modo oscuro de Spotify, el peso táctil de Duolingo y la satisfacción de cartas/stickers coleccionables de Soul Knight y Clash Royale. Decoración moderada.

---

## 1. Color: 1 principal y 1 de acento

Superficies neutras predeterminadas (**Modo Oscuro protagonista**):
- Fondo base: `#11131A` (grafito oscuro limpio, sin tinte neón)
- Superficie de carta: `#1A1D29`
- Borde de carta: `#2B3042`
- Texto principal / secundario: `#F4F6FB` / `#9CA3B8`

### Color principal (Acción y Progreso): Verde Menta Byte — `#19E3A0`
- **Por qué:** Nace directamente del cuerpo de Byte y ofrece contraste inmediato sobre grafito oscuro (similar al rol del verde en Spotify). Cuando un estudiante tiene pocos minutos al día, su ojo debe encontrar en menos de un segundo el botón para empezar la lección, su avance y sus aciertos.

### Color de acento (Coleccionables, Módulos y Pro): Violeta Gorro — `#8B5CF6`
- **Por qué:** Viene del gorro de Byte y se reserva exclusivamente para jerarquía de módulos, cartas coleccionables/stickers especiales y el universo Pro. Al no competir con el verde de acción, el usuario distingue sin leer qué es "avanzar ahora" (verde) y qué es "colección o extra" (violeta).

*(Los colores semánticos de estado —rojo `#F43F5E` para error/Byte enojado y ámbar `#F59E0B` para racha/moneda— se usan solo en feedback puntual, nunca como tema de pantalla).*

---

## 2. Regla única de forma (Cartas + Stickers)

- **Escala fija de radios (solo 3 valores):**
  - `12 px`: chips, etiquetas y bloques de código.
  - `18 px`: cartas de contenido, módulos y botones principales.
  - `999 px`: píldoras de estado y la monedita flotante del Pase Pro.
- **Bordes y relieve táctil:** Toda carta o botón interactivo usa borde sólido de `1.5 px` y un **labio inferior sólido de `4 px`** (en tono más oscuro del mismo color) en lugar de sombras difusas pesadas. Al presionar, el botón desciende `3 px` simulando una ficha física de juego.
- **Stickers (Byte, medallas y emblemas de curso):** Se presentan con silueta limpia y contraste directo sobre la carta oscura, sin halos borrosos.
- **Inicio sin scroll:** Arriba solo viven los 4 elementos esenciales — selector de curso, lección actual con su botón de inicio, el camino de aprendizaje visible y la monedita del Pase Pro.

---

## 3. Regla única de movimiento

- **Qué SÍ se anima:**
  1. **Respuesta táctil inmediata:** al tocar botones y cartas (`scale 0.97` + colapso del labio inferior en ~`120 ms`).
  2. **Reacciones de Byte:** aliento al primer error, cuerpo rojo y cara enojada tras varios fallos seguidos, salto feliz al resolverlo y estados de racha.
  3. **Hitos reales:** desbloqueo de cartas/medallas, logros grandes y cierre de curso.
- **Qué NUNCA se anima:**
  - Enunciados de ejercicios, bloques de código, explicaciones teóricas ni fondos mientras el usuario está leyendo o pensando.
  - Nada de elementos flotando o parpadeando sin parar compitiendo con la pregunta activa.

---

## 4. Tres cosas que Serpixes NO hará visualmente

1. **Nada de estética gamer neón ni brillos arcoíris:** prohibidos los bordes `glow` multicolor, degradados chillones en cada tarjeta o lluvia constante de partículas.
2. **Ni infantil ni corporativa/académica:** cero pasteles lavados que hagan sentir al público de 12–18 años en una app infantil, y cero pantallas planas tipo manual escolar o formulario de banco sin tacto.
3. **No enterrar la primera lección:** nunca colocar tarjetas promocionales, misiones secundarias ni bloques opacos encima del botón principal de aprendizaje en la pantalla de inicio.

---

## 5. Composición única por pestaña (máx. 1 cuadrícula uniforme)

### Inicio — Mapa vertical de ruta
```text
[ JS · JavaScript v ]        🔥 4   💎 120   (☀)
────────────────────────────────────────────────
  MÓDULO 1 · 25%          [GUÍA]  (Moneda PRO)
  Datos y decisiones
                                 ● (Lección 1 ✓)
                          ╭─────╯
                     ( Byte ) ──▶ [▶ EMPEZAR LECCIÓN 2]
                          ╰─────╮
                                 ○ (Lección 3)
                                 ○ (Lección 4)
                          ╭─────╯
                      [ 🎁 Cofre del Módulo ]
```
- Arriba sin scroll solo los 4 esenciales (selector de curso, lección actual con botón menta, camino visible y monedita Pro).

### Práctica — Consola / Taller de código
```text
PRÁCTICA                           [ ⚡ Reto 2 min ]
┌──────────────────────────────────────────────────┐
│ ● ● ●  serpixes-lab ~ terminal                   │
│ $ run duelo.ts   |  $ fix bugs.py                │
│ ──────────────────────────────────────────────── │
│ > Abrir Terminal Linux & Git            [ ▶ ]    │
│ > Laboratorio libre (8 lenguajes)       [ ▶ ]    │
│ > Rayos X paso a paso                   [ ▶ ]    │
└──────────────────────────────────────────────────┘
DESAFÍOS RÁPIDOS (carrusel horizontal táctil)
[ ⚔ Duelo 5r ]  [ 🐞 Caza Bugs ]  [ ⚡ Relámpago ] ▶

REPASO PERSONAL (fila compacta)
↺ Tus 3 errores   ·   📖 Guía   ·   🗂 Glosario
```
- Taller de código arriba + carrusel horizontal de desafíos rápidos + tira compacta de repaso abajo.

### Tienda — Vestidor vivo de Byte
```text
TIENDA                                      💎 240
┌──────────────────────────────────────────────────┐
│                 (  BYTE EN VIVO  )               │
│               con prenda equipada                │
│        "Gorro Hacker · Equipado"    [ Probar ]   │
└──────────────────────────────────────────────────┘
[ Gorros ]   [ Auras ]   [ Fondos ]   [ Poderes ]
┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐
│  🎩    │  │  🎧    │  │  👑    │  │  🕶    │  ▶
│  40 💎 │  │  65 💎 │  │  PRO   │  │  50 💎 │
└────────┘  └────────┘  └────────┘  └────────┘
        [  EQUIPAR / COMPRAR (65 💎)  ]
```
- Escenario fijo superior con Byte reaccionando al probarte ítems + banda horizontal de cartas abajo.

### Logros — Álbum de estampas (única cuadrícula uniforme)
```text
LOGROS · 9 / 26 cartas           [Misiones] [Ligas]
━━━━━━━━━━━━━━━━━━░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 35%
┌─────────┐   ┌─────────┐   ┌─────────┐
│ ★ ORO   │   │ ★ PLATA │   │  [ ? ]  │
│ Racha 7 │   │ 1er Bug │   │ 500 XP  │
└─────────┘   └─────────┘   └─────────┘
```
- Única cuadrícula 3 columnas tipo álbum coleccionable; bloqueadas como siluetas limpias sin spoilers.

### Perfil — Carnet de Desarrollador + Bitácora
```text
┌──────────────────────────────────────────────────┐
│ (Byte)  EDUARDO · Nivel 7          [⚙ Ajustes]   │
│         🔥 4 días   ⚡ 1,240 XP   🏅 9 cartas    │
└──────────────────────────────────────────────────┘
TU BITÁCORA (últimos 28 días)
■ ■ □ ■ ■ ■ □   ■ ■ ■ □ ■ ■ ■   (hoy: +80 XP)

CURSOS EN MARCHA
JS   JavaScript     ████████░░░░  68%
PY   Python         ███░░░░░░░░░  25%
```
- Carnet compacto + mapa de actividad de 28 días + barras simples de progreso, sin duplicar Pro ni diplomas bloqueados.

