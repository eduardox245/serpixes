import { getApps, initializeApp } from 'firebase-admin/app';
import { getAppCheck } from 'firebase-admin/app-check';
import { getAuth } from 'firebase-admin/auth';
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
  handleCreateMercadoPagoCheckout,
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

/**
 * Authenticated Checkout Creation Endpoint for Windows (Mercado Pago `/preapproval`).
 * Requires BOTH valid Firebase ID Token (`Authorization: Bearer <token>`)
 * AND valid Firebase App Check token (`X-Firebase-AppCheck`).
 * Creates `checkout_sessions/{orderId}`, invokes Mercado Pago `/preapproval`,
 * and returns the hosted checkout URL without activating Pro.
 */
export const createMercadoPagoCheckout = onRequest(
  {
    region: FUNCTIONS_REGION,
    secrets: [MERCADOPAGO_ACCESS_TOKEN],
    cors: true,
    maxInstances: 10,
  },
  async (req, res) => {
    if (req.method !== 'POST') {
      res.status(405).json({ error: 'Method Not Allowed' });
      return;
    }

    // 1. Verify Firebase App Check
    const appCheckToken = req.header('x-firebase-appcheck') ?? '';
    let appCheckVerified = false;
    if (appCheckToken) {
      try {
        await getAppCheck().verifyToken(appCheckToken);
        appCheckVerified = true;
      } catch {
        appCheckVerified = false;
      }
    }

    // 2. Verify Firebase Authentication ID Token
    const authHeader = req.header('authorization') ?? '';
    const idToken = authHeader.startsWith('Bearer ')
      ? authHeader.slice('Bearer '.length).trim()
      : '';
    let authenticatedUid: string | null = null;
    let payerEmail: string | null = null;
    if (idToken) {
      try {
        const decoded = await getAuth().verifyIdToken(idToken);
        authenticatedUid = decoded.uid;
        payerEmail = decoded.email ?? null;
      } catch {
        authenticatedUid = null;
      }
    }

    const body = (req.body ?? {}) as { productId?: string; backUrl?: string };
    const persistence = createFirestoreBillingPersistence();
    const apiClient = createMercadoPagoApiClient(MERCADOPAGO_ACCESS_TOKEN.value());

    const result = await handleCreateMercadoPagoCheckout({
      authenticatedUid,
      payerEmail,
      appCheckVerified,
      productId: body.productId,
      backUrl: body.backUrl,
      apiClient,
      persistence,
    });

    res.status(result.statusCode).json(result.body);
  }
);
