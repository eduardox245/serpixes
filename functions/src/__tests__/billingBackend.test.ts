import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  handleRevenueCatWebhook,
  type RevenueCatWebhookBody,
} from '../providers/revenueCat';
import {
  handleMercadoPagoWebhook,
  type MercadoPagoApiClient,
  type MercadoPagoPaymentDetails,
} from '../providers/mercadoPago';
import type {
  BillingEventRecord,
  BillingPersistence,
  BillingStoreTransaction,
  ServerEntitlementDoc,
  UserTransactionRecord,
} from '../types';

const RC_AUTH_SECRET = 'rc_test_webhook_secret_123';
const MP_WEBHOOK_SECRET = 'mp_test_hmac_secret_456';
const NOW = 1_760_000_000_000;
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
  failNextTransactionOnce = false;

  async userExists(uid: string): Promise<boolean> {
    return this.users.has(uid);
  }

  async runAtomic<T>(fn: (tx: BillingStoreTransaction) => Promise<T>): Promise<T> {
    if (this.failNextTransactionOnce) {
      this.failNextTransactionOnce = false;
      throw new Error('Transient Firestore transaction timeout');
    }

    const stagedEvents = new Map(this.events);
    const stagedEntitlements = new Map(this.entitlements);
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
    };

    const result = await fn(tx);

    // Commit atomically
    this.events = stagedEvents;
    this.entitlements = stagedEntitlements;
    for (const item of stagedTx) {
      const list = this.transactions.get(item.uid) ?? [];
      list.push(item.record);
      this.transactions.set(item.uid, list);
    }
    return result;
  }

  async recordFailedEvent(record: BillingEventRecord): Promise<void> {
    this.events.set(record.eventId, record);
  }
}

describe('Etapa 2 — Serpixes Pro Backend (17 Pruebas Obligatorias)', () => {
  let store: InMemoryBillingPersistence;

  beforeEach(() => {
    store = new InMemoryBillingPersistence();
    store.users.add('uid-eduardo');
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
      xSignature: 'ts=1700000000,v1=deadbeef',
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
    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async (id): Promise<MercadoPagoPaymentDetails> => ({
        id,
        status: 'pending',
        transaction_amount: 14.9,
        currency_id: 'PEN',
        external_reference: 'serpixes:uid-eduardo:pro_mensual',
      }),
    };

    const sig = signMercadoPago('pay-pending-1', 'req-4', '1760000000', MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-4',
      body: { data: { id: 'pay-pending-1' } },
      webhookSecret: MP_WEBHOOK_SECRET,
      apiClient: mpClient,
      persistence: store,
      now: NOW,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.ignored).toBe(true);
    expect(store.entitlements.get('uid-eduardo')).toBeUndefined();
  });

  it('5. Pago Mercado Pago confirmado y verificado concede Pro', async () => {
    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async (id): Promise<MercadoPagoPaymentDetails> => ({
        id,
        status: 'approved',
        transaction_amount: 14.9,
        currency_id: 'PEN',
        external_reference: 'serpixes:uid-eduardo:pro_mensual',
        date_approved: new Date(NOW).toISOString(),
        date_last_updated: new Date(NOW).toISOString(),
      }),
    };

    const sig = signMercadoPago('pay-ok-5', 'req-5', '1760000000', MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-5',
      body: { data: { id: 'pay-ok-5' } },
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
    // Newer renewal arrives first (t = NOW + 10_000)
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

    // Older expiration arrives late (t = NOW)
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

  it('13. Reembolso revoca acceso inmediatamente con status refunded', async () => {
    const mpClient: MercadoPagoApiClient = {
      fetchPayment: async (id): Promise<MercadoPagoPaymentDetails> => ({
        id,
        status: 'refunded',
        transaction_amount: 119.0,
        currency_id: 'PEN',
        external_reference: 'serpixes:uid-eduardo:pro_anual',
        date_last_updated: new Date(NOW).toISOString(),
      }),
    };

    const sig = signMercadoPago('pay-ref-13', 'req-13', '1760000000', MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-13',
      body: { data: { id: 'pay-ref-13' } },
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

    const sig = signMercadoPago('pay-503', 'req-15', '1760000000', MP_WEBHOOK_SECRET);
    const res = await handleMercadoPagoWebhook({
      xSignature: sig,
      xRequestId: 'req-15',
      body: { data: { id: 'pay-503' } },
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

    // First attempt fails with 503 and marks failed_retryable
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

    // Provider retries -> succeeds cleanly and marks processed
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

  it('17. Reglas de Firestore impiden que el cliente escriba entitlements, transactions o billing_events', () => {
    const rulesPath = path.resolve(__dirname, '../../../firestore.rules');
    const rules = fs.readFileSync(rulesPath, 'utf8');

    expect(rules).toMatch(
      /match\s+\/users\/\{uid\}\/entitlements\/\{docId\}\s*\{[\s\S]*?allow\s+read:\s*if\s+isOwner\(uid\);[\s\S]*?allow\s+write:\s*if\s+false;/
    );
    expect(rules).toMatch(
      /match\s+\/users\/\{uid\}\/transactions\/\{txId\}\s*\{[\s\S]*?allow\s+read:\s*if\s+isOwner\(uid\);[\s\S]*?allow\s+write:\s*if\s+false;/
    );
    expect(rules).toMatch(
      /match\s+\/billing_events\/\{eventId\}\s*\{[\s\S]*?allow\s+read,\s*write:\s*if\s+false;/
    );
  });
});
