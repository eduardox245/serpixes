import { NativeModules, Platform } from 'react-native';
import {
  MONETIZATION_ENABLED,
  type SubscriptionSku,
} from '../entitlements/entitlements';

interface AmazonIapNativeModule {
  purchaseSubscription(sku: string): Promise<{
    ok: boolean;
    sku?: string;
    receiptId?: string;
    message: string;
  }>;
  restoreSubscriptions(): Promise<{
    ok: boolean;
    activeSkus: string[];
    message: string;
  }>;
}

const nativeAmazonIap: AmazonIapNativeModule | undefined = NativeModules.SerpixesAmazonIap;

export interface AmazonIapResult {
  ok: boolean;
  activeSku?: SubscriptionSku;
  message: string;
}

export async function subscribeWithAmazonIap(sku: SubscriptionSku): Promise<AmazonIapResult> {
  if (!MONETIZATION_ENABLED) {
    return {
      ok: true,
      activeSku: sku,
      message: 'Edición Personal Gratuita: funciones Pro activadas sin costo.',
    };
  }

  if (Platform.OS !== 'android' || !nativeAmazonIap) {
    return {
      ok: false,
      message: 'Las suscripciones de Amazon Appstore solo están disponibles en Android.',
    };
  }

  try {
    const res = await nativeAmazonIap.purchaseSubscription(sku);
    return {
      ok: res.ok,
      activeSku: res.ok ? sku : undefined,
      message: res.message,
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error
          ? err.message
          : 'No se pudo completar la suscripción en Amazon Appstore.',
    };
  }
}

export async function restoreAmazonSubscriptions(): Promise<AmazonIapResult> {
  if (Platform.OS !== 'android' || !nativeAmazonIap) {
    return {
      ok: false,
      message: 'Solo disponible en Android con Amazon Appstore.',
    };
  }

  try {
    const res = await nativeAmazonIap.restoreSubscriptions();
    const active = res.activeSkus.find(
      (id): id is SubscriptionSku =>
        id === 'serpixes_pro_annual_v1' || id === 'serpixes_pro_monthly_v1'
    );
    return {
      ok: res.ok && Boolean(active),
      activeSku: active,
      message: res.message,
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error
          ? err.message
          : 'No se pudieron consultar tus suscripciones en Amazon Appstore.',
    };
  }
}
