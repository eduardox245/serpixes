# Guía para configurar Firebase y Google Sign-In en Serpixes

Esta guía paso a paso está pensada para alguien que no es técnico. Mientras no configures Firebase, **Serpixes sigue funcionando al 100 % sin cuenta y sin internet**.

> **Decisión de seguridad (repositorio público):** Como tu repositorio de GitHub es público, los archivos `android/app/google-services.json`, `ios/App/App/GoogleService-Info.plist` y `.env` están en `.gitignore` para no exponer tus IDs ni claves. En el repositorio solo quedan las plantillas de ejemplo (`.env.example`, `google-services.example.json` y `GoogleService-Info.example.plist`).

---

## Paso 1: Crear el proyecto en Firebase
1. Entra a https://console.firebase.google.com con tu cuenta de Google.
2. Haz clic en **Agregar proyecto** (o **Create a project**).
3. Ponle de nombre **Serpixes**.
4. Puedes **desactivar Google Analytics** (Serpixes no usa rastreadores ni publicidad).
5. Haz clic en **Crear proyecto** y espera unos segundos.

---

## Paso 2: Activar Inicio de Sesión con Google
1. En el menú izquierdo de Firebase, entra a **Compilación → Authentication**.
2. Haz clic en **Comenzar**.
3. En la pestaña **Sign-in method**, toca **Google**.
4. Activa el interruptor **Habilitar**, elige tu **correo de asistencia** y pulsa **Guardar**.

---

## Paso 3: Registrar la app Web (para navegador, PWA y Electron)
1. En la página principal del proyecto Firebase, toca el icono **`</>` (Web)**.
2. Ponle apodo **Serpixes Web** y toca **Registrar app**.
3. Firebase te mostrará un bloque `firebaseConfig` con 6 datos (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
4. En tu carpeta del proyecto, copia `.env.example` y renómbralo a `.env`.
5. Pega esos 6 valores en `.env` (nunca subas `.env` a Git).

---

## Paso 4: Registrar la app Android (`com.serpixes.app`) y obtener huellas SHA-1 / SHA-256
1. En Firebase Console, toca **Agregar app → Android**.
2. En **Nombre del paquete de Android**, escribe exactamente: `com.serpixes.app`.
3. Para que Google Sign-In funcione en Android, Firebase necesita las huellas digitales (**SHA-1** y **SHA-256**) de tu keystore de **debug** y de **release**.

### Cómo obtener tus huellas SHA-1 y SHA-256 en PowerShell
- **Opción A (más rápida — muestra debug y release juntos):**
  ```powershell
  cd android
  .\gradlew.bat signingReport
  ```
  Busca los bloques `Variant: debug` y `Variant: release` y copia `SHA1:` y `SHA-256:`.

- **Opción B (directo con `keytool` en tu keystore de release):**
  ```powershell
  & "C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot\bin\keytool.exe" -list -v -keystore android\serpixes-release.jks -alias serpixes-release
  ```

4. En Firebase Console → **Configuración del proyecto → Tus apps → Android (`com.serpixes.app`) → Agregar huella digital**, pega:
   - SHA-1 y SHA-256 de **debug** (para `Serpixes-1.0.0-debug.apk`).
   - SHA-1 y SHA-256 de **release** (para `Serpixes-1.0.0.apk`).
5. Descarga el archivo **`google-services.json`** y colócalo exactamente en:
   `android/app/google-services.json`
6. Compila de nuevo con `npm run build:apk:release`.

### Al publicar en Google Play (App Signing)
Cuando subas tu `.aab` a Google Play Console, Google volverá a firmar la app con su propia llave. Para que Google Sign-In siga funcionando en los celulares que la descarguen de Play Store:
1. En **Google Play Console → Configuración → Integridad de la app → Firma de apps de Play**, copia el **SHA-1** y **SHA-256** del **Certificado de firma de la app**.
2. Agrégalos también en **Firebase Console → Configuración del proyecto → Android → Agregar huella digital**.
3. Descarga el nuevo `google-services.json` y recompila.

---

## Paso 5: Configurar la pantalla de consentimiento de OAuth
1. Abre https://console.cloud.google.com y selecciona tu proyecto **Serpixes**.
2. Ve a **APIs y servicios → Pantalla de consentimiento de OAuth** (o **Google Auth Platform → Branding**).
3. Completa:
   - Nombre de la app: **Serpixes**
   - Correo de asistencia: tu correo
   - Enlace a la Política de privacidad: la URL pública donde publiques `web/politica-de-privacidad.html` (se generará en la Etapa 3).
   - Solo pide los permisos mínimos (`email`, `profile`, `openid`).
4. Guarda los cambios.

---

## Paso 6: Windows (Electron) — Cliente OAuth de escritorio (PKCE)
Serpixes en Windows usa el navegador del sistema con **OAuth 2.0 + PKCE (`S256`)** y redirección local `http://127.0.0.1:<puerto>/callback` (está detrás de una bandera en `.env` hasta que lo actives).
1. En **Google Cloud Console → APIs y servicios → Credenciales → Crear credenciales → ID de cliente de OAuth**.
2. Elige tipo **Aplicación de escritorio** y ponle nombre **Serpixes Windows**.
3. Copia el **ID de cliente** en `.env`:
   ```env
   VITE_ENABLE_ELECTRON_GOOGLE_AUTH=true
   VITE_GOOGLE_DESKTOP_CLIENT_ID=TU_CLIENT_ID.apps.googleusercontent.com
   ```
4. **Nota importante sobre `client_secret` en aplicaciones de escritorio:** Google históricamente exige `client_secret` incluso con PKCE en algunos clientes de tipo Desktop. En una app instalada en Windows, cualquier secreto embebido puede extraerse; por eso **Serpixes NUNCA incrusta secretos en el código**. Si tu cliente de Google exige `client_secret` en pruebas locales, puedes definir `GOOGLE_DESKTOP_CLIENT_SECRET` únicamente como variable de entorno local en tu PC (nunca en el repositorio).

---

## Paso 7: Pasos manuales para iOS (cuando compiles en Mac / Xcode)
La configuración base ya quedó preparada en `ios/App/App/Info.plist`, pero iOS requiere estos pasos manuales:
1. En Firebase Console, agrega una app **iOS** con Bundle ID `com.serpixes.app`.
2. Descarga `GoogleService-Info.plist` y colócalo en `ios/App/App/GoogleService-Info.plist` (en GitHub Actions puedes inyectarlo desde un Secret en Base64).
3. Abre `GoogleService-Info.plist`, copia el valor de `REVERSED_CLIENT_ID` y reemplaza el marcador `com.googleusercontent.apps.REEMPLAZAR-CON-TU-REVERSED-CLIENT-ID` en `ios/App/App/Info.plist`.

---

## Paso 8: Crear Cloud Firestore (preparación para la Etapa 2)
1. En Firebase Console → **Compilación → Firestore Database** → **Crear base de datos**.
2. Elige la región más cercana (por ejemplo `southamerica-east1` o `us-central1`) y modo **Producción**.
3. En la Etapa 2 publicaremos las reglas `firestore.rules` para que cada usuario solo acceda a sus propios datos.

---

## Errores comunes y soluciones

| Error | Causa más frecuente | Cómo solucionarlo |
| --- | --- | --- |
| **Código 10 (`DEVELOPER_ERROR`)** en Android | Falta la huella SHA-1 del keystore con el que compilaste el APK, o el `package_name` no coincide | Ejecuta `cd android; .\gradlew.bat signingReport`, agrega el SHA-1 exacto en Firebase Console y descarga de nuevo `google-services.json`. |
| **`auth/api-key-not-valid`** en Web | `.env` tiene valores vacíos o mal copiados | Revisa las 6 variables `VITE_FIREBASE_*` en `.env` y reinicia `npm run dev:web`. |
| **`auth/popup-blocked`** en navegador | El navegador bloqueó la ventana emergente de Google | Permite popups para el sitio y vuelve a tocar "Continuar con Google". |
| **Funciona en debug pero falla al instalar desde Play Store** | Faltó agregar la SHA-1 de **Google Play App Signing** | Copia la SHA-1 de Play Console → Integridad de la app y agrégala en Firebase Console. |
| **No aparece `google-services.json`** | Aún no lo descargaste en `android/app/` | Coloca el archivo en `android/app/google-services.json` y vuelve a compilar. |
