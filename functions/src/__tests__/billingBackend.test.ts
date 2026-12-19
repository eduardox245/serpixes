import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  handleRevenueCatWebhook,
  type RevenueCatApiClient,
  type RevenueCatWebhookBody,
} from '../providers/revenueCat';
import {
  createServerCheckoutSession,
  handleCreateMercadoPagoCheckout,
  handleMercadoPagoWebhook,
  type MercadoPagoApiClient,
  type MercadoPagoPaymentDetails,
  type MercadoPagoPreapprovalDetails,
} from '../providers/mercadoPago';
import type {
  BillingEventRecord,
  BillingPersistence,
  BillingStoreTransaction,
  CheckoutSessionRecord,
  ExternalPaymentClaim,
  ExternalSubscriptionOwner,
  ServerEntitlementDoc,
  UserTransactionRecord,
} from '../types';

const RC_AUTH_SECRET = 'rc_test_webhook_secret_123';
const MP_WEBHOOK_SECRET = 'mp_test_hmac_secret_456';
const NOW = 1_760_000_000_000;
const NOW_TS = String(Math.floor(NOW / 1000));
const DAY_MS = 24 * 60 * 60 * 1000;

function signMercadoPago(dataId: string, requestId: string, ts: string, secret: string): string {
  const manifest = `id:${dataId.toLowerCase()};request-id:${requestId};ts:${ts};`;
  const v1 = crypto.createHmac('sha256', secret).update(manifest).digest('hex');
  return `ts=${ts},v1=${v1}`;
}

class InMemoryBillingPersistence implements BillingPersistence {
  users = new Set<string>();
  events = new Map<string, BillingEventRecord>();
  entitlements = new Map<string, ServerEntitlementDoc>();
  transactions = new Map<string, UserTransactionRecord[]>();
  checkoutSessions = new Map<string, CheckoutSessionRecord>();
  externalPayments = new Map<string, ExternalPaymentClaim>();
  externalSubscriptions = new Map<string, ExternalSubscriptionOwner>();
  failNextTransactionOnce = false;
  private txChain: Promise<unknown> = Promise.resolve();

  async userExists(uid: string): Promise<boolean> {
    return this.users.has(uid);
  }

  async createCheckoutSession(session: CheckoutSessionRecord): Promise<void> {
    this.checkoutSessions.set(session.orderId, { ...session });
  }

  async runAtomic<T>(fn: (tx: BillingStoreTransaction) => Promise<T>): Promise<T> {
    // Serialize transactions like Firestore optimistic locking / isolation
    const run = async (): Promise<T> => {
      if (this.failNextTransactionOnce) {
        this.failNextTransactionOnce = false;
        throw new Error('Transient Firestore transaction timeout');
      }

      const stagedEvents = new Map(this.events);
      const stagedEntitlements = new Map(this.entitlements);
      const stagedOrders = new Map(this.checkoutSessions);
      const stagedExtPayments = new Map(this.externalPayments);
      const stagedExtSubs = new Map(this.externalSubscriptions);
      const stagedTx: Array<{ uid: string; record: UserTransactionRecord }> = [];

      const tx: BillingStoreTransaction = {
        getEvent: async (id) => stagedEvents.get(id) ?? null,
        setEvent: (rec) => {
          stagedEvents.set(rec.eventId, rec);
        },
        getEntitlement: async (uid) => stagedEntitlements.get(uid) ?? null,
        setEntitlement: (uid, doc) => {
          stagedEntitlements.set(uid, doc);
        },
        setTransaction: (uid, rec) => {
          stagedTx.push({ uid, record: rec });
        },
        getCheckoutSession: async (orderId) => stagedOrders.get(orderId) ?? null,
        setCheckoutSession: (session) => {
          stagedOrders.set(session.orderId, session);
        },
        getExternalPayment: async (paymentKey) => stagedExtPayments.get(paymentKey) ?? null,
        setExternalPayment: (claim) => {
          stagedExtPayments.set(claim.paymentKey, claim);
        },
        getExternalSubscription: async (subKey) => stagedExtSubs.get(subKey) ?? null,
        setExternalSubscription: (owner) => {
          stagedExtSubs.set(owner.subscriptionKey, owner);
        },
      };

      const result = await fn(tx);

      // Commit atomically
      this.events = stagedEvents;
      this.entitlements = stagedEntitlements;
      this.checkoutSessions = stagedOrders;
      this.externalPayments = stagedExtPayments;
      this.externalSubscriptions = stagedExtSubs;
      for (const item of stagedTx) {
        const list = this.transactions.get(item.uid) ?? [];
        list.push(item.record);
        this.transactions.set(item.uid, list);
      }
      return result;
    };

    const next = this.txChain.then(run, run);
    this.txChain = next.catch(() => undefined);
    return next;
  }

  async recordFailedEvent(record: BillingEventRecord): Promise<void> {
    // B2: Never overwrite an already processed or ignored_out_of_order event
    const existing = this.events.get(record.eventId);
    if (existing && (existing.status === 'processed' || existing.status === 'ignored_out_of_order')) {
      return;
    }
    this.events.set(record.eventId, record);
  }
}

describe('Etapa 2 — Serpixes Pro Backend & Correcciones de Auditoría de Seguridad', () => {
  let store: InMemoryBillingPersistence;

  beforeEach(() => {
    store = new InMemoryBillingPersistence();
    store.users.add('uid-eduardo');
    store.users.add('uid-otro');
  });

  it('1. Webhook RevenueCat válido concede Serpixes Pro', async () => {
    const body: RevenueCatWebhookBody = {
      event: {
        id: 'evt-rc-1',
        type: 'INITIAL_PURCHASE',
        app_user_id: 'uid-eduardo',
        product_id: 'pro_anual',
        entitlement_ids: ['pro'],
        store: 'PLAY_STORE',
        expiration_at_ms: NOW + 365 * DAY_MS,
        event_timestamp_ms: NOW,
        transaction_id: 'gpa-1001',
        original_transaction_id: 'orig-gpa-1001',
        price: 119.0,
        currency: 'PEN',
      },
    };

    const res = await handleRevenueCatWebhook({
      authHeader: `Bearer ${RC_AUTH_SECRET}`,
      expectedAuthSecret: RC_AUTH_SECRET,
      body,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    const ent = store.entitlements.get('uid-eduardo');
    expect(ent?.plan).toBe('pro');
    expect(ent?.status).toBe('active');
    expect(ent?.provider).toBe('google_play');
    expect(ent?.productId).toBe('pro_anual');
    expect(ent?.willRenew).toBe(true);
    expect(store.events.get('rc_evt-rc-1')?.status).toBe('processed');
    expect(store.externalSubscriptions.get('google_play_orig-gpa-1001')?.uid).toBe('uid-eduardo');
  });

  it('2. Webhook RevenueCat con autorización incorrecta devuelve 401 y no toca Firestore', async () => {
    const res = await handleRevenueCatWebhook({
      authHeader: 'Bearer wrong_secret',
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-rc-unauth',
          type: 'INITIAL_PURCHASE',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
        },
      },
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(401);
    expect(store.entitlements.size).toBe(0);
    expect(store.events.size).toBe(0);
  });

  it('3. Webhook Mercado Pago con firma HMAC inválida devuelve 401', async () => {
    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async () => {
        throw new Error('Must not query API when signature is invalid');
      },
    };

    const res = await handleMercadoPagoWebhook({
      xSignature: `ts=${NOW_TS},v1=deadbeef`,
      xRequestId: 'req-bad-sig',
      body: { data: { id: 'pay-900' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(401);
    expect(store.entitlements.size).toBe(0);
  });

  it('4. Pago Mercado Pago pendiente NO concede Pro', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence: store,
      now: NOW,
    });

    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async (id): Promise<MercadoPagoPaymentDetails> => ({
        id,
        status: 'pending',
        transaction_amount: order.expectedAmount,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${order.orderId}`,
      }),
    };

    const sig = signMercadoPago('pay-pending-1', 'req-4', NOW_TS, MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-4',
      body: { type: 'payment', data: { id: 'pay-pending-1' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.ignored).toBe(true);
    expect(store.entitlements.get('uid-eduardo')).toBeUndefined();
  });

  it('5. Pago Mercado Pago confirmado con orden verificada por servidor concede Pro', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence: store,
      now: NOW,
    });

    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async (id): Promise<MercadoPagoPaymentDetails> => ({
        id,
        status: 'approved',
        transaction_amount: order.expectedAmount,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${order.orderId}`,
        date_approved: new Date(NOW).toISOString(),
        date_last_updated: new Date(NOW).toISOString(),
      }),
    };

    const sig = signMercadoPago('pay-ok-5', 'req-5', NOW_TS, MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-5',
      body: { type: 'payment', data: { id: 'pay-ok-5' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    const ent = store.entitlements.get('uid-eduardo');
    expect(ent?.plan).toBe('pro');
    expect(ent?.status).toBe('active');
    expect(ent?.provider).toBe('mercadopago');
    expect(ent?.productId).toBe('pro_mensual');
    expect(ent?.expiresAt).toBe(NOW + 30 * DAY_MS);
    expect(store.checkoutSessions.get(order.orderId)?.status).toBe('completed');
    expect(store.externalPayments.get('mercadopago_pay-ok-5')?.uid).toBe('uid-eduardo');
  });

  it('6. Producto incorrecto es ignorado y no concede Serpixes Pro', async () => {
    const res = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-wrong-prod',
          type: 'INITIAL_PURCHASE',
          app_user_id: 'uid-eduardo',
          product_id: 'otro_producto_ajeno',
          entitlement_ids: ['pro'],
          expiration_at_ms: NOW + 30 * DAY_MS,
        },
      },
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.ignored).toBe(true);
    expect(store.entitlements.get('uid-eduardo')).toBeUndefined();
  });

  it('7. Usuario inexistente o no asociado devuelve 404 y no crea entitlement huérfano', async () => {
    const res = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-ghost-user',
          type: 'INITIAL_PURCHASE',
          app_user_id: 'uid-inexistente',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
          expiration_at_ms: NOW + 30 * DAY_MS,
        },
      },
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(404);
    expect(store.entitlements.get('uid-inexistente')).toBeUndefined();
  });

  it('8. Evento duplicado es idempotente y no duplica transacciones', async () => {
    const body: RevenueCatWebhookBody = {
      event: {
        id: 'evt-dup-1',
        type: 'INITIAL_PURCHASE',
        app_user_id: 'uid-eduardo',
        product_id: 'pro_mensual',
        entitlement_ids: ['pro'],
        expiration_at_ms: NOW + 30 * DAY_MS,
        event_timestamp_ms: NOW,
      },
    };

    const first = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body,
      persistence: store,
      now: NOW,
    });
    const second = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body,
      persistence: store,
      now: NOW + 5000,
    });

    expect(first.body.outcome).toBe('applied');
    expect(second.body.outcome).toBe('duplicate');
    expect(store.transactions.get('uid-eduardo')).toHaveLength(1);
  });

  it('9. Evento antiguo recibido después de uno nuevo no sobrescribe el estado reciente', async () => {
    await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-newer',
          type: 'RENEWAL',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_anual',
          entitlement_ids: ['pro'],
          expiration_at_ms: NOW + 365 * DAY_MS,
          event_timestamp_ms: NOW + 10_000,
        },
      },
      persistence: store,
      now: NOW + 10_000,
    });

    const lateRes = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-older',
          type: 'EXPIRATION',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
          expiration_at_ms: NOW - 1000,
          event_timestamp_ms: NOW,
        },
      },
      persistence: store,
      now: NOW + 12_000,
    });

    expect(lateRes.body.outcome).toBe('ignored_out_of_order');
    const ent = store.entitlements.get('uid-eduardo');
    expect(ent?.plan).toBe('pro');
    expect(ent?.status).toBe('active');
    expect(ent?.productId).toBe('pro_anual');
  });

  it('10. Renovación extiende la fecha de vencimiento manteniendo Pro activo', async () => {
    await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-init-10',
          type: 'INITIAL_PURCHASE',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
          expiration_at_ms: NOW + 30 * DAY_MS,
          event_timestamp_ms: NOW,
        },
      },
      persistence: store,
      now: NOW,
    });

    const renewedExp = NOW + 60 * DAY_MS;
    await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-renew-10',
          type: 'RENEWAL',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
          expiration_at_ms: renewedExp,
          event_timestamp_ms: NOW + 30 * DAY_MS,
        },
      },
      persistence: store,
      now: NOW + 30 * DAY_MS,
    });

    const ent = store.entitlements.get('uid-eduardo');
    expect(ent?.plan).toBe('pro');
    expect(ent?.status).toBe('active');
    expect(ent?.expiresAt).toBe(renewedExp);
    expect(ent?.willRenew).toBe(true);
  });

  it('11. Cancelación con periodo todavía vigente conserva plan Pro con status canceled y willRenew false', async () => {
    const futureExp = NOW + 15 * DAY_MS;
    const res = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-cancel-11',
          type: 'CANCELLATION',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
          expiration_at_ms: futureExp,
          event_timestamp_ms: NOW,
        },
      },
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    const ent = store.entitlements.get('uid-eduardo');
    expect(ent?.plan).toBe('pro');
    expect(ent?.status).toBe('canceled');
    expect(ent?.willRenew).toBe(false);
    expect(ent?.expiresAt).toBe(futureExp);
  });

  it('12. Suscripción vencida revoca acceso a plan free y status expired', async () => {
    const res = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-exp-12',
          type: 'EXPIRATION',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
          expiration_at_ms: NOW - 1000,
          event_timestamp_ms: NOW,
        },
      },
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    const ent = store.entitlements.get('uid-eduardo');
    expect(ent?.plan).toBe('free');
    expect(ent?.status).toBe('expired');
    expect(ent?.willRenew).toBe(false);
  });

  it('13. Reembolso Mercado Pago revoca acceso inmediatamente con status refunded', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_anual',
      persistence: store,
      now: NOW,
    });

    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async (id): Promise<MercadoPagoPaymentDetails> => ({
        id,
        status: 'refunded',
        transaction_amount: order.expectedAmount,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${order.orderId}`,
        date_last_updated: new Date(NOW).toISOString(),
      }),
    };

    const sig = signMercadoPago('pay-ref-13', 'req-13', NOW_TS, MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-13',
      body: { type: 'payment', data: { id: 'pay-ref-13' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    const ent = store.entitlements.get('uid-eduardo');
    expect(ent?.plan).toBe('free');
    expect(ent?.status).toBe('refunded');
    expect(ent?.willRenew).toBe(false);
  });

  it('14. Revocación (contracargo / SUBSCRIPTION_REVOKED) revoca acceso inmediatamente con status revoked', async () => {
    const res = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-rev-14',
          type: 'SUBSCRIPTION_REVOKED',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_anual',
          entitlement_ids: ['pro'],
          store: 'APP_STORE',
          expiration_at_ms: NOW + 200 * DAY_MS,
          event_timestamp_ms: NOW,
        },
      },
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    const ent = store.entitlements.get('uid-eduardo');
    expect(ent?.plan).toBe('free');
    expect(ent?.status).toBe('revoked');
    expect(ent?.willRenew).toBe(false);
  });

  it('15. Error temporal del proveedor devuelve 503 sin corromper permisos', async () => {
    const failingMpClient: MercadoPagoApiClient = {
      fetchPayment: async () => {
        throw new Error('Mercado Pago API HTTP 503');
      },
    };

    const sig = signMercadoPago('pay-503', 'req-15', NOW_TS, MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-15',
      body: { type: 'payment', data: { id: 'pay-503' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: failingMpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(503);
    expect(store.entitlements.get('uid-eduardo')).toBeUndefined();
  });

  it('16. Reintento seguro después de un error transitorio procesa el evento correctamente', async () => {
    store.failNextTransactionOnce = true;

    const body: RevenueCatWebhookBody = {
      event: {
        id: 'evt-retry-16',
        type: 'INITIAL_PURCHASE',
        app_user_id: 'uid-eduardo',
        product_id: 'pro_mensual',
        entitlement_ids: ['pro'],
        expiration_at_ms: NOW + 30 * DAY_MS,
        event_timestamp_ms: NOW,
      },
    };

    const first = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body,
      persistence: store,
      now: NOW,
    });
    expect(first.statusCode).toBe(503);
    expect(store.events.get('rc_evt-retry-16')?.status).toBe('failed_retryable');
    expect(store.entitlements.get('uid-eduardo')).toBeUndefined();

    const second = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body,
      persistence: store,
      now: NOW + 5000,
    });
    expect(second.statusCode).toBe(200);
    expect(second.body.outcome).toBe('applied');
    expect(store.entitlements.get('uid-eduardo')?.plan).toBe('pro');
    expect(store.events.get('rc_evt-retry-16')?.status).toBe('processed');
  });

  it('17. B3 — Reglas de Firestore restringen lectura a entitlements/main y bloquean colecciones internas', () => {
    const rulesPath = path.resolve(__dirname, '../../../firestore.rules');
    const rules = fs.readFileSync(rulesPath, 'utf8');

    expect(rules).toMatch(
      /match\s+\/users\/\{uid\}\/entitlements\/\{docId\}\s*\{[\s\S]*?allow\s+read:\s*if\s+isOwner\(uid\)\s*&&\s*docId\s*==\s*'main';[\s\S]*?allow\s+write:\s*if\s+false;/
    );
    expect(rules).toMatch(
      /match\s+\/users\/\{uid\}\/transactions\/\{txId\}\s*\{[\s\S]*?allow\s+read:\s*if\s+isOwner\(uid\);[\s\S]*?allow\s+write:\s*if\s+false;/
    );
    expect(rules).toMatch(
      /match\s+\/billing_events\/\{eventId\}\s*\{[\s\S]*?allow\s+read,\s*write:\s*if\s+false;/
    );
    expect(rules).toMatch(
      /match\s+\/checkout_sessions\/\{orderId\}\s*\{[\s\S]*?allow\s+read,\s*write:\s*if\s+false;/
    );
    expect(rules).toMatch(
      /match\s+\/external_payments\/\{paymentKey\}\s*\{[\s\S]*?allow\s+read,\s*write:\s*if\s+false;/
    );
    expect(rules).toMatch(
      /match\s+\/external_subscriptions\/\{subscriptionKey\}\s*\{[\s\S]*?allow\s+read,\s*write:\s*if\s+false;/
    );
  });

  // =========================================================================
  // NUEVAS PRUEBAS DE SEGURIDAD DE LA AUDITORÍA (C1, A1, A2, M1-M4, B1-B2)
  // =========================================================================

  it('18. C1 — Pago duplicado intentando reutilizarse en otro UID devuelve 409 y no concede Pro', async () => {
    const orderA = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence: store,
      now: NOW,
    });
    const orderB = await createServerCheckoutSession({
      uid: 'uid-otro',
      productId: 'pro_mensual',
      persistence: store,
      now: NOW,
    });

    const mpClientA: MercadoPagoApiClient = {
      fetchPayment: async (id): Promise<MercadoPagoPaymentDetails> => ({
        id,
        status: 'approved',
        transaction_amount: orderA.expectedAmount,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${orderA.orderId}`,
        date_approved: new Date(NOW).toISOString(),
      }),
    };

    const sig1 = signMercadoPago('pay-shared-18', 'req-18a', NOW_TS, MP_WEBHOOK_SECRET);
    const resA = await handleMercadoPagoWebhook({
      xSignature: sig1,
      xRequestId: 'req-18a',
      body: { type: 'payment', data: { id: 'pay-shared-18' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClientA,
      persistence: store,
      now: NOW,
    });
    expect(resA.statusCode).toBe(200);
    expect(store.entitlements.get('uid-eduardo')?.plan).toBe('pro');

    // Now attempt to claim the exact same payment ID for uid-otro via a different order/event
    const mpClientB: MercadoPagoApiClient = {
      fetchPayment: async (id): Promise<MercadoPagoPaymentDetails> => ({
        id,
        status: 'approved',
        transaction_amount: orderB.expectedAmount,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${orderB.orderId}`,
        date_approved: new Date(NOW + 1000).toISOString(),
      }),
    };

    const sig2 = signMercadoPago('pay-shared-18', 'req-18b', NOW_TS, MP_WEBHOOK_SECRET);
    const resB = await handleMercadoPagoWebhook({
      xSignature: sig2,
      xRequestId: 'req-18b',
      body: { id: 'notif-different-18b', type: 'payment', data: { id: 'pay-shared-18' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClientB,
      persistence: store,
      now: NOW + 1000,
    });

    expect(resB.statusCode).toBe(409);
    expect(resB.body.outcome).toBe('conflict_owner');
    expect(store.entitlements.get('uid-otro')).toBeUndefined();
  });

  it('19. C1 — Orden inexistente o inventada por el cliente devuelve 422 y no concede Pro', async () => {
    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async (id): Promise<MercadoPagoPaymentDetails> => ({
        id,
        status: 'approved',
        transaction_amount: 14.9,
        currency_id: 'PEN',
        external_reference: 'serpixes_order:ord_inventada_cliente',
        date_approved: new Date(NOW).toISOString(),
      }),
    };

    const sig = signMercadoPago('pay-fake-ord', 'req-19', NOW_TS, MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-19',
      body: { type: 'payment', data: { id: 'pay-fake-ord' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(422);
    expect(store.entitlements.size).toBe(0);
  });

  it('20. A1 — Importe incorrecto (menor o mayor por > 0.01) devuelve 422; diferencia <= 0.01 es aceptada', async () => {
    const orderLow = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      expectedAmountOverride: 14.9,
      persistence: store,
      now: NOW,
    });

    // Underpaid by 0.05
    const underClient: MercadoPagoApiClient = {
      fetchPayment: async (id) => ({
        id,
        status: 'approved',
        transaction_amount: 14.85,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${orderLow.orderId}`,
      }),
    };
    const resLow = await handleMercadoPagoWebhook({
      xSignature: signMercadoPago('pay-under', 'req-20a', NOW_TS, MP_WEBHOOK_SECRET),
      xRequestId: 'req-20a',
      body: { type: 'payment', data: { id: 'pay-under' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: underClient,
      persistence: store,
      now: NOW,
    });
    expect(resLow.statusCode).toBe(422);

    // Overpaid by 0.10 (also rejected — exact match required)
    const overClient: MercadoPagoApiClient = {
      fetchPayment: async (id) => ({
        id,
        status: 'approved',
        transaction_amount: 15.0,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${orderLow.orderId}`,
      }),
    };
    const resHigh = await handleMercadoPagoWebhook({
      xSignature: signMercadoPago('pay-over', 'req-20b', NOW_TS, MP_WEBHOOK_SECRET),
      xRequestId: 'req-20b',
      body: { type: 'payment', data: { id: 'pay-over' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: overClient,
      persistence: store,
      now: NOW,
    });
    expect(resHigh.statusCode).toBe(422);

    // Within ±0.01 rounding tolerance -> accepted
    const exactClient: MercadoPagoApiClient = {
      fetchPayment: async (id) => ({
        id,
        status: 'approved',
        transaction_amount: 14.91,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${orderLow.orderId}`,
        date_approved: new Date(NOW).toISOString(),
      }),
    };
    const resExact = await handleMercadoPagoWebhook({
      xSignature: signMercadoPago('pay-exact', 'req-20c', NOW_TS, MP_WEBHOOK_SECRET),
      xRequestId: 'req-20c',
      body: { type: 'payment', data: { id: 'pay-exact' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: exactClient,
      persistence: store,
      now: NOW,
    });
    expect(resExact.statusCode).toBe(200);
    expect(store.entitlements.get('uid-eduardo')?.plan).toBe('pro');
  });

  it('21. A2 — Transferencia RevenueCat (TRANSFER) revoca al propietario anterior y concede al nuevo verificado por API', async () => {
    // 1. Grant Pro initially to uid-eduardo
    await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-init-21',
          type: 'INITIAL_PURCHASE',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_anual',
          entitlement_ids: ['pro'],
          store: 'PLAY_STORE',
          original_transaction_id: 'orig-tx-21',
          expiration_at_ms: NOW + 365 * DAY_MS,
          event_timestamp_ms: NOW,
        },
      },
      persistence: store,
      now: NOW,
    });
    expect(store.entitlements.get('uid-eduardo')?.plan).toBe('pro');

    // 2. TRANSFER event moves subscription from uid-eduardo -> uid-otro
    const rcApi: RevenueCatApiClient = {
      fetchSubscriber: async (uid) => {
        if (uid === 'uid-otro') {
          return {
            hasActiveProEntitlement: true,
            expiresAtMs: NOW + 365 * DAY_MS,
            productId: 'pro_anual',
          };
        }
        return { hasActiveProEntitlement: false, expiresAtMs: null, productId: null };
      },
    };

    const transferRes = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-transfer-21',
          type: 'TRANSFER',
          transferred_from: ['uid-eduardo'],
          transferred_to: ['uid-otro'],
          product_id: 'pro_anual',
          store: 'PLAY_STORE',
          original_transaction_id: 'orig-tx-21',
          event_timestamp_ms: NOW + 5000,
        },
      },
      persistence: store,
      apiClient: rcApi,
      now: NOW + 5000,
    });

    expect(transferRes.statusCode).toBe(200);
    expect(store.entitlements.get('uid-eduardo')?.plan).toBe('free');
    expect(store.entitlements.get('uid-eduardo')?.status).toBe('revoked');
    expect(store.entitlements.get('uid-otro')?.plan).toBe('pro');
    expect(store.entitlements.get('uid-otro')?.status).toBe('active');
    expect(store.externalSubscriptions.get('google_play_orig-tx-21')?.uid).toBe('uid-otro');
  });

  it('22. A2 — Restauración/reutilización de original_transaction_id en otra cuenta sin TRANSFER devuelve 409', async () => {
    await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-owner-22a',
          type: 'INITIAL_PURCHASE',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
          store: 'APP_STORE',
          original_transaction_id: 'apple-orig-999',
          expiration_at_ms: NOW + 30 * DAY_MS,
          event_timestamp_ms: NOW,
        },
      },
      persistence: store,
      now: NOW,
    });

    const hijackRes = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-hijack-22b',
          type: 'RENEWAL',
          app_user_id: 'uid-otro',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
          store: 'APP_STORE',
          original_transaction_id: 'apple-orig-999',
          expiration_at_ms: NOW + 60 * DAY_MS,
          event_timestamp_ms: NOW + 1000,
        },
      },
      persistence: store,
      now: NOW + 1000,
    });

    expect(hijackRes.statusCode).toBe(409);
    expect(hijackRes.body.outcome).toBe('conflict_owner');
    expect(store.entitlements.get('uid-otro')).toBeUndefined();
  });

  it('23. M1 — Firma caducada de Mercado Pago (> 5 minutos) devuelve 401', async () => {
    const expiredTs = String(Math.floor(NOW / 1000) - 360); // 6 minutes old
    const sig = signMercadoPago('pay-old-sig', 'req-23', expiredTs, MP_WEBHOOK_SECRET);

    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async () => {
        throw new Error('Must not fetch payment when signature timestamp is expired');
      },
    };

    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-23',
      body: { type: 'payment', data: { id: 'pay-old-sig' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(401);
  });

  it('24. M2 — Suscripción Mercado Pago pausada o pendiente NO concede Pro', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence: store,
      now: NOW,
    });

    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async () => {
        throw new Error('Should call fetchPreapproval');
      },
      fetchPreapproval: async (id): Promise<MercadoPagoPreapprovalDetails> => ({
        id,
        status: 'paused',
        external_reference: `serpixes_order:${order.orderId}`,
        auto_recurring: {
          transaction_amount: order.expectedAmount,
          currency_id: 'PEN',
          frequency: 1,
          frequency_type: 'months',
        },
        next_payment_date: new Date(NOW + 30 * DAY_MS).toISOString(),
        last_modified: new Date(NOW).toISOString(),
      }),
    };

    const sig = signMercadoPago('pre-paused-24', 'req-24', NOW_TS, MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-24',
      body: { type: 'subscription_preapproval', data: { id: 'pre-paused-24' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.ignored).toBe(true);
    expect(store.entitlements.get('uid-eduardo')).toBeUndefined();
  });

  it('25. M2 — Suscripción Mercado Pago cancelada con periodo vigente conserva Pro hasta vencer', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence: store,
      now: NOW,
    });
    const periodEnd = NOW + 18 * DAY_MS;

    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async () => {
        throw new Error('Should call fetchPreapproval');
      },
      fetchPreapproval: async (id): Promise<MercadoPagoPreapprovalDetails> => ({
        id,
        status: 'cancelled',
        external_reference: `serpixes_order:${order.orderId}`,
        auto_recurring: {
          transaction_amount: order.expectedAmount,
          currency_id: 'PEN',
          frequency: 1,
          frequency_type: 'months',
        },
        next_payment_date: new Date(periodEnd).toISOString(),
        last_modified: new Date(NOW).toISOString(),
      }),
    };

    const sig = signMercadoPago('pre-cancel-25', 'req-25', NOW_TS, MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-25',
      body: { type: 'subscription_preapproval', data: { id: 'pre-cancel-25' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    const ent = store.entitlements.get('uid-eduardo');
    expect(ent?.plan).toBe('pro');
    expect(ent?.status).toBe('canceled');
    expect(ent?.willRenew).toBe(false);
    expect(ent?.expiresAt).toBe(periodEnd);
  });

  it('26. M2 — Cobro recurrente subscription_authorized_payment renueva expiresAt y mantiene willRenew true', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence: store,
      now: NOW,
    });

    // Initial authorized payment
    const mpClient1: MercadoPagoApiClient = {
      fetchPayment: async (id) => ({
        id,
        status: 'approved',
        transaction_amount: order.expectedAmount,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${order.orderId}`,
        preapproval_id: 'pre-sub-26',
        date_approved: new Date(NOW).toISOString(),
      }),
    };

    const res1 = await handleMercadoPagoWebhook({
      xSignature: signMercadoPago('authpay-1', 'req-26a', NOW_TS, MP_WEBHOOK_SECRET),
      xRequestId: 'req-26a',
      body: { type: 'subscription_authorized_payment', data: { id: 'authpay-1' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient1,
      persistence: store,
      now: NOW,
    });
    expect(res1.statusCode).toBe(200);
    expect(store.entitlements.get('uid-eduardo')?.expiresAt).toBe(NOW + 30 * DAY_MS);

    // Second recurring renewal payment 30 days later referencing the same order
    const t2 = NOW + 30 * DAY_MS;
    const t2Ts = String(Math.floor(t2 / 1000));
    const mpClient2: MercadoPagoApiClient = {
      fetchPayment: async (id) => ({
        id,
        status: 'approved',
        transaction_amount: order.expectedAmount,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${order.orderId}`,
        preapproval_id: 'pre-sub-26',
        date_approved: new Date(t2).toISOString(),
      }),
    };

    const res2 = await handleMercadoPagoWebhook({
      xSignature: signMercadoPago('authpay-2', 'req-26b', t2Ts, MP_WEBHOOK_SECRET),
      xRequestId: 'req-26b',
      body: { type: 'subscription_authorized_payment', data: { id: 'authpay-2' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient2,
      persistence: store,
      now: t2,
    });
    expect(res2.statusCode).toBe(200);
    const ent = store.entitlements.get('uid-eduardo');
    expect(ent?.plan).toBe('pro');
    expect(ent?.status).toBe('active');
    expect(ent?.willRenew).toBe(true);
    expect(ent?.expiresAt).toBe(t2 + 30 * DAY_MS);
  });

  it('27. M3 — RevenueCat sin entitlement_ids "pro" no concede Pro si no hay verificación API positiva', async () => {
    const res = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-no-ent-27',
          type: 'INITIAL_PURCHASE',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['otro_entitlement'],
          expiration_at_ms: NOW + 30 * DAY_MS,
          event_timestamp_ms: NOW,
        },
      },
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.ignored).toBe(true);
    expect(store.entitlements.get('uid-eduardo')).toBeUndefined();
  });

  it('28. M4 — Eventos con el mismo timestamp: revoked prevalece sobre active', async () => {
    await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-same-ts-revoked',
          type: 'SUBSCRIPTION_REVOKED',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
          expiration_at_ms: NOW + 30 * DAY_MS,
          event_timestamp_ms: NOW,
        },
      },
      persistence: store,
      now: NOW,
    });

    // Active event with the EXACT same timestamp arrives after revocation -> must be ignored
    const activeRes = await handleRevenueCatWebhook({
      authHeader: RC_AUTH_SECRET,
      expectedAuthSecret: RC_AUTH_SECRET,
      body: {
        event: {
          id: 'evt-same-ts-active',
          type: 'INITIAL_PURCHASE',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
          expiration_at_ms: NOW + 30 * DAY_MS,
          event_timestamp_ms: NOW,
        },
      },
      persistence: store,
      now: NOW,
    });

    expect(activeRes.body.outcome).toBe('ignored_out_of_order');
    expect(store.entitlements.get('uid-eduardo')?.plan).toBe('free');
    expect(store.entitlements.get('uid-eduardo')?.status).toBe('revoked');
  });

  it('29. B1 — Fecha inválida en date_approved no produce NaN en expiresAt', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence: store,
      now: NOW,
    });

    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async (id) => ({
        id,
        status: 'approved',
        transaction_amount: order.expectedAmount,
        currency_id: 'PEN',
        external_reference: `serpixes_order:${order.orderId}`,
        date_approved: 'fecha-corrupta-no-iso',
        date_last_updated: 'otra-fecha-invalida',
      }),
    };

    const res = await handleMercadoPagoWebhook({
      xSignature: signMercadoPago('pay-bad-date', 'req-29', NOW_TS, MP_WEBHOOK_SECRET),
      xRequestId: 'req-29',
      body: { type: 'payment', data: { id: 'pay-bad-date' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    const expiresAt = store.entitlements.get('uid-eduardo')?.expiresAt;
    expect(Number.isFinite(expiresAt)).toBe(true);
    expect(expiresAt).toBe(NOW + 30 * DAY_MS);
  });

  it('30. B2 + Concurrencia — Dos eventos concurrentes idénticos solo se aplican una vez y recordFailedEvent no sobrescribe processed', async () => {
    const body: RevenueCatWebhookBody = {
      event: {
        id: 'evt-race-30',
        type: 'INITIAL_PURCHASE',
        app_user_id: 'uid-eduardo',
        product_id: 'pro_mensual',
        entitlement_ids: ['pro'],
        expiration_at_ms: NOW + 30 * DAY_MS,
        event_timestamp_ms: NOW,
      },
    };

    const [r1, r2] = await Promise.all([
      handleRevenueCatWebhook({
        authHeader: RC_AUTH_SECRET,
        expectedAuthSecret: RC_AUTH_SECRET,
        body,
        persistence: store,
        now: NOW,
      }),
      handleRevenueCatWebhook({
        authHeader: RC_AUTH_SECRET,
        expectedAuthSecret: RC_AUTH_SECRET,
        body,
        persistence: store,
        now: NOW,
      }),
    ]);

    const outcomes = [r1.body.outcome, r2.body.outcome].sort();
    expect(outcomes).toEqual(['applied', 'duplicate']);
    expect(store.transactions.get('uid-eduardo')).toHaveLength(1);

    // B2: Attempt to record a failure for an already-processed event must NOT overwrite it
    await store.recordFailedEvent({
      eventId: 'rc_evt-race-30',
      provider: 'google_play',
      uid: 'uid-eduardo',
      eventType: 'INITIAL_PURCHASE',
      status: 'failed_retryable',
      eventTimestampMs: NOW,
      processedAt: NOW + 1000,
      errorMessage: 'Late failure from lost worker',
    });
    expect(store.events.get('rc_evt-race-30')?.status).toBe('processed');
  });

  // =========================================================================
  // ETAPA 3 — CHECKOUT DE WINDOWS (MERCADO PAGO /preapproval + APP CHECK)
  // =========================================================================

  it('31. Etapa 3 — Checkout de Windows crea checkout_sessions, genera /preapproval, vincula suscripción y NO activa Pro', async () => {
    let capturedAmount = 0;
    let capturedRef = '';

    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async () => {
        throw new Error('Not called during checkout creation');
      },
      createPreapproval: async (input) => {
        capturedAmount = input.auto_recurring.transaction_amount;
        capturedRef = input.external_reference;
        return {
          id: 'preapproval-win-31',
          init_point: 'https://www.mercadopago.com.pe/subscriptions/checkout?preapproval_id=preapproval-win-31',
          status: 'pending',
        };
      },
    };

    const res = await handleCreateMercadoPagoCheckout({
      authenticatedUid: 'uid-eduardo',
      payerEmail: 'eduardo@example.com',
      appCheckVerified: true,
      productId: 'pro_anual',
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.preapprovalId).toBe('preapproval-win-31');
    expect(res.body.checkoutUrl).toContain('mercadopago.com.pe');
    expect(res.body.status).toBe('pending');
    expect(capturedAmount).toBe(119.0); // Centralized reference config (pending commercial approval)
    expect(capturedRef).toMatch(/^serpixes_order:ord_/);

    const orderId = String(res.body.orderId);
    const savedOrder = store.checkoutSessions.get(orderId);
    expect(savedOrder?.uid).toBe('uid-eduardo');
    expect(savedOrder?.externalSubscriptionId).toBe('preapproval-win-31');
    expect(savedOrder?.status).toBe('pending');

    // Pro MUST NOT be granted until Mercado Pago sends the verified webhook
    expect(store.entitlements.get('uid-eduardo')).toBeUndefined();
  });

  it('32. Etapa 3 — Checkout de Windows con App Check inválido devuelve 401 y bloquea la operación', async () => {
    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async () => {
        throw new Error('Must not be called');
      },
      createPreapproval: async () => {
        throw new Error('Must not call Mercado Pago when App Check is invalid');
      },
    };

    const res = await handleCreateMercadoPagoCheckout({
      authenticatedUid: 'uid-eduardo',
      appCheckVerified: false,
      productId: 'pro_mensual',
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(401);
    expect(res.body.code).toBe('app_check_invalid');
    expect(store.checkoutSessions.size).toBe(0);
  });

  it('33. Etapa 3 — Checkout de Windows sin Firebase Auth devuelve 401', async () => {
    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async () => {
        throw new Error('Must not be called');
      },
      createPreapproval: async () => {
        throw new Error('Must not call Mercado Pago when unauthenticated');
      },
    };

    const res = await handleCreateMercadoPagoCheckout({
      authenticatedUid: null,
      appCheckVerified: true,
      productId: 'pro_mensual',
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(401);
    expect(res.body.code).toBe('unauthenticated');
    expect(store.checkoutSessions.size).toBe(0);
  });

  it('34. Etapa 3 — Error de Mercado Pago en /preapproval devuelve 502, marca orden failed y no activa Pro', async () => {
    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async () => {
        throw new Error('Not called');
      },
      createPreapproval: async () => {
        throw new Error('Mercado Pago Create Preapproval API HTTP 500');
      },
    };

    const res = await handleCreateMercadoPagoCheckout({
      authenticatedUid: 'uid-eduardo',
      appCheckVerified: true,
      productId: 'pro_mensual',
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(502);
    expect(res.body.code).toBe('mercadopago_error');
    const orders = Array.from(store.checkoutSessions.values());
    expect(orders).toHaveLength(1);
    expect(orders[0].status).toBe('failed');
    expect(store.entitlements.get('uid-eduardo')).toBeUndefined();
  });
});
