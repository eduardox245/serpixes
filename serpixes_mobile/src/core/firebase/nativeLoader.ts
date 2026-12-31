import { NativeModules } from 'react-native';

/**
 * Carga diferida y segura de Firebase / Google Sign-In.
 * En builds nativos (Android / iOS dev-client) devuelve los módulos reales.
 * En Expo Go (donde no existen estos módulos nativos) devuelve null para
 * que la app arranque y funcione 100 % offline sin errores.
 */
export function hasNativeFirebase(): boolean {
  return Boolean((NativeModules as Record<string, unknown>).RNFBAppModule);
}

export function getRNFBApp(): typeof import('@react-native-firebase/app') | null {
  if (!hasNativeFirebase()) return null;
  try {
    return require('@react-native-firebase/app');
  } catch {
    return null;
  }
}

export function getRNFBAuth(): typeof import('@react-native-firebase/auth') | null {
  if (!hasNativeFirebase()) return null;
  try {
    return require('@react-native-firebase/auth');
  } catch {
    return null;
  }
}

export function getRNFBFirestore(): typeof import('@react-native-firebase/firestore') | null {
  if (!hasNativeFirebase()) return null;
  try {
    return require('@react-native-firebase/firestore');
  } catch {
    return null;
  }
}

export function getGoogleSigninModule():
  | typeof import('@react-native-google-signin/google-signin')
  | null {
  if (!hasNativeFirebase()) return null;
  try {
    return require('@react-native-google-signin/google-signin');
  } catch {
    return null;
  }
}
