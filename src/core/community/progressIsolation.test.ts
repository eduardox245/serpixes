import { beforeEach, describe, expect, it, vi } from 'vitest';
import { authService, type AuthUser } from '@/core/auth';
import { checkUserInviteAuthorization } from '@/core/auth/accessControlService';
import * as firebaseConfig from '@/core/auth/firebaseConfig';
import * as firestoreSyncService from '@/core/sync/firestoreSyncService';
import {
  extractCurrentProgressSnapshot,
  getActiveProgressOwnerKey,
  loadProgressSnapshotForOwner,
  saveProgressSnapshotForOwner,
  switchLocalProgressAccount,
  toProgressOwnerKey,
} from '@/core/storage/accountProgressVault';
import { useAuthStore } from '@/core/store/useAuthStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSyncStore } from '@/core/store/useSyncStore';
import { mergeProgressDocs } from '@/core/sync/conflictResolver';
import type { CloudProgressDoc } from '@/core/sync/types';

describe('Validación Final — Aislamiento del Progreso por UID (Sección 3)', () => {
  beforeEach(async () => {
    useProgressStore.getState().resetProgress();
    await switchLocalProgressAccount(null);
  });

  it('A–E. Flujo completo: A estudia → A cierra sesión → B inicia sesión y estudia → A vuelve sin mezcla ni pérdida', async () => {
    // A. Usuario A estudia y obtiene XP
    await switchLocalProgressAccount('uid-A');
    useProgressStore.getState().recordLessonCompleted({
      lessonId: 'fund-u1-l1',
      earnedXp: 90,
      accuracy: 100,
      earnedGems: 15,
    });
    expect(useProgressStore.getState().xp).toBe(90);

    // B. Usuario A cierra sesión
    await switchLocalProgressAccount(null);
    expect(await getActiveProgressOwnerKey()).toBe('guest');
    const vaultA = await loadProgressSnapshotForOwner(toProgressOwnerKey('uid-A'));
    expect(vaultA?.xp).toBe(90);

    // C. Usuario B inicia sesión (no hereda progreso de A)
    await switchLocalProgressAccount('uid-B');
    expect(useProgressStore.getState().xp).toBe(0);
    expect(Object.keys(useProgressStore.getState().completedLessons)).toHaveLength(0);

    // D. Usuario B comienza su propio progreso
    useProgressStore.getState().recordLessonCompleted({
      lessonId: 'js-u1-l1',
      earnedXp: 45,
      accuracy: 85,
      earnedGems: 10,
    });
    expect(useProgressStore.getState().xp).toBe(45);

    // E. Usuario A vuelve a iniciar sesión -> recupera sus 90 XP exactos y cero lecciones de B
    await switchLocalProgressAccount('uid-A');
    expect(useProgressStore.getState().xp).toBe(90);
    expect(useProgressStore.getState().completedLessons['fund-u1-l1']).toBeDefined();
    expect(useProgressStore.getState().completedLessons['js-u1-l1']).toBeUndefined();

    // Y B conserva sus 45 XP intactos en IndexedDB
    const vaultB = await loadProgressSnapshotForOwner(toProgressOwnerKey('uid-B'));
    expect(vaultB?.xp).toBe(45);
    expect(vaultB?.completedLessons['js-u1-l1']).toBeDefined();
  });

  it('Sin conexión + sincronización interrumpida: ambos usuarios conservan su progreso local aislado', async () => {
    await switchLocalProgressAccount('uid-offline-A');
    useProgressStore.getState().recordLessonCompleted({
      lessonId: 'py-u1-l1',
      earnedXp: 75,
      accuracy: 95,
      earnedGems: 10,
    });

    // Simular cierre de sesión estando offline y entrada de B offline
    await switchLocalProgressAccount('uid-offline-B');
    expect(useProgressStore.getState().xp).toBe(0);
    useProgressStore.getState().recordLessonCompleted({
      lessonId: 'sql-u1-l1',
      earnedXp: 110,
      accuracy: 100,
      earnedGems: 20,
    });

    // Regresar a A: sus 75 XP offline siguen intactos
    await switchLocalProgressAccount('uid-offline-A');
    expect(useProgressStore.getState().xp).toBe(75);
    expect(useProgressStore.getState().completedLessons['py-u1-l1']).toBeDefined();
    expect(useProgressStore.getState().completedLessons['sql-u1-l1']).toBeUndefined();
  });

  it('Cierre inesperado de la aplicación: al reiniciar con el mismo UID conserva el progreso guardado', async () => {
    await switchLocalProgressAccount('uid-crash-A');
    useProgressStore.getState().recordLessonCompleted({
      lessonId: 'git-u1-l1',
      earnedXp: 130,
      accuracy: 100,
      earnedGems: 25,
    });
    // Persistir snapshot en bóveda antes del cierre simulado
    await saveProgressSnapshotForOwner(
      toProgressOwnerKey('uid-crash-A'),
      extractCurrentProgressSnapshot()
    );

    // Simular reinicio abrupto limpiando memoria RAM de Zustand
    useProgressStore.getState().resetProgress();
    expect(useProgressStore.getState().xp).toBe(0);

    // Al restaurar la sesión de uid-crash-A desde IndexedDB
    const restored = await loadProgressSnapshotForOwner(toProgressOwnerKey('uid-crash-A'));
    expect(restored?.xp).toBe(130);
    expect(restored?.completedLessons['git-u1-l1']).toBeDefined();
  });

  it('Cambio rápido secuencial de cuentas (A → B → C → A → B) mantiene 0 mezcla', async () => {
    await switchLocalProgressAccount('uid-fast-A');
    useProgressStore.getState().recordLessonCompleted({ lessonId: 'l-a', earnedXp: 10, accuracy: 100 });

    await switchLocalProgressAccount('uid-fast-B');
    useProgressStore.getState().recordLessonCompleted({ lessonId: 'l-b', earnedXp: 20, accuracy: 100 });

    await switchLocalProgressAccount('uid-fast-C');
    useProgressStore.getState().recordLessonCompleted({ lessonId: 'l-c', earnedXp: 30, accuracy: 100 });

    await switchLocalProgressAccount('uid-fast-A');
    expect(useProgressStore.getState().xp).toBe(10);
    expect(Object.keys(useProgressStore.getState().completedLessons)).toEqual(['l-a']);

    await switchLocalProgressAccount('uid-fast-B');
    expect(useProgressStore.getState().xp).toBe(20);
    expect(Object.keys(useProgressStore.getState().completedLessons)).toEqual(['l-b']);
  });

  it('Conflictos entre dos dispositivos del mismo usuario se fusionan sin perder lecciones ni XP', () => {
    const mobileDoc: CloudProgressDoc = {
      activeCourseId: 'python',
      xp: 310,
      dailyXp: 60,
      dailyXpDate: '2026-12-18',
      streakDays: 4,
      streakFreezes: 1,
      lastActiveDate: '2026-12-18',
      activeDaysHistory: ['2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18'],
      frozenDaysHistory: [],
      gems: 120,
      completedLessons: {
        'py-u1-l1': { completedAt: '2026-12-17', bestAccuracy: 90, completions: 1, masteryLevel: 1 },
        'py-u1-l2': { completedAt: '2026-12-18', bestAccuracy: 100, completions: 1, masteryLevel: 2 },
      },
      claimedChests: ['c1'],
      unlockedAchievements: ['first_lesson'],
      reviewQueue: {},
      reviewsCompletedCount: 4,
      updatedAt: 5000,
    };

    const windowsDoc: CloudProgressDoc = {
      ...mobileDoc,
      xp: 280,
      gems: 140,
      completedLessons: {
        'py-u1-l1': { completedAt: '2026-12-17', bestAccuracy: 100, completions: 2, masteryLevel: 2 },
        'fund-u1-l1': { completedAt: '2026-12-16', bestAccuracy: 95, completions: 1, masteryLevel: 1 },
      },
      claimedChests: ['c1', 'c2'],
      unlockedAchievements: ['first_lesson', 'perfect_score'],
      updatedAt: 4000,
    };

    const merged = mergeProgressDocs(mobileDoc, windowsDoc, new Date('2026-12-18T18:00:00'));
    expect(merged.xp).toBe(310);
    expect(merged.gems).toBe(140);
    expect(Object.keys(merged.completedLessons).sort()).toEqual([
      'fund-u1-l1',
      'py-u1-l1',
      'py-u1-l2',
    ]);
    expect(merged.completedLessons['py-u1-l1'].masteryLevel).toBe(2);
  });

  // =========================================================================
  // PRUEBAS DE REGRESIÓN PARA LOS 3 HALLAZGOS DE LA AUDITORÍA
  // =========================================================================

  it('Regresión 1 — Dos llamadas concurrentes (Promise.all) a switchLocalProgressAccount se serializan sin corrupción', async () => {
    // Seed A with 150 XP and B with 80 XP in their respective vaults
    await switchLocalProgressAccount('uid-race-A');
    useProgressStore.getState().recordLessonCompleted({ lessonId: 'l-race-a', earnedXp: 150, accuracy: 100 });
    await switchLocalProgressAccount('uid-race-B');
    useProgressStore.getState().recordLessonCompleted({ lessonId: 'l-race-b', earnedXp: 80, accuracy: 100 });
    await switchLocalProgressAccount('uid-race-A');
    expect(useProgressStore.getState().xp).toBe(150);

    // Fire two concurrent switches without awaiting the first: A -> B and B -> C
    const [r1, r2] = await Promise.all([
      switchLocalProgressAccount('uid-race-B'),
      switchLocalProgressAccount('uid-race-C'),
    ]);

    expect(r1.previousOwner).toBe('uid:uid-race-A');
    expect(r1.nextOwner).toBe('uid:uid-race-B');
    expect(r2.previousOwner).toBe('uid:uid-race-B');
    expect(r2.nextOwner).toBe('uid:uid-race-C');
    expect(await getActiveProgressOwnerKey()).toBe('uid:uid-race-C');
    expect(useProgressStore.getState().xp).toBe(0);

    // Both A and B vaults MUST remain completely intact
    const savedA = await loadProgressSnapshotForOwner(toProgressOwnerKey('uid-race-A'));
    const savedB = await loadProgressSnapshotForOwner(toProgressOwnerKey('uid-race-B'));
    expect(savedA?.xp).toBe(150);
    expect(savedB?.xp).toBe(80);
  });

  it('Regresión 2 — Expiración de sesión (onAuthStateChanged(null)) guarda progreso de A y cambia memoria a guest sin mostrar datos de A', async () => {
    const holder: { cb: ((u: AuthUser | null) => void) | null } = { cb: null };
    const authSpy = vi.spyOn(authService, 'onAuthStateChanged').mockImplementation((cb) => {
      holder.cb = cb;
      return () => {
        holder.cb = null;
      };
    });

    const unsub = useAuthStore.getState().initAuthListener();
    try {
      // 1. User A is active and earns 200 XP
      await switchLocalProgressAccount('uid-expire-A');
      useProgressStore.getState().recordLessonCompleted({
        lessonId: 'l-expire-a',
        earnedXp: 200,
        accuracy: 100,
      });
      expect(useProgressStore.getState().xp).toBe(200);

      // 2. Firebase notifies session expired / signed out (user === null)
      holder.cb?.(null);
      // Wait for queued switchLocalProgressAccount(null) to settle
      await switchLocalProgressAccount(null);

      expect(useAuthStore.getState().user).toBeNull();
      expect(useAuthStore.getState().status).toBe('unauthenticated');
      expect(await getActiveProgressOwnerKey()).toBe('guest');
      // Guest live memory MUST NOT show User A's 200 XP
      expect(useProgressStore.getState().xp).toBe(0);

      // User A's vault MUST still be preserved in IndexedDB
      const vaultA = await loadProgressSnapshotForOwner(toProgressOwnerKey('uid-expire-A'));
      expect(vaultA?.xp).toBe(200);
    } finally {
      unsub();
      authSpy.mockRestore();
    }
  });

  it('Regresión 3 — Usuario con correo no verificado o sin invitación es bloqueado ANTES de ejecutar fetchCloudBundle', async () => {
    const fetchInviteSpy = vi.fn(async () => ({ enabled: true }));
    const unverifiedResult = await checkUserInviteAuthorization('sinverificar@example.com', {
      emailVerified: false,
      checker: { fetchInviteDoc: fetchInviteSpy },
    });
    expect(unverifiedResult).toBe('unverified_email');
    expect(fetchInviteSpy).not.toHaveBeenCalled();

    const cfgSpy = vi.spyOn(firebaseConfig, 'isFirebaseConfigured').mockReturnValue(true);
    const fetchBundleSpy = vi.spyOn(firestoreSyncService, 'fetchCloudBundle');

    try {
      // Unverified user tries to sync while accessStatus is still 'unknown'
      useAuthStore.setState({
        user: {
          uid: 'uid-unverified',
          email: 'sinverificar@example.com',
          displayName: 'Sin Verificar',
          photoURL: null,
          provider: 'google',
          emailVerified: false,
        },
        status: 'authenticated',
        accessStatus: 'unknown',
      });

      await useSyncStore.getState().syncWithCloud('merge');
      expect(fetchBundleSpy).not.toHaveBeenCalled();
      expect(useAuthStore.getState().accessStatus).toBe('unverified_email');
      expect(useSyncStore.getState().status).toBe('error');

      // Verified but uninvited user tries to sync before refreshAccessStatus finishes
      const refreshSpy = vi
        .spyOn(useAuthStore.getState(), 'refreshAccessStatus')
        .mockImplementation(async () => {
          useAuthStore.setState({ accessStatus: 'unauthorized' });
          return 'unauthorized';
        });

      useAuthStore.setState({
        user: {
          uid: 'uid-uninvited',
          email: 'noinvitado@example.com',
          displayName: 'No Invitado',
          photoURL: null,
          provider: 'google',
          emailVerified: true,
        },
        status: 'authenticated',
        accessStatus: 'unknown',
      });

      await useSyncStore.getState().syncWithCloud('merge');
      expect(refreshSpy).toHaveBeenCalled();
      expect(fetchBundleSpy).not.toHaveBeenCalled();
      expect(useSyncStore.getState().status).toBe('error');
      refreshSpy.mockRestore();
    } finally {
      cfgSpy.mockRestore();
      fetchBundleSpy.mockRestore();
    }
  });
});
