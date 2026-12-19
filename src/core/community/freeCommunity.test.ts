import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { COURSE_CONFIGS } from '@content/catalog';
import { checkUserInviteAuthorization } from '@/core/auth/accessControlService';
import {
  loadProgressSnapshotForOwner,
  switchLocalProgressAccount,
  toProgressOwnerKey,
} from '@/core/storage/accountProgressVault';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { mergeProgressDocs } from '@/core/sync/conflictResolver';
import type { CloudProgressDoc } from '@/core/sync/types';

describe('Serpixes Edición Educativa Gratuita — Pruebas Obligatorias', () => {
  beforeEach(async () => {
    useProfileStore.setState({ profiles: [], activeProfileId: null });
    useProgressStore.getState().resetProgress();
    await switchLocalProgressAccount(null);
  });

  it('1 y 2. Registro de usuario local e inicio de sesión con vinculación estable por Firebase UID', () => {
    const created = useProfileStore.getState().createProfile({
      name: 'Eduardo',
      goal: 'projects',
      experienceLevel: 'zero',
      dailyGoalXp: 50,
    });
    expect(useProfileStore.getState().profiles).toHaveLength(1);

    const linked = useProfileStore.getState().linkProfileToGoogle({
      uid: 'uid-eduardo-1',
      email: 'eduardo@example.com',
      displayName: 'Eduardo',
    });
    expect(linked.status).toBe('linked_active');
    expect(useProfileStore.getState().profiles[0].id).toBe(created.id);
    expect(useProfileStore.getState().profiles[0].linkedUid).toBe('uid-eduardo-1');
  });

  it('3, 12 y 13. Cierre de sesión, cambio de cuenta y separación estricta de progreso por UID sin borrar datos locales', async () => {
    // Cuenta A completa una lección y gana XP
    await switchLocalProgressAccount('uid-cuenta-A');
    useProgressStore.getState().recordLessonCompleted({
      lessonId: 'fund-u1-l1',
      earnedXp: 120,
      accuracy: 100,
      earnedGems: 20,
    });
    expect(useProgressStore.getState().xp).toBe(120);

    // Al cambiar a Cuenta B, Cuenta A queda guardada en IndexedDB y Cuenta B empieza limpia
    await switchLocalProgressAccount('uid-cuenta-B');
    expect(useProgressStore.getState().xp).toBe(0);
    expect(Object.keys(useProgressStore.getState().completedLessons)).toHaveLength(0);

    // Cuenta B completa su propia lección
    useProgressStore.getState().recordLessonCompleted({
      lessonId: 'py-u1-l1',
      earnedXp: 60,
      accuracy: 90,
      earnedGems: 10,
    });
    expect(useProgressStore.getState().xp).toBe(60);

    // Cierre de sesión (vuelve a guest): NO borra los datos de Cuenta A ni de Cuenta B
    await switchLocalProgressAccount(null);
    const savedA = await loadProgressSnapshotForOwner(toProgressOwnerKey('uid-cuenta-A'));
    const savedB = await loadProgressSnapshotForOwner(toProgressOwnerKey('uid-cuenta-B'));
    expect(savedA?.xp).toBe(120);
    expect(savedB?.xp).toBe(60);

    // Volver a iniciar sesión con Cuenta A restaura exactamente sus 120 XP
    await switchLocalProgressAccount('uid-cuenta-A');
    expect(useProgressStore.getState().xp).toBe(120);
    expect(useProgressStore.getState().completedLessons['fund-u1-l1']).toBeDefined();
    expect(useProgressStore.getState().completedLessons['py-u1-l1']).toBeUndefined();
  });

  it('4 y 5. Sistema de invitaciones Spark: autoriza correos invitados y bloquea no autorizados', async () => {
    const invitedDoc = await checkUserInviteAuthorization('Amigo@Example.com', {
      fetchInviteDoc: async (emailLower) =>
        emailLower === 'amigo@example.com' ? { enabled: true } : null,
    });
    expect(invitedDoc).toBe('authorized');

    const uninvited = await checkUserInviteAuthorization('intruso@example.com', {
      fetchInviteDoc: async () => null,
    });
    expect(uninvited).toBe('unauthorized');

    const disabledInvite = await checkUserInviteAuthorization('revocado@example.com', {
      fetchInviteDoc: async () => ({ enabled: false }),
    });
    expect(disabledInvite).toBe('unauthorized');

    const deniedByRules = await checkUserInviteAuthorization('bloqueado@example.com', {
      fetchInviteDoc: async () => {
        throw { code: 'permission-denied' };
      },
    });
    expect(deniedByRules).toBe('unauthorized');
  });

  it('6 y 7. Reglas de Firestore garantizan acceso solo a datos propios autorizados y bloquean acceso ajenos/listados', () => {
    const rules = fs.readFileSync(path.resolve(__dirname, '../../../firestore.rules'), 'utf8');

    // Autorización por invitación en servidor (Firestore Rules)
    expect(rules).toContain('function isAuthorizedUser()');
    expect(rules).toContain('request.auth.token.email_verified == true');
    expect(rules).toMatch(
      /match\s+\/authorized_users\/\{email\}\s*\{[\s\S]*?allow\s+get:[\s\S]*?allow\s+list,\s*write:\s*if\s+false;/
    );

    // Separación estricta por UID + invitación en perfil, progreso y ajustes
    expect(rules).toMatch(
      /match\s+\/users\/\{uid\}\/progress\/\{docId\}\s*\{[\s\S]*?allow\s+read:\s*if\s+isOwner\(uid\)\s*&&\s*isAuthorizedUser\(\);/
    );
    expect(rules).toMatch(
      /match\s+\/users\/\{uid\}\/profile\/\{docId\}\s*\{[\s\S]*?allow\s+read:\s*if\s+isOwner\(uid\)\s*&&\s*isAuthorizedUser\(\);/
    );
    expect(rules).toMatch(
      /match\s+\/users\/\{uid\}\/settings\/\{docId\}\s*\{[\s\S]*?allow\s+read:\s*if\s+isOwner\(uid\)\s*&&\s*isAuthorizedUser\(\);/
    );

    // Denegación por defecto y ausencia de colecciones de facturación
    expect(rules).toMatch(/match\s+\/\{document=\*\*\}\s*\{[\s\S]*?allow\s+read,\s*write:\s*if\s+false;/);
    expect(rules).not.toContain('checkout_sessions');
    expect(rules).not.toContain('billing_events');
    expect(rules).not.toContain('entitlements');
  });

  it('8, 9, 10 y 11. Progreso local, modo sin conexión y recuperación con resolución determinista de conflictos', async () => {
    // Offline invite check falls back gracefully without locking out local study
    const offlineStatus = await checkUserInviteAuthorization('amigo@example.com', {
      fetchInviteDoc: async () => {
        throw new Error('Failed to get document because the client is offline.');
      },
    });
    expect(offlineStatus).toBe('offline');

    // Progreso offline + progreso en nube en otro dispositivo -> merge sin pérdida ni sobrescritura antigua
    const localOffline: CloudProgressDoc = {
      activeCourseId: 'python',
      xp: 220,
      dailyXp: 50,
      dailyXpDate: '2026-12-18',
      streakDays: 3,
      streakFreezes: 1,
      lastActiveDate: '2026-12-18',
      activeDaysHistory: ['2026-12-16', '2026-12-17', '2026-12-18'],
      frozenDaysHistory: [],
      gems: 80,
      completedLessons: {
        'fund-u1-l1': { completedAt: '2026-12-16', bestAccuracy: 95, completions: 1, masteryLevel: 1 },
        'py-u1-l1': { completedAt: '2026-12-18', bestAccuracy: 100, completions: 1, masteryLevel: 2 },
      },
      claimedChests: ['c1'],
      unlockedAchievements: ['first_lesson'],
      reviewQueue: {},
      reviewsCompletedCount: 3,
      updatedAt: 2000,
    };

    const olderCloud: CloudProgressDoc = {
      ...localOffline,
      xp: 150,
      gems: 90,
      completedLessons: {
        'fund-u1-l1': { completedAt: '2026-12-16', bestAccuracy: 100, completions: 2, masteryLevel: 2 },
        'fund-u1-l2': { completedAt: '2026-12-17', bestAccuracy: 85, completions: 1, masteryLevel: 1 },
      },
      claimedChests: ['c1', 'c2'],
      unlockedAchievements: ['first_lesson', 'streak_3'],
      updatedAt: 1000,
    };

    const merged = mergeProgressDocs(localOffline, olderCloud, new Date('2026-12-18T15:00:00'));
    expect(merged.xp).toBe(220);
    expect(merged.gems).toBe(90);
    expect(Object.keys(merged.completedLessons).sort()).toEqual([
      'fund-u1-l1',
      'fund-u1-l2',
      'py-u1-l1',
    ]);
    expect(merged.completedLessons['fund-u1-l1'].masteryLevel).toBe(2);
  });

  it('14 y 15. Acceso gratuito completo a todos los cursos disponibles y ejercicios', () => {
    const playable = COURSE_CONFIGS.filter((c) => c.status !== 'proximamente');
    expect(playable.length).toBeGreaterThanOrEqual(6);
    for (const course of playable) {
      expect(course.status).toBe('disponible');
    }
  });

  it('16. Ausencia de dependencias y módulos funcionales de monetización en esta rama', () => {
    const rootDir = path.resolve(__dirname, '../../..');
    const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>;
    };
    const firebaseJson = JSON.parse(
      fs.readFileSync(path.join(rootDir, 'firebase.json'), 'utf8')
    ) as Record<string, unknown>;

    expect(pkg.dependencies?.['@revenuecat/purchases-capacitor']).toBeUndefined();
    expect(firebaseJson.functions).toBeUndefined();
    expect(fs.existsSync(path.join(rootDir, 'worker'))).toBe(false);
    expect(fs.existsSync(path.join(rootDir, 'functions'))).toBe(false);
    expect(fs.existsSync(path.join(rootDir, 'src/core/billing'))).toBe(false);
    expect(fs.existsSync(path.join(rootDir, 'src/core/entitlements'))).toBe(false);
    expect(fs.existsSync(path.join(rootDir, 'src/features/pro'))).toBe(false);
    expect(fs.existsSync(path.join(rootDir, 'src/config/proConfig.ts'))).toBe(false);
  });
});
