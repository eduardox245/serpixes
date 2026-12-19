import {
  AMOUNT_ROUNDING_TOLERANCE,
  type BillingPersistence,
  type NormalizedBillingEvent,
  type ProcessEventResult,
  type ServerEntitlementDoc,
  type ServerSubscriptionStatus,
  type SubscriptionPlan,
} from './types';

/**
 * Deterministic status precedence when two distinct events arrive with the EXACT SAME timestamp (M4).
 * Higher number wins so an activation/renewal can NEVER override a revocation or refund at the same ms.
 */
export const STATUS_PRIORITY: Record<ServerSubscriptionStatus, number> = {
  free: 0,
  trialing: 1,
  active: 2,
  grace_period: 3,
  canceled: 4,
  expired: 5,
  refunded: 6,
  revoked: 7,
};

/**
 * Computes whether a verified server status should grant `plan: 'pro'` right now.
 * - `active`, `trialing`, `grace_period` -> 'pro' (unless expiresAt already elapsed)
 * - `canceled` -> STAYS 'pro' while expiresAt > now (never converts a still-valid cancellation into expiration)
 * - `expired`, `refunded`, `revoked`, `free` -> immediately 'free'
 */
export function resolvePlanFromStatus(
  status: ServerSubscriptionStatus,
  expiresAt: number | null,
  now: number
): { plan: SubscriptionPlan; effectiveStatus: ServerSubscriptionStatus } {
  if (status === 'refunded' || status === 'revoked' || status === 'free') {
    return { plan: 'free', effectiveStatus: status };
  }

  if (status === 'expired') {
    return { plan: 'free', effectiveStatus: 'expired' };
  }

  if (expiresAt !== null && (!Number.isFinite(expiresAt) || expiresAt <= now)) {
    return { plan: 'free', effectiveStatus: 'expired' };
  }

  if (
    status === 'active' ||
    status === 'trialing' ||
    status === 'grace_period' ||
    status === 'canceled'
  ) {
    return { plan: 'pro', effectiveStatus: status };
  }

  return { plan: 'free', effectiveStatus: 'free' };
}

/**
 * Sanitizes error messages before writing to `billing_events` so no tokens or secrets leak into logs.
 */
export function sanitizeErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? 'Unknown error');
  return raw
    .replace(/Bearer\s+[A-Za-z0-9._\-]+/gi, 'Bearer [REDACTED]')
    .replace(/APP_USR-[A-Za-z0-9\-]+/gi, '[REDACTED_MP_TOKEN]')
    .replace(/sk_[A-Za-z0-9_]+/gi, '[REDACTED_KEY]')
    .slice(0, 240);
}

/**
 * Atomic, idempotent entitlement processor.
 * Guarantees:
 * - Duplicate events (already `processed` or `ignored_out_of_order`) are no-ops.
 * - Previously `failed_retryable` events can be safely retried.
 * - Out-of-order older events (`eventTimestampMs < existing.lastEventAt`) never overwrite newer state.
 * - Equal-timestamp events obey STATUS_PRIORITY (revoked/refunded beats active/trialing).
 * - Server checkout orders (`checkout_sessions/{orderId}`) are validated for UID, product, currency & exact amount (±0.01).
 * - External payments (`external_payments`) and subscriptions (`external_subscriptions`) enforce single-UID ownership.
 * - Writes entitlement, transaction ledger, checkout order completion, ownership claims, and event log atomically.
 */
export async function processVerifiedBillingEvent(
  event: NormalizedBillingEvent,
  persistence: BillingPersistence,
  now = Date.now()
): Promise<ProcessEventResult> {
  if (!event.uid || event.uid.trim().length < 3 || event.uid.startsWith('$RCAnonymousID')) {
    return {
      outcome: 'user_not_found',
      entitlement: null,
      reason: 'Invalid or anonymous Firebase UID.',
    };
  }

  const exists = await persistence.userExists(event.uid);
  if (!exists) {
    return {
      outcome: 'user_not_found',
      entitlement: null,
      reason: `Firebase user ${event.uid} does not exist.`,
    };
  }

  try {
    return await persistence.runAtomic(async (tx) => {
      const existingEvent = await tx.getEvent(event.eventId);
      if (
        existingEvent &&
        (existingEvent.status === 'processed' ||
          existingEvent.status === 'ignored_out_of_order')
      ) {
        const currentEntitlement = await tx.getEntitlement(event.uid);
        return {
          outcome: 'duplicate',
          entitlement: currentEntitlement,
          reason: `Event ${event.eventId} was already processed.`,
        };
      }

      // 1. Validate server-created checkout order if required (C1 + A1)
      let orderToComplete = null;
      if (event.checkoutOrderId) {
        const session = await tx.getCheckoutSession(event.checkoutOrderId);
        if (!session) {
          return {
            outcome: 'order_invalid',
            entitlement: null,
            reason: `Checkout session ${event.checkoutOrderId} does not exist.`,
          };
        }
        if (session.uid !== event.uid) {
          return {
            outcome: 'conflict_owner',
            entitlement: null,
            reason: 'Checkout session belongs to a different Firebase user.',
          };
        }
        if (event.productId && session.productId !== event.productId) {
          return {
            outcome: 'order_invalid',
            entitlement: null,
            reason: 'Payment product does not match server checkout session.',
          };
        }
        if (
          event.currency !== null &&
          event.currency.toUpperCase() !== session.currency.toUpperCase()
        ) {
          return {
            outcome: 'order_invalid',
            entitlement: null,
            reason: 'Payment currency does not match server checkout session.',
          };
        }
        if (
          event.amount !== null &&
          Math.abs(event.amount - session.expectedAmount) > AMOUNT_ROUNDING_TOLERANCE
        ) {
          return {
            outcome: 'order_invalid',
            entitlement: null,
            reason: `Payment amount (${event.amount}) does not match expected order amount (${session.expectedAmount}).`,
          };
        }
        orderToComplete = session;
      }

      // 2. Prevent reusing the same external payment across two different Firebase accounts (C1)
      if (event.externalPaymentId) {
        const paymentKey = `${event.provider}_${event.externalPaymentId}`;
        const existingClaim = await tx.getExternalPayment(paymentKey);
        if (existingClaim && existingClaim.uid !== event.uid) {
          return {
            outcome: 'conflict_owner',
            entitlement: null,
            reason: `Payment ${paymentKey} is already claimed by another Firebase account.`,
          };
        }
        if (!existingClaim) {
          tx.setExternalPayment({
            paymentKey,
            provider: event.provider,
            externalPaymentId: event.externalPaymentId,
            uid: event.uid,
            orderId: event.checkoutOrderId ?? null,
            claimedAt: now,
          });
        }
      }

      // 3. Enforce single-UID ownership of original external subscription (A2)
      if (event.externalSubscriptionId) {
        const subKey = `${event.provider}_${event.externalSubscriptionId}`;
        const existingOwner = await tx.getExternalSubscription(subKey);
        if (
          existingOwner &&
          existingOwner.uid !== event.uid &&
          !event.allowSubscriptionTransfer
        ) {
          return {
            outcome: 'conflict_owner',
            entitlement: null,
            reason: `Subscription ${subKey} is already owned by another Firebase account.`,
          };
        }
        tx.setExternalSubscription({
          subscriptionKey: subKey,
          provider: event.provider,
          externalSubscriptionId: event.externalSubscriptionId,
          uid: event.uid,
          updatedAt: now,
        });
      }

      const currentEntitlement = await tx.getEntitlement(event.uid);
      const { plan, effectiveStatus } = resolvePlanFromStatus(
        event.status,
        event.expiresAt,
        now
      );

      // 4. Out-of-order & equal-timestamp deterministic priority protection (M4)
      if (currentEntitlement?.lastEventAt != null) {
        const isOlder = event.eventTimestampMs < currentEntitlement.lastEventAt;
        const isEqualLowerPriority =
          event.eventTimestampMs === currentEntitlement.lastEventAt &&
          STATUS_PRIORITY[effectiveStatus] < STATUS_PRIORITY[currentEntitlement.status];

        if (isOlder || isEqualLowerPriority) {
          tx.setEvent({
            eventId: event.eventId,
            provider: event.provider,
            eventType: event.eventType,
            uid: event.uid,
            status: 'ignored_out_of_order',
            eventTimestampMs: event.eventTimestampMs,
            processedAt: now,
          });
          return {
            outcome: 'ignored_out_of_order',
            entitlement: currentEntitlement,
            reason: isOlder
              ? 'Older event arrived after a newer state; preserved newer entitlement.'
              : 'Equal-timestamp event has lower precedence than current state.',
          };
        }
      }

      const willRenew =
        effectiveStatus === 'active' ||
        effectiveStatus === 'trialing' ||
        effectiveStatus === 'grace_period'
          ? event.willRenew
          : false;

      const safeExpiresAt =
        effectiveStatus === 'refunded' || effectiveStatus === 'revoked'
          ? now
          : event.expiresAt !== null && Number.isFinite(event.expiresAt)
          ? event.expiresAt
          : currentEntitlement?.expiresAt ?? null;

      const nextEntitlement: ServerEntitlementDoc = {
        plan,
        status: effectiveStatus,
        provider: event.provider,
        productId: event.productId ?? currentEntitlement?.productId ?? null,
        expiresAt: safeExpiresAt,
        willRenew,
        updatedAt: now,
        lastEventId: event.eventId,
        lastEventAt: event.eventTimestampMs,
        externalSubscriptionId:
          event.externalSubscriptionId ?? currentEntitlement?.externalSubscriptionId ?? null,
      };

      // Atomically mark checkout session completed if applicable
      if (orderToComplete && orderToComplete.status === 'pending' && effectiveStatus === 'active') {
        tx.setCheckoutSession({
          ...orderToComplete,
          status: 'completed',
          completedAt: now,
          externalPaymentId: event.externalPaymentId ?? orderToComplete.externalPaymentId ?? null,
          externalSubscriptionId:
            event.externalSubscriptionId ?? orderToComplete.externalSubscriptionId ?? null,
        });
      }

      tx.setEntitlement(event.uid, nextEntitlement);
      tx.setTransaction(event.uid, {
        eventId: event.eventId,
        provider: event.provider,
        eventType: event.eventType,
        productId: nextEntitlement.productId,
        status: effectiveStatus,
        amount: event.amount,
        currency: event.currency,
        externalSubscriptionId: nextEntitlement.externalSubscriptionId,
        eventTimestampMs: event.eventTimestampMs,
        recordedAt: now,
      });
      tx.setEvent({
        eventId: event.eventId,
        provider: event.provider,
        eventType: event.eventType,
        uid: event.uid,
        status: 'processed',
        eventTimestampMs: event.eventTimestampMs,
        processedAt: now,
      });

      return {
        outcome: 'applied',
        entitlement: nextEntitlement,
      };
    });
  } catch (err) {
    await persistence.recordFailedEvent({
      eventId: event.eventId,
      provider: event.provider,
      eventType: event.eventType,
      uid: event.uid,
      status: 'failed_retryable',
      eventTimestampMs: event.eventTimestampMs,
      processedAt: now,
      errorMessage: sanitizeErrorMessage(err),
    });

    return {
      outcome: 'failed_retryable',
      entitlement: null,
      reason: sanitizeErrorMessage(err),
    };
  }
}
