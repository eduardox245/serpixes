import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Mock en memoria de expo-sqlite que soporta las tablas y consultas reales usadas en database.ts
interface MockDbState {
  profile: {
    id: string;
    name: string;
    daily_goal_xp: number;
    experience_level: string;
    onboarding_completed: number;
    created_at: number;
  } | null;
  state: {
    profile_id: string;
    active_course_id: string;
    xp: number;
    gems: number;
    streak_days: number;
    longest_streak: number;
    streak_freezes: number;
    last_active_date: string | null;
    daily_xp: number;
    daily_xp_date: string | null;
    daily_chest_claimed_date: string | null;
    claimed_chests_json: string;
    owned_items_json: string;
    equipped_aura: string | null;
    active_days_json: string;
    frozen_days_json: string;
    unlocked_achievements_json: string;
    practice_sessions: number;
    terminal_completed: number;
    sandbox_runs: number;
    hearts: number;
    unlimited_hearts: number;
    pro_expires_at: number | null;
    daily_challenge_date: string | null;
    daily_challenge_streak: number;
    sound_enabled: number;
    reminder_enabled: number;
    reminder_hour: number;
    updated_at: number;
  } | null;
  appFlags: Map<string, string>;
  throwOnFlags: boolean;
}

const mockStore: MockDbState = {
  profile: null,
  state: null,
  appFlags: new Map(),
  throwOnFlags: false,
};

function resetMockStore() {
  mockStore.profile = null;
  mockStore.state = null;
  mockStore.appFlags.clear();
  mockStore.throwOnFlags = false;
}

const mockDb = {
  execSync: vi.fn((sql: string) => {
    if (mockStore.throwOnFlags && sql.includes('app_flags')) {
      throw new Error('SQLITE_BUSY');
    }
  }),
  getFirstSync: vi.fn((sql: string, params: unknown[] = []) => {
    if (sql.includes('FROM app_flags')) {
      if (mockStore.throwOnFlags) throw new Error('SQLITE_IOERR');
      const key = String(params[0] ?? '');
      const val = mockStore.appFlags.get(key);
      return val !== undefined ? { val } : null;
    }
    if (sql.includes('FROM profiles')) {
      return mockStore.profile;
    }
    if (sql.includes('FROM profile_state')) {
      return mockStore.state;
    }
    return null;
  }),
  getAllSync: vi.fn(() => []),
  runSync: vi.fn((sql: string, params: unknown[] = []) => {
    if (sql.includes('INSERT INTO app_flags')) {
      if (mockStore.throwOnFlags) throw new Error('SQLITE_READONLY');
      mockStore.appFlags.set(String(params[0]), String(params[1]));
      return;
    }
    if (sql.includes('INSERT INTO profiles')) {
      mockStore.profile = {
        id: String(params[0]),
        name: String(params[1]),
        daily_goal_xp: Number(params[2]),
        experience_level: String(params[3]),
        onboarding_completed: Number(params[4]),
        created_at: Number(params[5]),
      };
      return;
    }
    if (sql.includes('INSERT INTO profile_state')) {
      mockStore.state = {
        profile_id: String(params[0]),
        active_course_id: String(params[1]),
        xp: Number(params[2]),
        gems: Number(params[3]),
        streak_days: Number(params[4]),
        longest_streak: Number(params[5]),
        streak_freezes: Number(params[6]),
        last_active_date: null,
        daily_xp: 0,
        daily_xp_date: String(params[7]),
        daily_chest_claimed_date: null,
        claimed_chests_json: '[]',
        owned_items_json: '[]',
        equipped_aura: null,
        active_days_json: '[]',
        frozen_days_json: '[]',
        unlocked_achievements_json: '[]',
        practice_sessions: 0,
        terminal_completed: 0,
        sandbox_runs: 0,
        hearts: 5,
        unlimited_hearts: 0,
        pro_expires_at: null,
        daily_challenge_date: null,
        daily_challenge_streak: 0,
        sound_enabled: 1,
        reminder_enabled: 1,
        reminder_hour: 19,
        updated_at: Number(params[8]),
      };
      return;
    }
    if (sql.includes('UPDATE profile_state SET gems = gems + 20, daily_chest_claimed_date = ?')) {
      if (mockStore.state) {
        mockStore.state.gems += 20;
        mockStore.state.daily_chest_claimed_date = String(params[0]);
        mockStore.state.updated_at = Number(params[1]);
      }
      return;
    }
    if (sql.includes('UPDATE profile_state SET gems = ?, claimed_chests_json = ?')) {
      if (mockStore.state) {
        mockStore.state.gems = Number(params[0]);
        mockStore.state.claimed_chests_json = String(params[1]);
        mockStore.state.updated_at = Number(params[2]);
      }
      return;
    }
    if (sql.includes('UPDATE profile_state SET unlocked_achievements_json = ?')) {
      if (mockStore.state) {
        mockStore.state.unlocked_achievements_json = String(params[0]);
        mockStore.state.updated_at = Number(params[1]);
      }
    }
  }),
};

vi.mock('expo-sqlite', () => ({
  openDatabaseSync: vi.fn(() => mockDb),
}));

import {
  __resetDbForTests,
  claimDailyChestLocal,
  claimUnitChest,
  computeNextStreakState,
  getTodayIso,
  hasSeenNotificationPrompt,
  loadProgressSnapshot,
  markNotificationPromptSeen,
  type UserProgressSnapshot,
} from '../database';

function makeSnapshot(overrides: Partial<UserProgressSnapshot> = {}): UserProgressSnapshot {
  return {
    profile: {
      id: 'local-default',
      name: 'Estudiante',
      dailyGoalXp: 50,
      onboardingDone: true,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    activeCourseId: 'fundamentos',
    xp: 0,
    dailyXp: 0,
    dailyXpDate: '2027-01-15',
    streakDays: 0,
    longestStreak: 0,
    streakFreezes: 0,
    activeDaysHistory: [],
    frozenDaysHistory: [],
    hearts: 5,
    maxHearts: 5,
    unlimitedHearts: false,
    proPlanActive: false,
    proPlanSku: null,
    lastActiveDate: null,
    gems: 80,
    claimedChests: [],
    ownedItems: [],
    equippedAura: null,
    equippedAccessory: null,
    equippedTitle: null,
    unlockedAchievements: [],
    dailyChestClaimedDate: null,
    dailyChallengeDate: null,
    dailyChallengeStreak: 0,
    soundEnabled: true,
    reminderEnabled: true,
    reminderHour: 19,
    doubleXpUntil: 0,
    practiceSessionsCount: 0,
    mistakes: [],
    lessons: {},
    ...overrides,
  };
}

describe('database.ts — racha, congelado, cofres y notif_prompt_seen', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2027, 0, 15, 14, 0, 0)); // 2027-01-15 hora local
    resetMockStore();
    __resetDbForTests();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('computeNextStreakState (casos límite de racha y congelado)', () => {
    it('primer día de uso: inicia racha en 1, registra hoy y actualiza récord', () => {
      const snap = makeSnapshot({ streakDays: 0, longestStreak: 0, lastActiveDate: null });
      const res = computeNextStreakState(snap, '2027-01-15');

      expect(res.nextStreak).toBe(1);
      expect(res.nextLongest).toBe(1);
      expect(res.nextFreezes).toBe(0);
      expect(res.nextActive).toEqual(['2027-01-15']);
      expect(res.nextFrozen).toEqual([]);
    });

    it('actividad repetida el mismo día: no incrementa ni duplica fecha en historial', () => {
      const snap = makeSnapshot({
        streakDays: 4,
        longestStreak: 6,
        lastActiveDate: '2027-01-15',
        activeDaysHistory: ['2027-01-14', '2027-01-15'],
      });
      const res = computeNextStreakState(snap, '2027-01-15');

      expect(res.nextStreak).toBe(4);
      expect(res.nextLongest).toBe(6);
      expect(res.nextActive).toEqual(['2027-01-14', '2027-01-15']);
    });

    it('día consecutivo (ayer -> hoy): suma +1 sin consumir congelación', () => {
      const snap = makeSnapshot({
        streakDays: 5,
        longestStreak: 5,
        streakFreezes: 2,
        lastActiveDate: '2027-01-14',
        activeDaysHistory: ['2027-01-14'],
      });
      const res = computeNextStreakState(snap, '2027-01-15');

      expect(res.nextStreak).toBe(6);
      expect(res.nextLongest).toBe(6);
      expect(res.nextFreezes).toBe(2);
      expect(res.nextFrozen).toEqual([]);
    });

    it('saltar 1 día (última actividad hace 2 días) CON congelación: salva racha, consume 1 freeze y marca ayer congelado', () => {
      const snap = makeSnapshot({
        streakDays: 7,
        longestStreak: 7,
        streakFreezes: 2,
        lastActiveDate: '2027-01-13',
        activeDaysHistory: ['2027-01-13'],
      });
      const res = computeNextStreakState(snap, '2027-01-15');

      expect(res.nextStreak).toBe(8);
      expect(res.nextLongest).toBe(8);
      expect(res.nextFreezes).toBe(1);
      expect(res.nextFrozen).toEqual(['2027-01-14']);
      expect(res.nextActive).toContain('2027-01-15');
    });

    it('saltar 1 día SIN congelación: reinicia racha a 1 y conserva récord histórico', () => {
      const snap = makeSnapshot({
        streakDays: 9,
        longestStreak: 9,
        streakFreezes: 0,
        lastActiveDate: '2027-01-13',
      });
      const res = computeNextStreakState(snap, '2027-01-15');

      expect(res.nextStreak).toBe(1);
      expect(res.nextLongest).toBe(9);
      expect(res.nextFreezes).toBe(0);
      expect(res.nextFrozen).toEqual([]);
    });

    it('saltar 2 días completos (última actividad hace 3 días) AUN CON congelación: reinicia a 1 y no desperdicia el freeze', () => {
      const snap = makeSnapshot({
        streakDays: 10,
        longestStreak: 10,
        streakFreezes: 3,
        lastActiveDate: '2027-01-12',
      });
      const res = computeNextStreakState(snap, '2027-01-15');

      expect(res.nextStreak).toBe(1);
      expect(res.nextLongest).toBe(10);
      expect(res.nextFreezes).toBe(3);
      expect(res.nextFrozen).toEqual([]);
    });

    it('cruce de fin de año y hora nocturna local (UTC ya es el día siguiente): usa fecha local, no UTC', () => {
      // 31 dic 2026 a las 23:45 hora local (en UTC-5 ya es 01 ene 2027 04:45Z)
      vi.setSystemTime(new Date(2026, 11, 31, 23, 45, 0));
      expect(getTodayIso()).toBe('2026-12-31');

      // 20 minutos después: 01 ene 2027 00:05 hora local -> ayer debe ser 2026-12-31
      vi.setSystemTime(new Date(2027, 0, 1, 0, 5, 0));
      expect(getTodayIso()).toBe('2027-01-01');

      const snap = makeSnapshot({
        streakDays: 3,
        longestStreak: 3,
        lastActiveDate: '2026-12-31',
      });
      const res = computeNextStreakState(snap, '2027-01-01');
      expect(res.nextStreak).toBe(4);
    });
  });

  describe('recompensas de cofres (idempotencia)', () => {
    it('claimDailyChestLocal entrega +20 gemas la primera vez y NO duplica si se vuelve a reclamar hoy', () => {
      const initial = loadProgressSnapshot();
      const first = claimDailyChestLocal();
      expect(first.gems).toBe(initial.gems + 20);
      expect(first.dailyChestClaimedDate).toBe('2027-01-15');

      const second = claimDailyChestLocal();
      expect(second.gems).toBe(initial.gems + 20);
    });

    it('claimUnitChest entrega la recompensa exacta una sola vez por unidad y permite otra unidad distinta', () => {
      const initial = loadProgressSnapshot();
      const afterU1 = claimUnitChest('py-u1', 35);
      expect(afterU1.gems).toBe(initial.gems + 35);
      expect(afterU1.claimedChests).toEqual(['py-u1']);

      // Reclamar la misma unidad de nuevo no debe sumar gemas
      const repeatU1 = claimUnitChest('py-u1', 35);
      expect(repeatU1.gems).toBe(initial.gems + 35);
      expect(repeatU1.claimedChests).toEqual(['py-u1']);

      // Otra unidad distinta sí suma
      const afterU2 = claimUnitChest('py-u2', 50);
      expect(afterU2.gems).toBe(initial.gems + 85);
      expect(afterU2.claimedChests).toEqual(['py-u1', 'py-u2']);
    });
  });

  describe('flag persistente notif_prompt_seen', () => {
    it('inicia en false, pasa a true al marcarlo y permanece true en llamadas repetidas', () => {
      expect(hasSeenNotificationPrompt()).toBe(false);

      markNotificationPromptSeen();
      expect(hasSeenNotificationPrompt()).toBe(true);

      // Re-marcar (ON CONFLICT DO UPDATE) no falla ni revierte
      markNotificationPromptSeen();
      expect(hasSeenNotificationPrompt()).toBe(true);
    });

    it('devuelve false sin lanzar excepción si SQLite falla al leer app_flags', () => {
      mockStore.throwOnFlags = true;
      expect(() => hasSeenNotificationPrompt()).not.toThrow();
      expect(hasSeenNotificationPrompt()).toBe(false);
    });
  });
});
