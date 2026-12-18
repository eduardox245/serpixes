import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  Database,
  Globe,
  Layers,
  Lock,
  Play,
  Target,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import {
  COURSE_CONFIGS,
  getCourseById,
  getCourseConfigById,
  hasLoadedUnits,
  loadCourseUnits,
} from '@content/catalog';
import type { CourseConfig } from '@content/courseConfig';
import type { Lesson, Unit } from '@/features/exercises/schema';
import { PlacementTestModal } from '@/features/placement/PlacementTestModal';
import { WorldRegionPath } from './WorldRegionPath';
import { getTodayXp, useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { ChestModal } from '@/shared/components/ChestModal';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { XPBadge } from '@/shared/components/XPBadge';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

interface LearningPathViewProps {
  initialCourseId?: string | null;
  onStartLesson?: (lesson: Lesson, isPracticeMode?: boolean) => void;
}

function getCourseIcon(courseId: string) {
  switch (courseId) {
    case 'python':
    case 'javascript':
      return Code2;
    case 'html-css':
      return Globe;
    case 'sql':
      return Database;
    case 'terminal-git':
      return Terminal;
    default:
      return BookOpen;
  }
}

export function LearningPathView({
  initialCourseId = null,
  onStartLesson,
}: LearningPathViewProps = {}) {
  const activeCourseId = useProgressStore((s) => s.activeCourseId);
  const setActiveCourse = useProgressStore((s) => s.setActiveCourse);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const claimedChests = useProgressStore((s) => s.claimedChests);
  const claimChest = useProgressStore((s) => s.claimChest);
  const dailyXp = useProgressStore((s) => s.dailyXp);
  const dailyXpDate = useProgressStore((s) => s.dailyXpDate);
  const streakDays = useProgressStore((s) => s.streakDays);
  const syncHeartRegeneration = useProgressStore((s) => s.syncHeartRegeneration);

  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);
  const placementDismissed = useSettingsStore((s) => s.placementDismissed);
  const dismissPlacement = useSettingsStore((s) => s.dismissPlacement);

  // 3-level clean hierarchy: 'courses' -> 'course' (units) -> 'unit' (lessons)
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(initialCourseId);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [openedChest, setOpenedChest] = useState<{ label: string; gems: number } | null>(null);
  const [showPlacement, setShowPlacement] = useState(false);

  const courseIdToLoad = selectedCourseId ?? activeCourseId;
  const [loadedUnits, setLoadedUnits] = useState<Unit[]>(
    () => getCourseById(courseIdToLoad).units
  );
  const [isLoadingCourse, setIsLoadingCourse] = useState<boolean>(
    () => !hasLoadedUnits(courseIdToLoad)
  );
  const pushToast = useToastStore((s) => s.push);

  useEffect(() => {
    syncHeartRegeneration();
  }, [syncHeartRegeneration]);

  useEffect(() => {
    if (initialCourseId) {
      setSelectedCourseId(initialCourseId);
      setSelectedUnitId(null);
    }
  }, [initialCourseId]);

  useEffect(() => {
    let cancelled = false;
    const syncUnits = getCourseById(courseIdToLoad).units;
    if (hasLoadedUnits(courseIdToLoad)) {
      setLoadedUnits(syncUnits);
      setIsLoadingCourse(false);
      return;
    }
    setIsLoadingCourse(true);
    loadCourseUnits(courseIdToLoad).then((units) => {
      if (!cancelled) {
        setLoadedUnits(units);
        setIsLoadingCourse(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [courseIdToLoad]);

  const availableCourses = useMemo(
    () => COURSE_CONFIGS.filter((c) => c.status !== 'proximamente'),
    []
  );

  const todayXp = getTodayXp(dailyXp, dailyXpDate);
  const cappedTodayXp = Math.min(todayXp, dailyGoalXp);
  const dailyGoalPct = Math.min(100, Math.round((todayXp / Math.max(1, dailyGoalXp)) * 100));
  const totalCompletedAcrossAll = Object.keys(completedLessons).length;
  const showPlacementCard = !placementDismissed && totalCompletedAcrossAll < 4;

  const activeConfig = getCourseConfigById(courseIdToLoad);
  const allCourseLessons = useMemo(
    () => loadedUnits.flatMap((u) => u.lessons),
    [loadedUnits]
  );
  const firstUncompletedIndex = allCourseLessons.findIndex((l) => !completedLessons[l.id]);
  const activeLessonIndex =
    firstUncompletedIndex === -1
      ? Math.max(0, allCourseLessons.length - 1)
      : firstUncompletedIndex;
  const nextPendingLesson = allCourseLessons[activeLessonIndex] ?? null;

  const selectedUnit = useMemo(
    () => loadedUnits.find((u) => u.id === selectedUnitId) ?? null,
    [loadedUnits, selectedUnitId]
  );

  const handleOpenCourse = (course: CourseConfig) => {
    soundEngine.tap();
    haptics.light();
    setActiveCourse(course.id);
    setSelectedCourseId(course.id);
    setSelectedUnitId(null);
  };

  const handleClaimChest = (
    chestId: string,
    gems: number,
    unlocked: boolean,
    label: string
  ) => {
    if (!unlocked) return;
    const claimed = claimChest(chestId, gems);
    if (claimed) {
      soundEngine.chestOpen();
      haptics.success();
      setOpenedChest({ label, gems });
      pushToast(`Cofre abierto: +${gems} gemas añadidas a tu cuenta.`, 'success');
    }
  };

  const countCompletedInCourse = (courseId: string): number => {
    const c = getCourseById(courseId);
    if (c.units.length > 0) {
      return c.units.flatMap((u) => u.lessons).filter((l) => Boolean(completedLessons[l.id]))
        .length;
    }
    // Fallback prefix match if lazy units aren't loaded yet
    return Object.keys(completedLessons).filter((id) => id.startsWith(courseId.slice(0, 3)))
      .length;
  };

  return (
    <div className="space-y-6">
      {/* ==================== LEVEL 1: COURSES CATALOG ==================== */}
      {!selectedCourseId && (
        <div className="space-y-6">
          {/* Header with Byte peeking above "Tu objetivo de hoy" (Mobile Ref 1 Panel 2 + Desktop Clean) */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight">
                Aprender
              </h1>
              <p className="text-sm font-semibold text-[var(--text-secondary)]">
                Elige un curso para explorar sus unidades y lecciones.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold self-start sm:self-auto">
              <Zap className="w-4 h-4 text-[#FFB72B] fill-current" aria-hidden="true" />
              <span>{todayXp} XP hoy</span>
            </div>
          </div>

          {/* Daily Goal Card with Byte peeking cleanly */}
          <div className="rounded-[24px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 shadow-[var(--shadow-sm)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="shrink-0 -my-2">
                <Mascot mood="saludo" size={84} />
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#2ED69E]" aria-hidden="true" />
                  <p className="font-display text-base font-black">Tu objetivo de hoy</p>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                  {cappedTodayXp} / {dailyGoalXp} XP · {dailyGoalPct}% completado
                </p>
                <div className="w-full sm:w-64 h-2.5 rounded-full bg-[var(--progress-track)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#2ED69E] transition-all duration-500"
                    style={{ width: `${Math.max(4, dailyGoalPct)}%` }}
                  />
                </div>
              </div>
            </div>

            {nextPendingLesson && (
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  soundEngine.tap();
                  onStartLesson?.(nextPendingLesson, false);
                }}
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Comenzar</span>
              </Button>
            )}
          </div>

          {/* Dismissible Placement Test Banner */}
          {showPlacementCard && (
            <div className="rounded-[20px] bg-[#262052] border border-[#7C5CFF]/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#7C5CFF] flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-extrabold">¿Ya sabes algo de programación?</p>
                  <p className="text-xs text-white/80">
                    Haz la prueba de nivel opcional para saltar lo que ya dominas.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="primary" size="sm" onClick={() => setShowPlacement(true)}>
                  Prueba de nivel
                </Button>
                <button
                  type="button"
                  onClick={dismissPlacement}
                  aria-label="Ocultar prueba de nivel"
                  className="p-2 rounded-full text-white/75 hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Courses Grid (Clean Cards — zero endless vertical scroll!) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableCourses.map((course) => {
              const Icon = getCourseIcon(course.id);
              const done = countCompletedInCourse(course.id);
              const total = Math.max(1, course.lessonCountHint);
              const pct = Math.min(100, Math.round((done / total) * 100));
              const isCurrentCourse = course.id === activeCourseId;

              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => handleOpenCourse(course)}
                  className={[
                    'rounded-[22px] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border p-5 text-left shadow-[var(--shadow-sm)] transition-all cursor-pointer group flex flex-col justify-between gap-4',
                    isCurrentCourse
                      ? 'border-[#2ED69E]/70 ring-1 ring-[#2ED69E]/30'
                      : 'border-[var(--border-subtle)] hover:border-[#7C5CFF]/60',
                  ].join(' ')}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-14 h-14 rounded-[16px] flex items-center justify-center text-white shrink-0 shadow-sm"
                      style={{ backgroundColor: course.color || '#7C5CFF' }}
                    >
                      <Icon className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="font-display text-lg font-black truncate">
                          {course.title}
                        </h2>
                        {isCurrentCourse && (
                          <span className="px-2 py-0.5 rounded-full bg-[#2ED69E]/20 text-[#2ED69E] text-[10px] font-black uppercase">
                            En curso
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] mt-0.5 line-clamp-2">
                        {course.description}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] shrink-0 mt-1" />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span className="text-[var(--text-secondary)]">
                        {course.lessonCountHint} lecciones
                      </span>
                      <span className="text-[#2ED69E]">
                        {done} / {total} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[var(--progress-track)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2ED69E] transition-all duration-500"
                        style={{ width: `${Math.max(done > 0 ? 6 : 0, pct)}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== LEVEL 2: UNITS INSIDE SELECTED COURSE ==================== */}
      {selectedCourseId && !selectedUnit && (
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              setSelectedCourseId(null);
              setSelectedUnitId(null);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[12px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#7C5CFF] text-xs font-extrabold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Todos los cursos</span>
          </button>

          {/* Course Hero Card */}
          <div className="rounded-[24px] bg-gradient-to-r from-[#162547] to-[#1D325E] border border-[#2C4475] p-6 text-white shadow-[var(--shadow-md)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-black uppercase tracking-wider">
                {activeConfig.category}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight">
                {activeConfig.title}
              </h1>
              <p className="text-sm text-[#C4D3F0] max-w-xl">{activeConfig.description}</p>
            </div>

            {nextPendingLesson && (
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  soundEngine.tap();
                  onStartLesson?.(nextPendingLesson, false);
                }}
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Continuar</span>
              </Button>
            )}
          </div>

          {isLoadingCourse ? (
            <div className="space-y-3">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="h-28 rounded-[22px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-black flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#8B6CFF]" aria-hidden="true" />
                <span>Unidades del curso ({loadedUnits.length})</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {loadedUnits.map((unit, uIdx) => {
                  const unitDone = unit.lessons.filter((l) =>
                    Boolean(completedLessons[l.id])
                  ).length;
                  const unitTotal = Math.max(1, unit.lessons.length);
                  const unitPct = Math.round((unitDone / unitTotal) * 100);
                  const firstGlobalIdx = allCourseLessons.findIndex(
                    (l) => l.id === unit.lessons[0]?.id
                  );
                  const isUnitLocked =
                    uIdx > 0 && unitDone === 0 && firstGlobalIdx > activeLessonIndex;
                  const isUnitComplete = unitDone >= unitTotal;

                  return (
                    <button
                      key={unit.id}
                      type="button"
                      disabled={isUnitLocked}
                      onClick={() => {
                        if (isUnitLocked) return;
                        soundEngine.tap();
                        haptics.light();
                        setSelectedUnitId(unit.id);
                      }}
                      className={[
                        'rounded-[22px] bg-[var(--bg-surface)] border p-5 text-left shadow-[var(--shadow-sm)] transition-all flex flex-col justify-between gap-4',
                        isUnitLocked
                          ? 'opacity-65 cursor-not-allowed border-[var(--border-subtle)]'
                          : 'cursor-pointer hover:bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] hover:border-[#2ED69E]',
                      ].join(' ')}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#9B82FF]">
                            Unidad {unit.order}
                            {isUnitComplete && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#2ED69E]" />
                            )}
                          </span>
                          <h3 className="font-display text-lg font-black leading-snug">
                            {unit.title}
                          </h3>
                          <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                            {unit.description}
                          </p>
                        </div>

                        <div className="w-10 h-10 rounded-[12px] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                          {isUnitLocked ? (
                            <Lock className="w-4 h-4 text-[var(--text-muted)]" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-[#2ED69E]" />
                          )}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-extrabold">
                          <span className="text-[var(--text-secondary)]">
                            {unitDone} de {unitTotal} lecciones
                          </span>
                          <span className="text-[#2ED69E]">{unitPct}%</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[var(--progress-track)] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#2ED69E] transition-all duration-500"
                            style={{ width: `${Math.max(unitDone > 0 ? 6 : 0, unitPct)}%` }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== LEVEL 3: LESSONS INSIDE SELECTED UNIT ==================== */}
      {selectedCourseId && selectedUnit && (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setSelectedUnitId(null);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[12px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#7C5CFF] text-xs font-extrabold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{activeConfig.shortTitle} · Unidades</span>
            </button>

            <span className="text-xs font-extrabold text-[var(--text-secondary)]">
              Unidad {selectedUnit.order} de {loadedUnits.length}
            </span>
          </div>

          {/* Unit Header Banner */}
          <div className="rounded-[24px] bg-gradient-to-r from-[#6B48F5] to-[#5232CC] p-5 sm:p-6 text-white shadow-[var(--shadow-md)] space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-white/80">
                  Unidad {selectedUnit.order} · {activeConfig.shortTitle}
                </p>
                <h1 className="font-display text-2xl font-black leading-tight mt-0.5">
                  {selectedUnit.title}
                </h1>
                <p className="text-xs sm:text-sm text-white/85 mt-1">
                  {selectedUnit.description}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-black/25 text-xs font-black shrink-0">
                {selectedUnit.lessons.filter((l) => Boolean(completedLessons[l.id])).length} /{' '}
                {selectedUnit.lessons.length}
              </span>
            </div>
          </div>

          {/* Unit Lessons Path */}
          <div className="rounded-[26px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden">
            <WorldRegionPath
              unit={selectedUnit}
              allCourseLessons={allCourseLessons}
              activeLessonIndex={activeLessonIndex}
              completedLessons={completedLessons}
              claimedChests={claimedChests}
              streakDays={streakDays}
              onSelectLesson={setSelectedLesson}
              onClaimChest={handleClaimChest}
            />
          </div>
        </div>
      )}

      {/* Lesson Preview Modal */}
      <Modal
        open={Boolean(selectedLesson)}
        onClose={() => setSelectedLesson(null)}
        title={selectedLesson?.title ?? ''}
      >
        {selectedLesson && (
          <div className="space-y-4">
            <p className="text-sm font-semibold text-[var(--text-secondary)]">
              {selectedLesson.subtitle}
            </p>
            <div className="flex items-center gap-4 text-xs font-extrabold text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#2ED69E]" />
                {selectedLesson.estimatedMinutes} min
              </span>
              <XPBadge xp={selectedLesson.xpReward} />
            </div>
            <div className="flex gap-2.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => {
                  const target = selectedLesson;
                  setSelectedLesson(null);
                  onStartLesson?.(target, false);
                }}
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Empezar lección</span>
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ChestModal
        open={Boolean(openedChest)}
        chestLabel={openedChest?.label ?? ''}
        gemsReward={openedChest?.gems ?? 0}
        onClose={() => setOpenedChest(null)}
      />

      <PlacementTestModal
        open={showPlacement}
        onClose={() => setShowPlacement(false)}
      />
    </div>
  );
}
