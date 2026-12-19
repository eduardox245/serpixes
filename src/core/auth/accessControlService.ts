import { doc, getDoc, getFirestore } from 'firebase/firestore';
import { getFirebaseAppInstance } from './firebaseConfig';

export type InviteAccessStatus =
  | 'unknown'
  | 'authorized'
  | 'unauthorized'
  | 'offline';

export interface InviteDocChecker {
  fetchInviteDoc(emailLower: string): Promise<{ enabled?: boolean } | null>;
}

const defaultChecker: InviteDocChecker = {
  async fetchInviteDoc(emailLower: string) {
    const app = getFirebaseAppInstance();
    if (!app) return null;
    const db = getFirestore(app);
    const snap = await getDoc(doc(db, 'authorized_users', emailLower));
    if (!snap.exists()) return null;
    return snap.data() as { enabled?: boolean };
  },
};

/**
 * Checks whether the signed-in user's verified email is invited in Firestore
 * (`authorized_users/{emailLower}` with `enabled === true`).
 *
 * Security note:
 * - No hardcoded email allowlist exists in the frontend.
 * - Even if someone alters this client check via DevTools, Firestore Security Rules
 *   independently enforce `isAuthorizedUser()` on every read and write to `users/{uid}/**`.
 */
export async function checkUserInviteAuthorization(
  email: string | null | undefined,
  checker: InviteDocChecker = defaultChecker
): Promise<InviteAccessStatus> {
  const normalized = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!normalized) return 'unauthorized';

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return 'offline';
  }

  try {
    const data = await checker.fetchInviteDoc(normalized);
    return data?.enabled === true ? 'authorized' : 'unauthorized';
  } catch (err) {
    const code = String((err as { code?: string } | null)?.code ?? '').toLowerCase();
    if (code.includes('permission-denied')) {
      return 'unauthorized';
    }
    return 'offline';
  }
}
