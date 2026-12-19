import { beforeEach, describe, expect, it } from 'vitest';
import { OFFLINE_GRACE_PERIOD_MS } from '@/config/proConfig';
import {
  normalizeEntitlementDoc,
  subscriptionManager,
  type FirestoreEntitlementDoc,
} from '@/core/billing';
import { isEntitlementProActive, useEntitlementStore } from '@/core/store/useEntitlementStore';
import { useProfileStore } from '@/core/store/useProfileStore';
import { mergeProgressDocs } from '@/core/sync/conflictResolver';
import type { CloudProgressDoc } from '@/core/sync/types';

describe('Etapa 1 — SubscriptionManager, Entitlements & Safe Profile Linking', () => {
  beforeEach(() => {
    subscriptionManager.stop();
    useEntitlementStore.getState().resetToFree();
    useEntitlementStore.setState({ uid: null, mode: 'live' });
    useProfileStore.setState({ profiles: [], activeProfileId: null });
  });

  it('1. Usuario gratuito (sin cuenta y con cuenta gratuita): plan free y cero beneficios Pro', () => {
    expect(subscriptionManager.getPlan()).toBe('free');
    expect(subscriptionManager.isProActive()).toBe(false);
    expect(subscriptionManager.hasBenefit('unlimited_hearts')).toBe(false);
    expect(subscriptionManager.getAvailableBenefits()).toEqual([]);

    const now = Date.now();
    useEntitlementStore.getState().applyCloudEntitlement(
      'uid-free-1',
      normalizeEntitlementDoc({ plan: 'free', status: 'free' }, now),
      now
    );

    expect(subscriptionManager.getPlan(now, true)).toBe('free');
    expect(subscriptionManager.hasBenefit('certificates', now, true)).toBe(false);
  });

  it('2. Usuario Pro (active y trialing): habilita beneficios centralizados de proConfig', () => {
    const now = 1_750_000_000_000;
    const proDoc: FirestoreEntitlementDoc = {
      plan: 'pro',
      status: 'active',
      provider: 'mercadopago',
      productId: 'pro_anual',
      expiresAt: now + 30 * 24 * 60 * 60 * 1000,
      willRenew: true,
      updatedAt: now,
    };

    useEntitlementStore.getState().applyCloudEntitlement('uid-pro-1', proDoc, now);

    expect(subscriptionManager.getPlan(now, true)).toBe('pro');
    expect(subscriptionManager.isProActive(now, true)).toBe(true);
    expect(subscriptionManager.hasBenefit('unlimited_hearts', now, true)).toBe(true);
    expect(subscriptionManager.hasBenefit('certificates', now, true)).toBe(true);
    expect(subscriptionManager.hasBenefit('smart_review', now, true)).toBe(true);
    expect(subscriptionManager.hasBenefit('ai_tutor_byte', now, true)).toBe(false); // disabled in proConfig

    // Trialing also grants Pro
    useEntitlementStore.getState().applyCloudEntitlement(
      'uid-pro-1',
      { ...proDoc, status: 'trialing' },
      now
    );
    expect(subscriptionManager.isProActive(now, true)).toBe(true);
  });

  it('3. Usuario Pro sin conexión: mantiene acceso dentro de 72h y bloquea tras superar 72h', () => {
    const verifiedAt = 1_750_000_000_000;
    useEntitlementStore.getState().applyCloudEntitlement(
      'uid-pro-offline',
      {
        plan: 'pro',
        status: 'active',
        provider: 'google_play',
        productId: 'pro_mensual',
        expiresAt: verifiedAt + 20 * 24 * 60 * 60 * 1000,
        willRenew: true,
        updatedAt: verifiedAt,
      },
      verifiedAt
    );

    const withinGrace = verifiedAt + OFFLINE_GRACE_PERIOD_MS - 60_000;
    expect(subscriptionManager.isProActive(withinGrace, false)).toBe(true);

    const beyondGrace = verifiedAt + OFFLINE_GRACE_PERIOD_MS + 60_000;
    expect(subscriptionManager.isProActive(beyondGrace, false)).toBe(false);
    expect(subscriptionManager.getPlan(beyondGrace, false)).toBe('free');
  });

  it('4. Suscripción vencida: revoca Pro por expiresAt pasado o status expired', () => {
    const now = 1_750_000_000_000;
    useEntitlementStore.getState().applyCloudEntitlement(
      'uid-expired',
      {
        plan: 'pro',
        status: 'cancelled',
        provider: 'app_store',
        productId: 'pro_mensual',
        expiresAt: now - 10_000,
        willRenew: false,
        updatedAt: now - 20_000,
      },
      now
    );
    expect(subscriptionManager.isProActive(now, true)).toBe(false);

    useEntitlementStore.getState().applyCloudEntitlement(
      'uid-expired',
      {
        plan: 'pro',
        status: 'expired',
        provider: 'app_store',
        productId: 'pro_mensual',
        expiresAt: now + 100_000,
        willRenew: false,
        updatedAt: now,
      },
      now
    );
    expect(subscriptionManager.isProActive(now, true)).toBe(false);
  });

  it('5 y 6. Perfil local vinculado y cuenta Google existente: vincula sin perder datos ni duplicar', () => {
    const created = useProfileStore.getState().createProfile({
      name: 'Eduardo',
      goal: 'projects',
      experienceLevel: 'basics',
      dailyGoalXp: 50,
    });

    // Link active local profile to Google UID
    const firstLink = useProfileStore.getState().linkProfileToGoogle({
      uid: 'google-uid-1',
      email: 'eduardo@example.com',
      displayName: 'Eduardo',
    });
    expect(firstLink.status).toBe('linked_active');
    expect(useProfileStore.getState().profiles).toHaveLength(1);
    expect(useProfileStore.getState().profiles[0].id).toBe(created.id);
    expect(useProfileStore.getState().profiles[0].linkedUid).toBe('google-uid-1');
    expect(useProfileStore.getState().profiles[0].linkedEmail).toBe('eduardo@example.com');

    // Re-linking same Google account reuses existing profile without creating a duplicate
    const secondLink = useProfileStore.getState().linkProfileToGoogle({
      uid: 'google-uid-1',
      email: 'eduardo@example.com',
    });
    expect(secondLink.status).toBe('existing_linked');
    expect(useProfileStore.getState().profiles).toHaveLength(1);
  });

  it('7. Prevención de duplicados y conflicto con otra cuenta Google distinta', () => {
    useProfileStore.getState().createProfile({
      name: 'Cuenta A',
      goal: 'career',
      experienceLevel: 'zero',
      dailyGoalXp: 30,
      linkedUid: 'google-uid-A',
      linkedEmail: 'a@example.com',
    });

    // Attempting to link a different Google UID onto a profile already owned by google-uid-A must warn/block
    const conflict = useProfileStore.getState().linkProfileToGoogle({
      uid: 'google-uid-B',
      email: 'b@example.com',
    });
    expect(conflict.status).toBe('conflict_different_account');
    expect(useProfileStore.getState().profiles).toHaveLength(1);
    expect(useProfileStore.getState().profiles[0].linkedUid).toBe('google-uid-A');
  });

  it('8. Conflictos de sincronización: combina progreso de dos dispositivos sin perder lecciones ni XP', () => {
    const localProgress: CloudProgressDoc = {
      activeCourseId: 'fundamentos',
      xp: 180,
      dailyXp: 40,
      dailyXpDate: '2026-12-18',
      streakDays: 2,
      streakFreezes: 1,
      lastActiveDate: '2026-12-18',
      activeDaysHistory: ['2026-12-17', '2026-12-18'],
      frozenDaysHistory: [],
      gems: 60,
      completedLessons: {
        'fund-u1-l1': { completedAt: '2026-12-17', bestAccuracy: 90, completions: 1, masteryLevel: 1 },
      },
      claimedChests: ['chest-1'],
      unlockedAchievements: ['first_lesson'],
      reviewQueue: {},
      reviewsCompletedCount: 2,
      updatedAt: 2000,
    };

    const cloudProgress: CloudProgressDoc = {
      ...localProgress,
      xp: 240,
      gems: 95,
      completedLessons: {
        'fund-u1-l1': { completedAt: '2026-12-17', bestAccuracy: 100, completions: 2, masteryLevel: 2 },
        'fund-u1-l2': { completedAt: '2026-12-18', bestAccuracy: 95, completions: 1, masteryLevel: 1 },
      },
      claimedChests: ['chest-1', 'chest-2'],
      unlockedAchievements: ['first_lesson', 'perfect_score'],
      updatedAt: 1500,
    };

    const merged = mergeProgressDocs(localProgress, cloudProgress, new Date('2026-12-18T12:00:00'));
    expect(merged.xp).toBe(240);
    expect(merged.gems).toBe(95);
    expect(Object.keys(merged.completedLessons).sort()).toEqual([
      'fund-u1-l1',
      'fund-u1-l2',
    ]);
    expect(merged.completedLessons['fund-u1-l1'].masteryLevel).toBe(2);
  });

  it('9. Cambio de usuario: usuario B nunca hereda permisos Pro del usuario A', () => {
    const now = 1_750_000_000_000;
    subscriptionManager.start('user-A');
    useEntitlementStore.getState().applyCloudEntitlement(
      'user-A',
      {
        plan: 'pro',
        status: 'active',
        provider: 'mercadopago',
        productId: 'pro_anual',
        expiresAt: now + 365 * 24 * 60 * 60 * 1000,
        willRenew: true,
        updatedAt: now,
      },
      now
    );
    expect(subscriptionManager.isProActive(now, true)).toBe(true);

    // Switch to user B -> clears user A's Pro immediately
    subscriptionManager.start('user-B');
    expect(subscriptionManager.getPlan(now, true)).toBe('free');
    expect(subscriptionManager.isProActive(now, true)).toBe(false);
    expect(useEntitlementStore.getState().uid).toBe('user-B');

    // Sign out -> remains free
    subscriptionManager.start(null);
    expect(subscriptionManager.isProActive(now, true)).toBe(false);
  });

  it('10. A3 — Manipular IndexedDB con mode: test o sin lastVerifiedAt NO concede Pro cuando realBillingEnabled es true', () => {
    const now = 1_750_000_000_000;
    const tamperedSnap = {
      plan: 'pro' as const,
      status: 'active' as const,
      provider: 'mercadopago' as const,
      productId: 'pro_anual' as const,
      activeProductId: 'pro_anual' as const,
      expiresAt: now + 365 * 24 * 60 * 60 * 1000,
      willRenew: true,
      lastVerifiedAt: null,
      mode: 'test' as const,
    };

    // En producción (realBillingEnabled = true), mode='test' y lastVerifiedAt=null son rechazados
    expect(isEntitlementProActive(tamperedSnap, now, true, true)).toBe(false);
    expect(isEntitlementProActive(tamperedSnap, now, false, true)).toBe(false);

    // Incluso con lastVerifiedAt falso si mode='test', cuando realBillingEnabled=true no tiene privilegio especial
    const verifiedTampered = {
      ...tamperedSnap,
      status: 'expired' as const,
      lastVerifiedAt: now,
    };
    expect(isEntitlementProActive(verifiedTampered, now, true, true)).toBe(false);
  });

  it('11. B4 — Atrasar el reloj del dispositivo estando offline bloquea el acceso Pro', () => {
    const verifiedAt = 1_750_000_000_000;
    const snap = {
      plan: 'pro' as const,
      status: 'active' as const,
      provider: 'google_play' as const,
      productId: 'pro_mensual' as const,
      activeProductId: 'pro_mensual' as const,
      expiresAt: verifiedAt + 30 * 24 * 60 * 60 * 1000,
      willRenew: true,
      lastVerifiedAt: verifiedAt,
      mode: 'live' as const,
    };

    // Pequeña deriva de reloj de 2 minutos -> permitida
    expect(isEntitlementProActive(snap, verifiedAt - 2 * 60_000, false, true)).toBe(true);

    // Reloj atrasado 10 minutos para intentar extender la ventana offline -> bloqueado
    expect(isEntitlementProActive(snap, verifiedAt - 10 * 60_000, false, true)).toBe(false);
  });
});
