import { beforeEach, describe, expect, it } from 'vitest';
import { useProgressStore } from './useProgressStore';

describe('useProgressStore', () => {
  beforeEach(() => {
    useProgressStore.setState({
      activeCourseId: 'fundamentos',
      xp: 0,
      dailyXp: 0,
      dailyXpDate: '2026-01-01',
      streakDays: 0,
      lastActiveDate: null,
      hearts: 5,
      maxHearts: 5,
      gems: 50,
      completedLessons: {},
      claimedChests: [],
      unlockedAchievements: [],
      reviewQueue: {},
    });
  });

  it('increments XP, streak, and unlocks achievements when completing lessons on consecutive days', () => {
    const store = useProgressStore.getState();

    store.recordLessonCompleted({
      lessonId: 'fund-u1-l1',
      earnedXp: 25,
      accuracy: 100,
      now: new Date('2026-05-10T10:00:00.000Z'),
    });

    let state = useProgressStore.getState();
    expect(state.xp).toBe(25);
    expect(state.dailyXp).toBe(25);
    expect(state.streakDays).toBe(1);
    expect(state.unlockedAchievements).toContain('first_lesson');
    expect(state.unlockedAchievements).toContain('perfect_score');

    state.recordLessonCompleted({
      lessonId: 'fund-u1-l2',
      earnedXp: 30,
      accuracy: 85,
      now: new Date('2026-05-11T10:00:00.000Z'),
    });

    state = useProgressStore.getState();
    expect(state.xp).toBe(55);
    expect(state.dailyXp).toBe(30);
    expect(state.streakDays).toBe(2);
  });

  it('schedules and graduates spaced repetition review items', () => {
    const day1 = new Date('2026-05-10T10:00:00.000Z');
    const day2 = new Date('2026-05-11T11:00:00.000Z');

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
  });

  it('claims a chest only once', () => {
    const first = useProgressStore.getState().claimChest('chest-u1', 25);
    const second = useProgressStore.getState().claimChest('chest-u1', 25);

    expect(first).toBe(true);
    expect(second).toBe(false);
    expect(useProgressStore.getState().gems).toBe(75);
  });
});
