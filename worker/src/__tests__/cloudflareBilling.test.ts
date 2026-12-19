import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { exportPKCS8, generateKeyPair, SignJWT, type KeyLike } from 'jose';
import type { WorkerEnv } from '../env';
import {
  verifyFirebaseAppCheckToken,
  verifyFirebaseIdToken,
} from '../firebaseJwt';
import {
  createFirestoreRestBillingPersistence,
  fromFirestoreFields,
  toFirestoreFields,
} from '../firestoreRestStore';
import { createWorkerHandler } from '../index';
import { createGoogleOAuthTokenProvider } from '../webCrypto';
import {
  createServerCheckoutSession,
  type MercadoPagoApiClient,
} from '../../../functions/src/providers/mercadoPago';
import type { RevenueCatApiClient } from '../../../functions/src/providers/revenueCat';
import type { BillingPersistence } from '../../../functions/src/types';

const PROJECT_ID = 'serpixes-test-project';
const PROJECT_NUMBER = '123456789012';
const RC_SECRET = 'rc_worker_webhook_secret_test';
const MP_SECRET = 'mp_worker_hmac_secret_test';
const NOW = 1_760_000_000_000;
const NOW_SEC = Math.floor(NOW / 1000);
const DAY_MS = 24 * 60 * 60 * 1000;

function signMercadoPago(dataId: string, requestId: string, ts: string, secret: string): string {
  const manifest = `id:${dataId.toLowerCase()};request-id:${requestId};ts:${ts};`;
  const v1 = crypto.createHmac('sha256', secret).update(manifest).digest('hex');
  return `ts=${ts},v1=${v1}`;
}

/**
 * In-memory simulator of Google Firestore REST API v1 supporting real
 * `beginTransaction`, transactional `GET`, `commit` (with optional 409 conflict injection),
 * and `rollback`.
 */
class MockFirestoreRestServer {
  docs = new Map<string, Record<string, unknown>>();
  txCounter = 0;
  activeTransactions = new Set<string>();
  rolledBackTransactions = new Set<string>();
  conflictNextCommitCount = 0;
  failNextGetWith503Once = false;

  seedDoc(relativePath: string, data: Record<string, unknown>): void {
    this.docs.set(relativePath, { ...data });
  }

  getDoc(relativePath: string): Record<string, unknown> | undefined {
    return this.docs.get(relativePath);
  }

  fetch: typeof fetch = async (input, init) => {
    const urlStr = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
    const url = new URL(urlStr);
    const method = init?.method ?? 'GET';
    const prefix = `/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

    if (url.pathname === `${prefix}:beginTransaction` && method === 'POST') {
      this.txCounter += 1;
      const txId = `tx_${this.txCounter}`;
      this.activeTransactions.add(txId);
      return new Response(JSON.stringify({ transaction: txId }), { status: 200 });
    }

    if (url.pathname === `${prefix}:rollback` && method === 'POST') {
      const body = JSON.parse(String(init?.body ?? '{}')) as { transaction?: string };
      if (body.transaction) {
        this.activeTransactions.delete(body.transaction);
        this.rolledBackTransactions.add(body.transaction);
      }
      return new Response(JSON.stringify({}), { status: 200 });
    }

    if (url.pathname === `${prefix}:commit` && method === 'POST') {
      const body = JSON.parse(String(init?.body ?? '{}')) as {
        transaction?: string;
        writes?: Array<{
          update: { name: string; fields: Record<string, unknown> };
          currentDocument?: { exists: boolean };
        }>;
      };

      if (body.transaction && this.conflictNextCommitCount > 0) {
        this.conflictNextCommitCount -= 1;
        return new Response(JSON.stringify({ error: { code: 409, status: 'ABORTED' } }), {
          status: 409,
        });
      }

      const dbPrefix = `projects/${PROJECT_ID}/databases/(default)/documents/`;
      for (const w of body.writes ?? []) {
        const rel = w.update.name.startsWith(dbPrefix)
          ? w.update.name.slice(dbPrefix.length)
          : w.update.name;
        if (w.currentDocument?.exists === false && this.docs.has(rel)) {
          return new Response(JSON.stringify({ error: { code: 409, status: 'ALREADY_EXISTS' } }), {
            status: 409,
          });
        }
        this.docs.set(
          rel,
          fromFirestoreFields(w.update.fields as Parameters<typeof fromFirestoreFields>[0])
        );
      }
      if (body.transaction) {
        this.activeTransactions.delete(body.transaction);
      }
      return new Response(JSON.stringify({ writeResults: [] }), { status: 200 });
    }

    if (url.pathname.startsWith(`${prefix}/`) && method === 'GET') {
      if (this.failNextGetWith503Once) {
        this.failNextGetWith503Once = false;
        return new Response(JSON.stringify({ error: { code: 503 } }), { status: 503 });
      }
      const rel = decodeURIComponent(url.pathname.slice(`${prefix}/`.length));
      const existing = this.docs.get(rel);
      if (!existing) {
        return new Response(JSON.stringify({ error: { code: 404 } }), { status: 404 });
      }
      return new Response(
        JSON.stringify({
          name: `projects/${PROJECT_ID}/databases/(default)/documents/${rel}`,
          fields: toFirestoreFields(existing),
        }),
        { status: 200 }
      );
    }

    return new Response(JSON.stringify({ error: 'Unhandled mock Firestore route' }), {
      status: 404,
    });
  };
}

describe('Cloudflare Workers + Firebase Spark — 26 Pruebas Obligatorias de Seguridad', () => {
  let authPrivateKey: KeyLike;
  let authPublicKey: KeyLike;
  let wrongPrivateKey: KeyLike;
  let appCheckPrivateKey: KeyLike;
  let appCheckPublicKey: KeyLike;
  let saPrivateKeyPem: string;

  let restServer: MockFirestoreRestServer;
  let persistence: BillingPersistence;
  let baseEnv: WorkerEnv;

  beforeAll(async () => {
    const authPair = await generateKeyPair('RS256');
    authPrivateKey = authPair.privateKey;
    authPublicKey = authPair.publicKey;

    const wrongPair = await generateKeyPair('RS256');
    wrongPrivateKey = wrongPair.privateKey;

    const appCheckPair = await generateKeyPair('RS256');
    appCheckPrivateKey = appCheckPair.privateKey;
    appCheckPublicKey = appCheckPair.publicKey;

    const saPair = await generateKeyPair('RS256', { extractable: true });
    saPrivateKeyPem = await exportPKCS8(saPair.privateKey);
  });

  beforeEach(() => {
    restServer = new MockFirestoreRestServer();
    restServer.seedDoc('users/uid-eduardo/profile/main', { displayName: 'Eduardo' });
    restServer.seedDoc('users/uid-otro/profile/main', { displayName: 'Otro' });

    persistence = createFirestoreRestBillingPersistence({
      projectId: PROJECT_ID,
      tokenProvider: {
        getAccessToken: async () => 'mock-oauth-access-token',
        clearCache: () => undefined,
      },
      fetchFn: restServer.fetch,
      maxTransactionRetries: 3,
      retryDelayMs: 0,
    });

    baseEnv = {
      FIREBASE_PROJECT_ID: PROJECT_ID,
      FIREBASE_PROJECT_NUMBER: PROJECT_NUMBER,
      FIREBASE_CLIENT_EMAIL: 'billing-worker@serpixes-test-project.iam.gserviceaccount.com',
      FIREBASE_PRIVATE_KEY: saPrivateKeyPem,
      REVENUECAT_WEBHOOK_AUTH: RC_SECRET,
      REVENUECAT_API_KEY: 'rc_api_key_test',
      MERCADOPAGO_ACCESS_TOKEN: 'mp_access_token_test',
      MERCADOPAGO_WEBHOOK_SECRET: MP_SECRET,
    };
  });

  async function signValidFirebaseJwt(overrides?: {
    sub?: string;
    aud?: string;
    iss?: string;
    exp?: number;
    iat?: number;
    key?: KeyLike;
  }): Promise<string> {
    return new SignJWT({
      email: 'eduardo@example.com',
      auth_time: overrides?.iat ?? NOW_SEC - 120,
    })
      .setProtectedHeader({ alg: 'RS256', kid: 'test-kid-1' })
      .setSubject(overrides?.sub ?? 'uid-eduardo')
      .setAudience(overrides?.aud ?? PROJECT_ID)
      .setIssuer(overrides?.iss ?? `https://securetoken.google.com/${PROJECT_ID}`)
      .setIssuedAt(overrides?.iat ?? NOW_SEC - 60)
      .setExpirationTime(overrides?.exp ?? NOW_SEC + 3600)
      .sign(overrides?.key ?? authPrivateKey);
  }

  async function signValidAppCheckJwt(overrides?: {
    sub?: string;
    aud?: string[];
    iss?: string;
    exp?: number;
    key?: KeyLike;
  }): Promise<string> {
    return new SignJWT({})
      .setProtectedHeader({ alg: 'RS256', kid: 'ac-kid-1' })
      .setSubject(overrides?.sub ?? '1:123456789012:web:abcdef123456')
      .setAudience(overrides?.aud ?? [`projects/${PROJECT_NUMBER}`, `projects/${PROJECT_ID}`])
      .setIssuer(overrides?.iss ?? `https://firebaseappcheck.googleapis.com/${PROJECT_NUMBER}`)
      .setIssuedAt(NOW_SEC - 30)
      .setExpirationTime(overrides?.exp ?? NOW_SEC + 1800)
      .sign(overrides?.key ?? appCheckPrivateKey);
  }

  function buildTestWorker(overrides?: {
    mpClient?: MercadoPagoApiClient;
    rcClient?: RevenueCatApiClient;
    now?: () => number;
  }) {
    return createWorkerHandler({
      createPersistence: () => persistence,
      createMercadoPagoClient: () =>
        overrides?.mpClient ?? {
          fetchPayment: async () => {
            throw new Error('Unexpected fetchPayment');
          },
        },
      createRevenueCatClient: () =>
        overrides?.rcClient ?? {
          fetchSubscriber: async () => ({
            hasActiveProEntitlement: false,
            expiresAtMs: null,
            productId: null,
          }),
        },
      verifyIdToken: (token, env) =>
        verifyFirebaseIdToken({
          token,
          projectId: env.FIREBASE_PROJECT_ID,
          keyOrResolver: authPublicKey,
          nowSeconds: NOW_SEC,
        }),
      verifyAppCheck: (token, env) =>
        verifyFirebaseAppCheckToken({
          token,
          projectId: env.FIREBASE_PROJECT_ID,
          projectNumber: env.FIREBASE_PROJECT_NUMBER,
          keyOrResolver: appCheckPublicKey,
          nowSeconds: NOW_SEC,
        }),
      now: overrides?.now ?? (() => NOW),
    });
  }

  // ===== 1-4: FIREBASE JWT =====

  it('1. Firebase JWT válido es aceptado y devuelve el UID verificado', async () => {
    const token = await signValidFirebaseJwt();
    const user = await verifyFirebaseIdToken({
      token,
      projectId: PROJECT_ID,
      keyOrResolver: authPublicKey,
      nowSeconds: NOW_SEC,
    });
    expect(user.uid).toBe('uid-eduardo');
    expect(user.email).toBe('eduardo@example.com');
  });

  it('2. Firebase JWT expirado es rechazado', async () => {
    const expired = await signValidFirebaseJwt({
      iat: NOW_SEC - 7200,
      exp: NOW_SEC - 300,
    });
    await expect(
      verifyFirebaseIdToken({
        token: expired,
        projectId: PROJECT_ID,
        keyOrResolver: authPublicKey,
        nowSeconds: NOW_SEC,
      })
    ).rejects.toThrow();
  });

  it('3. Firebase JWT con audience incorrecta es rechazado', async () => {
    const wrongAud = await signValidFirebaseJwt({ aud: 'otro-proyecto-ajeno' });
    await expect(
      verifyFirebaseIdToken({
        token: wrongAud,
        projectId: PROJECT_ID,
        keyOrResolver: authPublicKey,
        nowSeconds: NOW_SEC,
      })
    ).rejects.toThrow();
  });

  it('4. Firebase JWT con firma inválida es rechazado', async () => {
    const forged = await signValidFirebaseJwt({ key: wrongPrivateKey });
    await expect(
      verifyFirebaseIdToken({
        token: forged,
        projectId: PROJECT_ID,
        keyOrResolver: authPublicKey,
        nowSeconds: NOW_SEC,
      })
    ).rejects.toThrow();
  });

  // ===== 5-6: APP CHECK =====

  it('5. App Check válido es verificado criptográficamente (RS256 + iss + aud + exp)', async () => {
    const token = await signValidAppCheckJwt();
    const verified = await verifyFirebaseAppCheckToken({
      token,
      projectId: PROJECT_ID,
      projectNumber: PROJECT_NUMBER,
      keyOrResolver: appCheckPublicKey,
      nowSeconds: NOW_SEC,
    });
    expect(verified.appId).toBe('1:123456789012:web:abcdef123456');
  });

  it('6. App Check inválido (firma falsa o cabecera inventada) es rechazado en /createMercadoPagoCheckout con 401', async () => {
    const worker = buildTestWorker();
    const validIdToken = await signValidFirebaseJwt();
    const forgedAppCheck = await signValidAppCheckJwt({ key: wrongPrivateKey });

    const req = new Request('https://worker.test/createMercadoPagoCheckout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${validIdToken}`,
        'X-Firebase-AppCheck': forgedAppCheck,
      },
      body: JSON.stringify({ productId: 'pro_anual' }),
    });

    const resp = await worker.fetch(req, baseEnv);
    expect(resp.status).toBe(401);
    const json = (await resp.json()) as { code?: string };
    expect(json.code).toBe('app_check_invalid');
  });

  // ===== 7-9: REVENUECAT =====

  it('7. Webhook RevenueCat válido concede Serpixes Pro en Firestore vía REST ACID', async () => {
    const worker = buildTestWorker();
    const req = new Request('https://worker.test/revenueCatWebhook', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RC_SECRET}`,
      },
      body: JSON.stringify({
        event: {
          id: 'rc-w-7',
          type: 'INITIAL_PURCHASE',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_anual',
          entitlement_ids: ['pro'],
          store: 'PLAY_STORE',
          original_transaction_id: 'orig-rc-7',
          expiration_at_ms: NOW + 365 * DAY_MS,
          event_timestamp_ms: NOW,
        },
      }),
    });

    const resp = await worker.fetch(req, baseEnv);
    expect(resp.status).toBe(200);
    const ent = restServer.getDoc('users/uid-eduardo/entitlements/main');
    expect(ent?.plan).toBe('pro');
    expect(ent?.status).toBe('active');
    expect(ent?.provider).toBe('google_play');
  });

  it('8. Webhook RevenueCat con autenticación incorrecta devuelve 401', async () => {
    const worker = buildTestWorker();
    const req = new Request('https://worker.test/revenueCatWebhook', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer clave-falsa',
      },
      body: JSON.stringify({
        event: {
          id: 'rc-w-8',
          type: 'INITIAL_PURCHASE',
          app_user_id: 'uid-eduardo',
          product_id: 'pro_mensual',
          entitlement_ids: ['pro'],
        },
      }),
    });

    const resp = await worker.fetch(req, baseEnv);
    expect(resp.status).toBe(401);
    expect(restServer.getDoc('users/uid-eduardo/entitlements/main')).toBeUndefined();
  });

  it('9. Transferencias RevenueCat (TRANSFER) revocan al anterior propietario y conceden al nuevo', async () => {
    const worker = buildTestWorker({
      rcClient: {
        fetchSubscriber: async (uid) =>
          uid === 'uid-otro'
            ? { hasActiveProEntitlement: true, expiresAtMs: NOW + 365 * DAY_MS, productId: 'pro_anual' }
            : { hasActiveProEntitlement: false, expiresAtMs: null, productId: null },
      },
    });

    // Initial purchase for uid-eduardo
    await worker.fetch(
      new Request('https://worker.test/revenueCatWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: RC_SECRET },
        body: JSON.stringify({
          event: {
            id: 'rc-tr-init',
            type: 'INITIAL_PURCHASE',
            app_user_id: 'uid-eduardo',
            product_id: 'pro_anual',
            entitlement_ids: ['pro'],
            store: 'APP_STORE',
            original_transaction_id: 'orig-tr-9',
            expiration_at_ms: NOW + 365 * DAY_MS,
            event_timestamp_ms: NOW,
          },
        }),
      }),
      baseEnv
    );

    // TRANSFER to uid-otro
    const transferResp = await worker.fetch(
      new Request('https://worker.test/revenueCatWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: RC_SECRET },
        body: JSON.stringify({
          event: {
            id: 'rc-tr-move',
            type: 'TRANSFER',
            transferred_from: ['uid-eduardo'],
            transferred_to: ['uid-otro'],
            product_id: 'pro_anual',
            store: 'APP_STORE',
            original_transaction_id: 'orig-tr-9',
            event_timestamp_ms: NOW + 5000,
          },
        }),
      }),
      baseEnv
    );

    expect(transferResp.status).toBe(200);
    expect(restServer.getDoc('users/uid-eduardo/entitlements/main')?.status).toBe('revoked');
    expect(restServer.getDoc('users/uid-otro/entitlements/main')?.plan).toBe('pro');
  });

  // ===== 10-19: MERCADO PAGO =====

  it('10. Pagos Mercado Pago con firma válida y orden verificada conceden Pro', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence,
      now: NOW,
    });

    const worker = buildTestWorker({
      mpClient: {
        fetchPayment: async (id) => ({
          id,
          status: 'approved',
          transaction_amount: order.expectedAmount,
          currency_id: 'PEN',
          external_reference: `serpixes_order:${order.orderId}`,
          date_approved: new Date(NOW).toISOString(),
        }),
      },
    });

    const sig = signMercadoPago('mp-pay-10', 'req-10', String(NOW_SEC), MP_SECRET);
    const resp = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-signature': sig,
          'x-request-id': 'req-10',
        },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-pay-10' } }),
      }),
      baseEnv
    );

    expect(resp.status).toBe(200);
    expect(restServer.getDoc('users/uid-eduardo/entitlements/main')?.plan).toBe('pro');
  });

  it('11. Pagos Mercado Pago con firma inválida devuelven 401', async () => {
    const worker = buildTestWorker();
    const resp = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-signature': `ts=${NOW_SEC},v1=0000deadbeef`,
          'x-request-id': 'req-11',
        },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-pay-11' } }),
      }),
      baseEnv
    );
    expect(resp.status).toBe(401);
  });

  it('12. Firmas fuera de la ventana de 300 segundos devuelven 401', async () => {
    const worker = buildTestWorker();
    const staleTs = String(NOW_SEC - 360);
    const sig = signMercadoPago('mp-pay-12', 'req-12', staleTs, MP_SECRET);
    const resp = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-signature': sig,
          'x-request-id': 'req-12',
        },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-pay-12' } }),
      }),
      baseEnv
    );
    expect(resp.status).toBe(401);
  });

  it('13. Importe incorrecto en Mercado Pago devuelve 422', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence,
      now: NOW,
    });
    const worker = buildTestWorker({
      mpClient: {
        fetchPayment: async (id) => ({
          id,
          status: 'approved',
          transaction_amount: 1.0,
          currency_id: 'PEN',
          external_reference: `serpixes_order:${order.orderId}`,
        }),
      },
    });

    const sig = signMercadoPago('mp-pay-13', 'req-13', String(NOW_SEC), MP_SECRET);
    const resp = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sig, 'x-request-id': 'req-13' },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-pay-13' } }),
      }),
      baseEnv
    );
    expect(resp.status).toBe(422);
    expect(restServer.getDoc('users/uid-eduardo/entitlements/main')).toBeUndefined();
  });

  it('14. Moneda incorrecta en Mercado Pago (USD en lugar de PEN) devuelve 422', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence,
      now: NOW,
    });
    const worker = buildTestWorker({
      mpClient: {
        fetchPayment: async (id) => ({
          id,
          status: 'approved',
          transaction_amount: order.expectedAmount,
          currency_id: 'USD',
          external_reference: `serpixes_order:${order.orderId}`,
        }),
      },
    });

    const sig = signMercadoPago('mp-pay-14', 'req-14', String(NOW_SEC), MP_SECRET);
    const resp = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sig, 'x-request-id': 'req-14' },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-pay-14' } }),
      }),
      baseEnv
    );
    expect(resp.status).toBe(422);
  });

  it('15. Checkout inexistente devuelve 422 y no concede Pro', async () => {
    const worker = buildTestWorker({
      mpClient: {
        fetchPayment: async (id) => ({
          id,
          status: 'approved',
          transaction_amount: 14.9,
          currency_id: 'PEN',
          external_reference: 'serpixes_order:ord_no_existe',
        }),
      },
    });

    const sig = signMercadoPago('mp-pay-15', 'req-15', String(NOW_SEC), MP_SECRET);
    const resp = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sig, 'x-request-id': 'req-15' },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-pay-15' } }),
      }),
      baseEnv
    );
    expect(resp.status).toBe(422);
  });

  it('16. Pago duplicado (mismo payment.id + misma orden) es idempotente (duplicate)', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence,
      now: NOW,
    });
    const worker = buildTestWorker({
      mpClient: {
        fetchPayment: async (id) => ({
          id,
          status: 'approved',
          transaction_amount: order.expectedAmount,
          currency_id: 'PEN',
          external_reference: `serpixes_order:${order.orderId}`,
          date_approved: new Date(NOW).toISOString(),
        }),
      },
    });

    const sig = signMercadoPago('mp-pay-16', 'req-16', String(NOW_SEC), MP_SECRET);
    const r1 = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sig, 'x-request-id': 'req-16' },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-pay-16' } }),
      }),
      baseEnv
    );
    const r2 = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sig, 'x-request-id': 'req-16' },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-pay-16' } }),
      }),
      baseEnv
    );

    expect(((await r1.json()) as { outcome?: string }).outcome).toBe('applied');
    expect(((await r2.json()) as { outcome?: string }).outcome).toBe('duplicate');
  });

  it('17. Pago reclamado por otro UID devuelve 409 (conflict_owner)', async () => {
    const orderA = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence,
      now: NOW,
    });
    const orderB = await createServerCheckoutSession({
      uid: 'uid-otro',
      productId: 'pro_mensual',
      persistence,
      now: NOW,
    });

    const workerA = buildTestWorker({
      mpClient: {
        fetchPayment: async (id) => ({
          id,
          status: 'approved',
          transaction_amount: orderA.expectedAmount,
          currency_id: 'PEN',
          external_reference: `serpixes_order:${orderA.orderId}`,
          date_approved: new Date(NOW).toISOString(),
        }),
      },
    });
    const sigA = signMercadoPago('mp-pay-17', 'req-17a', String(NOW_SEC), MP_SECRET);
    await workerA.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sigA, 'x-request-id': 'req-17a' },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-pay-17' } }),
      }),
      baseEnv
    );

    const workerB = buildTestWorker({
      mpClient: {
        fetchPayment: async (id) => ({
          id,
          status: 'approved',
          transaction_amount: orderB.expectedAmount,
          currency_id: 'PEN',
          external_reference: `serpixes_order:${orderB.orderId}`,
          date_approved: new Date(NOW).toISOString(),
        }),
      },
    });
    const sigB = signMercadoPago('mp-pay-17', 'req-17b', String(NOW_SEC), MP_SECRET);
    const respB = await workerB.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sigB, 'x-request-id': 'req-17b' },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-pay-17' } }),
      }),
      baseEnv
    );

    expect(respB.status).toBe(409);
    expect(restServer.getDoc('users/uid-otro/entitlements/main')).toBeUndefined();
  });

  it('18. Suscripción cancelada con periodo vigente conserva Pro con status canceled y willRenew false', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence,
      now: NOW,
    });
    const periodEnd = NOW + 15 * DAY_MS;

    const worker = buildTestWorker({
      mpClient: {
        fetchPayment: async () => {
          throw new Error('Should fetch preapproval');
        },
        fetchPreapproval: async (id) => ({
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
      },
    });

    const sig = signMercadoPago('pre-18', 'req-18', String(NOW_SEC), MP_SECRET);
    const resp = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sig, 'x-request-id': 'req-18' },
        body: JSON.stringify({ type: 'subscription_preapproval', data: { id: 'pre-18' } }),
      }),
      baseEnv
    );

    expect(resp.status).toBe(200);
    const ent = restServer.getDoc('users/uid-eduardo/entitlements/main');
    expect(ent?.plan).toBe('pro');
    expect(ent?.status).toBe('canceled');
    expect(ent?.willRenew).toBe(false);
    expect(ent?.expiresAt).toBe(periodEnd);
  });

  it('19. Suscripción pausada NO concede Pro', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence,
      now: NOW,
    });

    const worker = buildTestWorker({
      mpClient: {
        fetchPayment: async () => {
          throw new Error('Should fetch preapproval');
        },
        fetchPreapproval: async (id) => ({
          id,
          status: 'paused',
          external_reference: `serpixes_order:${order.orderId}`,
          auto_recurring: {
            transaction_amount: order.expectedAmount,
            currency_id: 'PEN',
            frequency: 1,
            frequency_type: 'months',
          },
          last_modified: new Date(NOW).toISOString(),
        }),
      },
    });

    const sig = signMercadoPago('pre-19', 'req-19', String(NOW_SEC), MP_SECRET);
    const resp = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sig, 'x-request-id': 'req-19' },
        body: JSON.stringify({ type: 'subscription_preapproval', data: { id: 'pre-19' } }),
      }),
      baseEnv
    );

    expect(resp.status).toBe(200);
    expect(((await resp.json()) as { ignored?: boolean }).ignored).toBe(true);
    expect(restServer.getDoc('users/uid-eduardo/entitlements/main')).toBeUndefined();
  });

  // ===== 20-24: IDEMPOTENCIA, ORDEN, CONFLICTOS FIRESTORE, RED Y OAUTH2 =====

  it('20. Evento duplicado en RevenueCat es ignorado idempotentemente', async () => {
    const worker = buildTestWorker();
    const payload = JSON.stringify({
      event: {
        id: 'rc-dup-20',
        type: 'INITIAL_PURCHASE',
        app_user_id: 'uid-eduardo',
        product_id: 'pro_mensual',
        entitlement_ids: ['pro'],
        expiration_at_ms: NOW + 30 * DAY_MS,
        event_timestamp_ms: NOW,
      },
    });

    const r1 = await worker.fetch(
      new Request('https://worker.test/revenueCatWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: RC_SECRET },
        body: payload,
      }),
      baseEnv
    );
    const r2 = await worker.fetch(
      new Request('https://worker.test/revenueCatWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: RC_SECRET },
        body: payload,
      }),
      baseEnv
    );

    expect(((await r1.json()) as { outcome?: string }).outcome).toBe('applied');
    expect(((await r2.json()) as { outcome?: string }).outcome).toBe('duplicate');
  });

  it('21. Evento fuera de orden (más antiguo) no sobrescribe estado reciente', async () => {
    const worker = buildTestWorker();
    await worker.fetch(
      new Request('https://worker.test/revenueCatWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: RC_SECRET },
        body: JSON.stringify({
          event: {
            id: 'rc-new-21',
            type: 'RENEWAL',
            app_user_id: 'uid-eduardo',
            product_id: 'pro_anual',
            entitlement_ids: ['pro'],
            expiration_at_ms: NOW + 365 * DAY_MS,
            event_timestamp_ms: NOW + 10_000,
          },
        }),
      }),
      baseEnv
    );

    const lateResp = await worker.fetch(
      new Request('https://worker.test/revenueCatWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: RC_SECRET },
        body: JSON.stringify({
          event: {
            id: 'rc-old-21',
            type: 'EXPIRATION',
            app_user_id: 'uid-eduardo',
            product_id: 'pro_mensual',
            entitlement_ids: ['pro'],
            expiration_at_ms: NOW - 1000,
            event_timestamp_ms: NOW,
          },
        }),
      }),
      baseEnv
    );

    expect(((await lateResp.json()) as { outcome?: string }).outcome).toBe('ignored_out_of_order');
    expect(restServer.getDoc('users/uid-eduardo/entitlements/main')?.plan).toBe('pro');
  });

  it('22. Transacciones Firestore con conflicto (409 ABORTED) ejecutan rollback y reintentan con éxito', async () => {
    restServer.conflictNextCommitCount = 2; // Fail first 2 commits with HTTP 409
    const worker = buildTestWorker();

    const resp = await worker.fetch(
      new Request('https://worker.test/revenueCatWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: RC_SECRET },
        body: JSON.stringify({
          event: {
            id: 'rc-conflict-22',
            type: 'INITIAL_PURCHASE',
            app_user_id: 'uid-eduardo',
            product_id: 'pro_mensual',
            entitlement_ids: ['pro'],
            expiration_at_ms: NOW + 30 * DAY_MS,
            event_timestamp_ms: NOW,
          },
        }),
      }),
      baseEnv
    );

    expect(resp.status).toBe(200);
    expect(restServer.rolledBackTransactions.size).toBe(2);
    expect(restServer.getDoc('users/uid-eduardo/entitlements/main')?.plan).toBe('pro');
  });

  it('23. Fallos de red del proveedor devuelven 503 y el reintento posterior procesa el evento limpiamente', async () => {
    let attempts = 0;
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_mensual',
      persistence,
      now: NOW,
    });

    const worker = buildTestWorker({
      mpClient: {
        fetchPayment: async (id) => {
          attempts += 1;
          if (attempts === 1) throw new Error('Network timeout 503');
          return {
            id,
            status: 'approved',
            transaction_amount: order.expectedAmount,
            currency_id: 'PEN',
            external_reference: `serpixes_order:${order.orderId}`,
            date_approved: new Date(NOW).toISOString(),
          };
        },
      },
    });

    const sig = signMercadoPago('mp-retry-23', 'req-23', String(NOW_SEC), MP_SECRET);
    const first = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sig, 'x-request-id': 'req-23' },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-retry-23' } }),
      }),
      baseEnv
    );
    expect(first.status).toBe(503);

    const second = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sig, 'x-request-id': 'req-23' },
        body: JSON.stringify({ type: 'payment', data: { id: 'mp-retry-23' } }),
      }),
      baseEnv
    );
    expect(second.status).toBe(200);
    expect(restServer.getDoc('users/uid-eduardo/entitlements/main')?.plan).toBe('pro');
  });

  it('24. Fallos de OAuth2 (Service Account) lanzan error seguro sin exponer la clave privada', async () => {
    const provider = createGoogleOAuthTokenProvider({
      clientEmail: baseEnv.FIREBASE_CLIENT_EMAIL,
      privateKeyPem: saPrivateKeyPem,
      fetchFn: async () => new Response(JSON.stringify({ error: 'invalid_grant' }), { status: 401 }),
    });

    let capturedErr = '';
    try {
      await provider.getAccessToken();
    } catch (err) {
      capturedErr = err instanceof Error ? err.message : String(err);
    }
    expect(capturedErr).toContain('HTTP 401');
    expect(capturedErr).not.toContain('BEGIN PRIVATE KEY');
    expect(capturedErr).not.toContain(saPrivateKeyPem.slice(30, 50));
  });

  // ===== 25-26: SEGURIDAD CLIENTE, HEALTH Y SINCRONIZACIÓN MULTIPLATAFORMA =====

  it('25. Cliente intentando concederse Pro: createMercadoPagoCheckout ignora UID/importe del cliente, no activa Pro y firestore.rules bloquea escrituras', async () => {
    let mpAmount = 0;
    const worker = buildTestWorker({
      mpClient: {
        fetchPayment: async () => {
          throw new Error('Not called');
        },
        createPreapproval: async (input) => {
          mpAmount = input.auto_recurring.transaction_amount;
          return {
            id: 'pre-win-25',
            init_point: 'https://www.mercadopago.com.pe/subscriptions/checkout?preapproval_id=pre-win-25',
            status: 'pending',
          };
        },
      },
    });

    const idToken = await signValidFirebaseJwt({ sub: 'uid-eduardo' });
    const appCheck = await signValidAppCheckJwt();

    // Attacker tries to inject another uid and a $0.01 amount in the body
    const resp = await worker.fetch(
      new Request('https://worker.test/createMercadoPagoCheckout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
          'X-Firebase-AppCheck': appCheck,
        },
        body: JSON.stringify({
          productId: 'pro_anual',
          uid: 'uid-victima',
          amount: 0.01,
        }),
      }),
      baseEnv
    );

    expect(resp.status).toBe(200);
    expect(mpAmount).toBe(119.0); // Always server config, never client's 0.01
    const body = (await resp.json()) as { orderId: string };
    expect(restServer.getDoc(`checkout_sessions/${body.orderId}`)?.uid).toBe('uid-eduardo');
    expect(restServer.getDoc('users/uid-eduardo/entitlements/main')).toBeUndefined();

    // Verify GET /health exposes zero sensitive data
    const healthResp = await worker.fetch(new Request('https://worker.test/health'), baseEnv);
    expect(healthResp.status).toBe(200);
    const healthText = await healthResp.text();
    expect(healthText).not.toContain(PROJECT_ID);
    expect(healthText).not.toContain(RC_SECRET);
    expect(healthText).not.toContain(MP_SECRET);

    // Verify firestore.rules blocks all client writes to billing collections
    const rules = fs.readFileSync(path.resolve(__dirname, '../../../firestore.rules'), 'utf8');
    expect(rules).toMatch(/entitlements\/\{docId\}[\s\S]*?allow\s+write:\s*if\s+false;/);
    expect(rules).toMatch(/checkout_sessions\/\{orderId\}[\s\S]*?allow\s+read,\s*write:\s*if\s+false;/);
    expect(rules).toMatch(/external_payments\/\{paymentKey\}[\s\S]*?allow\s+read,\s*write:\s*if\s+false;/);
    expect(rules).toMatch(/external_subscriptions\/\{subscriptionKey\}[\s\S]*?allow\s+read,\s*write:\s*if\s+false;/);
  });

  it('26. Sincronización de permisos entre dispositivos: pago verificado en Windows escribe users/{uid}/entitlements/main legible por Android/iOS/Windows', async () => {
    const order = await createServerCheckoutSession({
      uid: 'uid-eduardo',
      productId: 'pro_anual',
      persistence,
      now: NOW,
    });

    const worker = buildTestWorker({
      mpClient: {
        fetchPayment: async (id) => ({
          id,
          status: 'approved',
          transaction_amount: order.expectedAmount,
          currency_id: 'PEN',
          external_reference: `serpixes_order:${order.orderId}`,
          preapproval_id: 'pre-sync-26',
          date_approved: new Date(NOW).toISOString(),
        }),
      },
    });

    const sig = signMercadoPago('mp-sync-26', 'req-26', String(NOW_SEC), MP_SECRET);
    const resp = await worker.fetch(
      new Request('https://worker.test/mercadoPagoWebhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-signature': sig, 'x-request-id': 'req-26' },
        body: JSON.stringify({ type: 'subscription_authorized_payment', data: { id: 'mp-sync-26' } }),
      }),
      baseEnv
    );
    expect(resp.status).toBe(200);

    // Canonical Firestore document read by Windows, Android, and iOS clients via onSnapshot
    const syncedDoc = restServer.getDoc('users/uid-eduardo/entitlements/main');
    expect(syncedDoc).toBeDefined();
    expect(syncedDoc?.plan).toBe('pro');
    expect(syncedDoc?.status).toBe('active');
    expect(syncedDoc?.provider).toBe('mercadopago');
    expect(syncedDoc?.productId).toBe('pro_anual');
    expect(syncedDoc?.willRenew).toBe(true);
    expect(syncedDoc?.expiresAt).toBe(NOW + 365 * DAY_MS);
  });
});
