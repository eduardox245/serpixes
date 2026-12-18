# CONTEXTO DEL PROYECTO: SERPIXES

> Este archivo es la memoria del proyecto. Léelo completo al empezar cualquier conversación. Si hay conflicto entre lo que dice aquí y lo que recuerdes, manda este archivo. Si algo que dice aquí no coincide con el código, avísame antes de cambiar nada.

## 1. Qué es
Serpixes es una app para aprender programación desde cero, estilo Duolingo y Codedex: lecciones cortas, interactivas y gamificadas, en español. Uso personal por ahora; más adelante se publicará en Google Play. NO es un juego 2D ni un RPG.

- Nombre: Serpixes
- Eslogan: Aprende a programar paso a paso
- appId: com.serpixes.app (NO se puede cambiar después de publicar)
- Versión: 1.0.0
- Mascota: Byte, una serpiente joven y simpática
- Usuario de referencia para pruebas: mi padre (adulto, sin base de programación)
- Plataformas: Android (APK, luego AAB), Windows (instalador Setup.exe y portable), iOS (.ipa sin firmar para Sideloadly, compilado con GitHub Actions porque iOS exige macOS)

## 2. Stack
- React 18 + Vite + TypeScript, estructura por features
- Móvil: Capacitor (Android e iOS). Escritorio: Electron + electron-builder (NSIS)
- Estilos: Tailwind + tokens de diseño en un solo archivo de tema. Animaciones: Framer Motion, Lottie, canvas-confetti
- Estado: Zustand. Persistencia: IndexedDB (no localStorage). Offline-first
- Contenido validado con Zod. Pruebas con Vitest
- Editor: CodeMirror 6 en móvil, Monaco solo en el modo Sandbox de escritorio (carga diferida)
- Runners de código en Web Workers: JavaScript/TypeScript, Python con Pyodide (carga diferida, empaquetado local), SQL con sql.js, HTML/CSS con iframe sandbox. Los demás lenguajes se enseñan con ejercicios que no ejecutan código
- Iconos: un solo set consistente. Prohibido usar emojis como iconos de interfaz

## 3. Estado actual (actualizar al terminar cada tarea)
- [x] Fases 0 a 6 hechas (limpieza del RPG, sistema de diseño, motor de ejercicios, camino de aprendizaje, runners, contenido base, mascota y pulido). Último commit conocido: b280671
- [x] Identidad aplicada (nombre Serpixes). VERIFICAR que no queden restos de NEONBYTE, CodeRunner ni {{APP_NAME}}
- [x] Instalador de Windows generado y probado por mí
- [x] Icono de la app: nuevo icono Byte 3A (azul-violeta #4B5BF0/#6A4FE8, cabeza verde menta, cresta "{ }", bufanda naranja) en 7 resoluciones Windows .ico (16–256), incrustado en .exe vía `afterPack` + `rcedit`, Android adaptativo + monocromático + Play Store 512, iOS 1024 opaco, favicon y splash
- [ ] Verificar que el progreso se guarda y migra bien (IndexedDB en móvil, userData en Electron) y que existe exportar/importar progreso y perfiles múltiples
- [x] Optimizar tamaño y arranque del instalador de Windows: Monaco podado a 6 lenguajes, `compression: "maximum"`, `asar: true`, NSIS en español sin admin (`perMachine: false`), sidebar `164x314` y header `150x57` con Byte
- [x] Fase 7: APK de Android (`Serpixes-1.0.0-debug.apk`, `Serpixes-1.0.0.apk` firmado y `Serpixes-1.0.0.aab` en `release-mobile/`), Pyodide + `sql.js` empaquetados localmente sin CDN, Capacitor 9 (`app`, `haptics`, `keyboard`, `local-notifications`, `splash-screen`, `status-bar`), ajustes móviles (áreas seguras, botón atrás de Android, orientación vertical, barra de estado claro/oscuro, iconos adaptativos + monocromáticos + iOS 1024 opaco), workflows de GitHub Actions (`.github/workflows/ios-unsigned.yml` para `.ipa` sin firmar y `.github/workflows/android.yml`) y guía paso a paso en `docs/compilar.md`
- [x] Etapa 1 (Cuenta y Google Sign-In): `@capacitor-firebase/authentication@9.0.0` + `firebase@13.5.1`, interfaz `AuthService` (`src/core/auth/`), `useAuthStore`, OAuth 2.0 + PKCE loopback `127.0.0.1` en Electron (detrás de bandera `VITE_ENABLE_ELECTRON_GOOGLE_AUTH`), pantalla "Guarda tu progreso" con escena del Mundo de Byte y botón oficial de Google (`SaveProgressScreen.tsx`), modal de vinculación/combinación (`AccountMergeModal.tsx`), Paso 5 opcional en Onboarding ("Más tarde" mantiene modo offline-first), tarjeta de cuenta en Perfil con confirmación de cierre de sesión, marcadores para `google-services.json` y `GoogleService-Info.plist` (gitignored), `.env.example` y `docs/configurar-firebase.md`
- [x] Etapa 2 (Sincronización en la nube con Cloud Firestore): modelo `users/{uid}/{profile,progress,settings,entitlements}/main` (`src/core/sync/`), `entitlements` solo lectura para el cliente, resolución determinista de conflictos (`conflictResolver.ts`: unión + máximo para lecciones/XP/gemas/accesorios, recálculo de racha por unión de fechas activas/congeladas, última marca de tiempo `updatedAt` para ajustes/perfil), sincronización en segundo plano al abrir, tras cambios y al volver online (`useSyncStore.ts`), reglas estrictas `firestore.rules` + `firebase.json`, indicador discreto `SyncStatusBadge.tsx`, tests unitarios de 2 dispositivos/offline (`conflictResolver.test.ts`) y `docs/sincronizacion.md`
- [x] Etapa 3 (Privacidad y borrado de cuenta — requisito de Google Play): flujo in-app en Perfil → Zona de peligro (`DeleteAccountModal.tsx`: explicación clara de qué se borra y qué gestiona Google Play, confirmación escribiendo `ELIMINAR`, opción de conservar o borrar progreso local, reautenticación automática ante `requires-recent-login`, borrado en Firestore + Firebase Auth), páginas estáticas listas para publicar en `/web/` y espejo offline en `/public/` (`eliminar-cuenta.html`, `politica-de-privacidad.html`, `terminos.html`), enlaces visibles en Login y Perfil, guía de Data Safety en `docs/play-store-datos.md` y cero analítica/crash reporting ocultos
- [x] Etapa 4 (Plan Pro, RevenueCat y Paywall): `@revenuecat/purchases-capacitor@15.4.0`, configuración única `src/config/proConfig.ts` (`pro_mensual`, `pro_anual`, ahorro calculado dinámicamente, 9 beneficios con `ai_tutor_byte` preparado y desactivado), servicio `hasPro(feature)` + caché offline con periodo de gracia de 72 h (`useEntitlementStore.ts`, `revenueCatService.ts`), Paywall con identidad Serpixes Pro (violeta profundo + dorado + Byte Pro + confeti dorado + variantes por contexto + cumplimiento Android/Windows/iOS en `ProPaywallModal.tsx`), simulador de Modo Prueba (`ProDevPanel.tsx`), tests unitarios de derechos y caché offline (`entitlements.test.ts`) y guía en `docs/configurar-pro.md`
- [x] Mejorar calidad de las lecciones (Prompt 1): auditoría, esquema/validador, Fundamentos U1/U2, Python U1/U2 (24 lecciones, 192 ejercicios) y Paso 3 (prueba de nivel inicial, glosario, "Explícamelo de otra forma", reportar problema con exportación JSON)
- [x] Rediseño completo (Partes 2A, 2B y 2C): paleta 3A claro/oscuro, tipografías locales, mascota Byte, icono multiplataforma, animaciones spring + control de volumen/movimiento reducido, y escritorio Electron sin marco
- [x] Superprompt Byte Vivo (Etapas 1 a 4 completadas): rig procedural de 16 segmentos en Canvas 2D con física de resortes, catálogo de 45 animaciones + sonidos propios + mensajes contextuales, evolución de Byte, tienda cosmética con gemas, minijuego en Práctica → Byte, pista con Byte tras 15 s, escenas ilustradas cotidianas por unidad (bodega, mototaxi, delivery, chat) y `/byte-lab` completo
- [x] El Mundo de Byte (camino temático completo para las 6 regiones) + pulido visual de Aprender: guía de estilo (`docs/estilo-ilustracion.md`), concepto (`docs/mundo-de-byte.md`), 16 fondos ilustrados WebP día/noche (< 185 KB c/u) en `public/scenes/`, motor de 6 capas con parallax (`WorldRegionPath.tsx` + `worldRegions.ts`), empalme sin corte usando `mask-image` + colores muestreados del borde inferior de cada imagen, suelo texturizado continuo sin rectángulos diagonales, flora/hongos/mariposas/luciérnagas a lo largo de la ruta, margen extra en etiquetas laterales, y pestañas de curso responsivas (`CourseTabs.tsx`) sin recortes ni barra horizontal visible con navegación por teclado (`tablist`) y centrado automático
- [x] Catálogo y Selector de Cursos vibrante (`CourseSelector.tsx`): estado de 3 niveles (`disponible` | `en_mejora` | `proximamente`), restaurados desde `git 4acc608` y migrados al esquema nuevo **HTML y CSS** (9 lecciones, Beta), **JavaScript Moderno** (8 lecciones, Beta) y **SQL** (6 lecciones, Beta), sumando **6 cursos listos para estudiar (59 lecciones, 380 ejercicios)** con carga diferida por curso; selector con Byte reactivo, tarjeta destacada *Continúa* con miniatura de región y botón naranja, tarjetas de color saturado con miniaturas del Mundo de Byte y jerarquía visual, rutas sugeridas en fila compacta y una única franja *Próximamente* con un solo botón *"Avísame cuando haya novedades"*; plan de mejora documentado en `docs/inventario-cursos.md`
- [x] Mejora de claridad pedagógica completada al 100 % en todos los cursos jugables (adulto de 55 años, WhatsApp + Excel básico): guía (`docs/guia-explicaciones.md`), validador estricto (`validateLessonClarity`: ≤ 14 palabras promedio, 0 frases > 20, sin muletillas, requiere `paraQue` y `dondeDejaDeParecerse`), componentes nuevos (*Cámara lenta* `SlowMotionCodeViewer.tsx`, *Mira cómo se traduce* `CodeTranslationPanel.tsx`, tooltips tocables `GlossaryHighlightText.tsx`) y **6/6 cursos en estado `disponible` con claridad 5/5 y *Cámara lenta***: **Fundamentos (12/12)**, **Python (12/12)**, **JavaScript Moderno (8/8)**, **HTML y CSS (8/8)**, **Bases de Datos SQL (8/8)** y **Terminal y Git (12/12)** — total: **60 lecciones · 480 ejercicios**, todos validados con Zod, `validateLessonClarity` y runners reales (`npm run test:content`)
- [x] Monetización Pro: arquitectura lista con Modo Prueba por defecto y Modo Real detrás de `VITE_ENABLE_REAL_BILLING` + RevenueCat (ver `docs/configurar-pro.md`)
- [x] Rediseño integral "Limpio y Luminoso con Byte" (aprobado: Propuesta A + camino limpio en curva S): fondo blanco puro `#FFFFFF` en claro y pizarra carbón `#131F24` en oscuro (`theme.css`), barra lateral clara limpia con iconos grandes coloridos y píldora activa menta (`AppShell.tsx`), barra superior de racha/gemas/vidas y tarjeta de Byte limpia en panel derecho, camino de aprendizaje limpio en curva S con nodos circulares 3D de `82 px`, globo animado `¡EMPEZAR!`, cofres 3D y Byte grande al costado (`WorldRegionPath.tsx`), botones 3D con borde inferior de 5 px (`Button.tsx`), Byte interactivo con destellos `{ }` (`Mascot.tsx`) y banners hero en Perfil, Práctica y Logros
- [x] Byte Expresivo y Coreografías por Toda la Pantalla (`ByteRigCanvas.tsx`, `useByteStageStore.ts`, `ByteStageOverlay.tsx`): ojos con estrellas brillantes en combos/logros, ojos grandes cristalinos llorosos al perder vida, guiño pícaro con lengüita en aciertos, corazones flotantes, notas musicales y vaporcito cómico en errores; capa global `ByteStageOverlay` donde Byte cruza la pantalla en arco al encadenar combos (`combo_flyby`) o completar lecciones (`lesson_complete`), salta desde abajo-derecha al acertar (`correct_pop`), entra con sacudida y ánimo al fallar (`wrong_recoil`), se asoma desde el borde derecho al dar pistas (`hint_peek`) y salta junto al nodo actual en el camino (`WorldRegionPath.tsx`)
- [x] Sistema de Sprites 2D Frame-by-Frame de Byte (fiel a la hoja de referencia: serpiente turquesa `#38DAA0`, barriga crema `#FFF3D4`, contorno `#232B54`, ojos grandes ovalados y gorro morado `#7B5CE6` con parche naranja `#FF9B30`): generador determinista `scripts/generate-byte-sprites.mjs` (sin dependencias nuevas, usando `sharp`), **224 fotogramas PNG transparentes (`256×256`)** en `public/assets/byte/frames/<anim>/`, **8 Sprite Sheets PNG optimizados** (`58–125 KB` c/u, `24 FPS`) en `public/assets/byte/sheets/`, metadatos `public/assets/byte/sprites.json`, reproductor reutilizable `ByteSpritePlayer.tsx` con precarga en caché, cross-fade de 130 ms sin parpadeos y variación orgánica de `idle`, más auto-sueño tras 45 s de inactividad en `Byte.tsx`
- [x] Rediseño visual completo fiel a referencias Escritorio + Móvil + Iconos de marca: paleta azul marino oscuro `#0D1526` / superficies `#152038` / turquesa `#2ED69E` / morado `#7C5CFF` (`theme.css`, oscuro por defecto), barra lateral fija de 5 pestañas (`Inicio`, `Aprender`, `Práctica`, `Logros`, `Perfil`) con botón activo turquesa, tarjeta de Byte inferior, `Configuración` y `Cerrar sesión` (`AppShell.tsx`) y navegación inferior móvil segura; nuevo dashboard real `HomeDashboardView.tsx` (banner de bienvenida con Byte, racha/nivel y CTA morado `Continuar aprendiendo`, anillo `Objetivo diario`, tarjeta `Tus cursos`, `Accesos rápidos`, `Tu racha` con gráfica 7 días, `Logros recientes` y banner `¡Descubre más con Byte!`); sección `Aprender` organizada en 3 niveles (`Cursos` → `Unidades` → `Lecciones` en `LearningPathView.tsx`); y nuevos iconos de marca multiplataforma generados por `scripts/generate-brand-icons.mjs` (`build/icon.ico` + `icon.png`, `assets/icon-only.png` iOS 1024 opaco, Android adaptativo `icon-foreground.png` / `icon-background.png`, `play-store-512.png` y `public/icons/app-icon*.svg`)

## 4. Pedagogía (reglas fijas)
- Público: persona adulta que nunca ha programado. Cero jerga sin explicar
- Una sola idea por lección. Analogía cotidiana ANTES del código
- Ejemplos locales: soles y vueltos, una bodega, mototaxi, delivery, grupo de WhatsApp. Evitar foo/bar
- Teoría en pantallas de máximo 50 palabras. Lecciones de 3 a 5 minutos, 8 a 10 ejercicios, al menos 3 tipos distintos
- Primer ejercicio casi imposible de fallar. Distractores plausibles. Feedback que explica por qué falló y qué hacer
- 3 niveles de pista. Repaso espaciado de errores. Mini proyecto al final de cada unidad
- Tono cercano, claro, español neutro, sin infantilizar
- Tipos de ejercicio: tap_fill, multiple_choice, reorder, predict_output, find_bug, type_code, match_pairs, mini_project

## 5. Diseño: paleta aprobada "3A" (azul, violeta y naranja), juguetona y colorida, modo claro y oscuro igual de cuidados
OSCURO: fondo #12152A, superficie #1D2140, superficie elevada #262B52, texto #F1F3FF, texto secundario #98A0C8, borde #2E3466, primario azul #3D8BFF (texto #0A0F26), secundario violeta #7C63FF, acción principal naranja #FF8A24 (texto #2A1500), racha y gemas #FFC93C, vidas #FF5A6E, acierto #34D399, error #FF5A6E.
CLARO: fondo #EAF0FF (nunca blanco puro), superficie #F8FAFF, superficie elevada #FFFFFF, texto #18214A, texto secundario #626C9C, borde #CBD6F5, primario #2672F0 (texto blanco), secundario #6A4FE8, acción principal #F27A0E (texto #2A1500), racha y gemas #F2A600, vidas #E8434F, acierto #15935F, error #D93B4A.
Funciones fijas: azul = selección y lección actual; violeta = unidades y progreso; naranja = el botón principal (uno por pantalla); amarillo = racha y gemas; rojo = vidas y errores; verde = aciertos.
Evitar: azul marino con acento azul genérico, bordes azules brillantes con resplandor, tarjetas idénticas, interruptores azules iguales, gradientes decorativos, glassmorphism, emojis como iconos.
Tipografía: Bricolage Grotesque (títulos), Figtree o DM Sans (cuerpo), JetBrains Mono (código), woff2 locales.
Botones gruesos con borde inferior más oscuro que se hunde al presionar. Radios de 14 a 20 px. Mobile-first.
Mascota Byte: verde menta #3DDC97, vientre crema #FFF3D6, bufanda naranja #FF8A24, cresta "{ }" violeta #7C63FF. NO debe parecerse a la serpiente del logo de Python ni al búho de Duolingo.

## 6. Reglas que no deben romperse
- Nada de rastros de IA en código, comentarios, textos, metadatos ni package.json (sin menciones a Gemini, Antigravity, ChatGPT, Claude, etc.). Nada de lorem ipsum ni plantillas por defecto
- No copiar contenido, textos, diseños ni assets de Duolingo, Codedex u otras apps. Inspirarse en calidad y mecánicas, no en material
- Accesibilidad: contraste AA, áreas táctiles de 48 px, respetar "reducir movimiento" y el tamaño de fuente del sistema
- Offline-first: la app funciona sin internet y sin Python instalado
- El progreso del usuario NO se borra al desinstalar en escritorio y se migra entre versiones
- No agregar nada de monetización real todavía
- Antes de un cambio grande, hacer commit. Al terminar una tarea, correr typecheck, test, test:content y build, y actualizar la sección 3 de este archivo
- Si necesitas comprobar herramientas del sistema (JDK, Android SDK), usa comandos que terminen solos y con tiempo límite; si un comando pasa de 60 segundos, cancélalo y dime qué falta
- Trabaja de forma autónoma; detente solo si necesitas una decisión mía o vas a borrar algo fuera de la carpeta del proyecto

## 7. Datos de publicación (Google Play)
- Cuenta de Play Console (pago único) y perfil de pagos
- Cuentas personales creadas después del 13/11/2023: prueba cerrada con mínimo 12 testers durante 14 días seguidos antes de pedir producción (recomendado reclutar 15 o 16)
- Apps nuevas y actualizaciones deben apuntar a Android 16 (API 36) o superior (desde el 31/08/2026)
- Formato AAB, Play App Signing, keystore fuera del repositorio
- Política de privacidad pública, formulario de seguridad de datos, clasificación de contenido, ficha con icono 512x512, gráfico de 1024x500 y capturas
- VIP: suscripción con Google Play Billing (probable RevenueCat con su plugin de Capacitor). Se prueba con testers de licencia en una pista de pruebas. Plan: publicar primero gratis y activar el VIP en una actualización
- Posibles beneficios VIP: vidas ilimitadas, sin anuncios, cursos avanzados, certificados, tutor Byte con IA, descarga completa sin conexión

## 8. Ideas pendientes (después de lo anterior)
Prueba de nivel inicial, glosario, "explícamelo de otra forma", retos de depuración, ejemplos locales, desafíos semanales, resumen semanal, accesorios para Byte, ligas entre amigos o familia, proyectos finales por curso, botón de reportar problema.

## 9. Archivos de referencia
- /docs/auditoria.md, /docs/diseno.md, /docs/decisiones.md, /docs/compilar.md, /docs/como-agregar-contenido.md (si existen)