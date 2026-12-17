# Sistema de Diseño — Fase 1

## 1. Propuestas de paleta propia (sin verde Duolingo)

### Opción 1 (aplicada por defecto): **Cobalto Editorial + Ámbar Coral**
- **Personalidad**: Clara, confiable, moderna y energética. Se distancia del verde clásico de Duolingo y evita los gradientes morados genéricos.
- **Primario**: Azul cobalto (`#2563EB` en claro / `#3B82F6` en oscuro) con borde inferior 3D más profundo (`#1D4ED8`). Transmite foco y claridad técnica sin sentirse frío.
- **Acento de energía (racha / motivación)**: Ámbar coral (`#EA580C` en claro / `#FB923C` en oscuro).
- **Confirmación (aciertos)**: Teal esmeralda (`#0D9488` en claro / `#14B8A6` en oscuro), claramente distinto del verde lima.
- **Error / Vidas**: Carmesí (`#E11D48` en claro / `#FB7185` en oscuro).
- **Superficies**: Papel frío muy limpio (`#F8FAFC` / `#FFFFFF`) en claro; azul pizarra profundo (`#0B1120` / `#111C33`) en oscuro.
- **Contraste WCAG AA**:
  - Texto principal `#0F172A` sobre `#FFFFFF`: **17.4:1** (AAA).
  - Botón primario blanco sobre `#2563EB`: **5.17:1** (AA).
  - Texto claro `#F8FAFC` sobre `#111C33` (modo oscuro): **15.8:1** (AAA).

### Opción 2 (alternativa disponible): **Terracota Estudio + Pizarra Oceánica**
- **Personalidad**: Más cálida y artesanal, inspirada en cuadernos de diseño industrial.
- **Primario**: Terracota vibrante (`#C2410C` en claro / `#F97316` en oscuro) con borde 3D `#9A3412`.
- **Acento secundario**: Azul oceánico (`#0369A1` en claro / `#38BDF8` en oscuro).
- **Confirmación**: Verde pino sereno (`#15803D` / `#22C55E`).
- **Superficies**: Crema suave (`#FAF8F5` / `#FFFFFF`) en claro; carbón cálido (`#141210` / `#1E1B18`) en oscuro.
- **Cómo cambiar**: Basta con sustituir las variables `--brand-*` y `--bg-*` en `src/styles/theme.css`.

> **Decisión aplicada**: Se implementa la **Opción 1 (Cobalto Editorial + Ámbar Coral)** hasta que indiques si prefieres cambiar a la Opción 2.

---

## 2. Tipografía local (100 % offline, sin CDN)

- **Interfaz y títulos**: **`Nunito Variable`** (`@fontsource-variable/nunito`, licencia SIL OFL 1.1).
  - Rasgos redondeados y amistosos que reducen la intimidación ante el código para principiantes absolutos, manteniendo excelente legibilidad en pantallas móviles de 360–430 px.
- **Bloques y fragmentos de código**: **`JetBrains Mono Variable`** (`@fontsource-variable/jetbrains-mono`, licencia SIL OFL 1.1).
  - Diferencia con claridad `0`/`O`, `1`/`l`/`I` y operadores (`!=`, `==`, `<=`).
- **Empaquetado**: Ambas fuentes se importan localmente desde `src/main.tsx` y Vite las incluye en `dist/assets/`. No hay peticiones a Google Fonts ni CDNs externos.

---

## 3. Escala de tokens (`src/styles/theme.css`)

- **Espaciado**: escala base de 4 px (`--space-1: 0.25rem` hasta `--space-12: 3rem`).
- **Radios**: `--radius-sm: 0.5rem`, `--radius-md: 0.875rem`, `--radius-lg: 1.25rem`, `--radius-xl: 1.5rem`, `--radius-full: 9999px`.
- **Sombras**: elevación sutil (`--shadow-sm`, `--shadow-md`, `--shadow-lg`) + borde inferior táctil 3D en botones (`border-b-4`) que se comprime al pulsar.
- **Movimiento**: `--duration-fast: 140ms`, `--duration-normal: 240ms`, `--duration-slow: 380ms`, `--ease-out` y `--ease-spring`. Todo respeta `@media (prefers-reduced-motion: reduce)`.
- **Accesibilidad**: áreas táctiles mínimas de `48px` en controles interactivos, foco visible de alto contraste (`3px solid var(--brand-primary)`) y tamaños en `rem` compatibles con la escala de fuente del sistema.
