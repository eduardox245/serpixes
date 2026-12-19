import crypto from 'node:crypto';
import {
  ALLOWED_PRO_PRODUCTS,
  AMOUNT_ROUNDING_TOLERANCE,
  EXPECTED_MERCADOPAGO_CURRENCY,
  type BillingPersistence,
  type CheckoutSessionRecord,
  type NormalizedBillingEvent,
  type ProProductId,
  type ServerSubscriptionStatus,
} from '../types';
import { processVerifiedBillingEvent } from '../entitlementProcessor';
import { timingSafeEqualStr, type WebhookHttpResult } from './revenueCat';

const SIGNATURE_MAX_AGE_SECONDS = 300; // M1: 5-minute replay protection window
const CHECKOUT_ORDER_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

export interface MercadoPagoWebhookBody {
  id?: string | number;
  type?: 'payment' | 'subscription_preapproval' | 'subscription_authorized_payment' | string;
  action?: string;
  date_created?: string;
  data?: {
    id?: string | number;
  };
}

export interface MercadoPagoPaymentDetails {
  id: string;
  status:
    | 'approved'
    | 'pending'
    | 'in_process'
    | 'rejected'
    | 'cancelled'
    | 'refunded'
    | 'charged_back'
    | string;
  transaction_amount: number;
  currency_id: string;
  /** Immutable server-generated reference linking payment -> `serpixes_order:<orderId>` */
  external_reference?: string | null;
  preapproval_id?: string | null;
  metadata?: {
    order_id?: string;
    firebase_uid?: string;
    product_id?: string;
  } | null;
  date_approved?: string | null;
  date_last_updated?: string | null;
}

export interface MercadoPagoPreapprovalDetails {
  id: string;
  status: 'authorized' | 'paused' | 'pending' | 'cancelled' | string;
  external_reference?: string | null;
  auto_recurring?: {
    transaction_amount?: number;
    currency_id?: string;
    frequency?: number;
    frequency_type?: 'months' | 'days' | string;
  } | null;
  next_payment_date?: string | null;
  last_modified?: string | null;
  date_created?: string | null;
}

export interface MercadoPagoCreatePreapprovalInput {
  reason: string;
  external_reference: string;
  payer_email?: string;
  back_url: string;
  auto_recurring: {
    frequency: number;
    frequency_type: 'months';
    transaction_amount: number;
    currency_id: string;
  };
}

export interface MercadoPagoCreatePreapprovalResponse {
  id: string;
  init_point: string;
  status: string;
}

export interface MercadoPagoApiClient {
  fetchPayment(paymentId: string): Promise<MercadoPagoPaymentDetails>;
  fetchPreapproval?(preapprovalId: string): Promise<MercadoPagoPreapprovalDetails>;
  createPreapproval?(
    input: MercadoPagoCreatePreapprovalInput
  ): Promise<MercadoPagoCreatePreapprovalResponse>;
}

/**
 * B1: Safe date parser that NEVER returns NaN.
 */
export function safeParseDateMs(iso: string | null | undefined, fallbackMs: number): number {
  if (!iso || typeof iso !== 'string') return fallbackMs;
  const parsed = Date.parse(iso);
  return Number.isFinite(parsed) ? parsed : fallbackMs;
}

/**
 * C1: Server-side checkout session generator.
 * Always creates an immutable order record at `checkout_sessions/{orderId}`
 * with server-owned UID, productId, expectedAmount, currency and expiration.
 */
export async function createServerCheckoutSession(params: {
  uid: string;
  productId: ProProductId;
  persistence: BillingPersistence;
  expectedAmountOverride?: number;
  currency?: string;
  now?: number;
}): Promise<CheckoutSessionRecord> {
  const now = params.now ?? Date.now();
  const productMeta = ALLOWED_PRO_PRODUCTS[params.productId];
  if (!productMeta) {
    throw new Error(`Unsupported product: ${params.productId}`);
  }
  const orderId = `ord_${crypto.randomUUID().replace(/-/g, '')}`;
  const record: CheckoutSessionRecord = {
    orderId,
    uid: params.uid,
    provider: 'mercadopago',
    productId: productMeta.canonicalId,
    expectedAmount: params.expectedAmountOverride ?? productMeta.referenceAmountPen,
    currency: params.currency ?? EXPECTED_MERCADOPAGO_CURRENCY,
    status: 'pending',
    createdAt: now,
    expiresAt: now + CHECKOUT_ORDER_TTL_MS,
    completedAt: null,
    externalPaymentId: null,
    externalSubscriptionId: null,
  };
  await params.persistence.createCheckoutSession(record);
  return record;
}

/**
 * Verifies Mercado Pago's `x-signature` HMAC-SHA256 header AND enforces 5-minute freshness (M1).
 * Official manifest template: `id:<data.id>;request-id:<x-request-id>;ts:<ts>;`
 */
export function verifyMercadoPagoSignature(params: {
  xSignature: string | undefined;
  xRequestId: string | undefined;
  dataId: string;
  secret: string;
  nowMs?: number;
  maxAgeSeconds?: number;
}): boolean {
  const { xSignature, xRequestId, dataId, secret } = params;
  if (!xSignature || !xRequestId || !dataId || !secret) return false;

  const parts = xSignature.split(',').map((p) => p.trim());
  let ts = '';
  let v1 = '';
  for (const part of parts) {
    const [k, v] = part.split('=');
    if (k === 'ts' && v) ts = v.trim();
    if (k === 'v1' && v) v1 = v.trim();
  }
  if (!ts || !v1) return false;

  // M1: Enforce timestamp freshness within ±5 minutes (300s)
  const tsNum = Number(ts);
  if (!Number.isFinite(tsNum) || tsNum <= 0) return false;
  const nowSec = Math.floor((params.nowMs ?? Date.now()) / 1000);
  const maxAge = params.maxAgeSeconds ?? SIGNATURE_MAX_AGE_SECONDS;
  if (Math.abs(nowSec - tsNum) > maxAge) return false;

  const manifest = `id:${dataId.toLowerCase()};request-id:${xRequestId};ts:${ts};`;
  const computed = crypto
    .createHmac('sha256', secret)
    .update(manifest)
    .digest('hex');

  return timingSafeEqualStr(computed, v1);
}

/**
 * Production HTTP client for Mercado Pago Payments & Preapproval APIs.
 */
export function createMercadoPagoApiClient(accessToken: string): MercadoPagoApiClient {
  return {
    async fetchPayment(paymentId: string): Promise<MercadoPagoPaymentDetails> {
      const resp = await fetch(
        `https://api.mercadopago.com/v1/payments/${encodeURIComponent(paymentId)}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: 'application/json',
          },
        }
      );
      if (!resp.ok) {
        throw new Error(`Mercado Pago API HTTP ${resp.status}`);
      }
      const raw = (await resp.json()) as Record<string, unknown>;
      return {
        id: String(raw.id ?? paymentId),
        status: String(raw.status ?? 'pending'),
        transaction_amount: Number(raw.transaction_amount ?? 0),
        currency_id: String(raw.currency_id ?? ''),
        external_reference:
          typeof raw.external_reference === 'string' ? raw.external_reference : null,
        preapproval_id: typeof raw.preapproval_id === 'string' ? raw.preapproval_id : null,
        metadata:
          raw.metadata && typeof raw.metadata === 'object'
            ? (raw.metadata as {
                order_id?: string;
                firebase_uid?: string;
                product_id?: string;
              })
            : null,
        date_approved: typeof raw.date_approved === 'string' ? raw.date_approved : null,
        date_last_updated:
          typeof raw.date_last_updated === 'string' ? raw.date_last_updated : null,
      };
    },

    async fetchPreapproval(preapprovalId: string): Promise<MercadoPagoPreapprovalDetails> {
      const resp = await fetch(
        `https://api.mercadopago.com/preapproval/${encodeURIComponent(preapprovalId)}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: 'application/json',
          },
        }
      );
      if (!resp.ok) {
        throw new Error(`Mercado Pago Preapproval API HTTP ${resp.status}`);
      }
      const raw = (await resp.json()) as Record<string, unknown>;
      return {
        id: String(raw.id ?? preapprovalId),
        status: String(raw.status ?? 'pending'),
        external_reference:
          typeof raw.external_reference === 'string' ? raw.external_reference : null,
        auto_recurring:
          raw.auto_recurring && typeof raw.auto_recurring === 'object'
            ? (raw.auto_recurring as MercadoPagoPreapprovalDetails['auto_recurring'])
            : null,
        next_payment_date:
          typeof raw.next_payment_date === 'string' ? raw.next_payment_date : null,
        last_modified: typeof raw.last_modified === 'string' ? raw.last_modified : null,
        date_created: typeof raw.date_created === 'string' ? raw.date_created : null,
      };
    },

    async createPreapproval(
      input: MercadoPagoCreatePreapprovalInput
    ): Promise<MercadoPagoCreatePreapprovalResponse> {
      const resp = await fetch('https://api.mercadopago.com/preapproval', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(input),
      });
      if (!resp.ok) {
        throw new Error(`Mercado Pago Create Preapproval API HTTP ${resp.status}`);
      }
      const raw = (await resp.json()) as Record<string, unknown>;
      const id = String(raw.id ?? '').trim();
      const initPoint = String(raw.init_point ?? '').trim();
      if (!id || !initPoint) {
        throw new Error('Mercado Pago /preapproval response missing id or init_point');
      }
      return {
        id,
        init_point: initPoint,
        status: String(raw.status ?? 'pending'),
      };
    },
  };
}

const DEFAULT_CHECKOUT_BACK_URL = 'https://serpixes.app/pro/checkout-return';

/**
 * Stage 3 — Windows Checkout Creation (`/preapproval`).
 * Security guarantees:
 * - Requires verified Firebase Authentication (`uid`).
 * - Requires verified Firebase App Check (`appCheckVerified === true`).
 * - Ignores any client-sent amount/currency; always uses centralized server config (`ALLOWED_PRO_PRODUCTS`).
 * - Creates immutable `checkout_sessions/{orderId}`, calls Mercado Pago `/preapproval`,
 *   and associates `externalSubscriptionId` to the order and UID.
 * - NEVER grants Pro here; Pro is granted exclusively by verified webhooks.
 */
export async function handleCreateMercadoPagoCheckout(params: {
  authenticatedUid: string | null | undefined;
  payerEmail?: string | null;
  appCheckVerified: boolean;
  productId: string | undefined;
  backUrl?: string;
  apiClient: MercadoPagoApiClient;
  persistence: BillingPersistence;
  now?: number;
}): Promise<WebhookHttpResult> {
  const now = params.now ?? Date.now();

  if (!params.appCheckVerified) {
    return {
      statusCode: 401,
      body: {
        error: 'Invalid or missing Firebase App Check token.',
        code: 'app_check_invalid',
      },
    };
  }

  const uid = String(params.authenticatedUid ?? '').trim();
  if (!uid) {
    return {
      statusCode: 401,
      body: {
        error: 'Firebase Authentication is required to start checkout.',
        code: 'unauthenticated',
      },
    };
  }

  const requestedProduct = String(params.productId ?? '').trim();
  const productMeta = ALLOWED_PRO_PRODUCTS[requestedProduct];
  if (!productMeta) {
    return {
      statusCode: 400,
      body: {
        error: `Unsupported subscription product: ${requestedProduct || 'missing'}`,
        code: 'invalid_product',
      },
    };
  }

  if (!params.apiClient.createPreapproval) {
    return {
      statusCode: 503,
      body: {
        error: 'Mercado Pago /preapproval client is not configured.',
        code: 'provider_unavailable',
      },
    };
  }

  // Create server-owned checkout order with centralized price (pending commercial approval)
  const order = await createServerCheckoutSession({
    uid,
    productId: productMeta.canonicalId,
    persistence: params.persistence,
    now,
  });

  const frequencyMonths = productMeta.canonicalId === 'pro_anual' ? 12 : 1;
  const reason =
    productMeta.canonicalId === 'pro_anual'
      ? 'Serpixes Pro — Plan Anual'
      : 'Serpixes Pro — Plan Mensual';

  let preapproval: MercadoPagoCreatePreapprovalResponse;
  try {
    preapproval = await params.apiClient.createPreapproval({
      reason,
      external_reference: `serpixes_order:${order.orderId}`,
      payer_email: params.payerEmail?.trim() || undefined,
      back_url: params.backUrl?.trim() || DEFAULT_CHECKOUT_BACK_URL,
      auto_recurring: {
        frequency: frequencyMonths,
        frequency_type: 'months',
        transaction_amount: order.expectedAmount,
        currency_id: order.currency,
      },
    });
  } catch (err) {
    // Mark order as failed atomically so it cannot be reused
    await params.persistence.runAtomic(async (tx) => {
      const existing = await tx.getCheckoutSession(order.orderId);
      if (existing) {
        tx.setCheckoutSession({
          ...existing,
          status: 'failed',
        });
      }
    });
    return {
      statusCode: 502,
      body: {
        error: 'Mercado Pago rejected or failed to create recurring subscription.',
        code: 'mercadopago_error',
        detail: err instanceof Error ? err.message : 'Unknown error',
      },
    };
  }

  // Link preapproval ID to the server checkout order atomically
  await params.persistence.runAtomic(async (tx) => {
    const existing = await tx.getCheckoutSession(order.orderId);
    if (existing) {
      tx.setCheckoutSession({
        ...existing,
        externalSubscriptionId: preapproval.id,
      });
    }
  });

  return {
    statusCode: 200,
    body: {
      ok: true,
      orderId: order.orderId,
      preapprovalId: preapproval.id,
      checkoutUrl: preapproval.init_point,
      status: 'pending',
      productId: order.productId,
      amount: order.expectedAmount,
      currency: order.currency,
    },
  };
}

function extractOrderId(externalRef: string | null | undefined, metaOrderId?: string): string | null {
  if (metaOrderId && metaOrderId.trim()) return metaOrderId.trim();
  if (!externalRef) return null;
  if (externalRef.startsWith('serpixes_order:')) {
    return externalRef.slice('serpixes_order:'.length).trim() || null;
  }
  return null;
}

function mapMercadoPagoPaymentStatus(
  mpStatus: string
): { status: ServerSubscriptionStatus; isNonActivating?: boolean } {
  switch (mpStatus) {
    case 'approved':
      return { status: 'active' };
    case 'refunded':
      return { status: 'refunded' };
    case 'charged_back':
      return { status: 'revoked' };
    case 'cancelled':
      return { status: 'canceled' };
    case 'pending':
    case 'in_process':
    case 'rejected':
    default:
      return { status: 'free', isNonActivating: true };
  }
}

function mapProcessOutcomeToHttp(result: {
  outcome: string;
  entitlement: unknown;
  reason?: string;
}): WebhookHttpResult {
  if (result.outcome === 'user_not_found') {
    return { statusCode: 404, body: { error: result.reason } };
  }
  if (result.outcome === 'order_invalid') {
    return { statusCode: 422, body: { error: result.reason, outcome: result.outcome } };
  }
  if (result.outcome === 'conflict_owner') {
    return { statusCode: 409, body: { error: result.reason, outcome: result.outcome } };
  }
  if (result.outcome === 'failed_retryable') {
    return { statusCode: 503, body: { error: result.reason, retryable: true } };
  }
  return {
    statusCode: 200,
    body: { ok: true, outcome: result.outcome, entitlement: result.entitlement },
  };
}

/**
 * Handles Mercado Pago webhooks for:
 * - `subscription_preapproval` (`/preapproval/{id}`) — M2 recurring subscriptions
 * - `subscription_authorized_payment` & `payment` (`/v1/payments/{id}`) — recurring & one-time charges
 * All orders are strictly verified against server-created `checkout_sessions/{orderId}` (C1)
 * with exact amount matching ±0.01 (A1) and 5-minute signature freshness (M1).
 */
export async function handleMercadoPagoWebhook(params: {
  xSignature: string | undefined;
  xRequestId: string | undefined;
  queryDataId?: string;
  body: MercadoPagoWebhookBody;
  webhookSecret: string;
  apiClient: MercadoPagoApiClient;
  persistence: BillingPersistence;
  now?: number;
}): Promise<WebhookHttpResult> {
  const now = params.now ?? Date.now();
  const dataId = String(params.queryDataId ?? params.body?.data?.id ?? '').trim();

  if (!dataId) {
    return { statusCode: 400, body: { error: 'Missing Mercado Pago data.id.' } };
  }

  if (
    !verifyMercadoPagoSignature({
      xSignature: params.xSignature,
      xRequestId: params.xRequestId,
      dataId,
      secret: params.webhookSecret,
      nowMs: now,
    })
  ) {
    return {
      statusCode: 401,
      body: { error: 'Invalid or expired Mercado Pago webhook signature.' },
    };
  }

  const eventType = params.body?.type ?? 'payment';

  // ===== BRANCH A: Recurring Subscription Preapproval (`subscription_preapproval`) =====
  if (eventType === 'subscription_preapproval') {
    if (!params.apiClient.fetchPreapproval) {
      return { statusCode: 501, body: { error: 'Preapproval API client not configured.' } };
    }

    let preapproval: MercadoPagoPreapprovalDetails;
    try {
      preapproval = await params.apiClient.fetchPreapproval(dataId);
    } catch (err) {
      return {
        statusCode: 503,
        body: {
          error: 'Temporary Mercado Pago Preapproval API error; safe for retry.',
          detail: err instanceof Error ? err.message : 'Unknown error',
        },
      };
    }

    // Pending or paused subscriptions MUST NOT grant Pro access (M2)
    if (preapproval.status === 'pending' || preapproval.status === 'paused') {
      return {
        statusCode: 200,
        body: {
          ok: true,
          ignored: true,
          reason: `Non-activating Mercado Pago preapproval status: ${preapproval.status}`,
        },
      };
    }

    const orderId = extractOrderId(preapproval.external_reference);
    if (!orderId) {
      return {
        statusCode: 422,
        body: { error: 'Preapproval is missing valid server checkout order reference.' },
      };
    }

    // Lookup server checkout session to resolve canonical UID, product, amount, currency
    const order = await params.persistence.runAtomic((tx) => tx.getCheckoutSession(orderId));
    if (!order) {
      return { statusCode: 422, body: { error: `Checkout order ${orderId} not found.` } };
    }

    const productMeta = ALLOWED_PRO_PRODUCTS[order.productId];
    const amount = preapproval.auto_recurring?.transaction_amount ?? null;
    const currency = preapproval.auto_recurring?.currency_id ?? null;

    if (
      amount !== null &&
      Math.abs(amount - order.expectedAmount) > AMOUNT_ROUNDING_TOLERANCE
    ) {
      return {
        statusCode: 422,
        body: { error: 'Preapproval amount does not match server checkout order.' },
      };
    }
    if (currency !== null && currency.toUpperCase() !== order.currency.toUpperCase()) {
      return {
        statusCode: 422,
        body: { error: 'Preapproval currency does not match server checkout order.' },
      };
    }

    const status: ServerSubscriptionStatus =
      preapproval.status === 'authorized'
        ? 'active'
        : preapproval.status === 'cancelled'
        ? 'canceled'
        : 'free';

    if (status === 'free') {
      return {
        statusCode: 200,
        body: { ok: true, ignored: true, reason: `Unhandled preapproval status: ${preapproval.status}` },
      };
    }

    const lastModifiedMs = safeParseDateMs(preapproval.last_modified ?? preapproval.date_created, now);
    const defaultExp = lastModifiedMs + productMeta.durationDays * 24 * 60 * 60 * 1000;
    const expiresAt = preapproval.next_payment_date
      ? safeParseDateMs(preapproval.next_payment_date, defaultExp)
      : defaultExp;

    const normalized: NormalizedBillingEvent = {
      eventId: `mp_preapproval_${preapproval.id}_${preapproval.status}_${lastModifiedMs}`,
      provider: 'mercadopago',
      eventType: `preapproval.${preapproval.status}`,
      uid: order.uid,
      productId: order.productId,
      status,
      expiresAt,
      willRenew: status === 'active',
      eventTimestampMs: lastModifiedMs,
      externalSubscriptionId: preapproval.id,
      checkoutOrderId: orderId,
      amount: amount ?? order.expectedAmount,
      currency: currency ?? order.currency,
    };

    const result = await processVerifiedBillingEvent(normalized, params.persistence, now);
    return mapProcessOutcomeToHttp(result);
  }

  // ===== BRANCH B: Payment & Recurring Authorized Payment (`/v1/payments/{id}`) =====
  let payment: MercadoPagoPaymentDetails;
  try {
    payment = await params.apiClient.fetchPayment(dataId);
  } catch (err) {
    return {
      statusCode: 503,
      body: {
        error: 'Temporary Mercado Pago API error; safe for retry.',
        detail: err instanceof Error ? err.message : 'Unknown error',
      },
    };
  }

  const orderId = extractOrderId(payment.external_reference, payment.metadata?.order_id);
  if (!orderId) {
    return {
      statusCode: 422,
      body: { error: 'Verified Mercado Pago payment is missing server checkout order ID.' },
    };
  }

  const order = await params.persistence.runAtomic((tx) => tx.getCheckoutSession(orderId));
  if (!order) {
    return {
      statusCode: 422,
      body: { error: `Checkout order ${orderId} does not exist.` },
    };
  }

  const productMeta = ALLOWED_PRO_PRODUCTS[order.productId];
  if (!productMeta) {
    return { statusCode: 200, body: { ignored: true, reason: `Unsupported product: ${order.productId}` } };
  }

  // A1: Exact amount check (±0.01 rounding tolerance) & currency check
  if (
    payment.currency_id.toUpperCase() !== order.currency.toUpperCase() ||
    Math.abs(payment.transaction_amount - order.expectedAmount) > AMOUNT_ROUNDING_TOLERANCE
  ) {
    return {
      statusCode: 422,
      body: {
        error: 'Payment amount or currency does not exactly match server checkout order.',
      },
    };
  }

  const mapped = mapMercadoPagoPaymentStatus(payment.status);
  if (mapped.isNonActivating) {
    return {
      statusCode: 200,
      body: {
        ok: true,
        ignored: true,
        reason: `Non-activating Mercado Pago payment status: ${payment.status}`,
      },
    };
  }

  // B1: Safe date parsing (never produces NaN)
  const approvedAtMs = safeParseDateMs(payment.date_approved, now);
  const eventTimestampMs = safeParseDateMs(payment.date_last_updated, approvedAtMs);
  const isRecurringPayment =
    eventType === 'subscription_authorized_payment' || Boolean(payment.preapproval_id);

  const expiresAt =
    mapped.status === 'active'
      ? approvedAtMs + productMeta.durationDays * 24 * 60 * 60 * 1000
      : now;

  const normalized: NormalizedBillingEvent = {
    eventId: `mp_pay_${payment.id}_${orderId}_${payment.status}`,
    provider: 'mercadopago',
    eventType: isRecurringPayment
      ? `subscription_payment.${payment.status}`
      : `payment.${payment.status}`,
    uid: order.uid,
    productId: order.productId,
    status: mapped.status,
    expiresAt,
    willRenew: isRecurringPayment && mapped.status === 'active',
    eventTimestampMs,
    externalSubscriptionId: payment.preapproval_id ?? payment.id,
    externalPaymentId: payment.id,
    checkoutOrderId: orderId,
    amount: payment.transaction_amount,
    currency: payment.currency_id,
  };

  const result = await processVerifiedBillingEvent(normalized, params.persistence, now);
  return mapProcessOutcomeToHttp(result);
}
