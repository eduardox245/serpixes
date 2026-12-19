# Serpixes — Acceso por Invitación en Firebase Spark (Edición Gratuita)

> **Costo**: **\$0 / mes** (Firebase Spark gratuito, sin tarjeta, sin Cloud Functions, sin Cloudflare Workers).

## 1. Cómo funciona la seguridad

- Todas las funciones educativas (cursos, ejercicios, XP, rachas, logros, Byte y modo offline) son **100 % gratuitas**.
- Para sincronizar el progreso en la nube con Firebase Spark, la aplicación utiliza una colección privada **`authorized_users/{correo_en_minusculas}`** administrada exclusivamente por ti desde **Firebase Console**.
- Las reglas de Firestore (`firestore.rules`) verifican en servidor:
  1. `request.auth != null` y `request.auth.token.email_verified == true`.
  2. Que exista `authorized_users/{email.lower()}` con `enabled: true`.
  3. Que el usuario solo pueda leer y escribir documentos bajo su propio `users/{uid}/**`.
- Ningún cliente puede listar `authorized_users` (`allow list: if false`) ni añadirse a sí mismo (`allow write: if false`).
- **No existe ninguna lista de correos ni contraseñas en el código del frontend.**

## 2. Cómo invitar manualmente a una persona (Firebase Console)

1. Abre **Firebase Console** → tu proyecto (`serpixess`) → **Firestore Database**.
2. Crea (o abre) la colección **`authorized_users`**.
3. Haz clic en **Agregar documento**:
   - **ID del documento**: escribe el correo de Google de la persona **exactamente en minúsculas** (por ejemplo: `amigo@gmail.com`).
   - **Campos**:
     - `enabled` (`boolean`): `true`
     - `note` (`string`, opcional): nombre o referencia (ej. `"Papá"`, `"Amigo"`)
     - `createdAt` (`timestamp` o `number`, opcional): fecha de invitación
4. Guarda el documento. Desde ese instante esa persona puede sincronizar su progreso entre dispositivos.

## 3. Cómo revocar el acceso de una persona

1. En **Firestore Database** → `authorized_users/{correo}` cambia `enabled` a `false` (o elimina el documento).
2. Al instante, las reglas de Firestore bloquean nuevas lecturas y escrituras en `users/{uid}/**` para esa cuenta (el usuario aún puede borrar sus propios datos si lo desea y su progreso local en su dispositivo no se borra automáticamente).

## 4. Separación del progreso por cuenta en IndexedDB

- Cada cuenta de Google guarda su propia bóveda local en IndexedDB (`serpixes_progress_vault:uid:<uid>`), separada del modo invitado (`serpixes_progress_vault:guest`).
- Al cambiar de cuenta o cerrar sesión, el progreso de la cuenta saliente se guarda automáticamente en su bóveda local (nunca se borra) y se carga el progreso aislado de la cuenta entrante.
