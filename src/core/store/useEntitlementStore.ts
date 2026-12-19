import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { BRAND } from '@/config/brand';
import {
  isRealBillingEnabled,
  OFFLINE_GRACE_PERIOD_MS,
  PRO_FEATURES,
  type ProFeatureId,
} from '@/config/proConfig';
import type {
  BillingProviderId,
  BillingSubscriptionStatus,
  FirestoreEntitlementDoc,
  ProProductId,
  SubscriptionPlan,
} from '@/core/billing/types';
import {
  getBillingPlatformMode,
  isNativeStoreMode,
  purchaseLiveProduct,
  restoreLivePurchases,
  type BillingSyncResult,
  type StoreOfferingProduct,
} from '@/core/entitlements/revenueCatService';
import { startWindowsMercadoPagoCheckout } from '@/core/billing/mercadoPagoCheckoutService';
import { indexedDBStorage } from '@/core/storage/indexedDbStorage';
import { useAuthStore } from './useAuthStore';

export interface EntitlementSnapshot {
  uid?: string | null;
  plan: SubscriptionPlan;
  status: BillingSubscriptionStatus;
  provider?: BillingProviderId;
  activeProductId: ProProductId | null;
  expiresAt: number | null;
  willRenew: boolean;
  lastVerifiedAt: number | null;
  updatedAt?: number | null;
  mode: 'test' | 'live';
}

export type PurchaseFlowUiStatus =
  | 'idle'
  | 'pending_verification'
  | 'cancelled'
  | 'error';

interface EntitlementStoreState extends EntitlementSnapshot {
  uid: string | null;
  provider: BillingProviderId;
  updatedAt: number | null;
  busy: boolean;
  error: string | null;
  purchaseStatus: PurchaseFlowUiStatus;
  statusMessage: string | null;

  applyServerEntitlement: (result: BillingSyncResult, now?: number) => void;
  applyCloudEntitlement: (uid: string, doc: FirestoreEntitlementDoc, now?: number) => void;
  clearForUserSwitch: (nextUid: string | null) => void;
  clearPurchaseFeedback: () => void;
  purchaseProduct: (product: StoreOfferingProduct) => Promise<boolean>;
  restorePurchases: () => Promise<boolean>;

  // Test-mode simulation helpers (available only when real billing is disabled / dev)
  simulatePurchase: (productId: ProProductId, now?: number) => void;
  simulateCancel: (now?: number) => void;
  simulateGracePeriod: (now?: number) => void;
  simulateExpire: (now?: number) => void;
  resetToFree: () => void;
}

const CLOCK_SKEW_TOLERANCE_MS = 5 * 60 * 1000; // 5 minutes backward clock tolerance

/**
 * Pure helper evaluating whether Pro is currently active considering:
 * - plan === 'pro'
 * - active, trialing, grace_period, or canceled/cancelled (still before expiresAt)
 * - offline cache grace period (72h since lastVerifiedAt, blocking backward clock tampering)
 * - mode === 'test' is NEVER honored when real billing is enabled
 */
export function isEntitlementProActive(
  snap: EntitlementSnapshot,
  now = Date.now(),
  isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true,
  realBillingEnabled = isRealBillingEnabled()
): boolean {
  if (snap.plan !== 'pro') return false;
  if (
    snap.status === 'expired' ||
    snap.status === 'free' ||
    snap.status === 'refunded' ||
    snap.status === 'revoked'
  ) {
    return false;
  }
  if (snap.expiresAt !== null && now >= snap.expiresAt) return false;

  // Test mode is ONLY allowed when real billing is disabled (never in production billing)
  if (!realBillingEnabled && snap.mode === 'test') {
    return true;
  }

  // In live mode (or when real billing is enabled), require verified server timestamp
  if (realBillingEnabled && snap.lastVerifiedAt === null) {
    return false;
  }

  if (!isOnline) {
    if (snap.lastVerifiedAt === null) return false;
    // Block backward device clock tampering from artificially extending the 72h offline grace
    if (now < snap.lastVerifiedAt - CLOCK_SKEW_TOLERANCE_MS) return false;
    return now - snap.lastVerifiedAt <= OFFLINE_GRACE_PERIOD_MS;
  }

  return true;
}

export const useEntitlementStore = create<EntitlementStoreState>()(
  persist(
    (set, get) => ({
      uid: null,
      plan: 'free',
      status: 'free',
      provider: 'none',
      activeProductId: null,
      expiresAt: null,
      willRenew: false,
      lastVerifiedAt: null,
      updatedAt: null,
      mode: isRealBillingEnabled() ? 'live' : 'test',
      busy: false,
      error: null,
      purchaseStatus: 'idle',
      statusMessage: null,

      applyServerEntitlement(result, now = Date.now()) {
        // Security: when real billing is enabled, NEVER allow client-side store hints to grant Pro.
        // Only Firestore server truth (`applyCloudEntitlement`) is authoritative.
        if (isRealBillingEnabled()) return;
        const currentUid = useAuthStore.getState().user?.uid ?? get().uid;
        set({
          uid: currentUid,
          plan: result.plan,
          status: result.status,
          provider: 'test',
          activeProductId: result.activeProductId,
          expiresAt: result.expiresAt,
          willRenew: result.willRenew,
          lastVerifiedAt: now,
          updatedAt: now,
          mode: 'test',
          error: null,
        });
      },

      applyCloudEntitlement(uid, doc, now = Date.now()) {
        // Server truth from `users/{uid}/entitlements/main` always wins
        set({
          uid,
          plan: doc.plan,
          status: doc.status,
          provider: doc.provider,
          activeProductId: doc.productId,
          expiresAt: doc.expiresAt,
          willRenew: doc.willRenew,
          lastVerifiedAt: now,
          updatedAt: doc.updatedAt,
          mode: 'live',
          error: null,
          purchaseStatus: doc.plan === 'pro' ? 'idle' : get().purchaseStatus,
          statusMessage: doc.plan === 'pro' ? null : get().statusMessage,
        });
      },

      clearForUserSwitch(nextUid) {
        const current = get();
        // If switching between different accounts or signing out, never leak previous user's Pro
        if (current.uid !== nextUid) {
          set({
            uid: nextUid,
            plan: 'free',
            status: 'free',
            provider: 'none',
            activeProductId: null,
            expiresAt: null,
            willRenew: false,
            lastVerifiedAt: null,
            updatedAt: null,
            mode: isRealBillingEnabled() ? 'live' : 'test',
            error: null,
            purchaseStatus: 'idle',
            statusMessage: null,
          });
        }
      },

      clearPurchaseFeedback() {
        set({ error: null, purchaseStatus: 'idle', statusMessage: null });
      },

      async purchaseProduct(product) {
        const platformMode = getBillingPlatformMode();
        const uid = useAuthStore.getState().user?.uid ?? null;

        set({ busy: true, error: null, statusMessage: null });
        try {
          if (isNativeStoreMode(platformMode)) {
            const res = await purchaseLiveProduct(product, uid, platformMode);
            if (res.outcome === 'submitted' || res.outcome === 'pending') {
              // NEVER activate Pro locally: wait for server webhook -> Firestore onSnapshot
              set({
                busy: false,
                purchaseStatus: 'pending_verification',
                statusMessage: res.message,
                error: null,
              });
              return false;
            }
            if (res.outcome === 'cancelled') {
              set({
                busy: false,
                purchaseStatus: 'cancelled',
                statusMessage: res.message,
                error: null,
              });
              return false;
            }
            set({
              busy: false,
              purchaseStatus: 'error',
              error: res.message,
            });
            return false;
          }

          if (platformMode === 'windows_live') {
            const res = await startWindowsMercadoPagoCheckout(product.id);
            if (res.outcome === 'checkout_opened') {
              // NEVER activate Pro locally from browser checkout; wait for Mercado Pago webhook
              set({
                busy: false,
                purchaseStatus: 'pending_verification',
                statusMessage: res.message,
                error: null,
              });
              return false;
            }
            set({
              busy: false,
              purchaseStatus: 'error',
              error: res.message,
            });
            return false;
          }

          // Test mode simulation (only when real billing is disabled — zero real charges)
          if (isRealBillingEnabled()) {
            set({
              busy: false,
              purchaseStatus: 'error',
              error: 'Las compras reales requieren la app nativa de Android, iOS o Windows.',
            });
            return false;
          }

          get().simulatePurchase(product.id);
          set({ busy: false, purchaseStatus: 'idle', statusMessage: null });
          return true;
        } catch (err) {
          set({
            busy: false,
            purchaseStatus: 'error',
            error:
              err instanceof Error
                ? err.message
                : 'No se pudo completar la compra ahora. Intenta de nuevo.',
          });
          return false;
        }
      },

      async restorePurchases() {
        const platformMode = getBillingPlatformMode();
        const uid = useAuthStore.getState().user?.uid ?? null;
        set({ busy: true, error: null, statusMessage: null });
        try {
          if (isNativeStoreMode(platformMode)) {
            const res = await restoreLivePurchases(uid, platformMode);
            if (res.outcome === 'submitted') {
              set({
                busy: false,
                purchaseStatus: 'pending_verification',
                statusMessage: res.message,
                error: null,
              });
              return true;
            }
            if (res.outcome === 'cancelled') {
              set({
                busy: false,
                purchaseStatus: 'idle',
                statusMessage: res.message,
                error: null,
              });
              return false;
            }
            set({
              busy: false,
              purchaseStatus: 'error',
              error: res.message,
            });
            return false;
          }

          set({ busy: false });
          return isEntitlementProActive(get());
        } catch {
          set({
            busy: false,
            purchaseStatus: 'error',
            error: 'No se encontraron compras previas para restaurar.',
          });
          return false;
        }
      },

      simulatePurchase(productId, now = Date.now()) {
        if (isRealBillingEnabled()) return;
        const durationMs =
          productId === 'pro_anual'
            ? 365 * 24 * 60 * 60 * 1000
            : 30 * 24 * 60 * 60 * 1000;
        set({
          plan: 'pro',
          status: 'active',
          provider: 'test',
          activeProductId: productId,
          expiresAt: now + durationMs,
          willRenew: true,
          lastVerifiedAt: now,
          updatedAt: now,
          mode: 'test',
          error: null,
        });
      },

      simulateCancel(now = Date.now()) {
        if (isRealBillingEnabled()) return;
        const current = get();
        const fallbackEnd = now + 15 * 24 * 60 * 60 * 1000;
        set({
          plan: 'pro',
          status: 'cancelled',
          provider: current.provider === 'none' ? 'test' : current.provider,
          activeProductId: current.activeProductId ?? 'pro_mensual',
          expiresAt: current.expiresAt && current.expiresAt > now ? current.expiresAt : fallbackEnd,
          willRenew: false,
          lastVerifiedAt: now,
          updatedAt: now,
          mode: 'test',
          error: null,
        });
      },

      simulateGracePeriod(now = Date.now()) {
        const current = get();
        set({
          plan: 'pro',
          status: 'grace_period',
          provider: current.provider === 'none' ? 'test' : current.provider,
          activeProductId: current.activeProductId ?? 'pro_mensual',
          expiresAt: now + 3 * 24 * 60 * 60 * 1000,
          willRenew: true,
          lastVerifiedAt: now,
          updatedAt: now,
          mode: 'test',
          error: null,
        });
      },

      simulateExpire(now = Date.now()) {
        set({
          plan: 'free',
          status: 'expired',
          willRenew: false,
          expiresAt: now - 1000,
          lastVerifiedAt: now,
          updatedAt: now,
          mode: 'test',
          error: null,
        });
      },

      resetToFree() {
        set({
          plan: 'free',
          status: 'free',
          provider: 'none',
          activeProductId: null,
          expiresAt: null,
          willRenew: false,
          lastVerifiedAt: null,
          updatedAt: null,
          error: null,
        });
      },
    }),
    {
      name: `${BRAND.storagePrefix}entitlements`,
      storage: createJSONStorage(() => indexedDBStorage),
      partialize: (state) => ({
        uid: state.uid,
        plan: state.plan,
        status: state.status,
        provider: state.provider,
        activeProductId: state.activeProductId,
        expiresAt: state.expiresAt,
        willRenew: state.willRenew,
        lastVerifiedAt: state.lastVerifiedAt,
        updatedAt: state.updatedAt,
        // Intentionally do NOT persist `mode` in IndexedDB so local tampering cannot force test mode
      }),
    }
  )
);

/**
 * Single clean helper used across the app to gate Pro features.
 * Core learning remains 100% free and accessible.
 */
export function hasPro(feature: ProFeatureId, now = Date.now()): boolean {
  const cfg = PRO_FEATURES[feature];
  if (!cfg || !cfg.enabled) return false;
  return isEntitlementProActive(useEntitlementStore.getState(), now);
}
