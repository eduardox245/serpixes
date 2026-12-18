# Backend de Suscripciones — Serpixes Pro (Etapa 2)

> **Estado actual**: Implementado y verificado con pruebas automatizadas simuladas en la rama `feature/serpixes-pro-backend`. **Aún NO desplegado** en Firebase y **sin pagos reales activados**.

## 1. Arquitectura implementada

- **Runtime**: Firebase Cloud Functions Gen 2 (Node.js 20, TypeScript, región `us-central1`).
- **Directorio**: `functions/` (declarado en `firebase.json`).
- **Autoridad única**: únicamente el backend (Firebase Admin SDK) puede escribir en:
  - `users/{uid}/entitlements/main` (lectura del propietario, escritura bloqueada al cliente)
  - `users/{uid}/transactions/{eventId}` (lectura del propietario, escritura bloqueada al cliente)
  - `billing_events/{eventId}` (colección privada de idempotencia; lectura y escritura totalmente bloqueadas al cliente)

## 2. Endpoints preparados

| Función Gen 2 | Proveedor / Plataforma | Verificación |
| :--- | :--- | :--- |
| `revenueCatWebhook` | RevenueCat (Android Google Play + iOS App Store) | Header `Authorization` (comparación timing-safe contra `REVENUECAT_WEBHOOK_AUTH`), validación de Firebase UID (rechaza `$RCAnonymousID`), validación de entitlement `pro` y producto permitido, y consulta opcional a `GET /v1/subscribers/{uid}` con `REVENUECAT_API_KEY`. |
| `mercadoPagoWebhook` | Mercado Pago (Windows distribución directa `.exe`) | Firma HMAC-SHA256 del header `x-signature` (`id:<data.id>;request-id:<x-request-id>;ts:<ts>;`) contra `MERCADOPAGO_WEBHOOK_SECRET`, seguida de consulta obligatoria a `GET /v1/payments/{id}` con `MERCADOPAGO_ACCESS_TOKEN`. Valida `status`, `currency_id` (`PEN`), `transaction_amount`, producto permitido y `uid` inmutable en `external_reference` / `metadata`. |

## 3. Estrategia de idempotencia y orden de eventos

- Cada evento recibe un `eventId` determinista (`rc_<event.id>` o `mp_<payment.id>_<status>`).
- La comprobación de `billing_events/{eventId}`, la lectura de `users/{uid}/entitlements/main` y las escrituras de `entitlements`, `transactions` y `billing_events` se ejecutan **dentro de una única transacción atómica de Firestore**.
- **Duplicados**: si `billing_events/{eventId}` ya tiene `status: 'processed'` o `'ignored_out_of_order'`, se devuelve `200 { outcome: 'duplicate' }` sin duplicar transacciones ni alterar permisos.
- **Fuera de orden**: si `eventTimestampMs < existing.lastEventAt`, el evento se marca `ignored_out_of_order` y **no sobrescribe** el estado más reciente.
- **Cancelación vs. Expiración**: una cancelación (`canceled`) con `expiresAt > now` mantiene `plan: 'pro'` y `willRenew: false` hasta vencer el periodo pagado. `expired`, `refunded` y `revoked` revocan `plan: 'free'` inmediatamente.
- **Reintentos**: ante errores temporales (`503`), se registra `failed_retryable` (sanitizando cualquier token) para permitir reintento seguro del proveedor.

## 4. Secretos necesarios (Firebase Secret Manager)

Nunca escribir valores reales en el código ni en archivos `.env` versionados. Cuando estés listo para desplegar en Etapa 3+, configúralos con Firebase CLI:

```bash
firebase functions:secrets:set REVENUECAT_WEBHOOK_AUTH
firebase functions:secrets:set REVENUECAT_API_KEY
firebase functions:secrets:set MERCADOPAGO_ACCESS_TOKEN
firebase functions:secrets:set MERCADOPAGO_WEBHOOK_SECRET
```

## 5. Decisiones pendientes antes de activar Mercado Pago real (Etapa 3)

1. **Modalidad de cobro en Mercado Pago**: definir si Windows usará **pagos únicos por período** (`/v1/payments` con `Checkout Pro`, ya soportado por este webhook) o **suscripciones recurrentes automáticas** (`/preapproval`, requerirá añadir consulta a `/preapproval/{id}` cuando se activen planes recurrentes).
2. **Planes e importes definitivos en PEN / USD**: actualmente la validación usa los precios de referencia de `src/config/proConfig.ts` (`pro_mensual: S/ 14.90`, `pro_anual: S/ 119.00`, moneda `PEN`).
3. **Plan Firebase Blaze**: necesario para habilitar despliegues de Cloud Functions Gen 2 y llamadas salientes a APIs externas.
