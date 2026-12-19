import { BRAND } from '@/config/brand';
import { indexedDBStorage } from './indexedDbStorage';
import {
  toLocalDayKey,
  useProgressStore,
  type CompletedLessonRecord,
  type ReviewItem,
} from '@/core/store/useProgressStore';

export interface StoredProgressSnapshot {
  activeCourseId: string;
  xp: number;
  dailyXp: number;
  dailyXpDate: string;
  streakDays: number;
  streakFreezes: number;
  lastActiveDate: string | null;
  activeDaysHistory: string[];
  frozenDaysHistory: string[];
  hearts: number;
  maxHearts: number;
  lastHeartLostAt: string | null;
  gems: number;
  completedLessons: Record<string, CompletedLessonRecord>;
  claimedChests: string[];
  unlockedAchievements: string[];
  reviewQueue: Record<string, ReviewItem>;
  reviewsCompletedCount: number;
  savedAt: number;
}

const VAULT_PREFIX = `${BRAND.storagePrefix}progress_vault:`;
const ACTIVE_OWNER_KEY = `${BRAND.storagePrefix}progress_active_owner`;

export function toProgressOwnerKey(uid: string | null | undefined): string {
  const trimmed = typeof uid === 'string' ? uid.trim() : '';
  return trimmed ? `uid:${trimmed}` : 'guest';
}

export function createEmptyProgressSnapshot(now = new Date()): StoredProgressSnapshot {
  return {
    activeCourseId: 'fundamentos',
    xp: 0,
    dailyXp: 0,
    dailyXpDate: toLocalDayKey(now),
    streakDays: 0,
    streakFreezes: 1,
    lastActiveDate: null,
    activeDaysHistory: [],
    frozenDaysHistory: [],
    hearts: 5,
    maxHearts: 5,
    lastHeartLostAt: null,
    gems: 50,
    completedLessons: {},
    claimedChests: [],
    unlockedAchievements: [],
    reviewQueue: {},
    reviewsCompletedCount: 0,
    savedAt: now.getTime(),
  };
}

export function extractCurrentProgressSnapshot(): StoredProgressSnapshot {
  const s = useProgressStore.getState();
  return {
    activeCourseId: s.activeCourseId,
    xp: s.xp,
    dailyXp: s.dailyXp,
    dailyXpDate: s.dailyXpDate,
    streakDays: s.streakDays,
    streakFreezes: s.streakFreezes,
    lastActiveDate: s.lastActiveDate,
    activeDaysHistory: [...s.activeDaysHistory],
    frozenDaysHistory: [...s.frozenDaysHistory],
    hearts: s.hearts,
    maxHearts: s.maxHearts,
    lastHeartLostAt: s.lastHeartLostAt,
    gems: s.gems,
    completedLessons: { ...s.completedLessons },
    claimedChests: [...s.claimedChests],
    unlockedAchievements: [...s.unlockedAchievements],
    reviewQueue: { ...s.reviewQueue },
    reviewsCompletedCount: s.reviewsCompletedCount,
    savedAt: Date.now(),
  };
}

export function applyProgressSnapshot(snap: StoredProgressSnapshot): void {
  useProgressStore.setState({
    activeCourseId: snap.activeCourseId,
    xp: snap.xp,
    dailyXp: snap.dailyXp,
    dailyXpDate: snap.dailyXpDate,
    streakDays: snap.streakDays,
    streakFreezes: snap.streakFreezes,
    lastActiveDate: snap.lastActiveDate,
    activeDaysHistory: [...snap.activeDaysHistory],
    frozenDaysHistory: [...snap.frozenDaysHistory],
    hearts: snap.hearts,
    maxHearts: snap.maxHearts,
    lastHeartLostAt: snap.lastHeartLostAt,
    gems: snap.gems,
    completedLessons: { ...snap.completedLessons },
    claimedChests: [...snap.claimedChests],
    unlockedAchievements: [...snap.unlockedAchievements],
    reviewQueue: { ...snap.reviewQueue },
    reviewsCompletedCount: snap.reviewsCompletedCount,
  });
}

export async function saveProgressSnapshotForOwner(
  ownerKey: string,
  snap: StoredProgressSnapshot
): Promise<void> {
  await indexedDBStorage.setItem(`${VAULT_PREFIX}${ownerKey}`, JSON.stringify(snap));
}

export async function loadProgressSnapshotForOwner(
  ownerKey: string
): Promise<StoredProgressSnapshot | null> {
  const raw = await indexedDBStorage.getItem(`${VAULT_PREFIX}${ownerKey}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredProgressSnapshot;
  } catch {
    return null;
  }
}

export async function getActiveProgressOwnerKey(): Promise<string> {
  const saved = await indexedDBStorage.getItem(ACTIVE_OWNER_KEY);
  return saved || 'guest';
}

let switchQueue: Promise<unknown> = Promise.resolve();

/**
 * Switches local IndexedDB progress cleanly between accounts (`guest` or `uid:<firebaseUid>`).
 * Serialized through an internal promise queue so concurrent calls NEVER interleave or read
 * a stale `ACTIVE_OWNER_KEY`:
 * - Always saves the previous account's progress BEFORE switching (never deletes data on sign-out).
 * - Loads the target account's isolated snapshot if present, or starts a clean snapshot
 *   when switching between two distinct signed-in accounts so User B never inherits User A's progress.
 */
export function switchLocalProgressAccount(
  nextUid: string | null,
  options?: { preserveGuestProgressOnFirstLink?: boolean }
): Promise<{ previousOwner: string; nextOwner: string; restoredFromVault: boolean }> {
  const run = switchQueue.then(async () => {
    const prevOwner = await getActiveProgressOwnerKey();
    const nextOwner = toProgressOwnerKey(nextUid);

    if (prevOwner === nextOwner) {
      await saveProgressSnapshotForOwner(nextOwner, extractCurrentProgressSnapshot());
      return { previousOwner: prevOwner, nextOwner, restoredFromVault: false };
    }

    // 1. Always preserve outgoing account's progress in IndexedDB (non-destructive)
    const outgoingSnap = extractCurrentProgressSnapshot();
    await saveProgressSnapshotForOwner(prevOwner, outgoingSnap);

    // 2. Load incoming account's isolated progress from IndexedDB
    const existingNext = await loadProgressSnapshotForOwner(nextOwner);
    if (existingNext) {
      applyProgressSnapshot(existingNext);
      await indexedDBStorage.setItem(ACTIVE_OWNER_KEY, nextOwner);
      return { previousOwner: prevOwner, nextOwner, restoredFromVault: true };
    }

    // 3. First-time link from guest -> uid can optionally keep guest progress for merge modal
    if (
      prevOwner === 'guest' &&
      nextOwner.startsWith('uid:') &&
      options?.preserveGuestProgressOnFirstLink
    ) {
      await saveProgressSnapshotForOwner(nextOwner, outgoingSnap);
      await indexedDBStorage.setItem(ACTIVE_OWNER_KEY, nextOwner);
      return { previousOwner: prevOwner, nextOwner, restoredFromVault: false };
    }

    // 4. Switching to a brand-new account: clean isolated slate (previous owner stays safely in vault)
    const fresh = createEmptyProgressSnapshot();
    applyProgressSnapshot(fresh);
    await saveProgressSnapshotForOwner(nextOwner, fresh);
    await indexedDBStorage.setItem(ACTIVE_OWNER_KEY, nextOwner);
    return { previousOwner: prevOwner, nextOwner, restoredFromVault: false };
  });

  switchQueue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}
