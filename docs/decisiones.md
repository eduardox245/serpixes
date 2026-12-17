# Decisiones de Arquitectura y Diseño

Este documento registra las decisiones tomadas cuando el alcance admite varias opciones razonables. Se actualiza al avanzar cada fase.

## 1. Identidad de marca y desacoplamiento
- **Constantes centralizadas**: Todo nombre visible, identificador de paquete (`appId`), esquema de protocolo en Electron y metadatos viven en `src/config/brand.ts` usando `{{APP_NAME}}` y `{{APP_ID}}` como marcadores hasta recibir el nombre definitivo. Renombrar la aplicación completa requiere editar un único archivo (y sincronizar `capacitor.config.ts` / `package.json` al empaquetar).
- **Cero rastros heredados**: Se eliminó por completo la identidad RPG ("NEONBYTE", héroes, sprites, mundos pixel-art, personajes). El estado previo queda respaldado en el commit `4acc608`.

## 2. Sistema de diseño e identidad visual propia
- **Paleta propia (no verde Duolingo, no morado genérico)**:
  - **Color de marca principal**: **Índigo cobalto / Azul zafiro** (`#2563EB` en modo claro, `#3B82F6` en modo oscuro) con acento cálido **Ámbar coral** (`#F97316`) para rachas y energía, **Teal esmeralda** (`#0D9488`) exclusivamente para confirmaciones de acierto, y **Carmesí** (`#E11D48`) para errores y corazones.
  - **Superficies**: En modo claro, papel cálido neutro (`#F8FAFC` fondo, `#FFFFFF` tarjetas, borde `#E2E8F0`). En modo oscuro, grafito profundo (`#0F172A` fondo, `#1E293B` tarjetas, borde `#334155`). Sin glassmorphism ni gradientes neón.
  - **Contraste**: Todos los pares texto/superficie cumplen WCAG AA (≥ 4.5:1 para texto normal, ≥ 3:1 para elementos gráficos y botones grandes).
- **Tipografía**:
  - Interfaz y títulos: `Plus Jakarta Sans` (geométrica amigable, legible y con personalidad editorial) con fallback de sistema (`system-ui, -apple-system, sans-serif`).
  - Código: `JetBrains Mono` con fallback `ui-monospace, monospace`.
  - Se respetan unidades relativas (`rem`) para escalar correctamente con la configuración de fuente del sistema operativo.
- **Mascota propia**:
  - **Byte** (nombre provisional ajustable en `brand.ts`): serpiente joven, redondeada y simpática en SVG vectorial por capas (cuerpo teal menta `#14B8A6`/`#0F766E`, cresta `{ }` índigo `#4F46E5`, bufanda coral `#F97316`), con 8 poses (`idle`, `greeting`, `thinking`, `celebrating`, `encouraging`, `sleeping`, `pointing`, `magnifying`), parpadeo cada 3–5 s, respiración suave y seguimiento de cursor en bienvenida. Sin parecido con el logo de Python ni mascotas existentes.
- **Iconografía**: `lucide-react` exclusivamente. Cero emojis como iconos de interfaz.

## 3. Arquitectura por funcionalidades (`src/features/`)
- `src/config/`: configuración de marca y constantes globales.
- `src/styles/`: único archivo de tokens y tema (`theme.css`) integrado con Tailwind CSS v4.
- `src/core/`: almacenamiento offline-first (`IndexedDB` vía `idb-keyval`), stores de Zustand (`progress`, `settings`, `session`) y servicio `entitlements`.
- `src/shared/`: componentes UI reutilizables, mascota vectorial, motor de audio UI limpio (Web Audio API sin dependencias) y adaptador háptico (`@capacitor/haptics`).
- `src/features/`: módulos independientes por dominio (`navigation`, `learning-path`, `exercises`, `review`, `sandbox`, `profile`).
- `content/<curso>/<unidad>/<leccion>`: datos puros tipados y validados por Zod en tiempo de build y pruebas, sin lógica de UI.

## 4. Persistencia y estado
- Se usa **Zustand** con `persist` respaldado por **IndexedDB** (`idb-keyval`), sin `localStorage`.
- Incluye cola de **repaso espaciado** (intervalos progresivos por ejercicio fallado) y soporte de vidas configurables + modo práctica sin vidas.

## 5. Monetización preparada (sin activar)
- `src/core/entitlements/` define el contrato `EntitlementsService` con `plan: 'free' | 'vip'` y capacidades explícitas: `unlimitedHearts`, `premiumCourses`, `noAds`, `certificates`.
- La implementación actual (`AllUnlockedEntitlements`) devuelve todo desbloqueado para uso personal y pruebas, lista para conectar RevenueCat / Google Play Billing sin tocar las vistas.

## 6. Empaquetado multiplataforma
- **Móvil**: Capacitor (`capacitor.config.ts`) apuntando a `dist/` para generar Android APK e iOS `.ipa` sin firmar.
- **Escritorio**: Electron con `electron-builder` configurado para generar tanto instalador **NSIS (`Setup.exe`)** como **portable**.
- **Editores**: CodeMirror 6 para ejercicios interactivos (ligero en móvil); Monaco Editor diferido (`lazy`) únicamente para el Sandbox de escritorio.
