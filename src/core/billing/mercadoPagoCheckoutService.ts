import { getFirebaseFunctionsBaseUrl } from '@/config/proConfig';
import {
  getFirebaseAppCheckToken,
  getFirebaseAuthInstance,
} from '@/core/auth/firebaseConfig';
import type { ProProductId } from './types';

export interface WindowsCheckoutResult {
  outcome: 'checkout_opened' | 'error';
  message: string;
  orderId?: string;
  preapprovalId?: string;
  checkoutUrl?: string;
  errorCode?: string;
}

export interface WindowsCheckoutDeps {
  getIdToken: () => Promise<string | null>;
  getAppCheckToken: () => Promise<string | null>;
  getFunctionsBaseUrl: () => string;
  fetchFn: typeof fetch;
  openExternalUrl: (url: string) => void;
}

const TRUSTED_MP_HOST_SUFFIXES = [
  '.mercadopago.com',
  '.mercadopago.com.pe',
  '.mercadopago.com.ar',
  '.mercadopago.com.mx',
  '.mercadopago.com.co',
  '.mercadopago.cl',
  '.mercadopago.com.br',
  '.mercadopago.com.uy',
];

export function isTrustedMercadoPagoUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host === 'mercadopago.com' ||
      host === 'mercadopago.com.pe' ||
      TRUSTED_MP_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix))
    );
  } catch {
    return false;
  }
}

function createDefaultDeps(): WindowsCheckoutDeps {
  return {
    getIdToken: async () => {
      const auth = getFirebaseAuthInstance();
      const user = auth?.currentUser;
      if (!user) return null;
      return user.getIdToken();
    },
    getAppCheckToken: () => getFirebaseAppCheckToken(),
    getFunctionsBaseUrl: () => getFirebaseFunctionsBaseUrl(),
    fetchFn: (...args) => fetch(...args),
    openExternalUrl: (url) => {
      if (typeof window !== 'undefined') {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    },
  };
}

/**
 * Starts a recurring Serpixes Pro subscription checkout on Windows via the
 * authenticated Cloud Function `createMercadoPagoCheckout` (`/preapproval`).
 *
 * Security:
 * - Requires Firebase ID token + Firebase App Check token.
 * - Never sends prices from the client.
 * - Never activates Pro locally after opening the browser; Firestore webhook is the sole authority.
 */
export async function startWindowsMercadoPagoCheckout(
  productId: ProProductId,
  depsOverride?: Partial<WindowsCheckoutDeps>
): Promise<WindowsCheckoutResult> {
  const deps: WindowsCheckoutDeps = {
    ...createDefaultDeps(),
    ...depsOverride,
  };

  const baseUrl = deps.getFunctionsBaseUrl().trim();
  if (!baseUrl) {
    return {
      outcome: 'error',
      errorCode: 'functions_unconfigured',
      message:
        'El servidor de pagos todavía no está configurado. Intenta más tarde.',
    };
  }

  const idToken = await deps.getIdToken();
  if (!idToken) {
    return {
      outcome: 'error',
      errorCode: 'unauthenticated',
      message:
        'Inicia sesión con tu cuenta de Google antes de suscribirte en Windows.',
    };
  }

  const appCheckToken = await deps.getAppCheckToken();
  if (!appCheckToken) {
    return {
      outcome: 'error',
      errorCode: 'app_check_invalid',
      message:
        'No se pudo validar la seguridad de la aplicación (App Check). Actualiza la app e inténtalo de nuevo.',
    };
  }

  let response: Response;
  try {
    response = await deps.fetchFn(`${baseUrl}/createMercadoPagoCheckout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
        'X-Firebase-AppCheck': appCheckToken,
      },
      body: JSON.stringify({ productId }),
    });
  } catch {
    return {
      outcome: 'error',
      errorCode: 'network_error',
      message:
        'No se pudo conectar con el servidor de Serpixes. Revisa tu conexión a internet.',
    };
  }

  const payload = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    orderId?: string;
    preapprovalId?: string;
    checkoutUrl?: string;
    error?: string;
    code?: string;
  };

  if (!response.ok) {
    if (payload.code === 'app_check_invalid') {
      return {
        outcome: 'error',
        errorCode: 'app_check_invalid',
        message: 'La verificación de seguridad (App Check) fue rechazada.',
      };
    }
    return {
      outcome: 'error',
      errorCode: payload.code ?? `http_${response.status}`,
      message:
        payload.code === 'mercadopago_error'
          ? 'Mercado Pago no pudo crear la suscripción en este momento. Intenta en unos minutos.'
          : 'No se pudo iniciar el checkout de suscripción. Intenta nuevamente.',
    };
  }

  if (!payload.checkoutUrl || !isTrustedMercadoPagoUrl(payload.checkoutUrl)) {
    return {
      outcome: 'error',
      errorCode: 'untrusted_checkout_url',
      message: 'El enlace de pago recibido no es válido. Operación cancelada por seguridad.',
    };
  }

  deps.openExternalUrl(payload.checkoutUrl);

  return {
    outcome: 'checkout_opened',
    orderId: payload.orderId,
    preapprovalId: payload.preapprovalId,
    checkoutUrl: payload.checkoutUrl,
    message:
      'Abrimos Mercado Pago en tu navegador. Al confirmar tu suscripción, Serpixes Pro se activará automáticamente aquí.',
  };
}
