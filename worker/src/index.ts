import type { BillingPersistence } from '../../functions/src/types';
import {
  createRevenueCatApiClient,
  handleRevenueCatWebhook,
  type RevenueCatApiClient,
  type RevenueCatWebhookBody,
} from '../../functions/src/providers/revenueCat';
import {
  createMercadoPagoApiClient,
  handleCreateMercadoPagoCheckout,
  handleMercadoPagoWebhook,
  type MercadoPagoApiClient,
  type MercadoPagoWebhookBody,
} from '../../functions/src/providers/mercadoPago';
import type { WorkerEnv } from './env';
import {
  verifyFirebaseAppCheckToken,
  verifyFirebaseIdToken,
  type VerifiedAppCheckToken,
  type VerifiedFirebaseUser,
} from './firebaseJwt';
import { createFirestoreRestBillingPersistence } from './firestoreRestStore';
import { createGoogleOAuthTokenProvider } from './webCrypto';

export interface WorkerRuntimeDeps {
  createPersistence: (env: WorkerEnv) => BillingPersistence;
  createRevenueCatClient: (apiKey: string) => RevenueCatApiClient;
  createMercadoPagoClient: (accessToken: string) => MercadoPagoApiClient;
  verifyIdToken: (token: string, env: WorkerEnv) => Promise<VerifiedFirebaseUser>;
  verifyAppCheck: (token: string, env: WorkerEnv) => Promise<VerifiedAppCheckToken>;
  now?: () => number;
}

function createDefaultDeps(): WorkerRuntimeDeps {
  return {
    createPersistence: (env) => {
      const tokenProvider = createGoogleOAuthTokenProvider({
        clientEmail: env.FIREBASE_CLIENT_EMAIL,
        privateKeyPem: env.FIREBASE_PRIVATE_KEY,
      });
      return createFirestoreRestBillingPersistence({
        projectId: env.FIREBASE_PROJECT_ID,
        tokenProvider,
      });
    },
    createRevenueCatClient: (apiKey) => createRevenueCatApiClient(apiKey),
    createMercadoPagoClient: (accessToken) => createMercadoPagoApiClient(accessToken),
    verifyIdToken: (token, env) =>
      verifyFirebaseIdToken({
        token,
        projectId: env.FIREBASE_PROJECT_ID,
      }),
    verifyAppCheck: (token, env) =>
      verifyFirebaseAppCheckToken({
        token,
        projectId: env.FIREBASE_PROJECT_ID,
        projectNumber: env.FIREBASE_PROJECT_NUMBER,
      }),
  };
}

function corsHeaders(env: WorkerEnv): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Firebase-AppCheck',
  };
}

function jsonResponse(
  status: number,
  body: Record<string, unknown>,
  env: WorkerEnv
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(env),
    },
  });
}

async function parseJsonBody<T>(request: Request): Promise<T | null> {
  try {
    const text = await request.text();
    if (!text.trim()) return {} as T;
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

/**
 * Factory for the Cloudflare Worker fetch handler.
 * Accepts optional dependency overrides for deterministic unit & security testing.
 */
export function createWorkerHandler(depsOverride?: Partial<WorkerRuntimeDeps>) {
  const deps: WorkerRuntimeDeps = {
    ...createDefaultDeps(),
    ...depsOverride,
  };

  return {
    async fetch(request: Request, env: WorkerEnv): Promise<Response> {
      const url = new URL(request.url);
      const pathname = url.pathname.replace(/\/+$/, '') || '/';

      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders(env) });
      }

      // GET /health — Never exposes secrets, project IDs, or internal diagnostics
      if (pathname === '/health') {
        if (request.method !== 'GET') {
          return jsonResponse(405, { error: 'Method Not Allowed' }, env);
        }
        return jsonResponse(
          200,
          { ok: true, service: 'serpixes-billing-worker' },
          env
        );
      }

      // POST /revenueCatWebhook
      if (pathname === '/revenueCatWebhook') {
        if (request.method !== 'POST') {
          return jsonResponse(405, { error: 'Method Not Allowed' }, env);
        }
        const body = await parseJsonBody<RevenueCatWebhookBody>(request);
        if (body === null) {
          return jsonResponse(400, { error: 'Invalid JSON payload' }, env);
        }

        const persistence = deps.createPersistence(env);
        const apiClient = env.REVENUECAT_API_KEY
          ? deps.createRevenueCatClient(env.REVENUECAT_API_KEY)
          : undefined;

        const result = await handleRevenueCatWebhook({
          authHeader: request.headers.get('authorization') ?? undefined,
          expectedAuthSecret: env.REVENUECAT_WEBHOOK_AUTH,
          body,
          persistence,
          apiClient,
          now: deps.now?.(),
        });

        return jsonResponse(result.statusCode, result.body, env);
      }

      // POST /mercadoPagoWebhook
      if (pathname === '/mercadoPagoWebhook') {
        if (request.method !== 'POST') {
          return jsonResponse(405, { error: 'Method Not Allowed' }, env);
        }
        const body = await parseJsonBody<MercadoPagoWebhookBody>(request);
        if (body === null) {
          return jsonResponse(400, { error: 'Invalid JSON payload' }, env);
        }

        const persistence = deps.createPersistence(env);
        const apiClient = deps.createMercadoPagoClient(env.MERCADOPAGO_ACCESS_TOKEN);
        const queryDataId = url.searchParams.get('data.id') ?? undefined;

        const result = await handleMercadoPagoWebhook({
          xSignature: request.headers.get('x-signature') ?? undefined,
          xRequestId: request.headers.get('x-request-id') ?? undefined,
          queryDataId,
          body,
          webhookSecret: env.MERCADOPAGO_WEBHOOK_SECRET,
          apiClient,
          persistence,
          now: deps.now?.(),
        });

        return jsonResponse(result.statusCode, result.body, env);
      }

      // POST /createMercadoPagoCheckout (Requires Firebase Auth + Firebase App Check)
      if (pathname === '/createMercadoPagoCheckout') {
        if (request.method !== 'POST') {
          return jsonResponse(405, { error: 'Method Not Allowed' }, env);
        }
        const body = await parseJsonBody<{ productId?: string; backUrl?: string }>(request);
        if (body === null) {
          return jsonResponse(400, { error: 'Invalid JSON payload' }, env);
        }

        // 1. Verify Firebase App Check cryptographically (never trust raw header presence)
        const appCheckHeader = request.headers.get('x-firebase-appcheck') ?? '';
        let appCheckVerified = false;
        if (appCheckHeader) {
          try {
            await deps.verifyAppCheck(appCheckHeader, env);
            appCheckVerified = true;
          } catch {
            appCheckVerified = false;
          }
        }

        // 2. Verify Firebase Auth ID Token cryptographically (RS256)
        const authHeader = request.headers.get('authorization') ?? '';
        const idToken = authHeader.startsWith('Bearer ')
          ? authHeader.slice('Bearer '.length).trim()
          : '';
        let authenticatedUid: string | null = null;
        let payerEmail: string | null = null;
        if (idToken) {
          try {
            const verifiedUser = await deps.verifyIdToken(idToken, env);
            authenticatedUid = verifiedUser.uid;
            payerEmail = verifiedUser.email;
          } catch {
            authenticatedUid = null;
          }
        }

        const persistence = deps.createPersistence(env);
        const apiClient = deps.createMercadoPagoClient(env.MERCADOPAGO_ACCESS_TOKEN);

        const result = await handleCreateMercadoPagoCheckout({
          authenticatedUid,
          payerEmail,
          appCheckVerified,
          productId: body.productId,
          backUrl: body.backUrl,
          apiClient,
          persistence,
          now: deps.now?.(),
        });

        return jsonResponse(result.statusCode, result.body, env);
      }

      return jsonResponse(404, { error: 'Not Found' }, env);
    },
  };
}

const defaultWorker = createWorkerHandler();
export default defaultWorker;
