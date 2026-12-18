import { beforeEach, describe, expect, it } from 'vitest';
import {
  computeAnnualSavingsPercent,
  OFFLINE_GRACE_PERIOD_MS,
} from '@/config/proConfig';
import {
  entitlements,
  hasPro,
  isEntitlementProActive,
  useEntitlementStore,
} from './index';

describe('Plan Pro entitlements, offline grace period & Test Mode (Etapa 4)', () => {
  beforeEach(() => {
    useEntitlementStore.getState().resetToFree();
  });

  it('starts in Free mode with core courses accessible and Pro features gated via hasPro()', () => {
    expect(entitlements.getState().plan).toBe('free');
    expect(hasPro('unlimited_hearts')).toBe(false);
    expect(hasPro('certificates')).toBe(false);
    expect(entitlements.canAccessCourse('fundamentos', false)).toBe(true);
    expect(entitlements.canAccessCourse('curso-pro', true)).toBe(false);
    expect(entitlements.shouldConsumeHeart(false)).toBe(true);
    expect(entitlements.shouldConsumeHeart(true)).toBe(false);
  });

  it('unlocks enabled Pro features in Test Mode while keeping ai_tutor_byte disabled', () => {
    const now = Date.now();
    useEntitlementStore.getState().simulatePurchase('pro_anual', now);

    expect(entitlements.getState().plan).toBe('pro');
    expect(hasPro('unlimited_hearts', now)).toBe(true);
    expect(hasPro('pro_courses', now)).toBe(true);
    expect(hasPro('certificates', now)).toBe(true);
    expect(hasPro('smart_review', now)).toBe(true);
    expect(hasPro('exclusive_byte_items', now)).toBe(true);
    // Prepared but intentionally disabled until future release
    expect(hasPro('ai_tutor_byte', now)).toBe(false);
    expect(entitlements.shouldConsumeHeart(false)).toBe(false);
  });

  it('respects cancelled-until-end-date and reverts to Free upon expiration', () => {
    const now = 1_700_000_000_000;
    useEntitlementStore.getState().simulatePurchase('pro_mensual', now);
    useEntitlementStore.getState().simulateCancel(now);

    const cancelled = useEntitlementStore.getState();
    expect(cancelled.status).toBe('cancelled');
    expect(cancelled.willRenew).toBe(false);
    expect(hasPro('unlimited_hearts', now + 1000)).toBe(true);

    // After expiration date -> reverts to Free
    const afterExpiry = (cancelled.expiresAt ?? now) + 1000;
    expect(hasPro('unlimited_hearts', afterExpiry)).toBe(false);

    useEntitlementStore.getState().simulateExpire(now);
    expect(entitlements.getState().plan).toBe('free');
  });

  it('enforces the 72-hour offline cache grace period for live entitlements', () => {
    const verifiedAt = 1_700_000_000_000;
    const liveSnap = {
      plan: 'pro' as const,
      status: 'active' as const,
      activeProductId: 'pro_anual' as const,
      expiresAt: verifiedAt + 365 * 24 * 60 * 60 * 1000,
      willRenew: true,
      lastVerifiedAt: verifiedAt,
      mode: 'live' as const,
    };

    // Offline within 72h -> still Pro
    expect(
      isEntitlementProActive(liveSnap, verifiedAt + OFFLINE_GRACE_PERIOD_MS - 60_000, false)
    ).toBe(true);

    // Offline past 72h -> grace period expired until next online check
    expect(
      isEntitlementProActive(liveSnap, verifiedAt + OFFLINE_GRACE_PERIOD_MS + 60_000, false)
    ).toBe(false);

    // Online again -> immediately Pro
    expect(
      isEntitlementProActive(liveSnap, verifiedAt + OFFLINE_GRACE_PERIOD_MS + 60_000, true)
    ).toBe(true);
  });

  it('calculates real annual savings percentage strictly from store prices', () => {
    // 14.90 * 12 = 178.80; (178.80 - 119.00) / 178.80 = 33.44% -> 33%
    expect(computeAnnualSavingsPercent(14.9, 119.0)).toBe(33);
    expect(computeAnnualSavingsPercent(10, 120)).toBe(0);
    expect(computeAnnualSavingsPercent(0, 100)).toBe(0);
  });
});
