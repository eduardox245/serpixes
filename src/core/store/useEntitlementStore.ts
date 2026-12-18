import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { BRAND } from '@/config/brand';
import {
  isRealBillingEnabled,
  OFFLINE_GRACE_PERIOD_MS,
  PRO_FEATURES,
  type ProFeatureId,
} from '@/config/proConfig';
import {
  getBillingPlatformMode,
  purchaseLiveProduct,
  restoreLivePurchases,
  type BillingSyncResult,
  type StoreOfferingProduct,
  type SubscriptionStatus,
} from '@/core/entitlements/revenueCatService';
import { indexedDBStorage } from '@/core/storage/indexedDbStorage';
import { useAuthStore } from './useAuthStore';

export interface EntitlementSnapshot {
  plan: 'free' | 'pro';
  status: SubscriptionStatus;
  activeProductId: 'pro_mensual' | 'pro_anual' | null;
  expiresAt: number | null;
  willRenew: boolean;
  lastVerifiedAt: number | null;
  mode: 'test' | 'live';
}

interface EntitlementStoreState extends EntitlementSnapshot {
  busy: boolean;
  error: string | null;

  applyServerEntitlement: (result: BillingSyncResult, now?: number) => void;
  purchaseProduct: (product: StoreOfferingProduct) => Promise<boolean>;
  restorePurchases: () => Promise<boolean>;

  // Test-mode simulation helpers (available only when real billing is disabled / dev)
  simulatePurchase: (productId: 'pro_mensual' | 'pro_anual', now?: number) => void;
  simulateCancel: (now?: number) => void;
  simulateGracePeriod: (now?: number) => void;
  simulateExpire: (now?: number) => void;
  resetToFree: () => void;
}

/**
 * Pure helper evaluating whether Pro is currently active considering:
 * - plan === 'pro'
 * - active, grace_period, or cancelled (still before expiresAt)
 * - offline cache grace period (72h since lastVerifiedAt when offline)
 */
export function isEntitlementProActive(
  snap: EntitlementSnapshot,
  now = Date.now(),
  isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true
): boolean {
  if (snap.plan !== 'pro') return false;
  if (snap.status === 'expired' || snap.status === 'free') return false;
  if (snap.expiresAt !== null && now >= snap.expiresAt) return false;

  // Test mode stays active locally without server round-trip
  if (snap.mode === 'test') return true;

  if (!isOnline) {
    if (snap.lastVerifiedAt === null) return false;
    return now - snap.lastVerifiedAt <= OFFLINE_GRACE_PERIOD_MS;
  }

  return true;
}

export const useEntitlementStore = create<EntitlementStoreState>()(
  persist(
    (set, get) => ({
      plan: 'free',
      status: 'free',
      activeProductId: null,
      expiresAt: null,
      willRenew: false,
      lastVerifiedAt: null,
      mode: isRealBillingEnabled() ? 'live' : 'test',
      busy: false,
      error: null,

      applyServerEntitlement(result, now = Date.now()) {
        set({
          plan: result.plan,
          status: result.status,
          activeProductId: result.activeProductId,
          expiresAt: result.expiresAt,
          willRenew: result.willRenew,
          lastVerifiedAt: now,
          mode: isRealBillingEnabled() ? 'live' : 'test',
          error: null,
        });
      },

      async purchaseProduct(product) {
        const platformMode = getBillingPlatformMode();
        if (platformMode === 'desktop_readonly') {
          set({ error: 'Gestiona tu plan Pro desde la app de Android.' });
          return false;
        }
        if (platformMode === 'ios_disabled') {
          set({
            error:
              'Las suscripciones en iOS estarán disponibles cuando Serpixes se publique en la App Store.',
          });
          return false;
        }

        set({ busy: true, error: null });
        try {
          if (platformMode === 'android_live') {
            const uid = useAuthStore.getState().user?.uid ?? null;
            const res = await purchaseLiveProduct(product, uid);
            get().applyServerEntitlement(res);
            set({ busy: false });
            return res.plan === 'pro';
          }

          // Test mode simulation
          get().simulatePurchase(product.id);
          set({ busy: false });
          return true;
        } catch (err) {
          set({
            busy: false,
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
        set({ busy: true, error: null });
        try {
          if (platformMode === 'android_live') {
            const uid = useAuthStore.getState().user?.uid ?? null;
            const res = await restoreLivePurchases(uid);
            get().applyServerEntitlement(res);
            set({ busy: false });
            return res.plan === 'pro';
          }
          set({ busy: false });
          return isEntitlementProActive(get());
        } catch {
          set({
            busy: false,
            error: 'No se encontraron compras previas para restaurar.',
          });
          return false;
        }
      },

      simulatePurchase(productId, now = Date.now()) {
        const durationMs =
          productId === 'pro_anual'
            ? 365 * 24 * 60 * 60 * 1000
            : 30 * 24 * 60 * 60 * 1000;
        set({
          plan: 'pro',
          status: 'active',
          activeProductId: productId,
          expiresAt: now + durationMs,
          willRenew: true,
          lastVerifiedAt: now,
          mode: 'test',
          error: null,
        });
      },

      simulateCancel(now = Date.now()) {
        const current = get();
        const fallbackEnd = now + 15 * 24 * 60 * 60 * 1000;
        set({
          plan: 'pro',
          status: 'cancelled',
          activeProductId: current.activeProductId ?? 'pro_mensual',
          expiresAt: current.expiresAt && current.expiresAt > now ? current.expiresAt : fallbackEnd,
          willRenew: false,
          lastVerifiedAt: now,
          mode: 'test',
          error: null,
        });
      },

      simulateGracePeriod(now = Date.now()) {
        const current = get();
        set({
          plan: 'pro',
          status: 'grace_period',
          activeProductId: current.activeProductId ?? 'pro_mensual',
          expiresAt: now + 3 * 24 * 60 * 60 * 1000,
          willRenew: true,
          lastVerifiedAt: now,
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
          mode: 'test',
          error: null,
        });
      },

      resetToFree() {
        set({
          plan: 'free',
          status: 'free',
          activeProductId: null,
          expiresAt: null,
          willRenew: false,
          lastVerifiedAt: null,
          error: null,
        });
      },
    }),
    {
      name: `${BRAND.storagePrefix}entitlements`,
      storage: createJSONStorage(() => indexedDBStorage),
      partialize: (state) => ({
        plan: state.plan,
        status: state.status,
        activeProductId: state.activeProductId,
        expiresAt: state.expiresAt,
        willRenew: state.willRenew,
        lastVerifiedAt: state.lastVerifiedAt,
        mode: state.mode,
      }),
    }
  )
);

/**
 * Single clean hook used across the app to gate Pro features.
 * Core learning remains 100% free and accessible.
 */
export function hasPro(feature: ProFeatureId, now = Date.now()): boolean {
  const cfg = PRO_FEATURES[feature];
  if (!cfg || !cfg.enabled) return false;
  return isEntitlementProActive(useEntitlementStore.getState(), now);
}
