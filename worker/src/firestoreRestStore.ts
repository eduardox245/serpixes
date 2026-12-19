import type {
  BillingEventRecord,
  BillingPersistence,
  BillingStoreTransaction,
  CheckoutSessionRecord,
  ExternalPaymentClaim,
  ExternalSubscriptionOwner,
  ServerEntitlementDoc,
  UserTransactionRecord,
} from '../../functions/src/types';
import type { GoogleOAuthTokenProvider } from './webCrypto';

// ============================================================================
// Firestore REST API v1 Value Encoding / Decoding
// ============================================================================

type FirestoreValue =
  | { nullValue: null }
  | { booleanValue: boolean }
  | { integerValue: string }
  | { doubleValue: number }
  | { stringValue: string }
  | { arrayValue: { values?: FirestoreValue[] } }
  | { mapValue: { fields?: Record<string, FirestoreValue> } };

export function toFirestoreValue(val: unknown): FirestoreValue {
  if (val === null || val === undefined) {
    return { nullValue: null };
  }
  if (typeof val === 'boolean') {
    return { booleanValue: val };
  }
  if (typeof val === 'number') {
    if (Number.isInteger(val) && Number.isSafeInteger(val)) {
      return { integerValue: String(val) };
    }
    return { doubleValue: val };
  }
  if (typeof val === 'string') {
    return { stringValue: val };
  }
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map((item) => toFirestoreValue(item)) } };
  }
  if (typeof val === 'object') {
    return { mapValue: { fields: toFirestoreFields(val as Record<string, unknown>) } };
  }
  return { stringValue: String(val) };
}

export function toFirestoreFields(obj: Record<string, unknown>): Record<string, FirestoreValue> {
  const fields: Record<string, FirestoreValue> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) {
      fields[k] = toFirestoreValue(v);
    }
  }
  return fields;
}

export function fromFirestoreValue(fv: FirestoreValue | undefined): unknown {
  if (!fv || typeof fv !== 'object') return null;
  if ('nullValue' in fv) return null;
  if ('booleanValue' in fv) return fv.booleanValue;
  if ('integerValue' in fv) return Number(fv.integerValue);
  if ('doubleValue' in fv) return Number(fv.doubleValue);
  if ('stringValue' in fv) return fv.stringValue;
  if ('arrayValue' in fv) {
    return (fv.arrayValue.values ?? []).map((item) => fromFirestoreValue(item));
  }
  if ('mapValue' in fv) {
    return fromFirestoreFields(fv.mapValue.fields ?? {});
  }
  return null;
}

export function fromFirestoreFields(
  fields: Record<string, FirestoreValue> | undefined
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!fields) return out;
  for (const [k, v] of Object.entries(fields)) {
    out[k] = fromFirestoreValue(v);
  }
  return out;
}

// ============================================================================
// Firestore REST API v1 ACID Persistence Implementation
// ============================================================================

export class FirestoreConflictError extends Error {
  readonly statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.name = 'FirestoreConflictError';
    this.statusCode = statusCode;
  }
}

export interface FirestoreRestStoreOptions {
  projectId: string;
  tokenProvider: GoogleOAuthTokenProvider;
  fetchFn?: typeof fetch;
  maxTransactionRetries?: number;
  retryDelayMs?: number;
}

/**
 * Production Cloudflare Workers implementation of `BillingPersistence` and
 * `BillingStoreTransaction` using Firestore REST API v1 real ACID transactions:
 * `documents:beginTransaction` -> transactional reads -> `documents:commit` / `documents:rollback`.
 *
 * Compatible with Firebase Spark (using a Service Account OAuth2 Bearer token).
 */
export function createFirestoreRestBillingPersistence(
  options: FirestoreRestStoreOptions
): BillingPersistence {
  const fetchFn = options.fetchFn ?? ((...args) => fetch(...args));
  const maxRetries = options.maxTransactionRetries ?? 3;
  const retryDelayMs = options.retryDelayMs ?? 30;
  const dbPath = `projects/${options.projectId}/databases/(default)/documents`;
  const baseUrl = `https://firestore.googleapis.com/v1/${dbPath}`;

  const docName = (relativePath: string): string => `${dbPath}/${relativePath}`;

  async function authedFetch(url: string, init: RequestInit): Promise<Response> {
    const token = await options.tokenProvider.getAccessToken();
    const headers = new Headers(init.headers);
    headers.set('Authorization', `Bearer ${token}`);
    if (init.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    return fetchFn(url, { ...init, headers });
  }

  async function getDocRaw(
    relativePath: string,
    transactionId?: string
  ): Promise<Record<string, unknown> | null> {
    const encodedPath = relativePath
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/');
    const query = transactionId
      ? `?transaction=${encodeURIComponent(transactionId)}`
      : '';
    const resp = await authedFetch(`${baseUrl}/${encodedPath}${query}`, {
      method: 'GET',
    });

    if (resp.status === 404) return null;
    if (resp.status === 409 || resp.status === 429 || resp.status === 503) {
      throw new FirestoreConflictError(
        `Firestore REST GET transient/conflict HTTP ${resp.status}`,
        resp.status
      );
    }
    if (!resp.ok) {
      throw new Error(`Firestore REST GET failed with HTTP ${resp.status}`);
    }

    const json = (await resp.json()) as {
      fields?: Record<string, FirestoreValue>;
    };
    return fromFirestoreFields(json.fields);
  }

  async function beginTransaction(): Promise<string> {
    const resp = await authedFetch(`${baseUrl}:beginTransaction`, {
      method: 'POST',
      body: JSON.stringify({ options: { readWrite: {} } }),
    });
    if (resp.status === 409 || resp.status === 429 || resp.status === 503) {
      throw new FirestoreConflictError(
        `Firestore beginTransaction transient HTTP ${resp.status}`,
        resp.status
      );
    }
    if (!resp.ok) {
      throw new Error(`Firestore beginTransaction failed with HTTP ${resp.status}`);
    }
    const json = (await resp.json()) as { transaction?: string };
    if (!json.transaction) {
      throw new Error('Firestore beginTransaction response missing transaction token');
    }
    return json.transaction;
  }

  async function commitTransaction(
    transactionId: string,
    writes: Array<{
      update: { name: string; fields: Record<string, FirestoreValue> };
      currentDocument?: { exists: boolean };
    }>
  ): Promise<void> {
    const resp = await authedFetch(`${baseUrl}:commit`, {
      method: 'POST',
      body: JSON.stringify({
        transaction: transactionId,
        writes,
      }),
    });
    if (resp.status === 409 || resp.status === 429 || resp.status === 503) {
      throw new FirestoreConflictError(
        `Firestore commit conflict/transient HTTP ${resp.status}`,
        resp.status
      );
    }
    if (!resp.ok) {
      throw new Error(`Firestore commit failed with HTTP ${resp.status}`);
    }
  }

  async function rollbackTransaction(transactionId: string): Promise<void> {
    try {
      await authedFetch(`${baseUrl}:rollback`, {
        method: 'POST',
        body: JSON.stringify({ transaction: transactionId }),
      });
    } catch {
      // Best-effort rollback; Firestore auto-expires uncommitted transactions
    }
  }

  async function runAtomic<T>(fn: (tx: BillingStoreTransaction) => Promise<T>): Promise<T> {
    let lastError: unknown;

    for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
      let txId: string | null = null;
      try {
        txId = await beginTransaction();
        const pendingWrites = new Map<
          string,
          { update: { name: string; fields: Record<string, FirestoreValue> } }
        >();

        const queueWrite = (relativePath: string, data: Record<string, unknown>) => {
          pendingWrites.set(relativePath, {
            update: {
              name: docName(relativePath),
              fields: toFirestoreFields(data),
            },
          });
        };

        const tx: BillingStoreTransaction = {
          async getEvent(eventId: string): Promise<BillingEventRecord | null> {
            const doc = await getDocRaw(`billing_events/${eventId}`, txId!);
            return doc as BillingEventRecord | null;
          },
          setEvent(record: BillingEventRecord): void {
            queueWrite(
              `billing_events/${record.eventId}`,
              record as unknown as Record<string, unknown>
            );
          },
          async getEntitlement(uid: string): Promise<ServerEntitlementDoc | null> {
            const doc = await getDocRaw(`users/${uid}/entitlements/main`, txId!);
            return doc as ServerEntitlementDoc | null;
          },
          setEntitlement(uid: string, doc: ServerEntitlementDoc): void {
            queueWrite(
              `users/${uid}/entitlements/main`,
              doc as unknown as Record<string, unknown>
            );
          },
          setTransaction(uid: string, record: UserTransactionRecord): void {
            queueWrite(
              `users/${uid}/transactions/${record.eventId}`,
              record as unknown as Record<string, unknown>
            );
          },
          async getCheckoutSession(orderId: string): Promise<CheckoutSessionRecord | null> {
            const doc = await getDocRaw(`checkout_sessions/${orderId}`, txId!);
            return doc as CheckoutSessionRecord | null;
          },
          setCheckoutSession(record: CheckoutSessionRecord): void {
            queueWrite(
              `checkout_sessions/${record.orderId}`,
              record as unknown as Record<string, unknown>
            );
          },
          async getExternalPayment(paymentKey: string): Promise<ExternalPaymentClaim | null> {
            const doc = await getDocRaw(`external_payments/${paymentKey}`, txId!);
            return doc as ExternalPaymentClaim | null;
          },
          setExternalPayment(claim: ExternalPaymentClaim): void {
            queueWrite(
              `external_payments/${claim.paymentKey}`,
              claim as unknown as Record<string, unknown>
            );
          },
          async getExternalSubscription(
            subscriptionKey: string
          ): Promise<ExternalSubscriptionOwner | null> {
            const doc = await getDocRaw(`external_subscriptions/${subscriptionKey}`, txId!);
            return doc as ExternalSubscriptionOwner | null;
          },
          setExternalSubscription(owner: ExternalSubscriptionOwner): void {
            queueWrite(
              `external_subscriptions/${owner.subscriptionKey}`,
              owner as unknown as Record<string, unknown>
            );
          },
        };

        const result = await fn(tx);
        await commitTransaction(txId, Array.from(pendingWrites.values()));
        return result;
      } catch (err) {
        if (txId) {
          await rollbackTransaction(txId);
        }
        lastError = err;
        const isRetryableConflict = err instanceof FirestoreConflictError;
        if (!isRetryableConflict || attempt >= maxRetries) {
          throw err;
        }
        if (retryDelayMs > 0) {
          await new Promise((resolve) => setTimeout(resolve, retryDelayMs * (attempt + 1)));
        }
      }
    }

    throw lastError;
  }

  return {
    async userExists(uid: string): Promise<boolean> {
      const [progress, profile, ent] = await Promise.all([
        getDocRaw(`users/${uid}/progress/main`),
        getDocRaw(`users/${uid}/profile/main`),
        getDocRaw(`users/${uid}/entitlements/main`),
      ]);
      return Boolean(progress || profile || ent);
    },

    runAtomic,

    async createCheckoutSession(record: CheckoutSessionRecord): Promise<void> {
      const resp = await authedFetch(`${baseUrl}:commit`, {
        method: 'POST',
        body: JSON.stringify({
          writes: [
            {
              update: {
                name: docName(`checkout_sessions/${record.orderId}`),
                fields: toFirestoreFields(record as unknown as Record<string, unknown>),
              },
              currentDocument: { exists: false },
            },
          ],
        }),
      });
      if (!resp.ok) {
        throw new Error(`Firestore createCheckoutSession failed with HTTP ${resp.status}`);
      }
    },

    async recordFailedEvent(record: BillingEventRecord): Promise<void> {
      // B2: Never overwrite an already processed or ignored_out_of_order event
      await runAtomic(async (tx) => {
        const existing = await tx.getEvent(record.eventId);
        if (
          existing &&
          (existing.status === 'processed' || existing.status === 'ignored_out_of_order')
        ) {
          return;
        }
        tx.setEvent(record);
      });
    },
  };
}
