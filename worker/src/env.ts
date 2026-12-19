/**
 * Cloudflare Worker environment bindings & secrets.
 * All sensitive credentials MUST be stored via `wrangler secret put` and NEVER committed to Git.
 */
export interface WorkerEnv {
  FIREBASE_PROJECT_ID: string;
  /** Optional numeric Google Cloud project number used to strictly verify Firebase App Check `iss`/`aud`. */
  FIREBASE_PROJECT_NUMBER?: string;
  FIREBASE_CLIENT_EMAIL: string;
  FIREBASE_PRIVATE_KEY: string;
  REVENUECAT_WEBHOOK_AUTH: string;
  REVENUECAT_API_KEY?: string;
  MERCADOPAGO_ACCESS_TOKEN: string;
  MERCADOPAGO_WEBHOOK_SECRET: string;
  ALLOWED_ORIGIN?: string;
}
