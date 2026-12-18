import { getApps, initializeApp } from 'firebase-admin/app';
import { onRequest } from 'firebase-functions/v2/https';
import {
  MERCADOPAGO_ACCESS_TOKEN,
  MERCADOPAGO_WEBHOOK_SECRET,
  REVENUECAT_API_KEY,
  REVENUECAT_WEBHOOK_AUTH,
} from './secrets';
import { createFirestoreBillingPersistence } from './firestoreStore';
import {
  createRevenueCatApiClient,
  handleRevenueCatWebhook,
  type RevenueCatWebhookBody,
} from './providers/revenueCat';
import {
  createMercadoPagoApiClient,
  handleMercadoPagoWebhook,
  type MercadoPagoWebhookBody,
} from './providers/mercadoPago';

if (getApps().length === 0) {
  initializeApp();
}

/**
 * Default Firebase Functions Gen 2 region (us-central1).
 * Documented explicitly in docs/contexto.md and docs/backend-suscripciones.md.
 */
const FUNCTIONS_REGION = 'us-central1';

/**
 * RevenueCat Webhook Endpoint (Android Google Play + iOS App Store).
 * Verifies Authorization secret, validates Firebase UID & Pro product,
 * updates `users/{uid}/entitlements/main` atomically with idempotency.
 */
export const revenueCatWebhook = onRequest(
  {
    region: FUNCTIONS_REGION,
    secrets: [REVENUECAT_WEBHOOK_AUTH, REVENUECAT_API_KEY],
    maxInstances: 10,
  },
  async (req, res) => {
    if (req.method !== 'POST') {
      res.status(405).json({ error: 'Method Not Allowed' });
      return;
    }

    const persistence = createFirestoreBillingPersistence();
    const apiKey = REVENUECAT_API_KEY.value();
    const apiClient = apiKey ? createRevenueCatApiClient(apiKey) : undefined;

    const result = await handleRevenueCatWebhook({
      authHeader: req.header('authorization'),
      expectedAuthSecret: REVENUECAT_WEBHOOK_AUTH.value(),
      body: (req.body ?? {}) as RevenueCatWebhookBody,
      persistence,
      apiClient,
    });

    res.status(result.statusCode).json(result.body);
  }
);

/**
 * Mercado Pago Webhook Endpoint (Windows direct distribution).
 * Verifies HMAC-SHA256 `x-signature`, re-queries Mercado Pago official API
 * to validate payment status, amount, currency, product, and immutable Firebase UID.
 */
export const mercadoPagoWebhook = onRequest(
  {
    region: FUNCTIONS_REGION,
    secrets: [MERCADOPAGO_ACCESS_TOKEN, MERCADOPAGO_WEBHOOK_SECRET],
    maxInstances: 10,
  },
  async (req, res) => {
    if (req.method !== 'POST') {
      res.status(405).json({ error: 'Method Not Allowed' });
      return;
    }

    const persistence = createFirestoreBillingPersistence();
    const apiClient = createMercadoPagoApiClient(MERCADOPAGO_ACCESS_TOKEN.value());
    const queryDataId =
      typeof req.query?.['data.id'] === 'string' ? req.query['data.id'] : undefined;

    const result = await handleMercadoPagoWebhook({
      xSignature: req.header('x-signature'),
      xRequestId: req.header('x-request-id'),
      queryDataId,
      body: (req.body ?? {}) as MercadoPagoWebhookBody,
      webhookSecret: MERCADOPAGO_WEBHOOK_SECRET.value(),
      apiClient,
      persistence,
    });

    res.status(result.statusCode).json(result.body);
  }
);
