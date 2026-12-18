import {
  deleteDoc,
  doc,
  getDoc,
  getFirestore,
  setDoc,
  type Firestore,
} from 'firebase/firestore';
import { getFirebaseAppInstance } from '@/core/auth/firebaseConfig';
import type {
  CloudEntitlementsDoc,
  CloudProfileDoc,
  CloudProgressDoc,
  CloudSettingsDoc,
  CloudUserBundle,
} from './types';

let cachedDb: Firestore | null = null;

function getDb(): Firestore | null {
  if (cachedDb) return cachedDb;
  const app = getFirebaseAppInstance();
  if (!app) return null;
  cachedDb = getFirestore(app);
  return cachedDb;
}

function userDocRef(db: Firestore, uid: string, section: 'profile' | 'progress' | 'settings' | 'entitlements') {
  return doc(db, 'users', uid, section, 'main');
}

export async function fetchCloudBundle(uid: string): Promise<CloudUserBundle | null> {
  const db = getDb();
  if (!db) return null;

  const [profileSnap, progressSnap, settingsSnap, entitlementsSnap] = await Promise.all([
    getDoc(userDocRef(db, uid, 'profile')),
    getDoc(userDocRef(db, uid, 'progress')),
    getDoc(userDocRef(db, uid, 'settings')),
    getDoc(userDocRef(db, uid, 'entitlements')),
  ]);

  return {
    profile: profileSnap.exists() ? (profileSnap.data() as CloudProfileDoc) : null,
    progress: progressSnap.exists() ? (progressSnap.data() as CloudProgressDoc) : null,
    settings: settingsSnap.exists() ? (settingsSnap.data() as CloudSettingsDoc) : null,
    entitlements: entitlementsSnap.exists()
      ? (entitlementsSnap.data() as CloudEntitlementsDoc)
      : null,
  };
}

/**
 * Writes ONLY profile, progress, and settings.
 * `entitlements` is NEVER written by the client (enforced by firestore.rules).
 */
export async function pushCloudBundle(
  uid: string,
  payload: {
    profile: CloudProfileDoc;
    progress: CloudProgressDoc;
    settings: CloudSettingsDoc;
  }
): Promise<void> {
  const db = getDb();
  if (!db) return;

  await Promise.all([
    setDoc(userDocRef(db, uid, 'profile'), payload.profile, { merge: true }),
    setDoc(userDocRef(db, uid, 'progress'), payload.progress, { merge: true }),
    setDoc(userDocRef(db, uid, 'settings'), payload.settings, { merge: true }),
  ]);
}

/**
 * Removes all client-owned Firestore documents for account deletion (Etapa 3).
 */
export async function deleteUserCloudData(uid: string): Promise<void> {
  const db = getDb();
  if (!db) return;

  await Promise.all([
    deleteDoc(userDocRef(db, uid, 'profile')).catch(() => {}),
    deleteDoc(userDocRef(db, uid, 'progress')).catch(() => {}),
    deleteDoc(userDocRef(db, uid, 'settings')).catch(() => {}),
  ]);
}
