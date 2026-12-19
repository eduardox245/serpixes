import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import type {
  BillingEventRecord,
  BillingPersistence,
  BillingStoreTransaction,
  CheckoutSessionRecord,
  ExternalPaymentClaim,
  ExternalSubscriptionOwner,
  ServerEntitlementDoc,
  UserTransactionRecord,
} from './types';

/**
 * Production Firestore + Firebase Auth persistence adapter using Admin SDK.
 * Executes entitlement, transaction ledger, checkout order completion, ownership claims,
 * and idempotency log writes inside a single atomic Firestore transaction.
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
          async getCheckoutSession(orderId: string): Promise<CheckoutSessionRecord | null> {
            const snap = await firestoreTx.get(db.collection('checkout_sessions').doc(orderId));
            return snap.exists ? (snap.data() as CheckoutSessionRecord) : null;
          },
          setCheckoutSession(record: CheckoutSessionRecord): void {
            firestoreTx.set(db.collection('checkout_sessions').doc(record.orderId), record);
          },
          async getExternalPayment(paymentKey: string): Promise<ExternalPaymentClaim | null> {
            const snap = await firestoreTx.get(db.collection('external_payments').doc(paymentKey));
            return snap.exists ? (snap.data() as ExternalPaymentClaim) : null;
          },
          setExternalPayment(claim: ExternalPaymentClaim): void {
            firestoreTx.set(db.collection('external_payments').doc(claim.paymentKey), claim);
          },
          async getExternalSubscription(
            subscriptionKey: string
          ): Promise<ExternalSubscriptionOwner | null> {
            const snap = await firestoreTx.get(
              db.collection('external_subscriptions').doc(subscriptionKey)
            );
            return snap.exists ? (snap.data() as ExternalSubscriptionOwner) : null;
          },
          setExternalSubscription(owner: ExternalSubscriptionOwner): void {
            firestoreTx.set(
              db.collection('external_subscriptions').doc(owner.subscriptionKey),
              owner
            );
          },
        };

        return fn(adapter);
      });
    },

    /**
     * B2: Never overwrite an event that was already processed concurrently.
     */
    async recordFailedEvent(record: BillingEventRecord): Promise<void> {
      const ref = db.collection('billing_events').doc(record.eventId);
      await db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        if (snap.exists) {
          const existing = snap.data() as BillingEventRecord;
          if (
            existing.status === 'processed' ||
            existing.status === 'ignored_out_of_order'
          ) {
            return;
          }
        }
        tx.set(ref, record, { merge: true });
      });
    },

    async createCheckoutSession(record: CheckoutSessionRecord): Promise<void> {
      await db.collection('checkout_sessions').doc(record.orderId).set(record);
    },
  };
}
