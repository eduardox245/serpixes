export type SubscriptionPlan = 'free' | 'pro';

export type ServerSubscriptionStatus =
  | 'free'
  | 'trialing'
  | 'active'
  | 'grace_period'
  | 'canceled'
  | 'expired'
  | 'refunded'
  | 'revoked';

export type BillingProvider = 'revenuecat' | 'google_play' | 'app_store' | 'mercadopago';

export type ProProductId = 'pro_mensual' | 'pro_anual';

/**
 * Canonical entitlement document written ONLY by Cloud Functions to:
 * `users/{uid}/entitlements/main`
 */
export interface ServerEntitlementDoc {
  plan: SubscriptionPlan;
  status: ServerSubscriptionStatus;
  provider: BillingProvider | 'none';
  productId: ProProductId | null;
  expiresAt: number | null;
  willRenew: boolean;
  updatedAt: number;
  lastEventId: string | null;
  lastEventAt: number | null;
  externalSubscriptionId: string | null;
}

export type BillingEventProcessStatus =
  | 'processed'
  | 'ignored_out_of_order'
  | 'ignored_non_activating'
  | 'rejected'
  | 'failed_retryable';

/**
 * Private idempotency & audit record written ONLY by Cloud Functions to:
 * `billing_events/{eventId}` (never accessible from clients).
 */
export interface BillingEventRecord {
  eventId: string;
  provider: BillingProvider;
  eventType: string;
  uid: string | null;
  status: BillingEventProcessStatus;
  eventTimestampMs: number;
  processedAt: number;
  errorMessage?: string | null;
}

/**
 * Per-user transaction ledger entry written ONLY by Cloud Functions to:
 * `users/{uid}/transactions/{eventId}` (read-only for owner).
 */
export interface UserTransactionRecord {
  eventId: string;
  provider: BillingProvider;
  eventType: string;
  productId: ProProductId | null;
  status: ServerSubscriptionStatus;
  amount: number | null;
  currency: string | null;
  externalSubscriptionId: string | null;
  eventTimestampMs: number;
  recordedAt: number;
}

/**
 * Normalized verified billing event produced by a provider adapter
 * AFTER signature/auth verification AND server-side provider validation.
 */
export interface NormalizedBillingEvent {
  eventId: string;
  provider: BillingProvider;
  eventType: string;
  uid: string;
  productId: ProProductId | null;
  status: ServerSubscriptionStatus;
  expiresAt: number | null;
  willRenew: boolean;
  eventTimestampMs: number;
  externalSubscriptionId: string | null;
  amount: number | null;
  currency: string | null;
}

export interface ProcessEventResult {
  outcome:
    | 'applied'
    | 'duplicate'
    | 'ignored_out_of_order'
    | 'user_not_found'
    | 'failed_retryable';
  entitlement: ServerEntitlementDoc | null;
  reason?: string;
}

/**
 * Transactional persistence abstraction allowing Firestore Admin SDK in production
 * and deterministic in-memory atomic transactions in unit tests.
 */
export interface BillingStoreTransaction {
  getEvent(eventId: string): Promise<BillingEventRecord | null>;
  setEvent(record: BillingEventRecord): void;
  getEntitlement(uid: string): Promise<ServerEntitlementDoc | null>;
  setEntitlement(uid: string, doc: ServerEntitlementDoc): void;
  setTransaction(uid: string, record: UserTransactionRecord): void;
}

export interface BillingPersistence {
  userExists(uid: string): Promise<boolean>;
  runAtomic<T>(fn: (tx: BillingStoreTransaction) => Promise<T>): Promise<T>;
  recordFailedEvent(record: BillingEventRecord): Promise<void>;
}

/**
 * Allowed Serpixes Pro product identifiers and reference PEN prices (from src/config/proConfig.ts).
 */
export const ALLOWED_PRO_PRODUCTS: Record<
  string,
  { canonicalId: ProProductId; expectedAmountPen: number; durationDays: number }
> = {
  pro_mensual: { canonicalId: 'pro_mensual', expectedAmountPen: 14.9, durationDays: 30 },
  serpixes_pro_monthly: { canonicalId: 'pro_mensual', expectedAmountPen: 14.9, durationDays: 30 },
  pro_anual: { canonicalId: 'pro_anual', expectedAmountPen: 119.0, durationDays: 365 },
  serpixes_pro_annual: { canonicalId: 'pro_anual', expectedAmountPen: 119.0, durationDays: 365 },
};

export const EXPECTED_ENTITLEMENT_ID = 'pro';
export const EXPECTED_MERCADOPAGO_CURRENCY = 'PEN';
