import { describe, expect, it } from 'vitest';
import {
  mergeProfileDocs,
  mergeProgressDocs,
  mergeSettingsDocs,
  recomputeStreakFromDates,
} from './conflictResolver';
import type {
  CloudProfileDoc,
  CloudProgressDoc,
  CloudSettingsDoc,
} from './types';

function makeProgress(overrides: Partial<CloudProgressDoc> = {}): CloudProgressDoc {
  return {
    activeCourseId: 'fundamentos',
    xp: 0,
    dailyXp: 0,
    dailyXpDate: '2026-12-18',
    streakDays: 0,
    streakFreezes: 0,
    lastActiveDate: null,
    activeDaysHistory: [],
    frozenDaysHistory: [],
    gems: 10,
    completedLessons: {},
    claimedChests: [],
    unlockedAchievements: [],
    reviewQueue: {},
    reviewsCompletedCount: 0,
    updatedAt: 1000,
    ...overrides,
  };
}

function makeSettings(overrides: Partial<CloudSettingsDoc> = {}): CloudSettingsDoc {
  return {
    theme: 'light',
    soundEnabled: true,
    soundVolume: 0.7,
    byteSoundEnabled: true,
    bytePresence: 'full',
    musicEnabled: false,
    hapticsEnabled: true,
    heartsEnabled: true,
    reducedMotion: false,
    dailyGoalXp: 50,
    reminderEnabled: false,
    reminderHour: 19,
    reminderMinute: 0,
    ownedAccessories: [],
    equippedAccessories: [],
    updatedAt: 1000,
    ...overrides,
  };
}

describe('Firestore Sync Conflict Resolution (Etapa 2)', () => {
  it('merges progress from two devices (one offline) using union of lessons and max XP/mastery', () => {
    const now = new Date(2026, 11, 18, 15, 0, 0); // 2026-12-18

    const offlinePhone = makeProgress({
      activeCourseId: 'python',
      xp: 240,
      dailyXp: 60,
      dailyXpDate: '2026-12-18',
      gems: 80,
      activeDaysHistory: ['2026-12-16', '2026-12-17'],
      completedLessons: {
        'fund-u1-l1': {
          completedAt: '2026-12-16T10:00:00Z',
          bestAccuracy: 85,
          completions: 1,
          masteryLevel: 1,
        },
        'py-u1-l1': {
          completedAt: '2026-12-17T14:00:00Z',
          bestAccuracy: 100,
          completions: 1,
          masteryLevel: 2,
        },
      },
      claimedChests: ['fund-u1'],
      unlockedAchievements: ['first_lesson'],
      updatedAt: 2000,
    });

    const onlineDesktop = makeProgress({
      activeCourseId: 'javascript',
      xp: 310,
      dailyXp: 90,
      dailyXpDate: '2026-12-18',
      gems: 65,
      activeDaysHistory: ['2026-12-18'],
      completedLessons: {
        'fund-u1-l1': {
          completedAt: '2026-12-18T09:00:00Z',
          bestAccuracy: 100,
          completions: 2,
          masteryLevel: 2,
        },
        'js-u1-l1': {
          completedAt: '2026-12-18T11:00:00Z',
          bestAccuracy: 90,
          completions: 1,
          masteryLevel: 1,
        },
      },
      claimedChests: ['js-u1'],
      unlockedAchievements: ['streak_3'],
      updatedAt: 3000,
    });

    const merged = mergeProgressDocs(offlinePhone, onlineDesktop, now);

    // Union of all 3 lessons, with max mastery/accuracy on overlapping lesson
    expect(Object.keys(merged.completedLessons).sort()).toEqual([
      'fund-u1-l1',
      'js-u1-l1',
      'py-u1-l1',
    ]);
    expect(merged.completedLessons['fund-u1-l1'].bestAccuracy).toBe(100);
    expect(merged.completedLessons['fund-u1-l1'].masteryLevel).toBe(2);
    expect(merged.completedLessons['fund-u1-l1'].completedAt).toBe('2026-12-16T10:00:00Z');

    // Monotonic max for XP, gems, dailyXp
    expect(merged.xp).toBe(310);
    expect(merged.gems).toBe(80);
    expect(merged.dailyXp).toBe(90);

    // Union of chests and achievements
    expect(merged.claimedChests).toEqual(['fund-u1', 'js-u1']);
    expect(merged.unlockedAchievements).toEqual(['first_lesson', 'streak_3']);

    // Recomputed streak across merged dates (Dec 16 + 17 from phone, Dec 18 from desktop = 3 days!)
    expect(merged.streakDays).toBe(3);
    expect(merged.lastActiveDate).toBe('2026-12-18');

    // Active course uses last-write-wins (desktop updatedAt 3000 > phone 2000)
    expect(merged.activeCourseId).toBe('javascript');
  });

  it('recomputes streak properly with frozen days bridging a missed day and resets on 2-day gap', () => {
    const today = new Date(2026, 11, 18, 12, 0, 0);

    // Active Dec 15, 16, frozen Dec 17, active Dec 18 -> 3 active days preserved
    const bridged = recomputeStreakFromDates(
      ['2026-12-15', '2026-12-16', '2026-12-18'],
      ['2026-12-17'],
      today
    );
    expect(bridged.streakDays).toBe(3);
    expect(bridged.lastActiveDate).toBe('2026-12-18');

    // Last active 3 days ago without freezes -> streak expired (0)
    const expired = recomputeStreakFromDates(['2026-12-14', '2026-12-15'], [], today);
    expect(expired.streakDays).toBe(0);
    expect(expired.lastActiveDate).toBe('2026-12-15');
  });

  it('resolves settings and accessories by last-write-wins while keeping union of owned accessories', () => {
    const local = makeSettings({
      theme: 'dark',
      dailyGoalXp: 100,
      ownedAccessories: ['hat'],
      equippedAccessories: ['hat'],
      updatedAt: 5000,
    });
    const cloud = makeSettings({
      theme: 'light',
      dailyGoalXp: 50,
      ownedAccessories: ['glasses'],
      equippedAccessories: ['glasses'],
      updatedAt: 2000,
    });

    const merged = mergeSettingsDocs(local, cloud);
    expect(merged.theme).toBe('dark');
    expect(merged.dailyGoalXp).toBe(100);
    expect(merged.ownedAccessories.sort()).toEqual(['glasses', 'hat']);
    expect(merged.equippedAccessories).toEqual(['hat']);
  });

  it('resolves profile metadata using last-write-wins by updatedAt', () => {
    const local: CloudProfileDoc = {
      displayName: 'Carlos',
      email: 'carlos@ejemplo.com',
      photoURL: null,
      goal: 'projects',
      experienceLevel: 'zero',
      updatedAt: 1000,
    };
    const cloud: CloudProfileDoc = {
      displayName: 'Carlos M.',
      email: 'carlos@ejemplo.com',
      photoURL: 'https://example.com/p.png',
      goal: 'career',
      experienceLevel: 'basics',
      updatedAt: 4000,
    };

    const merged = mergeProfileDocs(local, cloud);
    expect(merged.displayName).toBe('Carlos M.');
    expect(merged.goal).toBe('career');
  });
});
