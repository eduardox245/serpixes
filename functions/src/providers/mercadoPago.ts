import crypto from 'node:crypto';
import {
  ALLOWED_PRO_PRODUCTS,
  EXPECTED_MERCADOPAGO_CURRENCY,
  type BillingPersistence,
  type NormalizedBillingEvent,
  type ServerSubscriptionStatus,
} from '../types';
import { processVerifiedBillingEvent } from '../entitlementProcessor';
import { timingSafeEqualStr, type WebhookHttpResult } from './revenueCat';

export interface MercadoPagoWebhookBody {
  id?: string | number;
  type?: string;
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
  /** Immutable server-generated reference linking payment -> Firebase UID + productId */
  external_reference?: string | null;
  metadata?: {
    firebase_uid?: string;
    product_id?: string;
  } | null;
  date_approved?: string | null;
  date_last_updated?: string | null;
}

export interface MercadoPagoApiClient {
  fetchPayment(paymentId: string): Promise<MercadoPagoPaymentDetails>;
}

/**
 * Verifies Mercado Pago's `x-signature` HMAC-SHA256 header.
 * Official manifest template: `id:<data.id>;request-id:<x-request-id>;ts:<ts>;`
 */
export function verifyMercadoPagoSignature(params: {
  xSignature: string | undefined;
  xRequestId: string | undefined;
  dataId: string;
  secret: string;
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

  const manifest = `id:${dataId.toLowerCase()};request-id:${xRequestId};ts:${ts};`;
  const computed = crypto
    .createHmac('sha256', secret)
    .update(manifest)
    .digest('hex');

  return timingSafeEqualStr(computed, v1);
}

/**
 * Production HTTP client for Mercado Pago Payments API (`GET /v1/payments/{id}`).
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
        metadata:
          raw.metadata && typeof raw.metadata === 'object'
            ? (raw.metadata as { firebase_uid?: string; product_id?: string })
            : null,
        date_approved: typeof raw.date_approved === 'string' ? raw.date_approved : null,
        date_last_updated:
          typeof raw.date_last_updated === 'string' ? raw.date_last_updated : null,
      };
    },
  };
}

/**
 * Parses canonical `uid` and `productId` strictly from the verified payment object
 * returned by Mercado Pago's API (never from untrusted client query params).
 * Expected `external_reference` format: `serpixes:<firebase_uid>:<product_id>`
 */
function extractVerifiedIdentityAndProduct(payment: MercadoPagoPaymentDetails): {
  uid: string | null;
  productId: string | null;
} {
  let uid: string | null = payment.metadata?.firebase_uid?.trim() || null;
  let productId: string | null = payment.metadata?.product_id?.trim() || null;

  if (payment.external_reference?.startsWith('serpixes:')) {
    const [, refUid, refProd] = payment.external_reference.split(':');
    if (!uid && refUid) uid = refUid.trim();
    if (!productId && refProd) productId = refProd.trim();
  }

  return { uid, productId };
}

function mapMercadoPagoStatus(
  mpStatus: string
): { status: ServerSubscriptionStatus; willRenew: boolean; isNonActivating?: boolean } {
  switch (mpStatus) {
    case 'approved':
      return { status: 'active', willRenew: false };
    case 'refunded':
      return { status: 'refunded', willRenew: false };
    case 'charged_back':
      return { status: 'revoked', willRenew: false };
    case 'cancelled':
      return { status: 'canceled', willRenew: false };
    case 'pending':
    case 'in_process':
    case 'rejected':
    default:
      return { status: 'free', willRenew: false, isNonActivating: true };
  }
}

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
    })
  ) {
    return { statusCode: 401, body: { error: 'Invalid Mercado Pago webhook signature.' } };
  }

  // Always verify payment state directly against Mercado Pago official API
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

  const { uid, productId } = extractVerifiedIdentityAndProduct(payment);
  if (!uid) {
    return {
      statusCode: 422,
      body: { error: 'Verified Mercado Pago payment is missing associated Firebase UID.' },
    };
  }

  const productMeta = productId ? ALLOWED_PRO_PRODUCTS[productId] : undefined;
  if (!productMeta) {
    return {
      statusCode: 200,
      body: { ignored: true, reason: `Unsupported product: ${productId ?? 'none'}` },
    };
  }

  // Validate currency and minimum expected amount (tolerance 0.01 for rounding)
  if (
    payment.currency_id !== EXPECTED_MERCADOPAGO_CURRENCY ||
    payment.transaction_amount + 0.01 < productMeta.expectedAmountPen
  ) {
    return {
      statusCode: 422,
      body: {
        error: 'Payment amount or currency does not match Serpixes Pro product.',
      },
    };
  }

  const mapped = mapMercadoPagoStatus(payment.status);
  if (mapped.isNonActivating) {
    // Do NOT grant Pro for pending, in_process, or rejected payments
    return {
      statusCode: 200,
      body: {
        ok: true,
        ignored: true,
        reason: `Non-activating Mercado Pago payment status: ${payment.status}`,
      },
    };
  }

  const approvedAtMs = payment.date_approved ? Date.parse(payment.date_approved) : now;
  const eventTimestampMs = payment.date_last_updated
    ? Date.parse(payment.date_last_updated)
    : approvedAtMs;
  const expiresAt =
    mapped.status === 'active'
      ? approvedAtMs + productMeta.durationDays * 24 * 60 * 60 * 1000
      : now;

  const eventId = `mp_${payment.id}_${payment.status}`;

  const normalized: NormalizedBillingEvent = {
    eventId,
    provider: 'mercadopago',
    eventType: `payment.${payment.status}`,
    uid,
    productId: productMeta.canonicalId,
    status: mapped.status,
    expiresAt,
    willRenew: mapped.willRenew,
    eventTimestampMs: Number.isFinite(eventTimestampMs) ? eventTimestampMs : now,
    externalSubscriptionId: payment.id,
    amount: payment.transaction_amount,
    currency: payment.currency_id,
  };

  const result = await processVerifiedBillingEvent(normalized, params.persistence, now);
  if (result.outcome === 'user_not_found') {
    return { statusCode: 404, body: { error: result.reason } };
  }
  if (result.outcome === 'failed_retryable') {
    return { statusCode: 503, body: { error: result.reason, retryable: true } };
  }

  return {
    statusCode: 200,
    body: {
      ok: true,
      outcome: result.outcome,
      entitlement: result.entitlement,
    },
  };
}
