import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  setPersistence,
  type Auth,
} from 'firebase/auth';

export interface FirebaseEnvConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export function getFirebaseEnvConfig(): FirebaseEnvConfig {
  const env = import.meta.env;
  return {
    apiKey: String(env.VITE_FIREBASE_API_KEY ?? '').trim(),
    authDomain: String(env.VITE_FIREBASE_AUTH_DOMAIN ?? '').trim(),
    projectId: String(env.VITE_FIREBASE_PROJECT_ID ?? '').trim(),
    storageBucket: String(env.VITE_FIREBASE_STORAGE_BUCKET ?? '').trim(),
    messagingSenderId: String(env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '').trim(),
    appId: String(env.VITE_FIREBASE_APP_ID ?? '').trim(),
  };
}

export function getDesktopGoogleClientId(): string {
  return String(import.meta.env.VITE_GOOGLE_DESKTOP_CLIENT_ID ?? '').trim();
}

export function isDesktopGoogleAuthEnabled(): boolean {
  const flag = String(import.meta.env.VITE_ENABLE_ELECTRON_GOOGLE_AUTH ?? 'false')
    .trim()
    .toLowerCase();
  return flag === 'true' && getDesktopGoogleClientId().length > 0;
}

export function isFirebaseConfigured(): boolean {
  const cfg = getFirebaseEnvConfig();
  return Boolean(cfg.apiKey && cfg.authDomain && cfg.projectId && cfg.appId);
}

let cachedApp: FirebaseApp | null = null;
let cachedAuth: Auth | null = null;

export function getFirebaseAppInstance(): FirebaseApp | null {
  if (!isFirebaseConfigured()) return null;
  if (cachedApp) return cachedApp;
  cachedApp = getApps().length > 0 ? getApp() : initializeApp(getFirebaseEnvConfig());
  return cachedApp;
}

export function getFirebaseAuthInstance(): Auth | null {
  if (cachedAuth) return cachedAuth;
  const app = getFirebaseAppInstance();
  if (!app) return null;
  const auth = getAuth(app);
  void setPersistence(auth, browserLocalPersistence).catch(() => {
    // Fallback to default persistence if browser storage is restricted
  });
  cachedAuth = auth;
  return auth;
}

let cachedAppCheckInstance: unknown | null = null;

/**
 * Obtains a Firebase App Check token for sensitive backend calls (e.g. Windows checkout).
 * Uses `ReCaptchaV3Provider` when `VITE_FIREBASE_APPCHECK_SITE_KEY` is configured.
 * Returns null if App Check is not configured in the current environment.
 */
export async function getFirebaseAppCheckToken(): Promise<string | null> {
  const siteKey = String(import.meta.env.VITE_FIREBASE_APPCHECK_SITE_KEY ?? '').trim();
  const app = getFirebaseAppInstance();
  if (!app || !siteKey) return null;

  try {
    const { initializeAppCheck, ReCaptchaV3Provider, getToken } = await import(
      'firebase/app-check'
    );
    if (!cachedAppCheckInstance) {
      cachedAppCheckInstance = initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(siteKey),
        isTokenAutoRefreshEnabled: true,
      });
    }
    const res = await getToken(
      cachedAppCheckInstance as Parameters<typeof getToken>[0],
      false
    );
    return res.token || null;
  } catch {
    return null;
  }
}
