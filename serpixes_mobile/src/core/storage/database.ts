import * as SQLite from 'expo-sqlite';
import { ACHIEVEMENTS_CATALOG } from '../../content/catalogLoader';

export interface LocalProfile {
  id: string;
  name: string;
  dailyGoalXp: number;
  onboardingDone: boolean;
  createdAt: string;
}

export interface LessonProgressRecord {
  lessonId: string;
  completedBlocks: number;
  totalBlocks: number;
  completedAt: string | null;
  bestAccuracy: number;
  completions: number;
}

export interface MistakeRecord {
  exerciseId: string;
  lessonId: string;
  courseId: string;
  wrongCount: number;
  lastWrongAt: number;
}

export interface SavedProjectRecord {
  id: string;
  title: string;
  language: string;
  code: string;
  updatedAt: number;
}

export interface UserProgressSnapshot {
  profile: LocalProfile;
  activeCourseId: string;
  xp: number;
  dailyXp: number;
  dailyXpDate: string;
  streakDays: number;
  longestStreak: number;
  streakFreezes: number;
  activeDaysHistory: string[];
  frozenDaysHistory: string[];
  hearts: number;
  maxHearts: number;
  unlimitedHearts: boolean;
  proPlanActive: boolean;
  proPlanSku: string | null;
  lastActiveDate: string | null;
  gems: number;
  claimedChests: string[];
  ownedItems: string[];
  equippedAura: string | null;
  equippedAccessory: string | null;
  equippedTitle: string | null;
  unlockedAchievements: string[];
  dailyChestClaimedDate: string | null;
  dailyChallengeDate: string | null;
  dailyChallengeStreak: number;
  soundEnabled: boolean;
  reminderEnabled: boolean;
  reminderHour: number;
  doubleXpUntil: number;
  practiceSessionsCount: number;
  mistakes: MistakeRecord[];
  lessons: Record<string, LessonProgressRecord>;
}

const DEFAULT_PROFILE_ID = 'local-default';

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDaysAgoIso(daysAgo: number): string {
  const now = new Date();
  now.setDate(now.getDate() - daysAgo);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayIso(): string {
  return getDaysAgoIso(1);
}

function appendUniqueDate(list: string[], iso: string, maxItems = 120): string[] {
  if (list.includes(iso)) return list;
  const next = [...list, iso];
  return next.length > maxItems ? next.slice(next.length - maxItems) : next;
}

export function computeNextStreakState(current: UserProgressSnapshot, today: string) {
  const yesterday = getYesterdayIso();
  const twoDaysAgo = getDaysAgoIso(2);
  let nextStreak = current.streakDays;
  let nextFreezes = current.streakFreezes;
  let nextFrozen = current.frozenDaysHistory;

  if (current.lastActiveDate !== today) {
    if (current.lastActiveDate === yesterday) {
      nextStreak = current.streakDays + 1;
    } else if (current.lastActiveDate === twoDaysAgo && current.streakFreezes > 0 && current.streakDays > 0) {
      nextStreak = current.streakDays + 1;
      nextFreezes = Math.max(0, current.streakFreezes - 1);
      nextFrozen = appendUniqueDate(nextFrozen, yesterday);
    } else {
      nextStreak = 1;
    }
  }

  const nextActive = appendUniqueDate(current.activeDaysHistory, today);
  const nextLongest = Math.max(current.longestStreak, nextStreak);
  return { nextStreak, nextFreezes, nextActive, nextFrozen, nextLongest };
}

let dbInstance: SQLite.SQLiteDatabase | null = null;

export function __resetDbForTests(): void {
  dbInstance = null;
}

function safeAddColumn(db: SQLite.SQLiteDatabase, table: string, colDef: string) {
  try {
    db.execSync(`ALTER TABLE ${table} ADD COLUMN ${colDef};`);
  } catch {
    // La columna ya existe
  }
}

function getDb(): SQLite.SQLiteDatabase {
  if (!dbInstance) {
    dbInstance = SQLite.openDatabaseSync('serpixes_v1.db');
    dbInstance.execSync(`
      PRAGMA journal_mode = WAL;

      CREATE TABLE IF NOT EXISTS profiles (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        daily_goal_xp INTEGER NOT NULL DEFAULT 50,
        onboarding_done INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS profile_state (
        profile_id TEXT PRIMARY KEY NOT NULL,
        active_course_id TEXT NOT NULL DEFAULT 'fundamentos',
        xp INTEGER NOT NULL DEFAULT 0,
        daily_xp INTEGER NOT NULL DEFAULT 0,
        daily_xp_date TEXT NOT NULL,
        streak_days INTEGER NOT NULL DEFAULT 0,
        streak_freezes INTEGER NOT NULL DEFAULT 1,
        last_active_date TEXT,
        gems INTEGER NOT NULL DEFAULT 60,
        claimed_chests_json TEXT NOT NULL DEFAULT '[]',
        owned_items_json TEXT NOT NULL DEFAULT '[]',
        equipped_aura TEXT,
        equipped_title TEXT,
        unlocked_achievements_json TEXT NOT NULL DEFAULT '[]',
        daily_chest_claimed_date TEXT,
        double_xp_until INTEGER NOT NULL DEFAULT 0,
        practice_sessions_count INTEGER NOT NULL DEFAULT 0,
        updated_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS lesson_block_progress (
        profile_id TEXT NOT NULL,
        lesson_id TEXT NOT NULL,
        completed_blocks INTEGER NOT NULL DEFAULT 0,
        total_blocks INTEGER NOT NULL DEFAULT 2,
        completed_at TEXT,
        best_accuracy REAL NOT NULL DEFAULT 0,
        completions INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (profile_id, lesson_id)
      );

      CREATE TABLE IF NOT EXISTS mistake_bank (
        profile_id TEXT NOT NULL,
        exercise_id TEXT NOT NULL,
        lesson_id TEXT NOT NULL,
        course_id TEXT NOT NULL,
        wrong_count INTEGER NOT NULL DEFAULT 1,
        last_wrong_at INTEGER NOT NULL,
        PRIMARY KEY (profile_id, exercise_id)
      );

      CREATE TABLE IF NOT EXISTS saved_projects (
        id TEXT PRIMARY KEY NOT NULL,
        profile_id TEXT NOT NULL,
        title TEXT NOT NULL,
        language TEXT NOT NULL,
        code TEXT NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `);

    // Migraciones suaves para bases creadas en Fase 3
    safeAddColumn(dbInstance, 'profiles', 'onboarding_done INTEGER NOT NULL DEFAULT 0');
    safeAddColumn(dbInstance, 'profile_state', "active_course_id TEXT NOT NULL DEFAULT 'fundamentos'");
    safeAddColumn(dbInstance, 'profile_state', 'streak_freezes INTEGER NOT NULL DEFAULT 1');
    safeAddColumn(dbInstance, 'profile_state', "owned_items_json TEXT NOT NULL DEFAULT '[]'");
    safeAddColumn(dbInstance, 'profile_state', 'equipped_aura TEXT');
    safeAddColumn(dbInstance, 'profile_state', 'equipped_accessory TEXT');
    safeAddColumn(dbInstance, 'profile_state', 'equipped_title TEXT');
    safeAddColumn(dbInstance, 'profile_state', "unlocked_achievements_json TEXT NOT NULL DEFAULT '[]'");
    safeAddColumn(dbInstance, 'profile_state', 'daily_chest_claimed_date TEXT');
    safeAddColumn(dbInstance, 'profile_state', 'daily_challenge_date TEXT');
    safeAddColumn(dbInstance, 'profile_state', 'sound_enabled INTEGER NOT NULL DEFAULT 1');
    safeAddColumn(dbInstance, 'profile_state', 'reminder_enabled INTEGER NOT NULL DEFAULT 0');
    safeAddColumn(dbInstance, 'profile_state', 'reminder_hour INTEGER NOT NULL DEFAULT 20');
    safeAddColumn(dbInstance, 'profile_state', 'double_xp_until INTEGER NOT NULL DEFAULT 0');
    safeAddColumn(dbInstance, 'profile_state', 'practice_sessions_count INTEGER NOT NULL DEFAULT 0');
    safeAddColumn(dbInstance, 'profile_state', 'hearts INTEGER NOT NULL DEFAULT 5');
    safeAddColumn(dbInstance, 'profile_state', 'last_heart_lost_at INTEGER NOT NULL DEFAULT 0');
    safeAddColumn(dbInstance, 'profile_state', 'unlimited_hearts INTEGER NOT NULL DEFAULT 0');
    safeAddColumn(dbInstance, 'profile_state', "active_days_json TEXT NOT NULL DEFAULT '[]'");
    safeAddColumn(dbInstance, 'profile_state', "frozen_days_json TEXT NOT NULL DEFAULT '[]'");
    safeAddColumn(dbInstance, 'profile_state', 'longest_streak INTEGER NOT NULL DEFAULT 0');
    safeAddColumn(dbInstance, 'profile_state', 'daily_challenge_streak INTEGER NOT NULL DEFAULT 0');
    safeAddColumn(dbInstance, 'profile_state', 'pro_plan_active INTEGER NOT NULL DEFAULT 0');
    safeAddColumn(dbInstance, 'profile_state', 'pro_plan_sku TEXT');

    const existing = dbInstance.getFirstSync<{ id: string }>(
      'SELECT id FROM profiles WHERE id = ?',
      [DEFAULT_PROFILE_ID]
    );
    if (!existing) {
      const today = getTodayIso();
      dbInstance.runSync(
        'INSERT INTO profiles (id, name, daily_goal_xp, onboarding_done, created_at) VALUES (?, ?, ?, 0, ?)',
        [DEFAULT_PROFILE_ID, 'Estudiante', 50, new Date().toISOString()]
      );
      dbInstance.runSync(
        `INSERT INTO profile_state (
          profile_id, active_course_id, xp, daily_xp, daily_xp_date,
          streak_days, streak_freezes, last_active_date, gems,
          claimed_chests_json, owned_items_json, unlocked_achievements_json,
          double_xp_until, practice_sessions_count, updated_at
        ) VALUES (?, 'fundamentos', 0, 0, ?, 0, 1, NULL, 60, '[]', '[]', '[]', 0, 0, ?)`,
        [DEFAULT_PROFILE_ID, today, Date.now()]
      );
    }
  }
  return dbInstance;
}

function parseJsonArray(raw: string | null | undefined): string[] {
  try {
    const parsed = JSON.parse(raw ?? '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function evaluateUnlockedAchievements(snap: UserProgressSnapshot): string[] {
  const unlocked = new Set(snap.unlockedAchievements);
  const completedLessons = Object.values(snap.lessons).filter((l) => Boolean(l.completedAt));
  const perfectLessons = completedLessons.filter((l) => l.bestAccuracy >= 0.99);

  const checks: Array<[number, boolean]> = [
    [0, completedLessons.length >= 1],
    [1, completedLessons.length >= 3],
    [2, completedLessons.length >= 5],
    [3, completedLessons.length >= 10],
    [4, completedLessons.length >= 25],
    [5, snap.xp >= 50],
    [6, snap.xp >= 200],
    [7, snap.xp >= 500],
    [8, snap.xp >= 1000],
    [9, snap.streakDays >= 1],
    [10, snap.streakDays >= 3],
    [11, snap.streakDays >= 7],
    [12, snap.streakDays >= 14],
    [13, snap.streakDays >= 30],
    [14, perfectLessons.length >= 1],
    [15, perfectLessons.length >= 5],
    [16, snap.practiceSessionsCount >= 1],
    [17, snap.practiceSessionsCount >= 5],
    [18, snap.ownedItems.length >= 1],
    [19, snap.ownedItems.length >= 3],
    [20, snap.claimedChests.length >= 1],
    [21, snap.claimedChests.length >= 2],
    [22, snap.gems >= 100],
    [23, snap.gems >= 300],
    [24, snap.dailyXp >= snap.profile.dailyGoalXp],
    [25, completedLessons.length >= 50],
  ];

  for (const [idx, cond] of checks) {
    const item = ACHIEVEMENTS_CATALOG[idx];
    if (item && cond) {
      unlocked.add(item.id);
    }
  }
  return Array.from(unlocked);
}

export function loadProgressSnapshot(profileId = DEFAULT_PROFILE_ID): UserProgressSnapshot {
  const db = getDb();
  const today = getTodayIso();

  const profileRow = db.getFirstSync<{
    id: string;
    name: string;
    daily_goal_xp: number;
    onboarding_done: number;
    created_at: string;
  }>('SELECT * FROM profiles WHERE id = ?', [profileId]);

  const stateRow = db.getFirstSync<{
    active_course_id: string;
    xp: number;
    daily_xp: number;
    daily_xp_date: string;
    streak_days: number;
    streak_freezes: number;
    last_active_date: string | null;
    gems: number;
    claimed_chests_json: string;
    owned_items_json: string;
    equipped_aura: string | null;
    equipped_accessory: string | null;
    equipped_title: string | null;
    unlocked_achievements_json: string;
    daily_chest_claimed_date: string | null;
    daily_challenge_date: string | null;
    sound_enabled: number | null;
    reminder_enabled: number | null;
    reminder_hour: number | null;
    double_xp_until: number;
    practice_sessions_count: number;
    hearts: number | null;
    last_heart_lost_at: number | null;
    unlimited_hearts: number | null;
    active_days_json: string | null;
    frozen_days_json: string | null;
    longest_streak: number | null;
    daily_challenge_streak: number | null;
    pro_plan_active: number | null;
    pro_plan_sku: string | null;
  }>('SELECT * FROM profile_state WHERE profile_id = ?', [profileId]);

  const mistakeRows = db.getAllSync<{
    exercise_id: string;
    lesson_id: string;
    course_id: string;
    wrong_count: number;
    last_wrong_at: number;
  }>(
    'SELECT * FROM mistake_bank WHERE profile_id = ? ORDER BY last_wrong_at DESC LIMIT 40',
    [profileId]
  );

  const mistakes: MistakeRecord[] = mistakeRows.map((m) => ({
    exerciseId: m.exercise_id,
    lessonId: m.lesson_id,
    courseId: m.course_id,
    wrongCount: m.wrong_count,
    lastWrongAt: m.last_wrong_at,
  }));

  const lessonRows = db.getAllSync<{
    lesson_id: string;
    completed_blocks: number;
    total_blocks: number;
    completed_at: string | null;
    best_accuracy: number;
    completions: number;
  }>('SELECT * FROM lesson_block_progress WHERE profile_id = ?', [profileId]);

  const lessons: Record<string, LessonProgressRecord> = {};
  for (const row of lessonRows) {
    lessons[row.lesson_id] = {
      lessonId: row.lesson_id,
      completedBlocks: row.completed_blocks,
      totalBlocks: row.total_blocks,
      completedAt: row.completed_at,
      bestAccuracy: row.best_accuracy,
      completions: row.completions,
    };
  }

  let dailyXp = stateRow?.daily_xp ?? 0;
  let dailyXpDate = stateRow?.daily_xp_date ?? today;
  if (dailyXpDate !== today) {
    dailyXp = 0;
    dailyXpDate = today;
  }

  // Regeneración automática: +1 vida cada 20 minutos hasta llegar a 5
  const MAX_HEARTS = 5;
  const REGEN_MS = 20 * 60 * 1000;
  let hearts = stateRow?.hearts ?? MAX_HEARTS;
  const lastHeartLost = stateRow?.last_heart_lost_at ?? 0;
  if (hearts < MAX_HEARTS && lastHeartLost > 0) {
    const regen = Math.floor((Date.now() - lastHeartLost) / REGEN_MS);
    if (regen > 0) {
      hearts = Math.min(MAX_HEARTS, hearts + regen);
      db.runSync(
        'UPDATE profile_state SET hearts = ?, last_heart_lost_at = ? WHERE profile_id = ?',
        [hearts, hearts >= MAX_HEARTS ? 0 : Date.now(), profileId]
      );
    }
  }

  return {
    profile: {
      id: profileRow?.id ?? DEFAULT_PROFILE_ID,
      name: profileRow?.name ?? 'Estudiante',
      dailyGoalXp: profileRow?.daily_goal_xp ?? 50,
      onboardingDone: Boolean(profileRow?.onboarding_done),
      createdAt: profileRow?.created_at ?? new Date().toISOString(),
    },
    activeCourseId: stateRow?.active_course_id ?? 'fundamentos',
    xp: stateRow?.xp ?? 0,
    dailyXp,
    dailyXpDate,
    streakDays: stateRow?.streak_days ?? 0,
    longestStreak: Math.max(stateRow?.longest_streak ?? 0, stateRow?.streak_days ?? 0),
    streakFreezes: stateRow?.streak_freezes ?? 1,
    activeDaysHistory: (() => {
      const parsed = parseJsonArray(stateRow?.active_days_json);
      if (parsed.length === 0 && stateRow?.last_active_date) {
        return [stateRow.last_active_date];
      }
      return parsed;
    })(),
    frozenDaysHistory: parseJsonArray(stateRow?.frozen_days_json),
    hearts,
    maxHearts: MAX_HEARTS,
    unlimitedHearts: Boolean(stateRow?.unlimited_hearts ?? 0) || Boolean(stateRow?.pro_plan_active ?? 0),
    proPlanActive: Boolean(stateRow?.pro_plan_active ?? 0),
    proPlanSku: stateRow?.pro_plan_sku ?? null,
    lastActiveDate: stateRow?.last_active_date ?? null,
    gems: stateRow?.gems ?? 60,
    claimedChests: parseJsonArray(stateRow?.claimed_chests_json),
    ownedItems: parseJsonArray(stateRow?.owned_items_json),
    equippedAura: stateRow?.equipped_aura ?? null,
    equippedAccessory: stateRow?.equipped_accessory ?? null,
    equippedTitle: stateRow?.equipped_title ?? null,
    unlockedAchievements: parseJsonArray(stateRow?.unlocked_achievements_json),
    dailyChestClaimedDate: stateRow?.daily_chest_claimed_date ?? null,
    dailyChallengeDate: stateRow?.daily_challenge_date ?? null,
    dailyChallengeStreak: stateRow?.daily_challenge_streak ?? 0,
    soundEnabled: (stateRow?.sound_enabled ?? 1) !== 0,
    reminderEnabled: Boolean(stateRow?.reminder_enabled ?? 0),
    reminderHour: stateRow?.reminder_hour ?? 20,
    doubleXpUntil: stateRow?.double_xp_until ?? 0,
    practiceSessionsCount: stateRow?.practice_sessions_count ?? 0,
    mistakes,
    lessons,
  };
}

function persistAchievements(profileId: string, snap: UserProgressSnapshot): UserProgressSnapshot {
  const nextAch = evaluateUnlockedAchievements(snap);
  if (nextAch.length === snap.unlockedAchievements.length) return snap;
  const db = getDb();
  const newlyUnlocked = nextAch.length - snap.unlockedAchievements.length;
  db.runSync(
    'UPDATE profile_state SET unlocked_achievements_json = ?, gems = gems + ?, updated_at = ? WHERE profile_id = ?',
    [JSON.stringify(nextAch), newlyUnlocked * 10, Date.now(), profileId]
  );
  return loadProgressSnapshot(profileId);
}

export function saveBlockCompletion(params: {
  lessonId: string;
  blockIndex: number;
  totalBlocks: number;
  earnedXp: number;
  accuracy: number;
  profileId?: string;
}): { snapshot: UserProgressSnapshot; lessonJustCompleted: boolean; earnedGems: number } {
  const db = getDb();
  const profileId = params.profileId ?? DEFAULT_PROFILE_ID;
  const current = loadProgressSnapshot(profileId);
  const today = getTodayIso();
  const yesterday = getYesterdayIso();

  const multiplier = current.doubleXpUntil > Date.now() ? 2 : 1;
  const finalXp = params.earnedXp * multiplier;

  const prevLesson = current.lessons[params.lessonId];
  const newCompletedBlocks = Math.max(prevLesson?.completedBlocks ?? 0, params.blockIndex + 1);
  const allBlocksDone = newCompletedBlocks >= params.totalBlocks;
  const wasAlreadyCompleted = Boolean(prevLesson?.completedAt);
  const lessonJustCompleted = allBlocksDone && !wasAlreadyCompleted;

  const completedAt = allBlocksDone ? prevLesson?.completedAt ?? new Date().toISOString() : null;
  const completions = allBlocksDone
    ? (prevLesson?.completions ?? 0) + (params.blockIndex + 1 === params.totalBlocks ? 1 : 0)
    : prevLesson?.completions ?? 0;
  const bestAccuracy = Math.max(prevLesson?.bestAccuracy ?? 0, params.accuracy);

  const earnedGems = lessonJustCompleted ? 15 : 5;
  const newXp = current.xp + finalXp;
  const newDailyXp = (current.dailyXpDate === today ? current.dailyXp : 0) + finalXp;
  const newGems = current.gems + earnedGems;

  const streakState = computeNextStreakState(current, today);

  db.withTransactionSync(() => {
    db.runSync(
      `INSERT INTO lesson_block_progress
        (profile_id, lesson_id, completed_blocks, total_blocks, completed_at, best_accuracy, completions)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(profile_id, lesson_id) DO UPDATE SET
         completed_blocks = excluded.completed_blocks,
         total_blocks = excluded.total_blocks,
         completed_at = excluded.completed_at,
         best_accuracy = excluded.best_accuracy,
         completions = excluded.completions`,
      [
        profileId,
        params.lessonId,
        newCompletedBlocks,
        params.totalBlocks,
        completedAt,
        bestAccuracy,
        completions,
      ]
    );

    db.runSync(
      `UPDATE profile_state
       SET xp = ?, daily_xp = ?, daily_xp_date = ?, streak_days = ?, longest_streak = ?,
           streak_freezes = ?, active_days_json = ?, frozen_days_json = ?,
           last_active_date = ?, gems = ?, updated_at = ?
       WHERE profile_id = ?`,
      [
        newXp,
        newDailyXp,
        today,
        streakState.nextStreak,
        streakState.nextLongest,
        streakState.nextFreezes,
        JSON.stringify(streakState.nextActive),
        JSON.stringify(streakState.nextFrozen),
        today,
        newGems,
        Date.now(),
        profileId,
      ]
    );
  });

  const snap = persistAchievements(profileId, loadProgressSnapshot(profileId));
  return { snapshot: snap, lessonJustCompleted, earnedGems };
}

export function setActiveCourse(courseId: string, profileId = DEFAULT_PROFILE_ID): UserProgressSnapshot {
  const db = getDb();
  db.runSync(
    'UPDATE profile_state SET active_course_id = ?, updated_at = ? WHERE profile_id = ?',
    [courseId, Date.now(), profileId]
  );
  return loadProgressSnapshot(profileId);
}

export function completeOnboardingLocal(params: {
  name: string;
  dailyGoalXp: number;
  recommendedCourseId: string;
  profileId?: string;
}): UserProgressSnapshot {
  const db = getDb();
  const profileId = params.profileId ?? DEFAULT_PROFILE_ID;
  const cleanName = params.name.trim().slice(0, 40) || 'Estudiante';
  db.withTransactionSync(() => {
    db.runSync(
      'UPDATE profiles SET name = ?, daily_goal_xp = ?, onboarding_done = 1 WHERE id = ?',
      [cleanName, params.dailyGoalXp, profileId]
    );
    db.runSync(
      'UPDATE profile_state SET active_course_id = ?, updated_at = ? WHERE profile_id = ?',
      [params.recommendedCourseId, Date.now(), profileId]
    );
  });
  return loadProgressSnapshot(profileId);
}

export function recordPracticeReward(
  earnedXp: number,
  earnedGems: number,
  profileId = DEFAULT_PROFILE_ID
): UserProgressSnapshot {
  const db = getDb();
  const cur = loadProgressSnapshot(profileId);
  const today = getTodayIso();
  const mult = cur.doubleXpUntil > Date.now() ? 2 : 1;
  const xpGain = earnedXp * mult;
  const newDailyXp = (cur.dailyXpDate === today ? cur.dailyXp : 0) + xpGain;
  const streakState = computeNextStreakState(cur, today);
  db.runSync(
    `UPDATE profile_state
     SET xp = xp + ?, daily_xp = ?, daily_xp_date = ?, streak_days = ?, longest_streak = ?,
         streak_freezes = ?, active_days_json = ?, frozen_days_json = ?, last_active_date = ?,
         gems = gems + ?, practice_sessions_count = practice_sessions_count + 1, updated_at = ?
     WHERE profile_id = ?`,
    [
      xpGain,
      newDailyXp,
      today,
      streakState.nextStreak,
      streakState.nextLongest,
      streakState.nextFreezes,
      JSON.stringify(streakState.nextActive),
      JSON.stringify(streakState.nextFrozen),
      today,
      earnedGems,
      Date.now(),
      profileId,
    ]
  );
  return persistAchievements(profileId, loadProgressSnapshot(profileId));
}

export function claimDailyChestLocal(profileId = DEFAULT_PROFILE_ID): UserProgressSnapshot {
  const db = getDb();
  const cur = loadProgressSnapshot(profileId);
  const today = getTodayIso();
  if (cur.dailyChestClaimedDate === today) return cur;
  db.runSync(
    'UPDATE profile_state SET gems = gems + 20, daily_chest_claimed_date = ?, updated_at = ? WHERE profile_id = ?',
    [today, Date.now(), profileId]
  );
  return persistAchievements(profileId, loadProgressSnapshot(profileId));
}

export function buyShopItemLocal(params: {
  itemId: string;
  priceGems: number;
  category: string;
  consumable?: boolean;
  profileId?: string;
}): { ok: boolean; message: string; snapshot: UserProgressSnapshot } {
  const db = getDb();
  const profileId = params.profileId ?? DEFAULT_PROFILE_ID;
  const cur = loadProgressSnapshot(profileId);

  if (cur.gems < params.priceGems) {
    return { ok: false, message: 'Aún no tienes suficientes gemas.', snapshot: cur };
  }
  if (!params.consumable && cur.ownedItems.includes(params.itemId)) {
    return { ok: false, message: 'Ya tienes este artículo.', snapshot: cur };
  }

  if (params.itemId === 'boost_streak_freeze') {
    if (cur.streakFreezes >= 3) {
      return { ok: false, message: 'Ya tienes el máximo de 3 protectores.', snapshot: cur };
    }
    db.runSync(
      'UPDATE profile_state SET gems = gems - ?, streak_freezes = streak_freezes + 1, updated_at = ? WHERE profile_id = ?',
      [params.priceGems, Date.now(), profileId]
    );
  } else if (params.itemId === 'boost_double_xp') {
    const until = Date.now() + 15 * 60 * 1000;
    db.runSync(
      'UPDATE profile_state SET gems = gems - ?, double_xp_until = ?, updated_at = ? WHERE profile_id = ?',
      [params.priceGems, until, Date.now(), profileId]
    );
  } else if (params.itemId === 'boost_refill_hearts') {
    if (cur.hearts >= cur.maxHearts) {
      return { ok: false, message: 'Ya tienes tus 5 vidas completas.', snapshot: cur };
    }
    db.runSync(
      'UPDATE profile_state SET gems = gems - ?, hearts = 5, last_heart_lost_at = 0, updated_at = ? WHERE profile_id = ?',
      [params.priceGems, Date.now(), profileId]
    );
  } else if (params.consumable) {
    db.runSync(
      'UPDATE profile_state SET gems = gems - ?, updated_at = ? WHERE profile_id = ?',
      [params.priceGems, Date.now(), profileId]
    );
  } else {
    const nextOwned = [...cur.ownedItems, params.itemId];
    const equipAura = params.category === 'auras' ? params.itemId : cur.equippedAura;
    const equipAcc = params.category === 'accesorios' ? params.itemId : cur.equippedAccessory;
    const equipTitle = params.category === 'titulos' ? params.itemId : cur.equippedTitle;
    db.runSync(
      'UPDATE profile_state SET gems = gems - ?, owned_items_json = ?, equipped_aura = ?, equipped_accessory = ?, equipped_title = ?, updated_at = ? WHERE profile_id = ?',
      [params.priceGems, JSON.stringify(nextOwned), equipAura, equipAcc, equipTitle, Date.now(), profileId]
    );
  }

  const snap = persistAchievements(profileId, loadProgressSnapshot(profileId));
  return { ok: true, message: '¡Compra completada!', snapshot: snap };
}

export function equipShopItemLocal(
  itemId: string,
  category: string,
  profileId = DEFAULT_PROFILE_ID
): UserProgressSnapshot {
  const db = getDb();
  if (category === 'auras') {
    db.runSync('UPDATE profile_state SET equipped_aura = ?, updated_at = ? WHERE profile_id = ?', [
      itemId || null,
      Date.now(),
      profileId,
    ]);
  } else if (category === 'accesorios') {
    db.runSync(
      'UPDATE profile_state SET equipped_accessory = ?, updated_at = ? WHERE profile_id = ?',
      [itemId && itemId !== 'acc_none' ? itemId : null, Date.now(), profileId]
    );
  } else if (category === 'titulos') {
    db.runSync('UPDATE profile_state SET equipped_title = ?, updated_at = ? WHERE profile_id = ?', [
      itemId || null,
      Date.now(),
      profileId,
    ]);
  }
  return loadProgressSnapshot(profileId);
}

export function claimUnitChest(
  unitId: string,
  rewardGems: number,
  profileId = DEFAULT_PROFILE_ID
): UserProgressSnapshot {
  const db = getDb();
  const current = loadProgressSnapshot(profileId);
  if (current.claimedChests.includes(unitId)) return current;

  const updated = [...current.claimedChests, unitId];
  db.runSync(
    'UPDATE profile_state SET gems = ?, claimed_chests_json = ?, updated_at = ? WHERE profile_id = ?',
    [current.gems + rewardGems, JSON.stringify(updated), Date.now(), profileId]
  );
  return persistAchievements(profileId, loadProgressSnapshot(profileId));
}

export function updateProfileName(name: string, profileId = DEFAULT_PROFILE_ID): UserProgressSnapshot {
  const db = getDb();
  const clean = name.trim().slice(0, 40) || 'Estudiante';
  db.runSync('UPDATE profiles SET name = ? WHERE id = ?', [clean, profileId]);
  return loadProgressSnapshot(profileId);
}

export function importMergedProgress(
  incoming: {
    name?: string;
    dailyGoalXp?: number;
    activeCourseId?: string;
    xp: number;
    dailyXp: number;
    dailyXpDate?: string;
    streakDays: number;
    streakFreezes: number;
    lastActiveDate: string | null;
    gems: number;
    claimedChests: string[];
    unlockedAchievements: string[];
    lessons: Record<string, LessonProgressRecord>;
  },
  profileId = DEFAULT_PROFILE_ID
): UserProgressSnapshot {
  const db = getDb();
  const cur = loadProgressSnapshot(profileId);
  const today = getTodayIso();

  const mergedXp = Math.max(cur.xp, incoming.xp);
  const mergedGems = Math.max(cur.gems, incoming.gems);
  const mergedStreak = Math.max(cur.streakDays, incoming.streakDays);
  const mergedFreezes = Math.min(3, Math.max(cur.streakFreezes, incoming.streakFreezes));
  const mergedDailyXp =
    incoming.dailyXpDate === today ? Math.max(cur.dailyXp, incoming.dailyXp) : cur.dailyXp;
  const mergedLastActive =
    cur.lastActiveDate && incoming.lastActiveDate
      ? cur.lastActiveDate >= incoming.lastActiveDate
        ? cur.lastActiveDate
        : incoming.lastActiveDate
      : cur.lastActiveDate ?? incoming.lastActiveDate;
  const mergedChests = Array.from(new Set([...cur.claimedChests, ...incoming.claimedChests]));
  const mergedAch = Array.from(
    new Set([...cur.unlockedAchievements, ...incoming.unlockedAchievements])
  );

  db.withTransactionSync(() => {
    if (incoming.name || incoming.dailyGoalXp) {
      const nextName = (incoming.name ?? cur.profile.name).trim().slice(0, 40) || 'Estudiante';
      const nextGoal = incoming.dailyGoalXp ?? cur.profile.dailyGoalXp;
      db.runSync(
        'UPDATE profiles SET name = ?, daily_goal_xp = ?, onboarding_done = 1 WHERE id = ?',
        [nextName, nextGoal, profileId]
      );
    }

    db.runSync(
      `UPDATE profile_state
       SET active_course_id = ?, xp = ?, daily_xp = ?, daily_xp_date = ?,
           streak_days = ?, streak_freezes = ?, last_active_date = ?, gems = ?,
           claimed_chests_json = ?, unlocked_achievements_json = ?, updated_at = ?
       WHERE profile_id = ?`,
      [
        incoming.activeCourseId ?? cur.activeCourseId,
        mergedXp,
        mergedDailyXp,
        today,
        mergedStreak,
        mergedFreezes,
        mergedLastActive,
        mergedGems,
        JSON.stringify(mergedChests),
        JSON.stringify(mergedAch),
        Date.now(),
        profileId,
      ]
    );

    for (const [lessonId, rec] of Object.entries(incoming.lessons)) {
      const prev = cur.lessons[lessonId];
      const completedBlocks = Math.max(prev?.completedBlocks ?? 0, rec.completedBlocks);
      const totalBlocks = Math.max(prev?.totalBlocks ?? 1, rec.totalBlocks);
      const completedAt =
        prev?.completedAt && rec.completedAt
          ? prev.completedAt <= rec.completedAt
            ? prev.completedAt
            : rec.completedAt
          : prev?.completedAt ?? rec.completedAt;
      const bestAccuracy = Math.max(prev?.bestAccuracy ?? 0, rec.bestAccuracy);
      const completions = Math.max(prev?.completions ?? 0, rec.completions);

      db.runSync(
        `INSERT INTO lesson_block_progress
          (profile_id, lesson_id, completed_blocks, total_blocks, completed_at, best_accuracy, completions)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(profile_id, lesson_id) DO UPDATE SET
           completed_blocks = excluded.completed_blocks,
           total_blocks = excluded.total_blocks,
           completed_at = excluded.completed_at,
           best_accuracy = excluded.best_accuracy,
           completions = excluded.completions`,
        [
          profileId,
          lessonId,
          completedBlocks,
          totalBlocks,
          completedAt,
          bestAccuracy,
          completions,
        ]
      );
    }
  });

  return persistAchievements(profileId, loadProgressSnapshot(profileId));
}

export function resetAllLocalData(profileId = DEFAULT_PROFILE_ID): UserProgressSnapshot {
  const db = getDb();
  const today = getTodayIso();
  db.withTransactionSync(() => {
    db.runSync('DELETE FROM lesson_block_progress WHERE profile_id = ?', [profileId]);
    db.runSync('DELETE FROM mistake_bank WHERE profile_id = ?', [profileId]);
    db.runSync(
      'UPDATE profiles SET name = ?, daily_goal_xp = 50, onboarding_done = 0 WHERE id = ?',
      ['Estudiante', profileId]
    );
    db.runSync(
      `UPDATE profile_state
       SET active_course_id = 'fundamentos', xp = 0, daily_xp = 0, daily_xp_date = ?,
           streak_days = 0, streak_freezes = 1, last_active_date = NULL, gems = 60,
           claimed_chests_json = '[]', owned_items_json = '[]', equipped_aura = NULL,
           equipped_title = NULL, unlocked_achievements_json = '[]',
           daily_chest_claimed_date = NULL, daily_challenge_date = NULL,
           sound_enabled = 1, reminder_enabled = 0, reminder_hour = 20,
           double_xp_until = 0, practice_sessions_count = 0, updated_at = ?
       WHERE profile_id = ?`,
      [today, Date.now(), profileId]
    );
  });
  return loadProgressSnapshot(profileId);
}

export function recordMistakeLocal(params: {
  exerciseId: string;
  lessonId: string;
  courseId: string;
  profileId?: string;
}): UserProgressSnapshot {
  const db = getDb();
  const profileId = params.profileId ?? DEFAULT_PROFILE_ID;
  db.runSync(
    `INSERT INTO mistake_bank (profile_id, exercise_id, lesson_id, course_id, wrong_count, last_wrong_at)
     VALUES (?, ?, ?, ?, 1, ?)
     ON CONFLICT(profile_id, exercise_id) DO UPDATE SET
       wrong_count = wrong_count + 1,
       last_wrong_at = excluded.last_wrong_at`,
    [profileId, params.exerciseId, params.lessonId, params.courseId, Date.now()]
  );
  return loadProgressSnapshot(profileId);
}

export function resolveMistakeLocal(
  exerciseId: string,
  profileId = DEFAULT_PROFILE_ID
): UserProgressSnapshot {
  const db = getDb();
  db.runSync('DELETE FROM mistake_bank WHERE profile_id = ? AND exercise_id = ?', [
    profileId,
    exerciseId,
  ]);
  // Practicar un error te devuelve +1 vida (hasta 5)
  db.runSync(
    'UPDATE profile_state SET hearts = MIN(5, COALESCE(hearts, 5) + 1), updated_at = ? WHERE profile_id = ?',
    [Date.now(), profileId]
  );
  return loadProgressSnapshot(profileId);
}

export function loseHeartLocal(profileId = DEFAULT_PROFILE_ID): UserProgressSnapshot {
  const db = getDb();
  const cur = loadProgressSnapshot(profileId);
  if (cur.unlimitedHearts) return cur;
  const next = Math.max(0, cur.hearts - 1);
  db.runSync(
    'UPDATE profile_state SET hearts = ?, last_heart_lost_at = ?, updated_at = ? WHERE profile_id = ?',
    [next, Date.now(), Date.now(), profileId]
  );
  return loadProgressSnapshot(profileId);
}

export function refillHeartsLocal(profileId = DEFAULT_PROFILE_ID): UserProgressSnapshot {
  const db = getDb();
  db.runSync(
    'UPDATE profile_state SET hearts = 5, last_heart_lost_at = 0, updated_at = ? WHERE profile_id = ?',
    [Date.now(), profileId]
  );
  return loadProgressSnapshot(profileId);
}

export function setUnlimitedHeartsLocal(
  enabled: boolean,
  profileId = DEFAULT_PROFILE_ID
): UserProgressSnapshot {
  const db = getDb();
  db.runSync(
    'UPDATE profile_state SET unlimited_hearts = ?, hearts = 5, last_heart_lost_at = 0, updated_at = ? WHERE profile_id = ?',
    [enabled ? 1 : 0, Date.now(), profileId]
  );
  return loadProgressSnapshot(profileId);
}

export function setProSubscriptionLocal(
  active: boolean,
  sku: string | null,
  profileId = DEFAULT_PROFILE_ID
): UserProgressSnapshot {
  const db = getDb();
  db.runSync(
    'UPDATE profile_state SET pro_plan_active = ?, pro_plan_sku = ?, unlimited_hearts = ?, hearts = 5, last_heart_lost_at = 0, updated_at = ? WHERE profile_id = ?',
    [active ? 1 : 0, active ? sku : null, active ? 1 : 0, Date.now(), profileId]
  );
  return loadProgressSnapshot(profileId);
}

export function completeDailyChallengeLocal(
  bonusXp = 35,
  bonusGems = 20,
  profileId = DEFAULT_PROFILE_ID
): UserProgressSnapshot {
  const db = getDb();
  const today = getTodayIso();
  const current = loadProgressSnapshot(profileId);
  if (current.dailyChallengeDate === today) return current;

  const mult = current.doubleXpUntil > Date.now() ? 2 : 1;
  const finalXp = bonusXp * mult;
  const nextDailyXp = (current.dailyXpDate === today ? current.dailyXp : 0) + finalXp;
  const streakState = computeNextStreakState(current, today);
  const nextChallengeStreak =
    current.dailyChallengeDate === getYesterdayIso() ? current.dailyChallengeStreak + 1 : 1;
  const sevenDayBonus = nextChallengeStreak > 0 && nextChallengeStreak % 7 === 0 ? 50 : 0;

  db.runSync(
    `UPDATE profile_state
     SET xp = xp + ?, daily_xp = ?, daily_xp_date = ?, streak_days = ?, longest_streak = ?,
         streak_freezes = ?, active_days_json = ?, frozen_days_json = ?, last_active_date = ?,
         gems = gems + ?, daily_challenge_date = ?, daily_challenge_streak = ?,
         practice_sessions_count = practice_sessions_count + 1, updated_at = ?
     WHERE profile_id = ?`,
    [
      finalXp,
      nextDailyXp,
      today,
      streakState.nextStreak,
      streakState.nextLongest,
      streakState.nextFreezes,
      JSON.stringify(streakState.nextActive),
      JSON.stringify(streakState.nextFrozen),
      today,
      bonusGems + sevenDayBonus,
      today,
      nextChallengeStreak,
      Date.now(),
      profileId,
    ]
  );
  return persistAchievements(profileId, loadProgressSnapshot(profileId));
}

export function setSoundEnabledLocal(
  enabled: boolean,
  profileId = DEFAULT_PROFILE_ID
): UserProgressSnapshot {
  const db = getDb();
  db.runSync('UPDATE profile_state SET sound_enabled = ?, updated_at = ? WHERE profile_id = ?', [
    enabled ? 1 : 0,
    Date.now(),
    profileId,
  ]);
  return loadProgressSnapshot(profileId);
}

export function setReminderConfigLocal(
  enabled: boolean,
  hour: number,
  profileId = DEFAULT_PROFILE_ID
): UserProgressSnapshot {
  const db = getDb();
  const safeHour = Math.min(23, Math.max(6, Math.round(hour)));
  db.runSync(
    'UPDATE profile_state SET reminder_enabled = ?, reminder_hour = ?, updated_at = ? WHERE profile_id = ?',
    [enabled ? 1 : 0, safeHour, Date.now(), profileId]
  );
  return loadProgressSnapshot(profileId);
}

export function listSavedProjectsLocal(profileId = DEFAULT_PROFILE_ID): SavedProjectRecord[] {
  const db = getDb();
  const rows = db.getAllSync<{
    id: string;
    title: string;
    language: string;
    code: string;
    updated_at: number;
  }>(
    'SELECT id, title, language, code, updated_at FROM saved_projects WHERE profile_id = ? ORDER BY updated_at DESC LIMIT 30',
    [profileId]
  );
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    language: r.language,
    code: r.code,
    updatedAt: r.updated_at,
  }));
}

export function saveUserProjectLocal(
  params: { id?: string; title: string; language: string; code: string },
  profileId = DEFAULT_PROFILE_ID
): SavedProjectRecord[] {
  const db = getDb();
  const id = params.id || `proj_${Date.now()}`;
  const cleanTitle = params.title.trim().slice(0, 48) || 'Mi proyecto';
  db.runSync(
    `INSERT INTO saved_projects (id, profile_id, title, language, code, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       title = excluded.title,
       language = excluded.language,
       code = excluded.code,
       updated_at = excluded.updated_at`,
    [id, profileId, cleanTitle, params.language, params.code, Date.now()]
  );
  return listSavedProjectsLocal(profileId);
}

export function deleteUserProjectLocal(
  projectId: string,
  profileId = DEFAULT_PROFILE_ID
): SavedProjectRecord[] {
  const db = getDb();
  db.runSync('DELETE FROM saved_projects WHERE id = ? AND profile_id = ?', [projectId, profileId]);
  return listSavedProjectsLocal(profileId);
}

function ensureAppFlagsTable(db: SQLite.SQLiteDatabase) {
  db.execSync(
    'CREATE TABLE IF NOT EXISTS app_flags (key TEXT PRIMARY KEY, val TEXT NOT NULL);'
  );
}

export function hasSeenNotificationPrompt(): boolean {
  try {
    const db = getDb();
    ensureAppFlagsTable(db);
    const row = db.getFirstSync<{ val: string }>(
      'SELECT val FROM app_flags WHERE key = ?',
      ['notif_prompt_seen']
    );
    return row?.val === '1';
  } catch {
    return false;
  }
}

export function markNotificationPromptSeen(): void {
  try {
    const db = getDb();
    ensureAppFlagsTable(db);
    db.runSync(
      'INSERT INTO app_flags (key, val) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET val = excluded.val',
      ['notif_prompt_seen', '1']
    );
  } catch {
    // Ignorar errores transitorios
  }
}
