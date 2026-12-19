# Backend de Suscripciones — Serpixes Pro (Etapa 2 + Auditoría de Seguridad)

> **Estado actual**: Implementado y endurecido tras la auditoría de seguridad en la rama `feature/serpixes-pro-backend`. **Aún NO fusionado a `main`, NO desplegado en Firebase y SIN pagos reales activados.**

## 1. Arquitectura confirmada

- **Android**: RevenueCat + Google Play Billing.
- **iOS**: RevenueCat + Apple In-App Purchase.
- **Windows (instalador directo `.exe`)**: Mercado Pago con **suscripciones recurrentes mediante `/preapproval`** (periodicidad mensual y anual; precios definitivos pendientes de aprobación comercial en configuración centralizada).
- **Identidad central**: Firebase Authentication (`uid`).
- **Permisos centrales**: Cloud Firestore (`users/{uid}/entitlements/main`).
- **Autoridad de servidor**: Firebase Cloud Functions Gen 2 (Node.js 20, TypeScript, región `us-central1`, directorio `functions/`).

### Colecciones y reglas de seguridad (`firestore.rules`)

| Ruta en Firestore | Cliente | Servidor (Admin SDK) | Propósito |
| :--- | :--- | :--- | :--- |
| `users/{uid}/entitlements/main` | Solo lectura (`isOwner(uid) && docId == 'main'`) | Lectura/Escritura | Permiso oficial de Serpixes Pro |
| `users/{uid}/transactions/{txId}` | Solo lectura (`isOwner(uid)`) | Lectura/Escritura | Historial de movimientos verificados |
| `billing_events/{eventId}` | Bloqueado (`false`) | Lectura/Escritura | Idempotencia, auditoría y control de orden |
| `checkout_sessions/{orderId}` | Bloqueado (`false`) | Lectura/Escritura | Órdenes de compra creadas y firmadas por el servidor (C1) |
| `external_payments/{provider}_{paymentId}` | Bloqueado (`false`) | Lectura/Escritura | Propiedad única de cada pago externo por UID (C1) |
| `external_subscriptions/{provider}_{origSubId}` | Bloqueado (`false`) | Lectura/Escritura | Propiedad única de suscripciones/transacciones originales por UID (A2) |

## 2. Endpoints preparados

| Función Gen 2 | Proveedor / Plataforma | Verificación y endurecimiento aplicado |
| :--- | :--- | :--- |
| `revenueCatWebhook` | RevenueCat (Android + iOS) | Header `Authorization` (timing-safe contra `REVENUECAT_WEBHOOK_AUTH`), rechazo de `$RCAnonymousID`, validación estricta de `entitlement_ids` con `'pro'` o verificación contra `GET /v1/subscribers/{uid}` (M3), tratamiento explícito de `TRANSFER` revocando `transferred_from` y verificando `transferred_to` (A2), y bloqueo de reutilización de `original_transaction_id` entre cuentas (`external_subscriptions` → `409`). |
| `createMercadoPagoCheckout` | Mercado Pago (Windows `.exe`) | Exige Firebase Auth (`Authorization: Bearer <ID Token>`) + Firebase App Check (`X-Firebase-AppCheck`). Crea `checkout_sessions/{orderId}` con precios centralizados del servidor, llama a `POST /preapproval`, vincula `externalSubscriptionId` a la orden y devuelve `checkoutUrl` sin activar Pro. |
| `mercadoPagoWebhook` | Mercado Pago (Windows `.exe`) | Firma HMAC-SHA256 `x-signature` con ventana de frescura de **5 minutos** (M1), validación obligatoria contra orden creada en servidor `checkout_sessions/{orderId}` (C1), comprobación de importe exacto `±0.01` y moneda (A1), soporte completo de `/preapproval/{id}` (`subscription_preapproval`, `subscription_authorized_payment`, estados `authorized`, `paused`, `pending`, `cancelled`, conservación de acceso al cancelar hasta fin de periodo) (M2), y bloqueo de reutilización de pagos entre cuentas (`external_payments` → `409`). |

## 3. Idempotencia, concurrencia y seguridad cliente

- **Transacciones atómicas**: la lectura de `billing_events`, `checkout_sessions`, `external_payments`, `external_subscriptions` y `entitlements`, junto con todas sus escrituras, ocurren en una única transacción de Firestore.
- **Desempate determinista (M4)**: si dos eventos tienen exactamente el mismo `eventTimestampMs`, prevalece el estado más restrictivo (`revoked > refunded > expired > canceled > grace_period > active > trialing > free`).
- **Fechas seguras (B1)**: parseo defensivo (`safeParseDateMs`) que nunca genera `NaN` en `expiresAt`.
- **Errores sin sobrescritura (B2)**: `recordFailedEvent` usa transacción y nunca sobrescribe un evento ya `processed` o `ignored_out_of_order`.
- **Seguridad en el cliente (`useEntitlementStore.ts`)**:
  - **A3**: `mode: 'test'` nunca se persiste en IndexedDB ni concede acceso Pro cuando `isRealBillingEnabled()` es `true`; además se exige `lastVerifiedAt !== null`.
  - **B4**: estando offline, atrasar el reloj del dispositivo más de 5 minutos respecto a `lastVerifiedAt` revoca el acceso offline inmediatamente.

## 4. Secretos necesarios (Firebase Secret Manager)

Nunca guardar valores reales en el código ni en archivos `.env` versionados. Antes de activar Etapa 3+:

```bash
firebase functions:secrets:set REVENUECAT_WEBHOOK_AUTH
firebase functions:secrets:set REVENUECAT_API_KEY
firebase functions:secrets:set MERCADOPAGO_ACCESS_TOKEN
firebase functions:secrets:set MERCADOPAGO_WEBHOOK_SECRET
```

## 5. Alternativa gratuita implementada: Cloudflare Workers + Firebase Spark (`worker/`)

Para mantener Firebase en el plan gratuito **Spark** (sin tarjeta ni plan Blaze), se implementó el backend equivalente en `worker/`:

- **Reutilización directa**: importa `functions/src/types.ts`, `functions/src/entitlementProcessor.ts`, `functions/src/providers/revenueCat.ts` y `functions/src/providers/mercadoPago.ts` sin duplicar reglas de negocio.
- **Endpoints**: `POST /revenueCatWebhook`, `POST /mercadoPagoWebhook`, `POST /createMercadoPagoCheckout`, `GET /health`.
- **Firestore REST API v1 ACID** (`worker/src/firestoreRestStore.ts`): usa `beginTransaction`, lecturas dentro de transacción, `commit`, `rollback` y reintentos ante conflictos `409`.
- **OAuth2 Service Account** (`worker/src/webCrypto.ts`): firma RS256 con Web Crypto API y caché en memoria (~50 min).
- **JWT + App Check** (`worker/src/firebaseJwt.ts`): validación RS256 con `jose` contra los JWKS oficiales de Google.
- **Limitaciones documentadas**:
  1. Google Cloud IAM no permite restringir una Service Account por colección específica en Firestore; el rol mínimo estándar es `roles/datastore.user` (acceso solo a Firestore del proyecto, sin Auth/Storage/Billing).
  2. La verificación JWT sin estado equivale a `verifyIdToken(token, false)` (comprobar revocación inmediata de sesión requiere activar el hook `getTokensValidAfterSeconds` contra Identity Toolkit).
  3. Cloudflare Workers Free incluye 100,000 req/día y 10 ms de CPU por petición (la espera de `fetch()` no consume CPU).

## 6. Pendientes de configuración manual antes de activar cobros reales

1. **Plan Firebase Blaze**: habilitar facturación en el proyecto Firebase para desplegar Cloud Functions Gen 2 y permitir salidas HTTP a RevenueCat y Mercado Pago.
2. **Precios definitivos de Windows (Mercado Pago)**: aprobar importes y moneda definitivos para `pro_mensual` y `pro_anual` en la configuración centralizada (`functions/src/types.ts` y `src/config/proConfig.ts`).
3. **Configurar secretos** en Firebase Secret Manager y registrar las URLs de webhook desplegadas en RevenueCat y Mercado Pago.
4. **Desplegar `firestore.rules` y `functions`** únicamente cuando se autorice pasar a producción/pruebas reales.
5. **Firebase App Check**: activar en Etapa 3 junto al endpoint autenticado de creación de checkout (`/preapproval`) para el cliente de Windows.
