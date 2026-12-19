import { PRO_FEATURES, type ProFeatureId } from '@/config/proConfig';
import { configureRevenueCatForUser } from '@/core/entitlements/revenueCatService';
import {
  isEntitlementProActive,
  useEntitlementStore,
} from '@/core/store/useEntitlementStore';
import {
  fetchUserEntitlement,
  subscribeUserEntitlement,
} from './entitlementService';
import type {
  BillingProviderAdapter,
  BillingProviderId,
  FirestoreEntitlementDoc,
  SubscriptionChangeListener,
  SubscriptionManagerContract,
  SubscriptionPlan,
  SubscriptionStateSnapshot,
} from './types';

function resolveOnlineStatus(override?: boolean): boolean {
  if (typeof override === 'boolean') return override;
  return typeof navigator !== 'undefined' ? navigator.onLine : true;
}

/**
 * Centralized Subscription Manager for Serpixes Pro.
 * - Subscribes reactively to `users/{uid}/entitlements/main` via Firestore `onSnapshot`.
 * - Bridges Firestore server truth into `useEntitlementStore` (with 72h offline cache).
 * - Prevents cross-account Pro leakage when switching or signing out of Google accounts.
 * - Exposes decoupled `BillingProviderAdapter` slots for Mercado Pago, RevenueCat and MS Store.
 */
export class SubscriptionManager implements SubscriptionManagerContract {
  private activeUid: string | null = null;
  private unsubscribeSnapshot: (() => void) | null = null;
  private unsubscribeStore: (() => void) | null = null;
  private onlineHandler: (() => void) | null = null;
  private focusHandler: (() => void) | null = null;
  private listeners = new Set<SubscriptionChangeListener>();
  private adapters = new Map<BillingProviderId, BillingProviderAdapter>();

  constructor() {
    // Forward Zustand entitlement store changes to registered SubscriptionManager listeners
    this.unsubscribeStore = useEntitlementStore.subscribe(() => {
      this.notifyListeners();
    });
  }

  start(uid: string | null): void {
    const prevUid = this.activeUid;
    if (prevUid === uid && (uid === null || this.unsubscribeSnapshot !== null)) {
      return;
    }

    this.detachRealtimeListener();
    this.activeUid = uid;

    // Clear previous account's entitlement when switching accounts or signing out
    useEntitlementStore.getState().clearForUserSwitch(uid);

    // Keep native RevenueCat SDK bound to the authenticated Firebase UID (or logged out on sign-out)
    void configureRevenueCatForUser(uid).catch(() => undefined);

    if (!uid) {
      this.notifyListeners();
      return;
    }

    // Reactive read-only listener on `users/{uid}/entitlements/main`
    this.unsubscribeSnapshot = subscribeUserEntitlement(
      uid,
      (cloudDoc) => {
        if (this.activeUid !== uid) return;
        useEntitlementStore.getState().applyCloudEntitlement(uid, cloudDoc);
      },
      () => {
        // Offline or Firestore temporarily unavailable: keep 72h cached grace safely
        this.notifyListeners();
      }
    );

    // Revalidate automatically when device returns online or returns from external checkout browser
    if (typeof window !== 'undefined') {
      this.onlineHandler = () => {
        void this.refreshEntitlement();
      };
      this.focusHandler = () => {
        if (useEntitlementStore.getState().purchaseStatus === 'pending_verification') {
          void this.refreshEntitlement();
        }
      };
      window.addEventListener('online', this.onlineHandler);
      window.addEventListener('focus', this.focusHandler);
    }

    this.notifyListeners();
  }

  stop(): void {
    this.detachRealtimeListener();
    this.activeUid = null;
  }

  private detachRealtimeListener(): void {
    if (this.unsubscribeSnapshot) {
      this.unsubscribeSnapshot();
      this.unsubscribeSnapshot = null;
    }
    if (this.onlineHandler && typeof window !== 'undefined') {
      window.removeEventListener('online', this.onlineHandler);
      this.onlineHandler = null;
    }
    if (this.focusHandler && typeof window !== 'undefined') {
      window.removeEventListener('focus', this.focusHandler);
      this.focusHandler = null;
    }
  }

  getPlan(now = Date.now(), isOnline?: boolean): SubscriptionPlan {
    return this.isProActive(now, isOnline) ? 'pro' : 'free';
  }

  isProActive(now = Date.now(), isOnline?: boolean): boolean {
    const state = useEntitlementStore.getState();
    return isEntitlementProActive(state, now, resolveOnlineStatus(isOnline));
  }

  hasBenefit(feature: ProFeatureId, now = Date.now(), isOnline?: boolean): boolean {
    const cfg = PRO_FEATURES[feature];
    if (!cfg || !cfg.enabled) return false;
    return this.isProActive(now, isOnline);
  }

  getAvailableBenefits(now = Date.now(), isOnline?: boolean): ProFeatureId[] {
    if (!this.isProActive(now, isOnline)) return [];
    return (Object.keys(PRO_FEATURES) as ProFeatureId[]).filter(
      (id) => PRO_FEATURES[id].enabled
    );
  }

  getSnapshot(now = Date.now(), isOnline?: boolean): SubscriptionStateSnapshot {
    const state = useEntitlementStore.getState();
    const online = resolveOnlineStatus(isOnline);
    const proActive = isEntitlementProActive(state, now, online);

    return {
      uid: state.uid,
      plan: proActive ? 'pro' : 'free',
      status: state.status,
      provider: state.provider,
      productId: state.activeProductId,
      expiresAt: state.expiresAt,
      willRenew: state.willRenew,
      lastVerifiedAt: state.lastVerifiedAt,
      updatedAt: state.updatedAt,
      isProActive: proActive,
      isOnline: online,
      mode: state.mode,
    };
  }

  async refreshEntitlement(): Promise<FirestoreEntitlementDoc | null> {
    if (!this.activeUid) return null;
    const uid = this.activeUid;
    try {
      const doc = await fetchUserEntitlement(uid);
      if (doc && this.activeUid === uid) {
        useEntitlementStore.getState().applyCloudEntitlement(uid, doc);
      }
      return doc;
    } catch {
      return null;
    }
  }

  subscribe(listener: SubscriptionChangeListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  registerProviderAdapter(adapter: BillingProviderAdapter): void {
    this.adapters.set(adapter.id, adapter);
  }

  getProviderAdapter(id: BillingProviderId): BillingProviderAdapter | undefined {
    return this.adapters.get(id);
  }

  dispose(): void {
    this.stop();
    if (this.unsubscribeStore) {
      this.unsubscribeStore();
      this.unsubscribeStore = null;
    }
    this.listeners.clear();
  }

  private notifyListeners(): void {
    if (this.listeners.size === 0) return;
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }
}

export const subscriptionManager = new SubscriptionManager();
