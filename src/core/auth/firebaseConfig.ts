import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';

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

export async function getFirebaseAppInstance(): Promise<FirebaseApp | null> {
  if (!isFirebaseConfigured()) return null;
  if (cachedApp) return cachedApp;
  const { getApp, getApps, initializeApp } = await import('firebase/app');
  cachedApp = getApps().length > 0 ? getApp() : initializeApp(getFirebaseEnvConfig());
  return cachedApp;
}

export async function getFirebaseAuthInstance(): Promise<Auth | null> {
  if (cachedAuth) return cachedAuth;
  const app = await getFirebaseAppInstance();
  if (!app) return null;
  const { browserLocalPersistence, getAuth, setPersistence } = await import('firebase/auth');
  const auth = getAuth(app);
  void setPersistence(auth, browserLocalPersistence).catch(() => {
    // Fallback to default persistence if browser storage is restricted
  });
  cachedAuth = auth;
  return auth;
}
