# Serpixes Mobile

Serpixes es una aplicación estudiantil pensada para aprender programación de forma entretenida y accesible.
La hice para quienes quieren meterse a programar desde cero y entender cómo funciona la lógica detrás de todo: cómo se crea un software, cómo se construye una página y cómo cobran vida los sistemas que usamos a diario.

Está construida con React Native, Expo SDK 58 y TypeScript, pensada para funcionar primero sin internet.

## Cómo correrlo en local

Requisitos: Node.js 20+, npm y la app **Expo Go** instalada en Android o iPhone.

```bash
cd serpixes_mobile
npm install
npx expo start --go
```

Para probar en iPhone con menos lag (modo producción compilado):

```powershell
.\run-iphone-fast.ps1 -Tunnel
```

Verificaciones rápidas de código:

```bash
npm run typecheck      # tsc --noEmit
npm run check:colors   # verifica 0 colores hex sueltos fuera de tokens.ts
node scripts/audit-content.mjs
```

## Estructura real del proyecto

```text
serpixes_mobile/
├── assets/             # Iconos SVG propios (assets/icons/), audio (assets/audio/), sprites
├── docs/               # Guías del proyecto (voz, identidad visual, mundos, audio)
├── plugins/            # Config plugins de Expo (Android/iOS)
├── runner-bridge/      # Fuente del puente de ejecución de código
├── runner-dist/        # Bundle compilado que corre dentro del WebView offline
├── scripts/            # Utilidades: sync-content, build-runner-bundle, check-colors, audit-content
└── src/
    ├── content/        # Cargador del catálogo y los 24 cursos en JSON (generated/)
    ├── core/
    │   ├── audio/          # Reproducción nativa con expo-audio (sfxService.ts)
    │   ├── billing/        # Compras in-app según canal
    │   ├── entitlements/   # Control de acceso gratis vs Pro por canal
    │   ├── firebase/       # Carga perezosa de Firebase y Google Sign-In (nativeLoader.ts)
    │   ├── notifications/  # Recordatorios locales con expo-notifications
    │   ├── runners/        # Cliente del ejecutor de código offline
    │   ├── storage/        # Persistencia SQLite (database.ts) y contexto de progreso
    │   └── widget/         # Puente de widget nativo
    ├── features/       # Pantallas: learning-path, lessons, practice, shop, achievements, profile, onboarding, social
    └── shared/         # Componentes reutilizables, SerpixesIcon, ByteWidget y tema (tokens.ts)
```

## Decisiones técnicas que importan

- **Offline-first con SQLite (`expo-sqlite`):** todo el progreso, racha, gemas, compras locales y banderas (`app_flags`) se guardan en el dispositivo; Firebase solo se usa si el usuario decide vincular su cuenta.
- **Ejecución de código en WebView:** los ejercicios interactivos y el laboratorio corren localmente contra `runner-dist/` dentro de `react-native-webview` para no depender de un servidor externo.
- **Canales de distribución (`EXPO_PUBLIC_STORE_CHANNEL`):** el mismo código compila como `personal` (edición gratuita sin paywall, usada en APK directo e IPA sin firmar) o `amazon_appstore` (con IAP de Amazon).
- **Compatibilidad con Expo Go:** los módulos nativos de Firebase y Google Sign-In se cargan de forma perezosa en `src/core/firebase/nativeLoader.ts` para que Expo Go arranque sin crashear.
- **Disciplina de color:** toda la UI consume `palette` o `UI_COLORS` desde `src/shared/theme/tokens.ts`; `npm run check:colors` falla si alguien introduce un hex nuevo en la UI (solo se permiten los 56 hex de arte SVG en `ByteWidget.tsx` y `AchievementBadge.tsx`).
- **Parche de compilación iOS (`scripts/patch-ios-swift62.mjs`):** `firebase-ios-sdk 13.1.1` exige Xcode 26 (Swift 6.2), donde `expo-modules-jsi 58.0.24` falla por concurrencia estricta dentro de funciones `@inlinable`; el script agrega `@usableFromInline` y ajusta las 3 capturas en `assumeIsolated` durante CI.

## Cosas que aún no funcionan o faltan

- **Publicación en Google Play y App Store:** actualmente está publicada en Amazon Appstore (Fire OS) y se distribuye por APK/IPA sin firmar; aún falta publicar en Play Store y App Store.
- **Sonidos físicos de ejercicios:** las 4 medallas ya usan MP3 reales, pero los 4 `sfx-*.wav` de ejercicios siguen siendo tonos generados (plan en `docs/GUIA_AUDIO_SFX.md`).
- **Cobertura de tests:** ya existen pruebas unitarias con Vitest para `database.ts` (`npm test`), pero aún falta cubrir `exerciseEvaluation.ts` y los runners.
- **Modularización pendiente:** `src/core/storage/database.ts` sigue superando las 1,000 líneas y falta dividirlo por responsabilidad.
- **Animación de Byte enojado tras múltiples fallos:** definida en `docs/GUIA_DE_VOZ.md`, aún pendiente de cablear en el reproductor de lecciones.

## Lo que aprendí construyéndolo

<!-- Rellenar a mano con tu propia experiencia construyendo Serpixes -->
- ...
- ...
- ...
