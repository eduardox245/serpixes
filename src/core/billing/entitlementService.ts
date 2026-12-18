import { doc, getDoc, getFirestore, onSnapshot, type Firestore } from 'firebase/firestore';
import { getFirebaseAppInstance } from '@/core/auth/firebaseConfig';
import type {
  BillingProviderId,
  BillingSubscriptionStatus,
  FirestoreEntitlementDoc,
  ProProductId,
} from './types';

let cachedDb: Firestore | null = null;

function getDb(): Firestore | null {
  if (cachedDb) return cachedDb;
  const app = getFirebaseAppInstance();
  if (!app) return null;
  cachedDb = getFirestore(app);
  return cachedDb;
}

const VALID_STATUSES: ReadonlySet<BillingSubscriptionStatus> = new Set([
  'free',
  'active',
  'trialing',
  'grace_period',
  'canceled',
  'cancelled',
  'expired',
  'refunded',
  'revoked',
]);

const VALID_PROVIDERS: ReadonlySet<BillingProviderId> = new Set([
  'none',
  'test',
  'mercadopago',
  'revenuecat',
  'google_play',
  'app_store',
  'ms_store',
]);

export function createFreeEntitlementDoc(now = Date.now()): FirestoreEntitlementDoc {
  return {
    plan: 'free',
    status: 'free',
    provider: 'none',
    productId: null,
    expiresAt: null,
    willRenew: false,
    updatedAt: now,
  };
}

/**
 * Safely normalizes any raw Firestore payload from `users/{uid}/entitlements/main`.
 * Never trusts malformed values; defaults safely to `free`.
 */
export function normalizeEntitlementDoc(
  raw: Record<string, unknown> | null | undefined,
  now = Date.now()
): FirestoreEntitlementDoc {
  if (!raw || typeof raw !== 'object') {
    return createFreeEntitlementDoc(now);
  }

  const plan = raw.plan === 'pro' ? 'pro' : 'free';
  const rawStatus = typeof raw.status === 'string' ? (raw.status as BillingSubscriptionStatus) : null;
  const status: BillingSubscriptionStatus =
    rawStatus && VALID_STATUSES.has(rawStatus)
      ? rawStatus
      : plan === 'pro'
      ? 'active'
      : 'free';

  const rawProvider =
    typeof raw.provider === 'string' ? (raw.provider as BillingProviderId) : null;
  const provider: BillingProviderId =
    rawProvider && VALID_PROVIDERS.has(rawProvider) ? rawProvider : 'none';

  const rawProduct = raw.productId ?? raw.activeProductId;
  const productId: ProProductId | null =
    rawProduct === 'pro_anual' || rawProduct === 'pro_mensual' ? rawProduct : null;

  const expiresAt =
    typeof raw.expiresAt === 'number' && Number.isFinite(raw.expiresAt) ? raw.expiresAt : null;

  const willRenew = typeof raw.willRenew === 'boolean' ? raw.willRenew : false;

  const updatedAt =
    typeof raw.updatedAt === 'number' && Number.isFinite(raw.updatedAt) ? raw.updatedAt : now;

  const lastEventId = typeof raw.lastEventId === 'string' ? raw.lastEventId : null;
  const lastEventAt =
    typeof raw.lastEventAt === 'number' && Number.isFinite(raw.lastEventAt)
      ? raw.lastEventAt
      : null;
  const externalSubscriptionId =
    typeof raw.externalSubscriptionId === 'string' ? raw.externalSubscriptionId : null;

  return {
    plan,
    status,
    provider,
    productId,
    expiresAt,
    willRenew,
    updatedAt,
    lastEventId,
    lastEventAt,
    externalSubscriptionId,
  };
}

/**
 * One-shot read-only fetch of `users/{uid}/entitlements/main`.
 * Clients can NEVER write to this document (enforced by firestore.rules).
 */
export async function fetchUserEntitlement(
  uid: string
): Promise<FirestoreEntitlementDoc | null> {
  const db = getDb();
  if (!db) return null;

  const ref = doc(db, 'users', uid, 'entitlements', 'main');
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    return createFreeEntitlementDoc();
  }
  return normalizeEntitlementDoc(snap.data() as Record<string, unknown>);
}

/**
 * Reactive read-only subscription to `users/{uid}/entitlements/main` via Firestore `onSnapshot`.
 * Automatically updates the app whenever a server webhook activates, renews, cancels, or expires Pro.
 */
export function subscribeUserEntitlement(
  uid: string,
  onUpdate: (doc: FirestoreEntitlementDoc) => void,
  onError?: (error: Error) => void
): () => void {
  const db = getDb();
  if (!db) {
    return () => {};
  }

  const ref = doc(db, 'users', uid, 'entitlements', 'main');
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onUpdate(createFreeEntitlementDoc());
        return;
      }
      onUpdate(normalizeEntitlementDoc(snap.data() as Record<string, unknown>));
    },
    (err) => {
      onError?.(err);
    }
  );
}
