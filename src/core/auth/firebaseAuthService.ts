import { Capacitor } from '@capacitor/core';
import {
  deleteUser,
  GoogleAuthProvider,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  signInWithCredential,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  getDesktopGoogleClientId,
  getFirebaseAuthInstance,
  isDesktopGoogleAuthEnabled,
  isFirebaseConfigured,
} from './firebaseConfig';
import { AuthServiceError, type AuthService, type AuthUser } from './types';

function mapFirebaseUser(user: FirebaseUser): AuthUser {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
    provider: 'google',
    emailVerified: user.emailVerified,
  };
}

export function mapAuthErrorToSpanish(error: unknown): AuthServiceError {
  if (error instanceof AuthServiceError) return error;

  const rawCode =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code ?? '')
      : '';
  const rawMessage =
    error instanceof Error ? error.message : String(error ?? '');
  const combined = `${rawCode} ${rawMessage}`.toLowerCase();

  if (
    (typeof navigator !== 'undefined' && navigator.onLine === false) ||
    combined.includes('network-request-failed') ||
    combined.includes('network') ||
    combined.includes('offline')
  ) {
    return new AuthServiceError(
      'offline',
      'Sin conexión a internet. Puedes seguir estudiando sin cuenta y conectarte luego.'
    );
  }

  if (
    combined.includes('popup-closed-by-user') ||
    combined.includes('cancelled-popup-request') ||
    combined.includes('canceled') ||
    combined.includes('cancelled') ||
    combined.includes('user_cancelled') ||
    combined.includes('12501')
  ) {
    return new AuthServiceError(
      'cancelled',
      'Inicio de sesión cancelado. Puedes intentarlo de nuevo cuando quieras.'
    );
  }

  if (combined.includes('popup-blocked')) {
    return new AuthServiceError(
      'popup_blocked',
      'Tu navegador bloqueó la ventana de Google. Permite ventanas emergentes e intenta otra vez.'
    );
  }

  if (combined.includes('requires-recent-login')) {
    return new AuthServiceError(
      'requires_recent_login',
      'Por seguridad, vuelve a iniciar sesión con Google antes de completar esta acción.'
    );
  }

  if (
    combined.includes('api-key-not-valid') ||
    combined.includes('invalid-api-key') ||
    combined.includes('configuration-not-found') ||
    combined.includes('developer error') ||
    combined.includes('code 10')
  ) {
    return new AuthServiceError(
      'not_configured',
      'Falta terminar la configuración de Google / Firebase. Revisa docs/configurar-firebase.md.'
    );
  }

  return new AuthServiceError(
    'unknown',
    'No se pudo iniciar sesión con Google ahora. Intenta de nuevo en unos segundos.'
  );
}

class FirebaseGoogleAuthService implements AuthService {
  isConfigured(): boolean {
    return isFirebaseConfigured();
  }

  getCurrentUser(): AuthUser | null {
    const auth = getFirebaseAuthInstance();
    if (!auth?.currentUser) return null;
    return mapFirebaseUser(auth.currentUser);
  }

  async signInWithGoogle(): Promise<AuthUser> {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw new AuthServiceError(
        'offline',
        'Sin conexión a internet. Puedes seguir estudiando sin cuenta y conectarte luego.'
      );
    }

    const auth = getFirebaseAuthInstance();
    if (!auth) {
      throw new AuthServiceError(
        'not_configured',
        'Google Sign-In aún no está configurado en este proyecto. Completa .env y google-services.json según docs/configurar-firebase.md.'
      );
    }

    try {
      // 1. Android / iOS native flow via @capacitor-firebase/authentication
      if (Capacitor.isNativePlatform()) {
        const { FirebaseAuthentication } = await import(
          '@capacitor-firebase/authentication'
        );
        const nativeResult = await FirebaseAuthentication.signInWithGoogle();
        const idToken = nativeResult.credential?.idToken;
        if (!idToken) {
          throw new AuthServiceError(
            'unknown',
            'Google no devolvió un token de identidad válido.'
          );
        }
        const credential = GoogleAuthProvider.credential(idToken);
        const credResult = await signInWithCredential(auth, credential);
        return mapFirebaseUser(credResult.user);
      }

      // 2. Windows (Electron) system browser OAuth 2.0 + PKCE loopback flow
      const desktopBridge =
        typeof window !== 'undefined'
          ? (window.desktopBridge as
              | {
                  isDesktop?: boolean;
                  signInWithGoogleDesktop?: (opts: {
                    clientId: string;
                  }) => Promise<{
                    ok: boolean;
                    idToken?: string;
                    accessToken?: string;
                    errorCode?: string;
                    errorMessage?: string;
                  }>;
                }
              | undefined)
          : undefined;

      if (desktopBridge?.isDesktop) {
        if (!isDesktopGoogleAuthEnabled() || !desktopBridge.signInWithGoogleDesktop) {
          throw new AuthServiceError(
            'desktop_disabled',
            'El acceso con Google en Windows requiere activar VITE_ENABLE_ELECTRON_GOOGLE_AUTH=true y VITE_GOOGLE_DESKTOP_CLIENT_ID en .env.'
          );
        }
        const desktopRes = await desktopBridge.signInWithGoogleDesktop({
          clientId: getDesktopGoogleClientId(),
        });
        if (!desktopRes.ok || !desktopRes.idToken) {
          if (desktopRes.errorCode === 'cancelled') {
            throw new AuthServiceError(
              'cancelled',
              'Inicio de sesión cancelado en el navegador.'
            );
          }
          throw new AuthServiceError(
            'unknown',
            desktopRes.errorMessage || 'No se pudo completar el acceso con Google en escritorio.'
          );
        }
        const credential = GoogleAuthProvider.credential(
          desktopRes.idToken,
          desktopRes.accessToken
        );
        const credResult = await signInWithCredential(auth, credential);
        return mapFirebaseUser(credResult.user);
      }

      // 3. Web / PWA / browser development popup flow
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const popupRes = await signInWithPopup(auth, provider);
      return mapFirebaseUser(popupRes.user);
    } catch (error) {
      throw mapAuthErrorToSpanish(error);
    }
  }

  async signOut(): Promise<void> {
    try {
      if (Capacitor.isNativePlatform()) {
        const { FirebaseAuthentication } = await import(
          '@capacitor-firebase/authentication'
        );
        await FirebaseAuthentication.signOut();
      }
      const auth = getFirebaseAuthInstance();
      if (auth) {
        await firebaseSignOut(auth);
      }
    } catch (error) {
      throw mapAuthErrorToSpanish(error);
    }
  }

  onAuthStateChanged(callback: (user: AuthUser | null) => void): () => void {
    const auth = getFirebaseAuthInstance();
    if (!auth) {
      callback(null);
      return () => {};
    }
    return firebaseOnAuthStateChanged(auth, (fbUser) => {
      callback(fbUser ? mapFirebaseUser(fbUser) : null);
    });
  }

  async deleteAccount(): Promise<void> {
    const auth = getFirebaseAuthInstance();
    if (!auth?.currentUser) {
      throw new AuthServiceError(
        'not_configured',
        'No hay ninguna sesión activa para eliminar.'
      );
    }
    try {
      await deleteUser(auth.currentUser);
      if (Capacitor.isNativePlatform()) {
        const { FirebaseAuthentication } = await import(
          '@capacitor-firebase/authentication'
        );
        await FirebaseAuthentication.signOut().catch(() => {});
      }
    } catch (error) {
      throw mapAuthErrorToSpanish(error);
    }
  }
}

export const firebaseAuthService: AuthService = new FirebaseGoogleAuthService();
