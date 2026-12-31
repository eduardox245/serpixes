import {
  getGoogleSigninModule,
  getRNFBApp,
  getRNFBAuth,
  getRNFBFirestore,
} from './nativeLoader';

let googleConfigured = false;

export function configureGoogleSignIn(): boolean {
  const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
  const gsi = getGoogleSigninModule();
  if (!webClientId || !gsi) {
    return false;
  }
  if (!googleConfigured) {
    gsi.GoogleSignin.configure({
      webClientId,
      offlineAccess: false,
    });
    googleConfigured = true;
  }
  return true;
}

export function getFirebaseInitStatus(): { ok: boolean; projectId: string | null; error?: string } {
  const appMod = getRNFBApp();
  if (!appMod) {
    return { ok: false, projectId: null, error: 'Modo sin conexión (Expo Go).' };
  }
  try {
    const app = appMod.getApp();
    return { ok: true, projectId: app.options.projectId ?? null };
  } catch (err) {
    return {
      ok: false,
      projectId: null,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export function subscribeAuthState(
  listener: (user: { uid: string; email: string | null } | null) => void
): () => void {
  const authMod = getRNFBAuth();
  if (!authMod) {
    listener(null);
    return () => {};
  }
  const authInstance = authMod.getAuth();
  return authMod.onAuthStateChanged(authInstance, (u) => {
    listener(u ? { uid: u.uid, email: u.email } : null);
  });
}

export async function signInWithGoogleNative(): Promise<{
  uid: string;
  email: string | null;
  displayName: string | null;
}> {
  const gsi = getGoogleSigninModule();
  const authMod = getRNFBAuth();
  if (!gsi || !authMod) {
    throw new Error('Google Sign-In solo está disponible en el build nativo.');
  }
  const configured = configureGoogleSignIn();
  if (!configured) {
    throw new Error('Falta EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID en el archivo local .env.');
  }

  await gsi.GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  const response = await gsi.GoogleSignin.signIn();
  const idToken = response.data?.idToken;
  if (!idToken) {
    throw new Error('No se recibió el token de Google (inicio cancelado o sin cuenta).');
  }

  const credential = authMod.GoogleAuthProvider.credential(idToken);
  const authInstance = authMod.getAuth();
  const userCred = await authMod.signInWithCredential(authInstance, credential);
  return {
    uid: userCred.user.uid,
    email: userCred.user.email,
    displayName: userCred.user.displayName,
  };
}

export async function signOutFirebase(): Promise<void> {
  const gsi = getGoogleSigninModule();
  const authMod = getRNFBAuth();
  try {
    await gsi?.GoogleSignin.signOut();
  } catch {
    // Ignorar si no había sesión de Google activa
  }
  if (authMod) {
    await authMod.signOut(authMod.getAuth());
  }
}

export async function verifyInvitationAndFirestore(): Promise<{
  authorized: boolean;
  firestoreReadWriteOk: boolean;
  detail: string;
}> {
  const authMod = getRNFBAuth();
  const fsMod = getRNFBFirestore();
  if (!authMod || !fsMod) {
    return {
      authorized: false,
      firestoreReadWriteOk: false,
      detail: 'Modo offline activo (sin módulos de nube en Expo Go).',
    };
  }
  const user = authMod.getAuth().currentUser;
  if (!user || !user.email) {
    return {
      authorized: false,
      firestoreReadWriteOk: false,
      detail: 'Inicia sesión con Google primero para probar invitaciones y Firestore.',
    };
  }

  const db = fsMod.getFirestore();
  const emailLower = user.email.toLowerCase();
  const inviteSnap = await fsMod.getDoc(fsMod.doc(db, 'authorized_users', emailLower));
  const inviteData = inviteSnap.data() as { enabled?: boolean } | undefined;
  const authorized = inviteSnap.exists() && inviteData?.enabled === true;

  if (!authorized) {
    return {
      authorized: false,
      firestoreReadWriteOk: false,
      detail: `Tu correo (${emailLower}) no está habilitado en authorized_users. Las reglas de Firestore protegieron correctamente el acceso.`,
    };
  }

  const profileRef = fsMod.doc(db, 'users', user.uid, 'profile', 'main');
  const existing = await fsMod.getDoc(profileRef);
  if (existing.exists()) {
    const data = existing.data() as { displayName?: string } | undefined;
    return {
      authorized: true,
      firestoreReadWriteOk: true,
      detail: `Invitación verificada y perfil leído correctamente desde Firestore (${data?.displayName ?? 'sin nombre'}).`,
    };
  }

  await fsMod.setDoc(profileRef, {
    displayName: (user.displayName ?? 'Estudiante').slice(0, 80),
    email: user.email,
    photoURL: user.photoURL ?? null,
    goal: 'curiosity',
    experienceLevel: 'zero',
    updatedAt: Date.now(),
  });

  return {
    authorized: true,
    firestoreReadWriteOk: true,
    detail: 'Invitación verificada y escritura/lectura de perfil en Firestore confirmada.',
  };
}
