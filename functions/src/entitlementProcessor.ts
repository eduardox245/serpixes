import type {
  BillingPersistence,
  NormalizedBillingEvent,
  ProcessEventResult,
  ServerEntitlementDoc,
  ServerSubscriptionStatus,
  SubscriptionPlan,
} from './types';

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

  if (expiresAt !== null && expiresAt <= now) {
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
 * - Non-existent Firebase users are rejected safely without creating orphan entitlements.
 * - Writes `users/{uid}/entitlements/main`, `users/{uid}/transactions/{eventId}`,
 *   and `billing_events/{eventId}` inside a single atomic transaction.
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

      const currentEntitlement = await tx.getEntitlement(event.uid);

      // Protect against out-of-order delivery: never let an older event overwrite a newer state
      if (
        currentEntitlement?.lastEventAt != null &&
        event.eventTimestampMs < currentEntitlement.lastEventAt
      ) {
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
          reason: 'Older event arrived after a newer state; preserved newer entitlement.',
        };
      }

      const { plan, effectiveStatus } = resolvePlanFromStatus(
        event.status,
        event.expiresAt,
        now
      );

      const willRenew =
        effectiveStatus === 'active' ||
        effectiveStatus === 'trialing' ||
        effectiveStatus === 'grace_period'
          ? event.willRenew
          : false;

      const nextEntitlement: ServerEntitlementDoc = {
        plan,
        status: effectiveStatus,
        provider: event.provider,
        productId: event.productId ?? currentEntitlement?.productId ?? null,
        expiresAt:
          effectiveStatus === 'refunded' || effectiveStatus === 'revoked'
            ? now
            : event.expiresAt,
        willRenew,
        updatedAt: now,
        lastEventId: event.eventId,
        lastEventAt: event.eventTimestampMs,
        externalSubscriptionId:
          event.externalSubscriptionId ?? currentEntitlement?.externalSubscriptionId ?? null,
      };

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
