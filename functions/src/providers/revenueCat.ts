import crypto from 'node:crypto';
import {
  ALLOWED_PRO_PRODUCTS,
  EXPECTED_ENTITLEMENT_ID,
  type BillingPersistence,
  type NormalizedBillingEvent,
  type ServerSubscriptionStatus,
} from '../types';
import { processVerifiedBillingEvent } from '../entitlementProcessor';

export interface RevenueCatWebhookEventPayload {
  id: string;
  type: string;
  app_user_id?: string;
  original_app_user_id?: string;
  transferred_from?: string[];
  transferred_to?: string[];
  product_id?: string;
  entitlement_ids?: string[] | null;
  entitlement_id?: string | null;
  period_type?: 'TRIAL' | 'INTRO' | 'NORMAL' | string;
  purchased_at_ms?: number;
  expiration_at_ms?: number | null;
  event_timestamp_ms?: number;
  cancel_reason?: string | null;
  store?: 'PLAY_STORE' | 'APP_STORE' | 'STRIPE' | string;
  transaction_id?: string | null;
  original_transaction_id?: string | null;
  price?: number | null;
  currency?: string | null;
}

export interface RevenueCatWebhookBody {
  api_version?: string;
  event?: RevenueCatWebhookEventPayload;
}

export interface RevenueCatSubscriberCheck {
  hasActiveProEntitlement: boolean;
  expiresAtMs: number | null;
  productId: string | null;
}

export interface RevenueCatApiClient {
  fetchSubscriber(uid: string): Promise<RevenueCatSubscriberCheck>;
}

export interface WebhookHttpResult {
  statusCode: number;
  body: Record<string, unknown>;
}

export function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Verifies the RevenueCat webhook Authorization header against the configured secret.
 * Accepts either exact secret match or `Bearer <secret>`.
 */
export function verifyRevenueCatAuthHeader(
  authHeader: string | undefined,
  expectedSecret: string
): boolean {
  if (!authHeader || !expectedSecret) return false;
  const trimmedHeader = authHeader.trim();
  const trimmedSecret = expectedSecret.trim();
  if (!trimmedSecret) return false;

  if (timingSafeEqualStr(trimmedHeader, trimmedSecret)) return true;
  if (timingSafeEqualStr(trimmedHeader, `Bearer ${trimmedSecret}`)) return true;
  return false;
}

/**
 * Production HTTP client for RevenueCat REST API v1 (`GET /v1/subscribers/{uid}`).
 */
export function createRevenueCatApiClient(apiKey: string): RevenueCatApiClient {
  return {
    async fetchSubscriber(uid: string): Promise<RevenueCatSubscriberCheck> {
      const resp = await fetch(
        `https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(uid)}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            Accept: 'application/json',
          },
        }
      );
      if (!resp.ok) {
        throw new Error(`RevenueCat API HTTP ${resp.status}`);
      }
      const json = (await resp.json()) as {
        subscriber?: {
          entitlements?: Record<
            string,
            { expires_date?: string | null; product_identifier?: string | null }
          >;
        };
      };
      const pro = json.subscriber?.entitlements?.[EXPECTED_ENTITLEMENT_ID];
      const expiresAtMs = pro?.expires_date ? Date.parse(pro.expires_date) : null;
      const hasActiveProEntitlement = Boolean(
        pro && (expiresAtMs === null || (Number.isFinite(expiresAtMs) && expiresAtMs > Date.now()))
      );
      return {
        hasActiveProEntitlement,
        expiresAtMs: expiresAtMs !== null && Number.isFinite(expiresAtMs) ? expiresAtMs : null,
        productId: pro?.product_identifier ?? null,
      };
    },
  };
}

function isValidFirebaseUid(uid: string | undefined | null): uid is string {
  return Boolean(uid && uid.trim().length >= 3 && !uid.trim().startsWith('$RCAnonymousID'));
}

function mapRevenueCatStatus(
  ev: RevenueCatWebhookEventPayload,
  now: number
): { status: ServerSubscriptionStatus; willRenew: boolean; isActivation: boolean } | null {
  const type = ev.type.toUpperCase();
  const exp = ev.expiration_at_ms ?? null;

  switch (type) {
    case 'INITIAL_PURCHASE':
    case 'NON_RENEWING_PURCHASE':
      return {
        status: ev.period_type === 'TRIAL' ? 'trialing' : 'active',
        willRenew: type !== 'NON_RENEWING_PURCHASE',
        isActivation: true,
      };
    case 'RENEWAL':
    case 'UNCANCELLATION':
    case 'PRODUCT_CHANGE':
      return { status: 'active', willRenew: true, isActivation: true };
    case 'BILLING_ISSUE':
      return { status: 'grace_period', willRenew: true, isActivation: false };
    case 'CANCELLATION': {
      if (ev.cancel_reason === 'CUSTOMER_SUPPORT') {
        return { status: 'refunded', willRenew: false, isActivation: false };
      }
      if (exp !== null && exp <= now) {
        return { status: 'expired', willRenew: false, isActivation: false };
      }
      return { status: 'canceled', willRenew: false, isActivation: false };
    }
    case 'EXPIRATION':
      return { status: 'expired', willRenew: false, isActivation: false };
    case 'REFUND':
      return { status: 'refunded', willRenew: false, isActivation: false };
    case 'SUBSCRIPTION_REVOKED':
    case 'REVOCATION':
      return { status: 'revoked', willRenew: false, isActivation: false };
    default:
      return null;
  }
}

/**
 * A2: Handles explicit RevenueCat TRANSFER events cleanly:
 * - Revokes Pro on all valid `transferred_from` Firebase accounts.
 * - Verifies the new owner (`transferred_to`) directly via RevenueCat REST API
 *   before transferring `external_subscriptions` ownership and granting Pro.
 */
async function handleRevenueCatTransfer(params: {
  ev: RevenueCatWebhookEventPayload;
  persistence: BillingPersistence;
  apiClient?: RevenueCatApiClient;
  now: number;
}): Promise<WebhookHttpResult> {
  const { ev, persistence, apiClient, now } = params;
  const fromUids = (ev.transferred_from ?? []).filter(isValidFirebaseUid);
  const toUids = (ev.transferred_to ?? []).filter(isValidFirebaseUid);
  const targetUid = toUids[0];

  if (!targetUid) {
    return {
      statusCode: 422,
      body: { error: 'TRANSFER event has no valid destination Firebase UID.' },
    };
  }

  if (!apiClient) {
    return {
      statusCode: 503,
      body: { error: 'RevenueCat API client required to verify TRANSFER destination.' },
    };
  }

  let subCheck: RevenueCatSubscriberCheck;
  try {
    subCheck = await apiClient.fetchSubscriber(targetUid);
  } catch (err) {
    return {
      statusCode: 503,
      body: {
        error: 'Temporary RevenueCat API failure during TRANSFER verification.',
        detail: err instanceof Error ? err.message : 'Unknown error',
      },
    };
  }

  const provider =
    ev.store === 'PLAY_STORE'
      ? 'google_play'
      : ev.store === 'APP_STORE'
      ? 'app_store'
      : 'revenuecat';
  const ts = ev.event_timestamp_ms ?? now;
  const origSubId = ev.original_transaction_id ?? ev.transaction_id ?? null;

  // 1. Revoke previous owner(s) so two accounts never hold Pro for the same purchase
  for (const oldUid of fromUids) {
    if (oldUid === targetUid) continue;
    await processVerifiedBillingEvent(
      {
        eventId: `rc_${ev.id}_revoke_${oldUid}`,
        provider,
        eventType: 'TRANSFER_REVOKED',
        uid: oldUid,
        productId: null,
        status: 'revoked',
        expiresAt: now,
        willRenew: false,
        eventTimestampMs: ts,
        externalSubscriptionId: null,
        amount: null,
        currency: null,
      },
      persistence,
      now
    );
  }

  // 2. Grant Pro to verified destination UID only if RevenueCat confirms active `pro` entitlement
  if (!subCheck.hasActiveProEntitlement) {
    return {
      statusCode: 200,
      body: {
        ok: true,
        revokedFrom: fromUids,
        grantedTo: null,
        reason: 'Destination account does not have an active Pro entitlement in RevenueCat.',
      },
    };
  }

  const resolvedProduct = subCheck.productId
    ? ALLOWED_PRO_PRODUCTS[subCheck.productId]?.canonicalId ?? null
    : ev.product_id
    ? ALLOWED_PRO_PRODUCTS[ev.product_id]?.canonicalId ?? null
    : null;

  const grantResult = await processVerifiedBillingEvent(
    {
      eventId: `rc_${ev.id}_grant_${targetUid}`,
      provider,
      eventType: 'TRANSFER_GRANTED',
      uid: targetUid,
      productId: resolvedProduct,
      status: 'active',
      expiresAt: subCheck.expiresAtMs,
      willRenew: true,
      eventTimestampMs: ts,
      externalSubscriptionId: origSubId,
      allowSubscriptionTransfer: true,
      amount: null,
      currency: null,
    },
    persistence,
    now
  );

  if (grantResult.outcome === 'user_not_found') {
    return { statusCode: 404, body: { error: grantResult.reason } };
  }
  if (grantResult.outcome === 'failed_retryable') {
    return { statusCode: 503, body: { error: grantResult.reason, retryable: true } };
  }

  return {
    statusCode: 200,
    body: {
      ok: true,
      outcome: grantResult.outcome,
      revokedFrom: fromUids,
      grantedTo: targetUid,
      entitlement: grantResult.entitlement,
    },
  };
}

export async function handleRevenueCatWebhook(params: {
  authHeader: string | undefined;
  expectedAuthSecret: string;
  body: RevenueCatWebhookBody;
  persistence: BillingPersistence;
  apiClient?: RevenueCatApiClient;
  now?: number;
}): Promise<WebhookHttpResult> {
  const now = params.now ?? Date.now();

  if (!verifyRevenueCatAuthHeader(params.authHeader, params.expectedAuthSecret)) {
    return { statusCode: 401, body: { error: 'Unauthorized RevenueCat webhook.' } };
  }

  const ev = params.body?.event;
  if (!ev || !ev.id || !ev.type) {
    return { statusCode: 400, body: { error: 'Malformed RevenueCat webhook payload.' } };
  }

  // A2: Explicit TRANSFER handling
  if (ev.type.toUpperCase() === 'TRANSFER') {
    return handleRevenueCatTransfer({
      ev,
      persistence: params.persistence,
      apiClient: params.apiClient,
      now,
    });
  }

  const uid = ev.app_user_id?.trim() ?? '';
  if (!isValidFirebaseUid(uid)) {
    return {
      statusCode: 422,
      body: { error: 'Missing or anonymous Firebase UID on RevenueCat event.' },
    };
  }

  const productMeta = ev.product_id ? ALLOWED_PRO_PRODUCTS[ev.product_id] : undefined;
  if (!productMeta) {
    return {
      statusCode: 200,
      body: { ignored: true, reason: `Unsupported product_id: ${ev.product_id ?? 'none'}` },
    };
  }

  const mapped = mapRevenueCatStatus(ev, now);
  if (!mapped) {
    return {
      statusCode: 200,
      body: { ignored: true, reason: `Unhandled RevenueCat event type: ${ev.type}` },
    };
  }

  // M3: Strictly require `pro` entitlement on activation/renewal events.
  // If `entitlement_ids` is missing/empty, verify directly with RevenueCat API before granting.
  const entitlementList = ev.entitlement_ids ?? (ev.entitlement_id ? [ev.entitlement_id] : []);
  let verifiedExpiresAt = ev.expiration_at_ms ?? null;

  if (entitlementList.length > 0 && !entitlementList.includes(EXPECTED_ENTITLEMENT_ID)) {
    return {
      statusCode: 200,
      body: { ignored: true, reason: 'Event does not target Serpixes Pro entitlement.' },
    };
  }

  const needsApiCheck =
    (mapped.isActivation && entitlementList.length === 0) ||
    (mapped.isActivation && verifiedExpiresAt === null);

  if (needsApiCheck) {
    if (!params.apiClient) {
      if (entitlementList.length === 0) {
        return {
          statusCode: 200,
          body: {
            ignored: true,
            reason: 'Missing pro entitlement_id and no RevenueCat API client to verify.',
          },
        };
      }
    } else {
      try {
        const sub = await params.apiClient.fetchSubscriber(uid);
        if (entitlementList.length === 0 && !sub.hasActiveProEntitlement) {
          return {
            statusCode: 200,
            body: {
              ignored: true,
              reason: 'RevenueCat API did not confirm active Serpixes Pro entitlement.',
            },
          };
        }
        if (verifiedExpiresAt === null) {
          verifiedExpiresAt = sub.expiresAtMs;
        }
      } catch (err) {
        return {
          statusCode: 503,
          body: {
            error: 'Temporary RevenueCat API failure; safe for retry.',
            detail: err instanceof Error ? err.message : 'Unknown error',
          },
        };
      }
    }
  }

  const provider =
    ev.store === 'PLAY_STORE'
      ? 'google_play'
      : ev.store === 'APP_STORE'
      ? 'app_store'
      : 'revenuecat';

  const normalized: NormalizedBillingEvent = {
    eventId: `rc_${ev.id}`,
    provider,
    eventType: ev.type,
    uid,
    productId: productMeta.canonicalId,
    status: mapped.status,
    expiresAt: verifiedExpiresAt,
    willRenew: mapped.willRenew,
    eventTimestampMs: ev.event_timestamp_ms ?? ev.purchased_at_ms ?? now,
    externalSubscriptionId: ev.original_transaction_id ?? ev.transaction_id ?? null,
    amount: ev.price ?? null,
    currency: ev.currency ?? null,
  };

  const result = await processVerifiedBillingEvent(normalized, params.persistence, now);
  if (result.outcome === 'user_not_found') {
    return { statusCode: 404, body: { error: result.reason } };
  }
  if (result.outcome === 'conflict_owner') {
    return { statusCode: 409, body: { error: result.reason, outcome: result.outcome } };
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
