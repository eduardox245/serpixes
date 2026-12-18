import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import type {
  BillingEventRecord,
  BillingPersistence,
  BillingStoreTransaction,
  ServerEntitlementDoc,
  UserTransactionRecord,
} from './types';

/**
 * Production Firestore + Firebase Auth persistence adapter using Admin SDK.
 * Executes entitlement, transaction ledger, and idempotency log writes inside
 * a single atomic Firestore transaction.
 */
export function createFirestoreBillingPersistence(): BillingPersistence {
  const db = getFirestore();
  const auth = getAuth();

  return {
    async userExists(uid: string): Promise<boolean> {
      try {
        await auth.getUser(uid);
        return true;
      } catch (err) {
        const code = (err as { code?: string })?.code;
        if (code === 'auth/user-not-found') return false;
        throw err;
      }
    },

    async runAtomic<T>(fn: (tx: BillingStoreTransaction) => Promise<T>): Promise<T> {
      return db.runTransaction(async (firestoreTx) => {
        const adapter: BillingStoreTransaction = {
          async getEvent(eventId: string): Promise<BillingEventRecord | null> {
            const snap = await firestoreTx.get(db.collection('billing_events').doc(eventId));
            return snap.exists ? (snap.data() as BillingEventRecord) : null;
          },
          setEvent(record: BillingEventRecord): void {
            firestoreTx.set(db.collection('billing_events').doc(record.eventId), record);
          },
          async getEntitlement(uid: string): Promise<ServerEntitlementDoc | null> {
            const snap = await firestoreTx.get(
              db.collection('users').doc(uid).collection('entitlements').doc('main')
            );
            return snap.exists ? (snap.data() as ServerEntitlementDoc) : null;
          },
          setEntitlement(uid: string, doc: ServerEntitlementDoc): void {
            firestoreTx.set(
              db.collection('users').doc(uid).collection('entitlements').doc('main'),
              doc
            );
          },
          setTransaction(uid: string, record: UserTransactionRecord): void {
            firestoreTx.set(
              db.collection('users').doc(uid).collection('transactions').doc(record.eventId),
              record
            );
          },
        };

        return fn(adapter);
      });
    },

    async recordFailedEvent(record: BillingEventRecord): Promise<void> {
      await db.collection('billing_events').doc(record.eventId).set(record, { merge: true });
    },
  };
}
