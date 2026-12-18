# Sistema de Diseño — Serpixes (Paleta "3A")

> Fuente única de verdad en código: `src/styles/theme.css`.

## 1. Principios visuales
- **Juguetona, colorida y firme**: estética moderna con botones táctiles gruesos (`border-b-4` que se hunden al presionar), radios de `14 px` a `20 px`, y contraste claro entre fondo y tarjetas.
- **Cero plantilla genérica**:
  - Eliminado el fondo azul marino con acento azul en todo.
  - Eliminados los resplandores azules (`ring-4` / `shadow` neón) en selección, nodos y huecos de código.
  - Eliminado el glassmorphism (`backdrop-blur`) y los gradientes decorativos.
  - Eliminada la monotonía de tarjetas idénticas e interruptores azules repetidos.
- **Un solo set de iconos**: `lucide-react` en toda la app. Cero emojis como iconos de interfaz.

## 2. Paleta "3A" (Modo Claro y Modo Oscuro independientes)

| Rol fijo | Claro | Oscuro | Uso |
|---|---|---|---|
| Fondo (`--bg-canvas`) | `#EAF0FF` | `#12152A` | Fondo base (nunca blanco puro en claro) |
| Superficie (`--bg-surface`) | `#F8FAFF` | `#1D2140` | Tarjetas estándar, barras y navegación |
| Superficie elevada (`--bg-surface-elevated`) | `#FFFFFF` | `#262B52` | Modales, tarjetas destacadas, botones secundarios |
| Borde (`--border-subtle`) | `#CBD6F5` | `#2E3466` | Separadores suaves y contornos |
| Texto principal (`--text-primary`) | `#18214A` | `#F1F3FF` | Títulos y lectura principal (contraste AA+) |
| Texto secundario (`--text-secondary`) | `#626C9C` | `#98A0C8` | Subtítulos, descripciones y metadatos |
| **Primario azul** (`--brand-primary`) | `#2672F0` (texto `#FFFFFF`) | `#3D8BFF` (texto `#0A0F26`) | Selección activa, pestañas y lección actual |
| **Secundario violeta** (`--brand-secondary`) | `#6A4FE8` | `#7C63FF` | Unidades, barras de progreso y tarjetas de aprendizaje |
| **Acción principal naranja** (`--action-primary`) | `#F27A0E` (texto `#2A1500`) | `#FF8A24` (texto `#2A1500`) | Botón CTA principal (uno por pantalla) |
| **Amarillo** (`--accent-streak`, `--accent-gems`) | `#F2A600` | `#FFC93C` | Racha, gemas, XP y coronas de maestría |
| **Rojo** (`--accent-hearts`, `--semantic-danger`) | `#E8434F` / `#D93B4A` | `#FF5A6E` | Vidas y feedback de error |
| **Verde** (`--semantic-success`) | `#15935F` | `#34D399` | Aciertos, lecciones completadas y modo sin vidas |

## 3. Tipografía local (`woff2`)
Empaquetada localmente vía `@fontsource-variable` (100 % offline):
- **Títulos (`--font-display`)**: `Bricolage Grotesque Variable`
- **Cuerpo (`--font-sans`)**: `Figtree Variable`
- **Código (`--font-mono`)**: `JetBrains Mono Variable`

## 4. Variedad de componentes y controles
- **Botones (`src/shared/components/Button.tsx`)**: variantes `primary` (naranja táctil), `secondary`, `violet`, `success`, `danger`, `ghost`; área táctil mínima de `48 px` (`md`/`lg`) y hundimiento físico al presionar.
- **Tarjetas (`src/shared/components/Card.tsx`)**: 5 variantes (`default`, `elevated`, `featured` con acento violeta, `tinted`, `interactive`) para diferenciar jerarquías.
- **Ajustes (`src/features/profile/ProfileView.tsx`)**:
  - Apariencia con tarjetas de vista previa (muestras reales de claro, oscuro y sistema).
  - Meta diaria con chips táctiles violeta.
  - Sonido, música y vibración como mosaicos interactivos con colores semánticos distintos.
  - Modo de estudio como selector segmentado (*Con 5 vidas* rojo vs *Sin límite* verde).
  - Recordatorio diario en tarjeta dedicada con botón de estado amarillo y selector de hora.
- **Camino de aprendizaje (`content/catalog.ts`, `LearningPathView.tsx`)**: cada unidad tiene color propio (`#6A4FE8`, `#2672F0`, `#15935F`, `#D9640A`) y nodos táctiles 3D sin halos neón.
- **Accesibilidad**: foco visible en naranja (`:focus-visible`), contraste AA, áreas táctiles ≥ 44–48 px, y respeto total a `prefers-reduced-motion`.
