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
 * Server-created checkout order stored at `checkout_sessions/{orderId}`.
 * Prevents client-forged orders, price tampering, and cross-account hijacking.
 */
export interface CheckoutSessionRecord {
  orderId: string;
  uid: string;
  provider: 'mercadopago';
  productId: ProProductId;
  expectedAmount: number;
  currency: string;
  status: 'pending' | 'completed' | 'expired' | 'canceled' | 'failed';
  createdAt: number;
  expiresAt: number;
  completedAt?: number | null;
  externalPaymentId?: string | null;
  externalSubscriptionId?: string | null;
}

/**
 * Immutable ownership record at `external_payments/{provider}_{paymentId}`
 * preventing the same payment from ever being reused across two Firebase accounts.
 */
export interface ExternalPaymentClaim {
  paymentKey: string;
  provider: BillingProvider;
  externalPaymentId: string;
  uid: string;
  orderId: string | null;
  claimedAt: number;
}

/**
 * Ownership record at `external_subscriptions/{provider}_{subscriptionId}`
 * preventing the same original subscription/transaction from belonging to two UIDs at once.
 */
export interface ExternalSubscriptionOwner {
  subscriptionKey: string;
  provider: BillingProvider;
  externalSubscriptionId: string;
  uid: string;
  updatedAt: number;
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
  externalPaymentId?: string | null;
  checkoutOrderId?: string | null;
  /** True only for explicit provider TRANSFER events where ownership changes legitimately. */
  allowSubscriptionTransfer?: boolean;
  amount: number | null;
  currency: string | null;
}

export interface ProcessEventResult {
  outcome:
    | 'applied'
    | 'duplicate'
    | 'ignored_out_of_order'
    | 'user_not_found'
    | 'order_invalid'
    | 'conflict_owner'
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
  getCheckoutSession(orderId: string): Promise<CheckoutSessionRecord | null>;
  setCheckoutSession(record: CheckoutSessionRecord): void;
  getExternalPayment(paymentKey: string): Promise<ExternalPaymentClaim | null>;
  setExternalPayment(claim: ExternalPaymentClaim): void;
  getExternalSubscription(subscriptionKey: string): Promise<ExternalSubscriptionOwner | null>;
  setExternalSubscription(owner: ExternalSubscriptionOwner): void;
}

export interface BillingPersistence {
  userExists(uid: string): Promise<boolean>;
  runAtomic<T>(fn: (tx: BillingStoreTransaction) => Promise<T>): Promise<T>;
  recordFailedEvent(record: BillingEventRecord): Promise<void>;
  createCheckoutSession(record: CheckoutSessionRecord): Promise<void>;
}

/**
 * Centralized plan configuration (reference values pending final commercial approval).
 * Periodicities: monthly (30d) and annual (365d).
 */
export const ALLOWED_PRO_PRODUCTS: Record<
  string,
  { canonicalId: ProProductId; referenceAmountPen: number; durationDays: number }
> = {
  pro_mensual: { canonicalId: 'pro_mensual', referenceAmountPen: 14.9, durationDays: 30 },
  serpixes_pro_monthly: { canonicalId: 'pro_mensual', referenceAmountPen: 14.9, durationDays: 30 },
  pro_anual: { canonicalId: 'pro_anual', referenceAmountPen: 119.0, durationDays: 365 },
  serpixes_pro_annual: { canonicalId: 'pro_anual', referenceAmountPen: 119.0, durationDays: 365 },
};

export const EXPECTED_ENTITLEMENT_ID = 'pro';
export const EXPECTED_MERCADOPAGO_CURRENCY = 'PEN';
export const AMOUNT_ROUNDING_TOLERANCE = 0.01;
