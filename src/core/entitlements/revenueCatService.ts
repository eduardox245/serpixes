import { Capacitor } from '@capacitor/core';
import {
  getRevenueCatAndroidApiKey,
  getRevenueCatIosApiKey,
  isRealBillingEnabled,
  PRO_ENTITLEMENT_ID,
  PRO_PRODUCTS,
} from '@/config/proConfig';

export type SubscriptionStatus =
  | 'free'
  | 'active'
  | 'grace_period'
  | 'cancelled'
  | 'expired';

export type BillingPlatformMode =
  | 'android_live'
  | 'ios_live'
  | 'windows_live'
  | 'android_test'
  | 'ios_test'
  | 'windows_test'
  | 'web_test';

export interface StoreOfferingProduct {
  id: 'pro_mensual' | 'pro_anual';
  title: string;
  priceString: string;
  priceAmount: number;
  periodLabel: string;
  freeTrialDays: number;
  rcPackage?: unknown;
}

export interface BillingSyncResult {
  plan: 'free' | 'pro';
  status: SubscriptionStatus;
  activeProductId: 'pro_mensual' | 'pro_anual' | null;
  expiresAt: number | null;
  willRenew: boolean;
}

export type PurchaseFlowOutcome =
  | 'submitted'
  | 'pending'
  | 'cancelled'
  | 'error';

export interface PurchaseFlowResult {
  outcome: PurchaseFlowOutcome;
  message: string;
  /** Informational store snapshot ONLY — server Firestore webhook remains the sole authority. */
  storeHint?: BillingSyncResult;
}

export interface RevenueCatCustomerInfoShape {
  entitlements?: {
    active?: Record<
      string,
      {
        productIdentifier?: string;
        expirationDateMillis?: number | null;
        willRenew?: boolean;
        billingIssueDetectedAtMillis?: number | null;
      }
    >;
  };
}

export interface RevenueCatSdkBridge {
  configure(opts: { apiKey: string; appUserID: string }): Promise<void>;
  logIn(opts: { appUserID: string }): Promise<{ customerInfo?: RevenueCatCustomerInfoShape }>;
  logOut(): Promise<void>;
  getOfferings(): Promise<{
    current?: {
      availablePackages?: Array<{
        identifier: string;
        product: {
          identifier: string;
          priceString: string;
          price: number;
        };
      }>;
    } | null;
  }>;
  purchasePackage(opts: { aPackage: unknown }): Promise<{
    customerInfo: RevenueCatCustomerInfoShape;
  }>;
  restorePurchases(): Promise<{
    customerInfo: RevenueCatCustomerInfoShape;
  }>;
}

let rcConfigured = false;
let rcConfiguredUid: string | null = null;
let customSdkBridge: RevenueCatSdkBridge | null = null;

/** Test-only / DI hook to inject a mock RevenueCat bridge without native Capacitor. */
export function setRevenueCatSdkBridgeForTesting(bridge: RevenueCatSdkBridge | null): void {
  customSdkBridge = bridge;
  rcConfigured = false;
  rcConfiguredUid = null;
}

async function getRevenueCatSdk(): Promise<RevenueCatSdkBridge> {
  if (customSdkBridge) return customSdkBridge;
  const { Purchases } = await import('@revenuecat/purchases-capacitor');
  return Purchases as unknown as RevenueCatSdkBridge;
}

export function isValidPurchaseFirebaseUid(uid: string | null | undefined): uid is string {
  if (!uid || typeof uid !== 'string') return false;
  const trimmed = uid.trim();
  if (trimmed.length < 6) return false;
  // Never allow RevenueCat anonymous IDs as a canonical purchase identity
  if (trimmed.startsWith('$RCAnonymousID')) return false;
  return true;
}

export function getBillingPlatformMode(
  realBillingOverride?: boolean
): BillingPlatformMode {
  const live =
    typeof realBillingOverride === 'boolean'
      ? realBillingOverride
      : isRealBillingEnabled();

  if (typeof window !== 'undefined' && window.desktopBridge?.isDesktop) {
    return live ? 'windows_live' : 'windows_test';
  }
  if (Capacitor.isNativePlatform()) {
    const platform = Capacitor.getPlatform();
    if (platform === 'ios') {
      return live && getRevenueCatIosApiKey().length > 0 ? 'ios_live' : 'ios_test';
    }
    return live && getRevenueCatAndroidApiKey().length > 0
      ? 'android_live'
      : 'android_test';
  }
  return 'web_test';
}

export function isNativeStoreMode(mode: BillingPlatformMode): boolean {
  return mode === 'android_live' || mode === 'ios_live';
}

export function getFallbackOfferings(): StoreOfferingProduct[] {
  return [
    {
      id: 'pro_anual',
      title: PRO_PRODUCTS.pro_anual.title,
      priceString: `${PRO_PRODUCTS.pro_anual.fallbackCurrencySymbol} ${PRO_PRODUCTS.pro_anual.fallbackPriceAmount.toFixed(2)}`,
      priceAmount: PRO_PRODUCTS.pro_anual.fallbackPriceAmount,
      periodLabel: PRO_PRODUCTS.pro_anual.periodLabel,
      freeTrialDays: PRO_PRODUCTS.pro_anual.freeTrialDays,
    },
    {
      id: 'pro_mensual',
      title: PRO_PRODUCTS.pro_mensual.title,
      priceString: `${PRO_PRODUCTS.pro_mensual.fallbackCurrencySymbol} ${PRO_PRODUCTS.pro_mensual.fallbackPriceAmount.toFixed(2)}`,
      priceAmount: PRO_PRODUCTS.pro_mensual.fallbackPriceAmount,
      periodLabel: PRO_PRODUCTS.pro_mensual.periodLabel,
      freeTrialDays: PRO_PRODUCTS.pro_mensual.freeTrialDays,
    },
  ];
}

export function parseCustomerInfo(
  customerInfo: RevenueCatCustomerInfoShape | undefined
): BillingSyncResult {
  const active = customerInfo?.entitlements?.active?.[PRO_ENTITLEMENT_ID];
  if (!active) {
    return {
      plan: 'free',
      status: 'free',
      activeProductId: null,
      expiresAt: null,
      willRenew: false,
    };
  }

  const productId =
    active.productIdentifier === 'pro_anual' ? 'pro_anual' : 'pro_mensual';
  const expiresAt = active.expirationDateMillis ?? null;
  const willRenew = Boolean(active.willRenew);
  const status: SubscriptionStatus = active.billingIssueDetectedAtMillis
    ? 'grace_period'
    : willRenew
    ? 'active'
    : 'cancelled';

  return {
    plan: 'pro',
    status,
    activeProductId: productId,
    expiresAt,
    willRenew,
  };
}

function getPlatformPublicApiKey(mode: BillingPlatformMode): string {
  if (mode === 'ios_live') return getRevenueCatIosApiKey();
  if (mode === 'android_live') return getRevenueCatAndroidApiKey();
  return '';
}

/**
 * Initializes or switches RevenueCat strictly bound to an authenticated Firebase UID.
 * Never configures with an anonymous ID for purchases.
 */
export async function configureRevenueCatForUser(
  firebaseUid: string | null | undefined,
  modeOverride?: BillingPlatformMode
): Promise<boolean> {
  const mode = modeOverride ?? getBillingPlatformMode();
  if (!isNativeStoreMode(mode) && !customSdkBridge) return false;

  const apiKey = customSdkBridge
    ? getPlatformPublicApiKey(mode) || 'rc_public_test_key'
    : getPlatformPublicApiKey(mode);
  if (!apiKey) return false;

  const sdk = await getRevenueCatSdk();

  if (!isValidPurchaseFirebaseUid(firebaseUid)) {
    if (rcConfigured && rcConfiguredUid !== null) {
      await sdk.logOut().catch(() => undefined);
      rcConfiguredUid = null;
    }
    return false;
  }

  if (!rcConfigured) {
    await sdk.configure({
      apiKey,
      appUserID: firebaseUid,
    });
    rcConfigured = true;
    rcConfiguredUid = firebaseUid;
    return true;
  }

  if (rcConfiguredUid !== firebaseUid) {
    await sdk.logIn({ appUserID: firebaseUid });
    rcConfiguredUid = firebaseUid;
  }
  return true;
}

/** Backward-compatible alias */
export const configureRevenueCatIfLive = configureRevenueCatForUser;

export async function fetchStoreOfferings(
  firebaseUid?: string | null,
  modeOverride?: BillingPlatformMode
): Promise<StoreOfferingProduct[]> {
  const mode = modeOverride ?? getBillingPlatformMode();
  if (!isNativeStoreMode(mode) && !customSdkBridge) {
    return getFallbackOfferings();
  }
  try {
    if (isValidPurchaseFirebaseUid(firebaseUid)) {
      await configureRevenueCatForUser(firebaseUid, mode);
    } else if (!customSdkBridge) {
      return getFallbackOfferings();
    }
    const sdk = await getRevenueCatSdk();
    const offerings = await sdk.getOfferings();
    const packages = offerings.current?.availablePackages ?? [];
    if (packages.length === 0) return getFallbackOfferings();

    return packages.map((pkg) => {
      const isAnnual =
        pkg.identifier.toLowerCase().includes('annual') ||
        pkg.product.identifier.toLowerCase().includes('anual');
      return {
        id: isAnnual ? 'pro_anual' : 'pro_mensual',
        title: isAnnual ? PRO_PRODUCTS.pro_anual.title : PRO_PRODUCTS.pro_mensual.title,
        priceString: pkg.product.priceString,
        priceAmount: pkg.product.price,
        periodLabel: isAnnual
          ? PRO_PRODUCTS.pro_anual.periodLabel
          : PRO_PRODUCTS.pro_mensual.periodLabel,
        freeTrialDays: isAnnual ? PRO_PRODUCTS.pro_anual.freeTrialDays : 0,
        rcPackage: pkg,
      };
    });
  } catch {
    return getFallbackOfferings();
  }
}

function classifyRevenueCatError(err: unknown): PurchaseFlowResult {
  const rec = (err && typeof err === 'object' ? err : {}) as {
    userCancelled?: boolean;
    code?: string | number;
    message?: string;
  };
  const codeStr = String(rec.code ?? '').toUpperCase();
  const msg = String(rec.message ?? '').toLowerCase();

  if (
    rec.userCancelled === true ||
    codeStr === '1' ||
    codeStr === 'PURCHASE_CANCELLED_ERROR' ||
    msg.includes('cancel')
  ) {
    return {
      outcome: 'cancelled',
      message: 'Compra cancelada. No se realizó ningún cargo.',
    };
  }

  if (
    codeStr === '20' ||
    codeStr === 'PAYMENT_PENDING_ERROR' ||
    msg.includes('pending')
  ) {
    return {
      outcome: 'pending',
      message:
        'Tu pago está pendiente de confirmación en la tienda. En cuanto se apruebe, Serpixes Pro se activará automáticamente.',
    };
  }

  return {
    outcome: 'error',
    message:
      rec.message && rec.message.trim().length > 0
        ? rec.message
        : 'No se pudo completar la compra en la tienda. Intenta nuevamente.',
  };
}

/**
 * Initiates a native store purchase (Google Play / Apple App Store) via RevenueCat.
 * Requires an authenticated Firebase UID. Does NOT grant Pro locally: returns
 * `submitted` so the app awaits server verification via Firestore `entitlements/main`.
 */
export async function purchaseLiveProduct(
  product: StoreOfferingProduct,
  firebaseUid: string | null | undefined,
  modeOverride?: BillingPlatformMode
): Promise<PurchaseFlowResult> {
  if (!isValidPurchaseFirebaseUid(firebaseUid)) {
    return {
      outcome: 'error',
      message:
        'Inicia sesión con tu cuenta de Google antes de suscribirte para vincular tu plan Pro a tu cuenta.',
    };
  }

  if (!product.rcPackage) {
    return {
      outcome: 'error',
      message: 'No se pudo cargar el paquete de la tienda. Reintenta en unos segundos.',
    };
  }

  const configured = await configureRevenueCatForUser(firebaseUid, modeOverride);
  if (!configured) {
    return {
      outcome: 'error',
      message: 'La facturación nativa no está configurada para esta plataforma.',
    };
  }

  try {
    const sdk = await getRevenueCatSdk();
    const res = await sdk.purchasePackage({ aPackage: product.rcPackage });
    const hint = parseCustomerInfo(res.customerInfo);

    if (hint.plan === 'pro') {
      return {
        outcome: 'submitted',
        message:
          'Compra recibida. Verificando tu suscripción con el servidor de Serpixes...',
        storeHint: hint,
      };
    }

    return {
      outcome: 'pending',
      message:
        'Tu compra está en proceso de verificación por la tienda. Tu acceso se actualizará automáticamente al confirmarse.',
      storeHint: hint,
    };
  } catch (err) {
    return classifyRevenueCatError(err);
  }
}

/**
 * Restores prior Google Play / App Store purchases via RevenueCat for the signed-in Firebase UID.
 * Does NOT grant Pro directly on the client; server webhook syncs `users/{uid}/entitlements/main`.
 */
export async function restoreLivePurchases(
  firebaseUid: string | null | undefined,
  modeOverride?: BillingPlatformMode
): Promise<PurchaseFlowResult> {
  if (!isValidPurchaseFirebaseUid(firebaseUid)) {
    return {
      outcome: 'error',
      message: 'Inicia sesión con tu cuenta de Google para restaurar tus compras.',
    };
  }

  const configured = await configureRevenueCatForUser(firebaseUid, modeOverride);
  if (!configured) {
    return {
      outcome: 'error',
      message: 'La restauración nativa no está disponible en esta plataforma.',
    };
  }

  try {
    const sdk = await getRevenueCatSdk();
    const res = await sdk.restorePurchases();
    const hint = parseCustomerInfo(res.customerInfo);

    if (hint.plan === 'pro') {
      return {
        outcome: 'submitted',
        message:
          'Compras restauradas. Sincronizando tu acceso Pro con el servidor...',
        storeHint: hint,
      };
    }

    return {
      outcome: 'cancelled',
      message: 'No se encontraron suscripciones activas para restaurar en esta cuenta.',
      storeHint: hint,
    };
  } catch (err) {
    return classifyRevenueCatError(err);
  }
}
