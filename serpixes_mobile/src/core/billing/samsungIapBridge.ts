import { NativeModules, Platform } from 'react-native';
import {
  IAP_SANDBOX_MODE,
  MONETIZATION_ENABLED,
  type SubscriptionSku,
} from '../entitlements/entitlements';

interface SamsungIapNativeModule {
  getEnvironmentInfo(): Promise<{
    galaxyStoreInstalled: boolean;
    sdkLinked: boolean;
    packageName: string;
  }>;
  purchaseSubscription(
    itemId: string,
    sandboxMode: boolean
  ): Promise<{
    ok: boolean;
    itemId?: string;
    purchaseId?: string;
    message: string;
    simulated?: boolean;
  }>;
  restoreSubscriptions(sandboxMode: boolean): Promise<{
    ok: boolean;
    activeItemIds: string[];
    message: string;
  }>;
}

const nativeIap: SamsungIapNativeModule | undefined = NativeModules.SerpixesSamsungIap;

export interface IapResult {
  ok: boolean;
  activeSku?: SubscriptionSku;
  message: string;
  simulated?: boolean;
}

export async function getSamsungIapStatus(): Promise<{
  galaxyStoreInstalled: boolean;
  sdkLinked: boolean;
  readyForBilling: boolean;
}> {
  if (Platform.OS !== 'android' || !nativeIap) {
    return { galaxyStoreInstalled: false, sdkLinked: false, readyForBilling: false };
  }
  try {
    const info = await nativeIap.getEnvironmentInfo();
    return {
      galaxyStoreInstalled: info.galaxyStoreInstalled,
      sdkLinked: info.sdkLinked,
      readyForBilling: info.galaxyStoreInstalled && info.sdkLinked,
    };
  } catch {
    return { galaxyStoreInstalled: false, sdkLinked: false, readyForBilling: false };
  }
}

export async function subscribeWithSamsungIap(sku: SubscriptionSku): Promise<IapResult> {
  if (!MONETIZATION_ENABLED) {
    return {
      ok: true,
      activeSku: sku,
      message: 'Edición Personal Gratuita: funciones Pro activadas sin costo.',
      simulated: true,
    };
  }

  if (Platform.OS !== 'android' || !nativeIap) {
    return {
      ok: false,
      message: 'Las suscripciones de Samsung Galaxy Store solo están disponibles en Android.',
    };
  }

  try {
    const res = await nativeIap.purchaseSubscription(sku, IAP_SANDBOX_MODE);
    return {
      ok: res.ok,
      activeSku: res.ok ? sku : undefined,
      message: res.message,
      simulated: res.simulated,
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error
          ? err.message
          : 'No se pudo completar la suscripción en Samsung Galaxy Store.',
    };
  }
}

export async function restoreSamsungSubscriptions(): Promise<IapResult> {
  if (Platform.OS !== 'android' || !nativeIap) {
    return {
      ok: false,
      message: 'Solo disponible en dispositivos Android con Samsung Galaxy Store.',
    };
  }

  try {
    const res = await nativeIap.restoreSubscriptions(IAP_SANDBOX_MODE);
    const active = res.activeItemIds.find(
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
          : 'No se pudieron consultar tus suscripciones en Galaxy Store.',
    };
  }
}
