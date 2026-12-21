import { getFirebaseAppInstance } from './firebaseConfig';

export type InviteAccessStatus =
  | 'unknown'
  | 'checking'
  | 'authorized'
  | 'unauthorized'
  | 'unverified_email'
  | 'offline';

export interface InviteDocChecker {
  fetchInviteDoc(emailLower: string): Promise<{ enabled?: boolean } | null>;
}

export interface CheckInviteOptions {
  emailVerified?: boolean;
  checker?: InviteDocChecker;
}

const defaultChecker: InviteDocChecker = {
  async fetchInviteDoc(emailLower: string) {
    const app = await getFirebaseAppInstance();
    if (!app) return null;
    const { doc, getDoc, getFirestore } = await import('firebase/firestore');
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
 * - Rejects unverified emails (`emailVerified === false`) BEFORE querying Firestore.
 * - No hardcoded email allowlist exists in the frontend.
 * - Even if someone alters this client check via DevTools, Firestore Security Rules
 *   independently enforce `isAuthorizedUser()` (including `email_verified == true`)
 *   on every read and write to `users/{uid}/**`.
 */
export async function checkUserInviteAuthorization(
  email: string | null | undefined,
  optionsOrChecker?: CheckInviteOptions | InviteDocChecker
): Promise<InviteAccessStatus> {
  const isLegacyChecker =
    optionsOrChecker !== undefined &&
    'fetchInviteDoc' in optionsOrChecker &&
    typeof optionsOrChecker.fetchInviteDoc === 'function';

  const checker: InviteDocChecker = isLegacyChecker
    ? optionsOrChecker
    : (optionsOrChecker as CheckInviteOptions | undefined)?.checker ?? defaultChecker;

  const emailVerified = isLegacyChecker
    ? true
    : (optionsOrChecker as CheckInviteOptions | undefined)?.emailVerified ?? true;

  if (emailVerified === false) {
    return 'unverified_email';
  }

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
