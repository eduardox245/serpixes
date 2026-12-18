import { Capacitor } from '@capacitor/core';
import {
  getRevenueCatAndroidApiKey,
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

let rcConfigured = false;

export function getBillingPlatformMode(): 'android_live' | 'android_test' | 'desktop_readonly' | 'ios_disabled' | 'web_test' {
  if (typeof window !== 'undefined' && window.desktopBridge?.isDesktop) {
    return 'desktop_readonly';
  }
  if (Capacitor.isNativePlatform()) {
    if (Capacitor.getPlatform() === 'ios') {
      return 'ios_disabled';
    }
    return isRealBillingEnabled() ? 'android_live' : 'android_test';
  }
  return 'web_test';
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

function parseCustomerInfo(customerInfo: {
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
}): BillingSyncResult {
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

export async function configureRevenueCatIfLive(firebaseUid?: string | null): Promise<void> {
  if (getBillingPlatformMode() !== 'android_live') return;
  const { Purchases } = await import('@revenuecat/purchases-capacitor');
  if (!rcConfigured) {
    await Purchases.configure({
      apiKey: getRevenueCatAndroidApiKey(),
      appUserID: firebaseUid ?? undefined,
    });
    rcConfigured = true;
  } else if (firebaseUid) {
    await Purchases.logIn({ appUserID: firebaseUid });
  }
}

export async function fetchStoreOfferings(): Promise<StoreOfferingProduct[]> {
  if (getBillingPlatformMode() !== 'android_live') {
    return getFallbackOfferings();
  }
  try {
    await configureRevenueCatIfLive();
    const { Purchases } = await import('@revenuecat/purchases-capacitor');
    const offerings = await Purchases.getOfferings();
    const packages = offerings.current?.availablePackages ?? [];
    if (packages.length === 0) return getFallbackOfferings();

    return packages.map((pkg) => {
      const isAnnual =
        pkg.identifier.toLowerCase().includes('annual') ||
        pkg.product.identifier.includes('anual');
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

export async function purchaseLiveProduct(
  product: StoreOfferingProduct,
  firebaseUid?: string | null
): Promise<BillingSyncResult> {
  await configureRevenueCatIfLive(firebaseUid);
  const { Purchases } = await import('@revenuecat/purchases-capacitor');
  const res = await Purchases.purchasePackage({
    aPackage: product.rcPackage as Parameters<typeof Purchases.purchasePackage>[0]['aPackage'],
  });
  return parseCustomerInfo(res.customerInfo);
}

export async function restoreLivePurchases(
  firebaseUid?: string | null
): Promise<BillingSyncResult> {
  await configureRevenueCatIfLive(firebaseUid);
  const { Purchases } = await import('@revenuecat/purchases-capacitor');
  const res = await Purchases.restorePurchases();
  return parseCustomerInfo(res.customerInfo);
}
