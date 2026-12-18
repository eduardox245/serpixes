import type { ProFeatureId } from '@/config/proConfig';

export type SubscriptionPlan = 'free' | 'pro';

export type BillingSubscriptionStatus =
  | 'free'
  | 'active'
  | 'trialing'
  | 'grace_period'
  | 'canceled'
  | 'cancelled'
  | 'expired'
  | 'refunded'
  | 'revoked';

export type BillingProviderId =
  | 'none'
  | 'test'
  | 'mercadopago'
  | 'revenuecat'
  | 'google_play'
  | 'app_store'
  | 'ms_store';

export type ProProductId = 'pro_mensual' | 'pro_anual';

/**
 * Canonical Firestore document stored at `users/{uid}/entitlements/main`.
 * Read-only for clients; written exclusively by trusted server / webhooks.
 */
export interface FirestoreEntitlementDoc {
  plan: SubscriptionPlan;
  status: BillingSubscriptionStatus;
  provider: BillingProviderId;
  productId: ProProductId | null;
  expiresAt: number | null;
  willRenew: boolean;
  updatedAt: number;
  /** Technical server-only metadata for out-of-order protection & auditability. */
  lastEventId?: string | null;
  lastEventAt?: number | null;
  externalSubscriptionId?: string | null;
}

export interface SubscriptionStateSnapshot {
  uid: string | null;
  plan: SubscriptionPlan;
  status: BillingSubscriptionStatus;
  provider: BillingProviderId;
  productId: ProProductId | null;
  expiresAt: number | null;
  willRenew: boolean;
  lastVerifiedAt: number | null;
  updatedAt: number | null;
  isProActive: boolean;
  isOnline: boolean;
  mode: 'test' | 'live';
}

export type SubscriptionChangeListener = (snapshot: SubscriptionStateSnapshot) => void;

/**
 * Decoupled adapter interface for future payment providers
 * (Mercado Pago, RevenueCat / Play Billing / StoreKit, Microsoft Store).
 */
export interface BillingProviderAdapter {
  readonly id: BillingProviderId;
  isAvailable(): boolean;
  restorePurchases?(uid: string | null): Promise<FirestoreEntitlementDoc | null>;
}

export interface SubscriptionManagerContract {
  start(uid: string | null): void;
  stop(): void;
  getPlan(now?: number, isOnline?: boolean): SubscriptionPlan;
  isProActive(now?: number, isOnline?: boolean): boolean;
  hasBenefit(feature: ProFeatureId, now?: number, isOnline?: boolean): boolean;
  getAvailableBenefits(now?: number, isOnline?: boolean): ProFeatureId[];
  getSnapshot(now?: number, isOnline?: boolean): SubscriptionStateSnapshot;
  refreshEntitlement(): Promise<FirestoreEntitlementDoc | null>;
  subscribe(listener: SubscriptionChangeListener): () => void;
  registerProviderAdapter(adapter: BillingProviderAdapter): void;
  getProviderAdapter(id: BillingProviderId): BillingProviderAdapter | undefined;
}
