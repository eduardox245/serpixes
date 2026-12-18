# Guía para compilar e instalar Serpixes (Android e iOS)

Esta guía está escrita paso a paso, sin jerga innecesaria, para que puedas generar el archivo de Android (`.apk` / `.aab`) y el de iPhone (`.ipa`) cuando quieras.

---

## 1. Compilar Android en tu computadora (Windows)

### Requisitos (ya instalados en este equipo)
- **Node.js** y **npm**.
- **Android Studio** (trae el Android SDK y Java incluidos).
- Los scripts del proyecto detectan automáticamente `JAVA_HOME` (el JBR de Android Studio) y `ANDROID_HOME` (`%LOCALAPPDATA%\Android\Sdk`).

### Comandos disponibles
Abre una terminal en la carpeta del proyecto y ejecuta:

- **APK de prueba (debug):**
  ```powershell
  npm run build:apk
  ```
  Genera: `release-mobile/Serpixes-1.0.0-debug.apk`

- **APK firmado para instalar en celulares (release):**
  ```powershell
  npm run build:apk:release
  ```
  Genera: `release-mobile/Serpixes-1.0.0.apk`

- **Paquete AAB para Google Play Store (cuando decidas publicar):**
  ```powershell
  npm run build:aab
  ```
  Genera: `release-mobile/Serpixes-1.0.0.aab`

> **MUY IMPORTANTE — Copia de respaldo del keystore:**
> Tu llave de firma está en `android/serpixes-release.jks` y sus datos en `android/keystore.properties`.
> Ambos archivos están excluidos de Git (`.gitignore`) por seguridad.
> **Guarda una copia de ambos en un lugar seguro** (un USB cifrado o tu nube privada). Si pierdes ese archivo, nunca podrás publicar actualizaciones de una app ya firmada con él.

---

## 2. Instalar el APK en un celular Android

1. Pasa el archivo `Serpixes-1.0.0.apk` (o el `-debug.apk`) a tu celular por cable USB, WhatsApp a ti mismo o Google Drive.
2. Toca el archivo `.apk` desde la app **Archivos** (o Descargas) de tu celular.
3. Si es la primera vez, Android mostrará un aviso: *"Por tu seguridad, tu teléfono no puede instalar apps desconocidas desde esta fuente"*.
   - Toca **Configuración** → activa **Confiar en esta fuente** → vuelve atrás y toca **Instalar**.
4. Si aparece un aviso de **Google Play Protect** (*"App desconocida"* o *"No se reconoce al desarrollador"*):
   - Es normal porque aún no está publicada en Play Store.
   - Toca **Más detalles** → **Instalar de todas formas**.
5. ¡Listo! Abre **Serpixes** y prueba incluso en **Modo Avión** (todo funciona sin internet).

---

## 3. Subir el código a GitHub y compilar en la nube (iOS y Android)

Como el archivo de iPhone (`.ipa`) **solo se puede compilar en una Mac**, usamos **GitHub Actions**, que te presta una Mac en la nube gratis para generar el archivo.

### Paso A: Crear tu repositorio en GitHub
1. Entra a https://github.com e inicia sesión (o crea una cuenta gratuita).
2. Toca el botón verde **New** (o el signo `+` arriba a la derecha → **New repository**).
3. Ponle nombre (por ejemplo `serpixes`), elige **Private** (privado, recomendado) o **Public**, y **NO** marques "Add a README".
4. Toca **Create repository**.

### Paso B: Conectar tu carpeta y subir el código
Copia la URL que te muestra GitHub (ejemplo: `https://github.com/TU-USUARIO/serpixes.git`) y ejecuta en PowerShell dentro de la carpeta del proyecto:

```powershell
git remote add origin https://github.com/TU-USUARIO/serpixes.git
git branch -M main
git push -u origin main
```

*(Si ya tenías un remoto llamado `origin`, usa `git remote set-url origin https://github.com/TU-USUARIO/serpixes.git`.)*

### Paso C: Ejecutar los workflows y descargar el archivo
1. Abre tu repositorio en GitHub y entra a la pestaña **Actions**.
2. En el menú izquierdo verás dos flujos manuales:
   - **Build iOS Unsigned IPA (Sideloadly)** → genera `Serpixes-1.0.0-unsigned.ipa`.
   - **Build Android Debug APK** → genera `Serpixes-1.0.0-debug.apk` (útil si algún día no tienes Android Studio a mano).
3. Haz clic en el que necesites → toca el botón **Run workflow** → confirma en **Run workflow**.
4. Espera entre 5 y 10 minutos a que salga el check verde.
5. Entra a la ejecución terminada, baja hasta la sección **Artifacts** y haz clic en el archivo para descargarlo en `.zip` (descomprime el `.zip` y adentro estará tu `.ipa` o `.apk`). Los artefactos se guardan 30 días.

### (Opcional) Firmar Android Release en GitHub Actions con Secrets
Por seguridad, el APK firmado se compila localmente. Si en el futuro quieres firmarlo desde GitHub Actions sin exponer contraseñas:
1. Convierte tu keystore a Base64 en PowerShell:
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("android\serpixes-release.jks")) | Set-Clipboard
   ```
2. En GitHub ve a **Settings → Secrets and variables → Actions → New repository secret** y guarda:
   - `ANDROID_KEYSTORE_BASE64` (el texto copiado)
   - `ANDROID_KEYSTORE_PASSWORD`
   - `ANDROID_KEY_ALIAS` (`serpixes-release`)
   - `ANDROID_KEY_PASSWORD`
3. Nunca pegues estos valores en ningún archivo del repositorio ni en los logs.

---

## 4. Instalar el archivo `.ipa` en un iPhone con Sideloadly

1. Descarga e instala **Sideloadly** en tu PC desde https://sideloadly.io (también necesitas tener **iTunes** e **iCloud** instalados desde la web de Apple, no desde Microsoft Store).
2. Conecta tu iPhone por cable USB a la PC y toca **Confiar** en el iPhone si te lo pide.
3. Abre **Sideloadly**:
   - Arrastra el archivo `Serpixes-1.0.0-unsigned.ipa` al recuadro de IPA.
   - Escribe tu **Apple ID** (tu correo de Apple).
   - Haz clic en **Start** (te pedirá tu contraseña de Apple y el código de 6 dígitos en tu iPhone; solo se usa para firmar la app para tu propio equipo).
4. Cuando diga **Done**, abre en tu iPhone:
   - **Configuración → General → VPN y gestión de dispositivos** → toca tu Apple ID → **Confiar**.
   - Si tu iPhone usa iOS 16 o superior, activa también **Configuración → Privacidad y seguridad → Modo de desarrollador**.
5. **Duración de la firma:**
   - Con un **Apple ID gratuito**, la firma dura **7 días**. Pasada la semana, solo vuelves a presionar **Start** en Sideloadly (o activas el refresco automático por Wi-Fi de Sideloadly) sin perder tu progreso.
   - Con una **cuenta Apple Developer de pago** (US\$ 99/año), la firma dura **1 año completo**.

---

## 5. Cómo subir de versión (por ejemplo de `1.0.0` a `1.0.1`)

1. Abre `package.json` y actualiza ambos valores en un solo lugar:
   - `"version": "1.0.1"`
   - `"versionCode": 2` (en Android debe subir siempre de 1 en 1: 1, 2, 3...).
2. Para iOS, actualiza `MARKETING_VERSION = 1.0.1;` y `CURRENT_PROJECT_VERSION = 2;` en `ios/App/App.xcodeproj/project.pbxproj`.
3. Compila de nuevo con `npm run build:apk:release` o vuelve a correr el workflow en GitHub Actions.

---

## 6. Errores comunes y soluciones rápidas

| Problema | Causa habitual | Cómo solucionarlo |
| --- | --- | --- |
| `JAVA_HOME is not set` | Windows no tiene configurada la variable de Java | Usa `npm run build:apk` (detecta Android Studio JBR solo) o define `JAVA_HOME` apuntando a `C:\Program Files\Android\Android Studio\jbr`. |
| `SDK location not found` | Falta `ANDROID_HOME` | Verifica que exista `%LOCALAPPDATA%\Android\Sdk` (abre Android Studio → SDK Manager una vez). |
| `License for package ... not accepted` | Faltan licencias del Android SDK | Ejecuta `yes \| sdkmanager --licenses` o abre Android Studio → Settings → Android SDK y acepta los términos. |
| Gradle tarda mucho o se traba en memoria | Caché corrupta o daemon viejo | Ejecuta `cd android; .\gradlew.bat --stop` y vuelve a correr `npm run build:apk`. |
| Error de firma en `build:apk:release` | Falta `android/keystore.properties` o `serpixes-release.jks` | Restaura tu copia de respaldo del keystore en `android/` antes de compilar release. |
| Error de `symlinks` al correr `cap sync ios` en Windows | Windows bloquea enlaces simbólicos sin Modo Desarrollador | Ignóralo en Windows: el archivo `.ipa` se compila en Mac con GitHub Actions, donde `npx cap sync ios` funciona directo. |
| Error de Pods o SwiftPM en GitHub Actions | Caché o versión de Xcode | Verifica en `.github/workflows/ios-unsigned.yml` que `xcodebuild -resolvePackageDependencies` se ejecute antes del build. |
