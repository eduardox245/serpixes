import { defineSecret } from 'firebase-functions/params';

/**
 * Firebase Secret Manager declarations for Cloud Functions Gen 2.
 * NEVER hardcode real credentials in code, .env files committed to git, or frontend bundles.
 *
 * Configure via Firebase CLI before deploying (Stage 3+):
 *   firebase functions:secrets:set REVENUECAT_WEBHOOK_AUTH
 *   firebase functions:secrets:set REVENUECAT_API_KEY
 *   firebase functions:secrets:set MERCADOPAGO_ACCESS_TOKEN
 *   firebase functions:secrets:set MERCADOPAGO_WEBHOOK_SECRET
 */
export const REVENUECAT_WEBHOOK_AUTH = defineSecret('REVENUECAT_WEBHOOK_AUTH');
export const REVENUECAT_API_KEY = defineSecret('REVENUECAT_API_KEY');
export const MERCADOPAGO_ACCESS_TOKEN = defineSecret('MERCADOPAGO_ACCESS_TOKEN');
export const MERCADOPAGO_WEBHOOK_SECRET = defineSecret('MERCADOPAGO_WEBHOOK_SECRET');
