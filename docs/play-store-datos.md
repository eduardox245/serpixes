# Formulario de Seguridad de los Datos — Google Play Console (Serpixes)

Este documento contiene las respuestas exactas sugeridas para completar la sección **Seguridad de los datos (Data Safety)** en Google Play Console, reflejando con honestidad lo que Serpixes hace de verdad.

---

## 1. Preguntas generales
- **¿Tu app recopila o comparte alguno de los tipos de datos de usuario obligatorios?** → **Sí** *(solo si el usuario elige iniciar sesión con Google o comprar Pro; en modo sin cuenta no se envía nada).*
- **¿Todos los datos de usuario que recopila tu app se encriptan en tránsito?** → **Sí** *(HTTPS/TLS en Firebase Auth, Cloud Firestore y Google Play Billing).*
- **¿Ofreces a los usuarios una forma de solicitar que se borren sus datos?** → **Sí**.
  - **URL de solicitud de borrado de cuenta:** pega aquí la URL pública donde subas `web/eliminar-cuenta.html` (por ejemplo en GitHub Pages: `https://eduardox245.github.io/serpixes/eliminar-cuenta.html` o Firebase Hosting).

---

## 2. Tipos de datos recopilados (marca SOLO estos)

| Categoría | Tipo de dato | ¿Recopilado? | ¿Compartido con terceros? | ¿Opcional? | Finalidad |
| --- | --- | --- | --- | --- | --- |
| **Información personal** | Nombre | Sí | No | Sí (solo si usa Google Sign-In) | Funcionalidad de la app, Administración de cuentas |
| **Información personal** | Dirección de correo electrónico | Sí | No | Sí (solo si usa Google Sign-In) | Funcionalidad de la app, Administración de cuentas |
| **Información personal** | ID de usuario (UID de Firebase) | Sí | No | Sí (solo si usa Google Sign-In) | Funcionalidad de la app, Administración de cuentas |
| **Fotos y videos** | Foto de perfil (URL de Google) | Sí | No | Sí (solo si usa Google Sign-In) | Funcionalidad de la app (mostrar avatar) |
| **Información financiera** | Historial de compras (solo si activas Pro) | Sí (vía Google Play / RevenueCat) | No | Sí | Funcionalidad de la app (activar plan Pro) |
| **Actividad en la app** | Progreso educativo (lecciones, XP, rachas, ajustes en Firestore) | Sí | No | Sí (solo si inicia sesión) | Funcionalidad de la app (sincronización entre dispositivos) |

**Categorías que deben quedar en NO (no recopiladas):**
- Ubicación: **No**
- Mensajes / Contactos / Calendario / Archivos: **No**
- Audio / Salud / Fitness: **No**
- Registros de fallos (Crash logs) y Diagnósticos: **No** *(Serpixes no incluye crash reporting ni analítica oculta)*
- ID de dispositivo / publicidad: **No** *(cero anuncios, cero rastreadores)*

---

## 3. Texto sugerido para la ficha de Google Play (sección de privacidad)

> **Aprende sin anuncios ni rastreadores**
> Serpixes funciona 100 % sin conexión y sin necesidad de crear una cuenta. Si decides conectar tu cuenta de Google para sincronizar tu progreso entre dispositivos, solo guardamos tu nombre, correo, foto de perfil y tu avance educativo. Puedes exportar o eliminar tu cuenta y tus datos en cualquier momento desde Perfil.

---

## 4. Cómo publicar `/web/` gratis en 2 minutos (GitHub Pages o Firebase Hosting)
- **Opción A — GitHub Pages (gratis en tu repo `eduardox245/serpixes`):** copia `web/*.html` a una carpeta `docs/` o activa Pages apuntando a la rama que elijas, y obtendrás enlaces HTTPS listos para pegar en Play Console y en la pantalla de consentimiento de OAuth.
- **Opción B — Firebase Hosting:** ejecuta `firebase init hosting` eligiendo `web` como carpeta pública y luego `firebase deploy --only hosting`.
