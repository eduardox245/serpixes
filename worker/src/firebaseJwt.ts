import {
  createRemoteJWKSet,
  jwtVerify,
  type JWTVerifyGetKey,
  type KeyLike,
} from 'jose';

export const FIREBASE_AUTH_JWKS_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
export const FIREBASE_APPCHECK_JWKS_URL =
  'https://firebaseappcheck.googleapis.com/v1/jwks';

const CLOCK_TOLERANCE_SECONDS = 60;

let cachedAuthJwks: JWTVerifyGetKey | null = null;
let cachedAppCheckJwks: JWTVerifyGetKey | null = null;

function getFirebaseAuthJwks(): JWTVerifyGetKey {
  if (!cachedAuthJwks) {
    cachedAuthJwks = createRemoteJWKSet(new URL(FIREBASE_AUTH_JWKS_URL));
  }
  return cachedAuthJwks;
}

function getFirebaseAppCheckJwks(): JWTVerifyGetKey {
  if (!cachedAppCheckJwks) {
    cachedAppCheckJwks = createRemoteJWKSet(new URL(FIREBASE_APPCHECK_JWKS_URL));
  }
  return cachedAppCheckJwks;
}

export interface VerifiedFirebaseUser {
  uid: string;
  email: string | null;
  authTimeSeconds: number;
  issuedAtSeconds: number;
  expiresAtSeconds: number;
}

export interface VerifiedAppCheckToken {
  appId: string;
  issuer: string;
  audiences: string[];
  expiresAtSeconds: number;
}

/**
 * Verifies a Firebase Authentication ID Token (RS256) using Google's official JWKS.
 * Checks:
 * - RS256 cryptographic signature
 * - `iss` === `https://securetoken.google.com/<projectId>`
 * - `aud` === `<projectId>`
 * - `exp` (not expired)
 * - `iat` (must be in the past within clock skew tolerance)
 * - `sub` (non-empty Firebase UID <= 128 chars)
 * - Optional `checkRevoked` callback comparing `auth_time` against server `tokensValidAfterTime`.
 *
 * NOTE on revocation: Stateless JWKS verification matches `firebase-admin`
 * `verifyIdToken(token, false)`. Full session revocation (`checkRevoked: true`)
 * requires passing `getTokensValidAfterSeconds` backed by Identity Toolkit `accounts:lookup`.
 */
export async function verifyFirebaseIdToken(params: {
  token: string;
  projectId: string;
  keyOrResolver?: KeyLike | JWTVerifyGetKey;
  nowSeconds?: number;
  getTokensValidAfterSeconds?: (uid: string) => Promise<number | null>;
}): Promise<VerifiedFirebaseUser> {
  const token = params.token.trim();
  const projectId = params.projectId.trim();
  if (!token) {
    throw new Error('Missing Firebase ID token');
  }
  if (!projectId) {
    throw new Error('Missing FIREBASE_PROJECT_ID configuration');
  }

  const nowSec = params.nowSeconds ?? Math.floor(Date.now() / 1000);
  const key = params.keyOrResolver ?? getFirebaseAuthJwks();

  const { payload } = await jwtVerify(
    token,
    key as JWTVerifyGetKey,
    {
      algorithms: ['RS256'],
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
      currentDate: new Date(nowSec * 1000),
      clockTolerance: CLOCK_TOLERANCE_SECONDS,
    }
  );

  const sub = typeof payload.sub === 'string' ? payload.sub.trim() : '';
  if (!sub || sub.length > 128) {
    throw new Error('Firebase ID token has invalid or empty sub (UID)');
  }

  const iat = typeof payload.iat === 'number' ? payload.iat : NaN;
  const exp = typeof payload.exp === 'number' ? payload.exp : NaN;
  const authTime =
    typeof payload.auth_time === 'number' ? payload.auth_time : iat;

  if (!Number.isFinite(iat) || iat > nowSec + CLOCK_TOLERANCE_SECONDS) {
    throw new Error('Firebase ID token iat is invalid or in the future');
  }
  if (!Number.isFinite(exp) || exp <= nowSec - CLOCK_TOLERANCE_SECONDS) {
    throw new Error('Firebase ID token is expired');
  }
  if (!Number.isFinite(authTime) || authTime > nowSec + CLOCK_TOLERANCE_SECONDS) {
    throw new Error('Firebase ID token auth_time is in the future');
  }

  if (params.getTokensValidAfterSeconds) {
    const validAfter = await params.getTokensValidAfterSeconds(sub);
    if (validAfter !== null && authTime < validAfter) {
      throw new Error('Firebase ID token has been revoked');
    }
  }

  const email = typeof payload.email === 'string' ? payload.email : null;

  return {
    uid: sub,
    email,
    authTimeSeconds: authTime,
    issuedAtSeconds: iat,
    expiresAtSeconds: exp,
  };
}

/**
 * Verifies a Firebase App Check JWT (RS256) using Google's official App Check JWKS.
 * Checks:
 * - RS256 cryptographic signature
 * - `iss` matches `https://firebaseappcheck.googleapis.com/<projectNumber>` (or prefix if number not set)
 * - `aud` contains `projects/<projectNumber>` or `projects/<projectId>`
 * - `exp` (not expired) and `iat` (not in the future)
 * - `sub` (non-empty Firebase App ID)
 */
export async function verifyFirebaseAppCheckToken(params: {
  token: string;
  projectId: string;
  projectNumber?: string;
  keyOrResolver?: KeyLike | JWTVerifyGetKey;
  nowSeconds?: number;
}): Promise<VerifiedAppCheckToken> {
  const token = params.token.trim();
  const projectId = params.projectId.trim();
  const projectNumber = params.projectNumber?.trim() || '';

  if (!token) {
    throw new Error('Missing Firebase App Check token');
  }
  if (!projectId) {
    throw new Error('Missing FIREBASE_PROJECT_ID configuration');
  }

  const nowSec = params.nowSeconds ?? Math.floor(Date.now() / 1000);
  const key = params.keyOrResolver ?? getFirebaseAppCheckJwks();

  const { payload } = await jwtVerify(
    token,
    key as JWTVerifyGetKey,
    {
      algorithms: ['RS256'],
      currentDate: new Date(nowSec * 1000),
      clockTolerance: CLOCK_TOLERANCE_SECONDS,
    }
  );

  const iss = typeof payload.iss === 'string' ? payload.iss.trim() : '';
  if (projectNumber) {
    if (iss !== `https://firebaseappcheck.googleapis.com/${projectNumber}`) {
      throw new Error('App Check token issuer does not match project number');
    }
  } else if (!iss.startsWith('https://firebaseappcheck.googleapis.com/')) {
    throw new Error('App Check token issuer is invalid');
  }

  const audiences = Array.isArray(payload.aud)
    ? payload.aud.map((a) => String(a))
    : typeof payload.aud === 'string'
    ? [payload.aud]
    : [];

  const expectedProjectIdAud = `projects/${projectId}`;
  const expectedProjectNumAud = projectNumber ? `projects/${projectNumber}` : '';
  const audMatch = audiences.some(
    (a) => a === expectedProjectIdAud || (expectedProjectNumAud !== '' && a === expectedProjectNumAud)
  );
  if (!audMatch) {
    throw new Error('App Check token audience does not match Firebase project');
  }

  const sub = typeof payload.sub === 'string' ? payload.sub.trim() : '';
  if (!sub) {
    throw new Error('App Check token missing sub (Firebase App ID)');
  }

  const iat = typeof payload.iat === 'number' ? payload.iat : NaN;
  const exp = typeof payload.exp === 'number' ? payload.exp : NaN;
  if (!Number.isFinite(iat) || iat > nowSec + CLOCK_TOLERANCE_SECONDS) {
    throw new Error('App Check token iat is invalid or in the future');
  }
  if (!Number.isFinite(exp) || exp <= nowSec - CLOCK_TOLERANCE_SECONDS) {
    throw new Error('App Check token is expired');
  }

  return {
    appId: sub,
    issuer: iss,
    audiences,
    expiresAtSeconds: exp,
  };
}
