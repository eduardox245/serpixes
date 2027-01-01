# Evaluación técnica: versión de computadora (Expo Web + Electron)

Tu aplicación actual de Windows (Electron + React) se conserva **intacta** y sin cambios. Cuando decidas llevar el nuevo diseño **Selva Viva** y la arquitectura de `serpixes_mobile/` a Windows para tu uso personal, esto es exactamente lo que se reutiliza y lo que habría que adaptar:

---

## 1. Qué se reutiliza directamente (~85 % del proyecto)

- **Sistema de diseño Selva Viva** (`tokens.ts`, `ThemeProvider`, `TactileButton`, `ElasticProgressBar`, `AnswerChipGrid`) y **`ByteWidget`**.
- **Todo el catálogo de contenido:** los 16 cursos, 185 lecciones, 1 480 ejercicios, 26 logros, 17 artículos de tienda y 261 términos del glosario (`src/content/generated/`).
- **Motor de bloques cortos (4–5 ejercicios), combos, pistas, teoría breve, minijuegos y lógica de respaldo JSON (`schemaVersion: 1`).**

---

## 2. Qué 4 piezas habría que adaptar para Windows

| Pieza | En Android (`serpixes_mobile/`) | En Windows (`Expo Web + Electron`) | Esfuerzo estimado |
| --- | --- | --- | --- |
| **1. Base de datos local** | `expo-sqlite` nativo (`serpixes_v1.db`) | Archivo JSON atómico en `userData` de Electron (o `expo-sqlite` sobre WASM) mediante un adaptador `database.web.ts` | Bajo (~1 día) |
| **2. Motores de código offline** | `OfflineRunnerHost` (WebView oculto + `LocalRunnerServer` en `127.0.0.1`) | Ejecución directa en Web Workers / iframe del navegador de Electron (reutilizando `runner-bridge/` sin `react-native-webview`) | Bajo (~1 día) |
| **3. Google Sign-In y Firebase** | `@react-native-firebase/*` + `@react-native-google-signin` | SDK web de `firebase` + flujo OAuth 2.0 PKCE loopback (`127.0.0.1`) que ya existe en tu `electron/main.cjs` | Medio (~1–2 días) |
| **4. Ergonomía de escritorio** | Barra inferior de 5 pestañas | Barra lateral izquierda fija (`88 px`) y atajos de teclado (`Enter` comprobar, `1–4` elegir opción, `Esc` salir) | Medio (~1–2 días) |

---

## 3. Recomendación

- **Veredicto:** Totalmente viable sin reescribir la app. Usando extensiones por plataforma de Expo (`*.web.ts` junto a `*.ts`), puedes compartir una sola base de código para Android, iOS futuro y Windows (Expo Web + Electron).
- **Cuándo hacerlo:** Después de probar el APK firmado en tu teléfono y confirmar que el flujo de lecciones por bloques, los 16 cursos y el respaldo JSON cumplen exactamente con lo que esperas.
