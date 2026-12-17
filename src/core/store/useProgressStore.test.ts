import { beforeEach, describe, expect, it } from 'vitest';
import { HEART_REGEN_MS, useProgressStore } from './useProgressStore';

describe('useProgressStore', () => {
  beforeEach(() => {
    useProgressStore.getState().resetProgress();
  });

  it('increments XP, streak, mastery crown, and achievements on consecutive local days', () => {
    const store = useProgressStore.getState();

    store.recordLessonCompleted({
      lessonId: 'fund-u1-l1',
      earnedXp: 25,
      accuracy: 100,
      now: new Date(2026, 4, 10, 10, 0, 0),
    });

    let state = useProgressStore.getState();
    expect(state.xp).toBe(25);
    expect(state.dailyXp).toBe(25);
    expect(state.streakDays).toBe(1);
    expect(state.completedLessons['fund-u1-l1'].masteryLevel).toBe(2);
    expect(state.unlockedAchievements).toContain('first_lesson');
    expect(state.unlockedAchievements).toContain('perfect_score');
    expect(state.unlockedAchievements).toContain('first_crown');

    state.recordLessonCompleted({
      lessonId: 'fund-u1-l2',
      earnedXp: 30,
      accuracy: 80,
      now: new Date(2026, 4, 11, 10, 0, 0),
    });

    state = useProgressStore.getState();
    expect(state.xp).toBe(55);
    expect(state.dailyXp).toBe(30);
    expect(state.streakDays).toBe(2);
    expect(state.completedLessons['fund-u1-l2'].masteryLevel).toBe(1);
  });

  it('consumes a streak freeze automatically when missing exactly 1 day', () => {
    const store = useProgressStore.getState();
    store.recordLessonCompleted({
      lessonId: 'fund-u1-l1',
      earnedXp: 25,
      accuracy: 90,
      now: new Date(2026, 4, 10, 10, 0, 0),
    });

    // Skip May 11, practice on May 12
    useProgressStore.getState().recordLessonCompleted({
      lessonId: 'fund-u1-l2',
      earnedXp: 25,
      accuracy: 90,
      now: new Date(2026, 4, 12, 10, 0, 0),
    });

    const state = useProgressStore.getState();
    expect(state.streakDays).toBe(2);
    expect(state.streakFreezes).toBe(0);
    expect(state.frozenDaysHistory).toContain('2026-05-11');
  });

  it('regenerates lost hearts over time', () => {
    const t0 = new Date(2026, 4, 10, 10, 0, 0);
    useProgressStore.getState().consumeHeart(t0);
    useProgressStore.getState().consumeHeart(t0);
    expect(useProgressStore.getState().hearts).toBe(3);

    // After 25 minutes -> 1 heart regenerated, ~15 min left for the next
    const t25 = new Date(t0.getTime() + HEART_REGEN_MS + 5 * 60 * 1000);
    const res1 = useProgressStore.getState().syncHeartRegeneration(t25);
    expect(res1.regenerated).toBe(1);
    expect(useProgressStore.getState().hearts).toBe(4);
    expect(res1.nextHeartInSeconds).toBeGreaterThan(800);

    // After 45 minutes total -> full 5/5 hearts
    const t45 = new Date(t0.getTime() + 2 * HEART_REGEN_MS + 5 * 60 * 1000);
    const res2 = useProgressStore.getState().syncHeartRegeneration(t45);
    expect(res2.regenerated).toBe(1);
    expect(useProgressStore.getState().hearts).toBe(5);
    expect(res2.nextHeartInSeconds).toBeNull();
  });

  it('schedules and graduates spaced repetition review items', () => {
    const day1 = new Date(2026, 4, 10, 10, 0, 0);
    const day2 = new Date(2026, 4, 11, 11, 0, 0);

    useProgressStore.getState().recordExerciseMistake({
      exerciseId: 'ex-1',
      lessonId: 'fund-u1-l1',
      courseId: 'fundamentos',
      now: day1,
    });

    expect(useProgressStore.getState().getDueReviewItems(day1)).toHaveLength(0);
    expect(useProgressStore.getState().getDueReviewItems(day2)).toHaveLength(1);

    useProgressStore.getState().recordReviewSuccess('ex-1', day2);
    expect(useProgressStore.getState().reviewQueue['ex-1'].intervalDays).toBe(2);
    expect(useProgressStore.getState().unlockedAchievements).toContain('first_review');
  });

  it('claims a chest only once', () => {
    const first = useProgressStore.getState().claimChest('chest-u1', 25);
    const second = useProgressStore.getState().claimChest('chest-u1', 25);

    expect(first).toBe(true);
    expect(second).toBe(false);
    expect(useProgressStore.getState().gems).toBe(75);
  });
});
