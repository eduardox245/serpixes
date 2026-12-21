import type { Firestore } from 'firebase/firestore';
import { getFirebaseAppInstance } from '@/core/auth/firebaseConfig';
import type {
  CloudProfileDoc,
  CloudProgressDoc,
  CloudSettingsDoc,
  CloudUserBundle,
} from './types';

let cachedDb: Firestore | null = null;

async function getDb(): Promise<Firestore | null> {
  if (cachedDb) return cachedDb;
  const app = await getFirebaseAppInstance();
  if (!app) return null;
  const { getFirestore } = await import('firebase/firestore');
  cachedDb = getFirestore(app);
  return cachedDb;
}

export async function fetchCloudBundle(uid: string): Promise<CloudUserBundle | null> {
  const db = await getDb();
  if (!db) return null;
  const { doc, getDoc } = await import('firebase/firestore');

  const [profileSnap, progressSnap, settingsSnap] = await Promise.all([
    getDoc(doc(db, 'users', uid, 'profile', 'main')),
    getDoc(doc(db, 'users', uid, 'progress', 'main')),
    getDoc(doc(db, 'users', uid, 'settings', 'main')),
  ]);

  return {
    profile: profileSnap.exists() ? (profileSnap.data() as CloudProfileDoc) : null,
    progress: progressSnap.exists() ? (progressSnap.data() as CloudProgressDoc) : null,
    settings: settingsSnap.exists() ? (settingsSnap.data() as CloudSettingsDoc) : null,
  };
}

/**
 * Writes ONLY profile, progress, and settings for the authorized owner UID.
 */
export async function pushCloudBundle(
  uid: string,
  payload: {
    profile: CloudProfileDoc;
    progress: CloudProgressDoc;
    settings: CloudSettingsDoc;
  }
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  const { doc, setDoc } = await import('firebase/firestore');

  await Promise.all([
    setDoc(doc(db, 'users', uid, 'profile', 'main'), payload.profile, { merge: true }),
    setDoc(doc(db, 'users', uid, 'progress', 'main'), payload.progress, { merge: true }),
    setDoc(doc(db, 'users', uid, 'settings', 'main'), payload.settings, { merge: true }),
  ]);
}

/**
 * Removes all client-owned Firestore documents for account deletion (Etapa 3).
 */
export async function deleteUserCloudData(uid: string): Promise<void> {
  const db = await getDb();
  if (!db) return;
  const { deleteDoc, doc } = await import('firebase/firestore');

  await Promise.all([
    deleteDoc(doc(db, 'users', uid, 'profile', 'main')).catch(() => {}),
    deleteDoc(doc(db, 'users', uid, 'progress', 'main')).catch(() => {}),
    deleteDoc(doc(db, 'users', uid, 'settings', 'main')).catch(() => {}),
  ]);
}
