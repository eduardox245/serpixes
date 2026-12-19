/**
 * Web Crypto API utilities for Cloudflare Workers:
 * - Google OAuth2 Service Account JWT signing (RS256) without exposing private keys.
 * - In-memory access token caching (~50 min) to stay well under Cloudflare's 10ms CPU limit.
 */

const GOOGLE_OAUTH_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const FIRESTORE_OAUTH_SCOPE = 'https://www.googleapis.com/auth/datastore';

function base64UrlEncodeBytes(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlEncodeJson(obj: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  return base64UrlEncodeBytes(bytes);
}

/**
 * Parses a PEM-encoded PKCS#8 RSA private key (supports both real newlines and escaped `\n`)
 * and imports it into Web Crypto API for RSASSA-PKCS1-v1_5 SHA-256 signing.
 */
export async function importServiceAccountPrivateKey(pem: string): Promise<CryptoKey> {
  const normalized = pem.replace(/\\n/g, '\n').trim();
  const body = normalized
    .replace(/-----BEGIN PRIVATE KEY-----/g, '')
    .replace(/-----END PRIVATE KEY-----/g, '')
    .replace(/\s+/g, '');

  if (!body) {
    throw new Error('Invalid or empty FIREBASE_PRIVATE_KEY PEM');
  }

  const binary = atob(body);
  const der = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    der[i] = binary.charCodeAt(i);
  }

  return crypto.subtle.importKey(
    'pkcs8',
    der.buffer,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );
}

/**
 * Creates a signed RS256 JWT assertion for Google OAuth2 Service Account token exchange.
 */
export async function createGoogleServiceAccountJwt(params: {
  clientEmail: string;
  privateKeyPem: string;
  scope?: string;
  nowSeconds?: number;
}): Promise<string> {
  const iat = params.nowSeconds ?? Math.floor(Date.now() / 1000);
  const exp = iat + 3600;

  const headerB64 = base64UrlEncodeJson({ alg: 'RS256', typ: 'JWT' });
  const claimB64 = base64UrlEncodeJson({
    iss: params.clientEmail,
    sub: params.clientEmail,
    aud: GOOGLE_OAUTH_TOKEN_URL,
    scope: params.scope ?? FIRESTORE_OAUTH_SCOPE,
    iat,
    exp,
  });

  const signingInput = `${headerB64}.${claimB64}`;
  const key = await importServiceAccountPrivateKey(params.privateKeyPem);
  const signatureBuffer = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    key,
    new TextEncoder().encode(signingInput)
  );
  const sigB64 = base64UrlEncodeBytes(new Uint8Array(signatureBuffer));
  return `${signingInput}.${sigB64}`;
}

export interface GoogleOAuthTokenProvider {
  getAccessToken(): Promise<string>;
  clearCache(): void;
}

/**
 * Exchanges a Web Crypto RS256 Service Account JWT for a short-lived Google OAuth2
 * Bearer token scoped strictly to `https://www.googleapis.com/auth/datastore`.
 * Caches the token in isolate memory with a 5-minute safety margin before expiration.
 */
export function createGoogleOAuthTokenProvider(params: {
  clientEmail: string;
  privateKeyPem: string;
  fetchFn?: typeof fetch;
  nowMs?: () => number;
}): GoogleOAuthTokenProvider {
  const fetchFn = params.fetchFn ?? ((...args) => fetch(...args));
  const nowMs = params.nowMs ?? (() => Date.now());

  let cachedToken: string | null = null;
  let cachedExpiresAtMs = 0;

  return {
    async getAccessToken(): Promise<string> {
      const now = nowMs();
      if (cachedToken && now < cachedExpiresAtMs - 5 * 60 * 1000) {
        return cachedToken;
      }

      if (!params.clientEmail || !params.privateKeyPem) {
        throw new Error('Missing Firebase Service Account credentials for OAuth2');
      }

      const assertion = await createGoogleServiceAccountJwt({
        clientEmail: params.clientEmail,
        privateKeyPem: params.privateKeyPem,
        nowSeconds: Math.floor(now / 1000),
      });

      const body = new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion,
      });

      const resp = await fetchFn(GOOGLE_OAUTH_TOKEN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      if (!resp.ok) {
        // Never leak private key or assertion in error messages
        throw new Error(`Google OAuth2 token exchange failed with HTTP ${resp.status}`);
      }

      const json = (await resp.json()) as {
        access_token?: string;
        expires_in?: number;
      };

      if (!json.access_token) {
        throw new Error('Google OAuth2 response missing access_token');
      }

      const expiresInSec = Number(json.expires_in ?? 3600);
      cachedToken = json.access_token;
      cachedExpiresAtMs = now + expiresInSec * 1000;
      return cachedToken;
    },

    clearCache(): void {
      cachedToken = null;
      cachedExpiresAtMs = 0;
    },
  };
}
