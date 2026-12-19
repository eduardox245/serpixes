import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OFFLINE_GRACE_PERIOD_MS } from '@/config/proConfig';
import {
  isTrustedMercadoPagoUrl,
  startWindowsMercadoPagoCheckout,
  subscriptionManager,
  type FirestoreEntitlementDoc,
} from '@/core/billing';
import {
  configureRevenueCatForUser,
  fetchStoreOfferings,
  purchaseLiveProduct,
  restoreLivePurchases,
  setRevenueCatSdkBridgeForTesting,
  type RevenueCatSdkBridge,
  type StoreOfferingProduct,
} from '@/core/entitlements/revenueCatService';
import {
  isEntitlementProActive,
  useEntitlementStore,
} from '@/core/store/useEntitlementStore';

const NOW = 1_760_000_000_000;
const DAY_MS = 24 * 60 * 60 * 1000;

function createMockRevenueCatBridge(
  overrides?: Partial<RevenueCatSdkBridge>
): RevenueCatSdkBridge {
  return {
    configure: vi.fn(async () => undefined),
    logIn: vi.fn(async () => ({})),
    logOut: vi.fn(async () => undefined),
    getOfferings: vi.fn(async () => ({
      current: {
        availablePackages: [
          {
            identifier: '$rc_annual',
            product: {
              identifier: 'pro_anual',
              priceString: 'S/ 119.00',
              price: 119.0,
            },
          },
          {
            identifier: '$rc_monthly',
            product: {
              identifier: 'pro_mensual',
              priceString: 'S/ 14.90',
              price: 14.9,
            },
          },
        ],
      },
    })),
    purchasePackage: vi.fn(async () => ({
      customerInfo: {
        entitlements: {
          active: {
            pro: {
              productIdentifier: 'pro_anual',
              expirationDateMillis: NOW + 365 * DAY_MS,
              willRenew: true,
            },
          },
        },
      },
    })),
    restorePurchases: vi.fn(async () => ({
      customerInfo: {
        entitlements: {
          active: {
            pro: {
              productIdentifier: 'pro_mensual',
              expirationDateMillis: NOW + 30 * DAY_MS,
              willRenew: true,
            },
          },
        },
      },
    })),
    ...overrides,
  };
}

describe('Etapa 3 — Integración de Compras Multiplataforma (Android, iOS, Windows)', () => {
  beforeEach(() => {
    subscriptionManager.stop();
    useEntitlementStore.getState().resetToFree();
    useEntitlementStore.setState({ uid: null, mode: 'live', purchaseStatus: 'idle', statusMessage: null });
    setRevenueCatSdkBridgeForTesting(null);
  });

  afterEach(() => {
    setRevenueCatSdkBridgeForTesting(null);
  });

  it('1. RevenueCat vincula estrictamente al Firebase UID y rechaza IDs anónimos ($RCAnonymousID)', async () => {
    const bridge = createMockRevenueCatBridge();
    setRevenueCatSdkBridgeForTesting(bridge);

    const anonConfigured = await configureRevenueCatForUser('$RCAnonymousID:abc12345', 'android_live');
    expect(anonConfigured).toBe(false);
    expect(bridge.configure).not.toHaveBeenCalled();

    const validConfigured = await configureRevenueCatForUser('firebase-uid-eduardo', 'ios_live');
    expect(validConfigured).toBe(true);
    expect(bridge.configure).toHaveBeenCalledWith(
      expect.objectContaining({ appUserID: 'firebase-uid-eduardo' })
    );

    // Account switch calls logIn with new UID
    await configureRevenueCatForUser('firebase-uid-maria', 'ios_live');
    expect(bridge.logIn).toHaveBeenCalledWith({ appUserID: 'firebase-uid-maria' });
  });

  it('2. Compra exitosa en Android/iOS envía la transacción pero NO concede Pro localmente hasta que Firestore responda', async () => {
    const bridge = createMockRevenueCatBridge();
    setRevenueCatSdkBridgeForTesting(bridge);

    const offerings = await fetchStoreOfferings('firebase-uid-eduardo', 'android_live');
    expect(offerings).toHaveLength(2);
    const annual = offerings.find((p) => p.id === 'pro_anual') as StoreOfferingProduct;

    const result = await purchaseLiveProduct(annual, 'firebase-uid-eduardo', 'android_live');
    expect(result.outcome).toBe('submitted');

    // Client store MUST still be free until server webhook writes users/{uid}/entitlements/main
    expect(subscriptionManager.isProActive(NOW, true)).toBe(false);

    // Now simulate Firestore server webhook updating users/{uid}/entitlements/main
    useEntitlementStore.getState().applyCloudEntitlement(
      'firebase-uid-eduardo',
      {
        plan: 'pro',
        status: 'active',
        provider: 'google_play',
        productId: 'pro_anual',
        expiresAt: NOW + 365 * DAY_MS,
        willRenew: true,
        updatedAt: NOW,
      },
      NOW
    );
    expect(subscriptionManager.isProActive(NOW, true)).toBe(true);
  });

  it('3. Compra cancelada por el usuario devuelve outcome cancelled y no activa Pro', async () => {
    const bridge = createMockRevenueCatBridge({
      purchasePackage: vi.fn(async () => {
        throw { userCancelled: true, code: 'PURCHASE_CANCELLED_ERROR', message: 'User cancelled' };
      }),
    });
    setRevenueCatSdkBridgeForTesting(bridge);

    const offerings = await fetchStoreOfferings('firebase-uid-eduardo', 'ios_live');
    const result = await purchaseLiveProduct(offerings[0], 'firebase-uid-eduardo', 'ios_live');
    expect(result.outcome).toBe('cancelled');
    expect(subscriptionManager.isProActive(NOW, true)).toBe(false);
  });

  it('4. Compra pendiente en tienda devuelve outcome pending y no activa Pro', async () => {
    const bridge = createMockRevenueCatBridge({
      purchasePackage: vi.fn(async () => {
        throw { code: 'PAYMENT_PENDING_ERROR', message: 'Payment is pending approval' };
      }),
    });
    setRevenueCatSdkBridgeForTesting(bridge);

    const offerings = await fetchStoreOfferings('firebase-uid-eduardo', 'android_live');
    const result = await purchaseLiveProduct(offerings[0], 'firebase-uid-eduardo', 'android_live');
    expect(result.outcome).toBe('pending');
    expect(subscriptionManager.isProActive(NOW, true)).toBe(false);
  });

  it('5. Restauración de compras en Android/iOS requiere UID autenticado y delega activación al servidor', async () => {
    const bridge = createMockRevenueCatBridge();
    setRevenueCatSdkBridgeForTesting(bridge);

    const unauth = await restoreLivePurchases(null, 'ios_live');
    expect(unauth.outcome).toBe('error');

    const ok = await restoreLivePurchases('firebase-uid-eduardo', 'ios_live');
    expect(ok.outcome).toBe('submitted');
    expect(subscriptionManager.isProActive(NOW, true)).toBe(false);
  });

  it('6. Checkout de Windows (Mercado Pago /preapproval) envía Firebase Auth + App Check, abre URL oficial y NO activa Pro', async () => {
    const openedUrls: string[] = [];
    const fetchMock = vi.fn(async () =>
      new Response(
        JSON.stringify({
          ok: true,
          orderId: 'ord_win_123',
          preapprovalId: 'pre_win_999',
          checkoutUrl: 'https://www.mercadopago.com.pe/subscriptions/checkout?preapproval_id=pre_win_999',
          status: 'pending',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const res = await startWindowsMercadoPagoCheckout('pro_anual', {
      getIdToken: async () => 'firebase-id-token-abc',
      getAppCheckToken: async () => 'app-check-token-xyz',
      getFunctionsBaseUrl: () => 'https://us-central1-serpixes.cloudfunctions.net',
      fetchFn: fetchMock as unknown as typeof fetch,
      openExternalUrl: (u) => openedUrls.push(u),
    });

    expect(res.outcome).toBe('checkout_opened');
    expect(res.orderId).toBe('ord_win_123');
    expect(openedUrls).toHaveLength(1);
    expect(isTrustedMercadoPagoUrl(openedUrls[0])).toBe(true);
    // Pro MUST remain inactive until Mercado Pago webhook updates Firestore
    expect(subscriptionManager.isProActive(NOW, true)).toBe(false);
  });

  it('7. Checkout de Windows rechaza App Check inválido, error de Mercado Pago y URLs maliciosas', async () => {
    // Missing App Check token
    const noAppCheck = await startWindowsMercadoPagoCheckout('pro_mensual', {
      getIdToken: async () => 'firebase-id-token-abc',
      getAppCheckToken: async () => null,
      getFunctionsBaseUrl: () => 'https://us-central1-serpixes.cloudfunctions.net',
      fetchFn: vi.fn() as unknown as typeof fetch,
      openExternalUrl: vi.fn(),
    });
    expect(noAppCheck.outcome).toBe('error');
    expect(noAppCheck.errorCode).toBe('app_check_invalid');

    // Mercado Pago 502 error from backend
    const mpError = await startWindowsMercadoPagoCheckout('pro_mensual', {
      getIdToken: async () => 'firebase-id-token-abc',
      getAppCheckToken: async () => 'app-check-token-xyz',
      getFunctionsBaseUrl: () => 'https://us-central1-serpixes.cloudfunctions.net',
      fetchFn: vi.fn(async () =>
        new Response(JSON.stringify({ code: 'mercadopago_error', error: 'MP 500' }), { status: 502 })
      ) as unknown as typeof fetch,
      openExternalUrl: vi.fn(),
    });
    expect(mpError.outcome).toBe('error');
    expect(mpError.errorCode).toBe('mercadopago_error');

    // Untrusted redirect URL blocked
    const openSpy = vi.fn();
    const evilUrl = await startWindowsMercadoPagoCheckout('pro_mensual', {
      getIdToken: async () => 'firebase-id-token-abc',
      getAppCheckToken: async () => 'app-check-token-xyz',
      getFunctionsBaseUrl: () => 'https://us-central1-serpixes.cloudfunctions.net',
      fetchFn: vi.fn(async () =>
        new Response(
          JSON.stringify({ ok: true, checkoutUrl: 'https://evil-phishing.example/pay' }),
          { status: 200 }
        )
      ) as unknown as typeof fetch,
      openExternalUrl: openSpy,
    });
    expect(evilUrl.outcome).toBe('error');
    expect(evilUrl.errorCode).toBe('untrusted_checkout_url');
    expect(openSpy).not.toHaveBeenCalled();
  });

  it('8. Dispositivo nuevo + sincronización multiplataforma (Windows → Android/iOS) + reembolso + pérdida de conexión', () => {
    // Device starts clean (free)
    expect(subscriptionManager.getPlan(NOW, true)).toBe('free');

    // User bought Pro on Windows (Mercado Pago) -> Firestore server writes users/{uid}/entitlements/main
    const cloudDoc: FirestoreEntitlementDoc = {
      plan: 'pro',
      status: 'active',
      provider: 'mercadopago',
      productId: 'pro_anual',
      expiresAt: NOW + 365 * DAY_MS,
      willRenew: true,
      updatedAt: NOW,
    };

    // User signs in on a brand-new Android/iOS device -> receives cloud entitlement
    subscriptionManager.start('uid-cross-platform');
    useEntitlementStore.getState().applyCloudEntitlement('uid-cross-platform', cloudDoc, NOW);
    expect(subscriptionManager.isProActive(NOW, true)).toBe(true);
    expect(subscriptionManager.getSnapshot(NOW, true).provider).toBe('mercadopago');

    // Offline within 72h grace -> stays active; beyond 72h -> blocked
    expect(subscriptionManager.isProActive(NOW + OFFLINE_GRACE_PERIOD_MS - 1000, false)).toBe(true);
    expect(subscriptionManager.isProActive(NOW + OFFLINE_GRACE_PERIOD_MS + 1000, false)).toBe(false);

    // Refund arrives from server -> revoked immediately
    useEntitlementStore.getState().applyCloudEntitlement(
      'uid-cross-platform',
      { ...cloudDoc, plan: 'free', status: 'refunded', willRenew: false, updatedAt: NOW + 5000 },
      NOW + 5000
    );
    expect(subscriptionManager.isProActive(NOW + 5000, true)).toBe(false);
    expect(subscriptionManager.getPlan(NOW + 5000, true)).toBe('free');
  });

  it('9. Intento de activar Pro desde el cliente en modo producción es bloqueado', () => {
    const fakeClientSnap = {
      plan: 'pro' as const,
      status: 'active' as const,
      provider: 'test' as const,
      activeProductId: 'pro_anual' as const,
      expiresAt: NOW + 365 * DAY_MS,
      willRenew: true,
      lastVerifiedAt: null,
      mode: 'test' as const,
    };
    expect(isEntitlementProActive(fakeClientSnap, NOW, true, true)).toBe(false);
    expect(isEntitlementProActive(fakeClientSnap, NOW, false, true)).toBe(false);
  });
});
