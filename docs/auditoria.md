# Auditoría del Repositorio — Fase 0

> Commit de respaldo previo a la limpieza: `4acc608` (`chore: backup commit before architecture rebuild`).

---

## 1. Archivos eliminados (estilo RPG 2D y legado incompatible)

Se eliminaron por pertenecer al prototipo RPG pixel-art ("NEONBYTE CodeRunner"), al runner dependiente de Python del sistema o a artefactos generados obsoletos:

### Escenas, vistas y componentes RPG
- `src/components/BattleScene.tsx` (escena de combate 2D con jefes y barras de vida RPG)
- `src/components/TitleBar.tsx` (barra de título acoplada al tema RPG)
- `src/components/CodeEditor.tsx` (envoltura directa de Monaco cargada siempre en lecciones, inviable en móvil)
- `src/views/HomeView.tsx` (lobby 2D jugable en canvas)
- `src/views/CourseMapView.tsx` (mapa de mazmorra con sprites)
- `src/views/LessonView.tsx` (vista de lección acoplada a combate y runner local)
- `src/views/ProfileView.tsx` (perfil RPG con skins/héroes)
- `src/views/SandboxView.tsx` (sandbox acoplado a IPC de Python local)

### Motor gráfico pixel-art y datos RPG
- `src/graphics/pixelAtlas.ts`
- `src/graphics/pixelEffects.ts`
- `src/graphics/pixelHero.ts`
- `src/graphics/pngAssets.ts`
- `src/graphics/spriteLoader.ts`
- `src/data/heroes.ts`
- `src/data/characters.ts` (Kael, Nova, Bitling, Nullvex)
- `src/data/shop.ts` (tienda de skins pixel)
- `src/types/game.ts` (tipos de RPG y combate)
- `src/index.css` (hoja de estilos RPG reemplazada por `src/styles/theme.css`)

### Audio chiptune y runner acoplado al sistema operativo
- `src/audio/bgm.ts` (música de fondo 8-bit RPG)
- `src/audio/sfx.ts` (reemplazado por un motor de tonos UI modernos en `src/shared/audio/soundEngine.ts`)
- `src/engine/localRunner.ts` (ejecución vía IPC del sistema)
- `electron/runner.cjs` (dependía de Python instalado en el equipo; incompatible con Android/iOS)

### Assets visuales RPG y scripts obsoletos
- `assets/badges/*` (`badge_boss.svg`, `badge_frontend.svg`, `badge_logic.svg`, `badge_python.svg`, `coderunner_emblem.jpg`)
- `assets/characters/*` (`bitling_pet.jpg`, `kael_mentor.jpg`, `nova_rival.jpg`, `nullvex_boss.jpg`)
- `assets/heroes/*` (SVGs y sprite sheets de caballero, mago, ingeniero y arquero)
- `assets/lobby/lobby_room.jpg`
- `assets/sprites/*` y `public/assets/sprites/*` (portales, antorchas, tilesets, `guardian_glitch`, `sparkbit_*`)
- `assets/worlds/*` (fondos de los mundos 1 a 9)
- `scripts/generate-soulknight-pngs.mjs`, `scripts/test-curriculum.mjs`, `scripts/verify-electron.mjs`
- `release/NEONBYTE CodeRunner 1.0.0.exe` (artefacto compilado anterior)

---

## 2. Qué se conserva y por qué

| Elemento | Ubicación / Origen | Motivo de conservación |
|---|---|---|
| **Contenido pedagógico de los 6 mundos** | Respaldo git `4acc608:src/data/curriculum/world1..6.ts` | Contiene la base de lecciones de Lógica, Python, HTML/CSS, JavaScript, POO y SQL. Se migrará y mejorará al nuevo esquema Zod en `/content/<curso>/<unidad>/<leccion>` (sin lógica de UI mezclada). |
| **Idea de pruebas automáticas por ejercicio** | Concepto de `world1..6.ts` | Se traslada a la capa intercambiable `CodeRunner` (Web Workers + iframe sandbox) y al esquema `TypeCodeExerciseSchema`. |
| **Enfoque de audio Web Audio API sin archivos externos** | Refactorizado en `src/shared/audio/soundEngine.ts` | Cero peso en bundle, funciona 100 % offline y respeta la configuración de sonido del usuario. |
| **Base Electron + Vite + React 18 + TypeScript** | `electron/main.cjs`, `electron/preload.cjs`, `scripts/launch-electron.cjs`, `vite.config.ts`, `tsconfig.json` | Limpiados de todo rastro RPG y preparados para coexistir con Capacitor en una sola base de código. |
| **`sql.js`** | `package.json` | Motor SQLite en WebAssembly reutilizable directamente dentro de un Web Worker offline en móvil y escritorio. |
| **`lucide-react`** | `package.json` | Set de iconos vectoriales coherente (cero emojis como iconos de interfaz). |
| **`monaco-editor`** | `package.json` | Se conserva exclusivamente para el modo **Laboratorio (Sandbox) de escritorio** con carga diferida (`lazy`), sin incluirse en el bundle inicial ni en móvil. |

---

## 3. Plan de nueva estructura de carpetas por funcionalidades (`features/`)

```text
/
├── content/                         # Datos puros validados por Zod (sin UI)
│   ├── catalog.ts                   # Registro tipado de cursos/rutas
│   └── <curso>/<unidad>/<leccion>   # Ej.: fundamentos/unidad-1/leccion-1.ts
├── docs/
│   ├── auditoria.md                 # Esta auditoría (Fase 0)
│   └── decisiones.md                # Registro vivo de decisiones técnicas y de diseño
├── electron/
│   ├── main.cjs                     # Proceso principal limpio (sin runner de SO)
│   └── preload.cjs                  # Bridge mínimo de ventana de escritorio
├── public/
│   └── favicon.svg                  # Identidad vectorial propia
├── src/
│   ├── config/
│   │   └── brand.ts                 # Única fuente de verdad para {{APP_NAME}} y {{APP_ID}}
│   ├── styles/
│   │   └── theme.css                # Tokens CSS + Tailwind v4 (claro/oscuro, AA, reduced-motion)
│   ├── core/
│   │   ├── entitlements/            # Contrato de monetización (free | vip), todo desbloqueado hoy
│   │   ├── runners/                 # (Fase 3) Interfaz CodeRunner + JS/TS, Pyodide, SQL, HTML y RemoteRunner
│   │   ├── storage/                 # Adaptador IndexedDB (idb-keyval) para Zustand
│   │   └── store/                   # Stores Zustand: progreso, repaso espaciado, configuración
│   ├── shared/
│   │   ├── audio/                   # Motor de tonos UI (Web Audio API)
│   │   ├── components/              # Primitivos UI (Button, Card, ProgressBar, Mascot)
│   │   └── haptics/                 # Adaptador @capacitor/haptics
│   └── features/
│       ├── navigation/              # AppShell adaptable (barra inferior móvil + sidebar escritorio)
│       ├── learning-path/           # Camino vertical de unidades, nodos y cofres
│       ├── exercises/               # Esquemas Zod y componentes de los 8 tipos de ejercicio
│       ├── review/                  # Repaso espaciado y modo práctica sin vidas
│       ├── sandbox/                 # Laboratorio libre (CodeMirror móvil / Monaco lazy escritorio)
│       └── profile/                 # Métricas, meta diaria, tema, audio, háptica y notificaciones
├── capacitor.config.ts              # Envoltura móvil Android / iOS apuntando a dist/
└── vitest.config.ts                 # Configuración de pruebas unitarias e integración
```

---

## 4. Lista de dependencias a agregar y a quitar

### Dependencias agregadas (Fase 0 / base del stack)
- **Estado y persistencia offline**: `zustand`, `idb-keyval`
- **Validación de contenido**: `zod`
- **Estilos**: `tailwindcss`, `@tailwindcss/vite`
- **Animaciones y celebraciones**: `framer-motion`, `lottie-react`, `canvas-confetti`, `@types/canvas-confetti`
- **Capacitor (Android / iOS)**: `@capacitor/core`, `@capacitor/cli`, `@capacitor/haptics`, `@capacitor/local-notifications`
- **Pruebas**: `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`

### Dependencias planificadas para fases posteriores (instalación incremental)
- **Fase 2 (Editor móvil ligero)**: CodeMirror 6 (`@codemirror/state`, `@codemirror/view`, `@codemirror/commands`, `@codemirror/language`, `@codemirror/lang-javascript`, `@codemirror/lang-python`, `@codemirror/lang-html`, `@codemirror/lang-css`, `@codemirror/lang-sql`)
- **Fase 3 (Ejecución offline en Workers)**: `sucrase` (transpilación rápida de TypeScript), `pyodide` (Python en WebAssembly con carga diferida y empaquetado local)
- **Fase 5 (Plataformas nativas Capacitor)**: `@capacitor/android`, `@capacitor/ios`

### Dependencias eliminadas / reclasificadas
- **Eliminada dependencia externa del sistema**: requisito de tener `python` / `python3` instalado en el sistema operativo (reemplazado por Pyodide en Web Worker en Fase 3).
- **Reclasificadas**: `react`, `react-dom` y `lucide-react` movidas de `devDependencies` a `dependencies` en `package.json`.
- **Sin librerías RPG que desinstalar**: el prototipo anterior no utilizaba Phaser, PixiJS ni engines 2D externos (todo el pixel-art estaba implementado en canvas manual dentro de `src/graphics/`).
