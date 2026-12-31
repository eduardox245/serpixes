import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getCourseById } from '../../content/catalogLoader';
import {
  cancelByteDailyReminder,
  scheduleByteDailyReminder,
} from '../notifications/byteNotificationsBridge';
import { syncStreakWidget } from '../widget/streakWidgetBridge';
import {
  buyShopItemLocal,
  claimDailyChestLocal,
  claimUnitChest,
  completeDailyChallengeLocal,
  completeOnboardingLocal,
  equipShopItemLocal,
  loadProgressSnapshot,
  loseHeartLocal,
  recordMistakeLocal,
  recordPracticeReward,
  refillHeartsLocal,
  resolveMistakeLocal,
  saveBlockCompletion,
  setActiveCourse,
  setReminderConfigLocal,
  setSoundEnabledLocal,
  setProSubscriptionLocal,
  setUnlimitedHeartsLocal,
  updateProfileName,
  type UserProgressSnapshot,
} from './database';

interface ProgressContextValue {
  progress: UserProgressSnapshot;
  completeBlock: (params: {
    lessonId: string;
    blockIndex: number;
    totalBlocks: number;
    earnedXp: number;
    accuracy: number;
  }) => { lessonJustCompleted: boolean; earnedGems: number };
  selectCourse: (courseId: string) => void;
  finishOnboarding: (params: {
    name: string;
    dailyGoalXp: number;
    recommendedCourseId: string;
  }) => void;
  addPracticeReward: (xp: number, gems: number) => void;
  openDailyChest: () => void;
  buyItem: (params: {
    itemId: string;
    priceGems: number;
    category: string;
    consumable?: boolean;
  }) => { ok: boolean; message: string };
  equipItem: (itemId: string, category: string) => void;
  openUnitChest: (unitId: string, rewardGems: number) => void;
  renameProfile: (name: string) => void;
  recordMistake: (exerciseId: string, lessonId: string, courseId: string) => void;
  resolveMistake: (exerciseId: string) => void;
  completeDailyChallenge: () => void;
  setSoundEnabled: (enabled: boolean) => void;
  setReminderConfig: (enabled: boolean, hour: number) => void;
  loseHeart: () => void;
  refillHearts: () => void;
  setUnlimitedHearts: (enabled: boolean) => void;
  setProSubscription: (active: boolean, sku: string | null) => void;
  refresh: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgressSnapshot>(() => loadProgressSnapshot());

  // Mantener sincronizado el widget nativo de pantalla de inicio en Android
  useEffect(() => {
    const courseName = getCourseById(progress.activeCourseId).config.shortTitle;
    syncStreakWidget({
      streakDays: progress.streakDays,
      dailyXp: progress.dailyXp,
      dailyGoalXp: progress.profile.dailyGoalXp,
      dailyXpDate: progress.dailyXpDate,
      courseName,
    });
  }, [
    progress.streakDays,
    progress.dailyXp,
    progress.profile.dailyGoalXp,
    progress.dailyXpDate,
    progress.activeCourseId,
  ]);

  const refresh = useCallback(() => {
    setProgress(loadProgressSnapshot());
  }, []);

  const completeBlock = useCallback(
    (params: {
      lessonId: string;
      blockIndex: number;
      totalBlocks: number;
      earnedXp: number;
      accuracy: number;
    }) => {
      const res = saveBlockCompletion(params);
      setProgress(res.snapshot);
      return {
        lessonJustCompleted: res.lessonJustCompleted,
        earnedGems: res.earnedGems,
      };
    },
    []
  );

  const selectCourse = useCallback((courseId: string) => {
    setProgress(setActiveCourse(courseId));
  }, []);

  const finishOnboarding = useCallback(
    (params: { name: string; dailyGoalXp: number; recommendedCourseId: string }) => {
      setProgress(completeOnboardingLocal(params));
    },
    []
  );

  const addPracticeReward = useCallback((xp: number, gems: number) => {
    setProgress(recordPracticeReward(xp, gems));
  }, []);

  const openDailyChest = useCallback(() => {
    setProgress(claimDailyChestLocal());
  }, []);

  const buyItem = useCallback(
    (params: { itemId: string; priceGems: number; category: string; consumable?: boolean }) => {
      const res = buyShopItemLocal(params);
      setProgress(res.snapshot);
      return { ok: res.ok, message: res.message };
    },
    []
  );

  const equipItem = useCallback((itemId: string, category: string) => {
    setProgress(equipShopItemLocal(itemId, category));
  }, []);

  const openUnitChest = useCallback((unitId: string, rewardGems: number) => {
    setProgress(claimUnitChest(unitId, rewardGems));
  }, []);

  const renameProfile = useCallback((name: string) => {
    setProgress(updateProfileName(name));
  }, []);

  const recordMistake = useCallback((exerciseId: string, lessonId: string, courseId: string) => {
    setProgress(recordMistakeLocal({ exerciseId, lessonId, courseId }));
  }, []);

  const resolveMistake = useCallback((exerciseId: string) => {
    setProgress(resolveMistakeLocal(exerciseId));
  }, []);

  const completeDailyChallenge = useCallback(() => {
    setProgress(completeDailyChallengeLocal());
  }, []);

  const setSoundEnabled = useCallback((enabled: boolean) => {
    setProgress(setSoundEnabledLocal(enabled));
  }, []);

  const setReminderConfig = useCallback((enabled: boolean, hour: number) => {
    setProgress(setReminderConfigLocal(enabled, hour));
    if (enabled) {
      scheduleByteDailyReminder(hour, 0);
    } else {
      cancelByteDailyReminder();
    }
  }, []);

  const loseHeart = useCallback(() => {
    setProgress(loseHeartLocal());
  }, []);

  const refillHearts = useCallback(() => {
    setProgress(refillHeartsLocal());
  }, []);

  const setUnlimitedHearts = useCallback((enabled: boolean) => {
    setProgress(setUnlimitedHeartsLocal(enabled));
  }, []);

  const setProSubscription = useCallback((active: boolean, sku: string | null) => {
    setProgress(setProSubscriptionLocal(active, sku));
  }, []);

  const contextValue = useMemo<ProgressContextValue>(
    () => ({
      progress,
      completeBlock,
      selectCourse,
      finishOnboarding,
      addPracticeReward,
      openDailyChest,
      buyItem,
      equipItem,
      openUnitChest,
      renameProfile,
      recordMistake,
      resolveMistake,
      completeDailyChallenge,
      setSoundEnabled,
      setReminderConfig,
      loseHeart,
      refillHearts,
      setUnlimitedHearts,
      setProSubscription,
      refresh,
    }),
    [
      progress,
      completeBlock,
      selectCourse,
      finishOnboarding,
      addPracticeReward,
      openDailyChest,
      buyItem,
      equipItem,
      openUnitChest,
      renameProfile,
      recordMistake,
      resolveMistake,
      completeDailyChallenge,
      setSoundEnabled,
      setReminderConfig,
      loseHeart,
      refillHearts,
      setUnlimitedHearts,
      setProSubscription,
      refresh,
    ]
  );

  return (
    <ProgressContext.Provider value={contextValue}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useAppProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useAppProgress debe usarse dentro de ProgressProvider.');
  }
  return ctx;
}

export function useOptionalAppProgress(): ProgressContextValue | null {
  return useContext(ProgressContext);
}
