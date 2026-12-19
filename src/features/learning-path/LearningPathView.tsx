import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Clock, Play, Sparkles, X } from 'lucide-react';
import {
  COURSE_CONFIGS,
  getCourseById,
  getCourseConfigById,
  hasLoadedUnits,
  loadCourseUnits,
} from '@content/catalog';
import type { Lesson, Unit } from '@/features/exercises/schema';
import { getCourseMiniIcon } from '@/features/navigation/AppShell';
import { PlacementTestModal } from '@/features/placement/PlacementTestModal';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { ChestModal } from '@/shared/components/ChestModal';
import { Modal } from '@/shared/components/Modal';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';
import { ByteTrailPath } from './ByteTrailPath';

interface LearningPathViewProps {
  openCoursePickerSignal?: number;
  onStartLesson?: (lesson: Lesson, isPracticeMode?: boolean) => void;
}

/**
 * Minimalist Learn screen ("El Rastro de Byte"):
 * - Single source of truth: always displays `activeCourseId` so header and path never mismatch.
 * - Clean course switcher opening a minimalist course list (no 24-card grid).
 * - Continuous serpentine ribbon per unit with Guía modal and Muda de Piel milestones.
 */
export function LearningPathView({
  openCoursePickerSignal = 0,
  onStartLesson,
}: LearningPathViewProps = {}) {
  const activeCourseId = useProgressStore((s) => s.activeCourseId);
  const setActiveCourse = useProgressStore((s) => s.setActiveCourse);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const claimedChests = useProgressStore((s) => s.claimedChests);
  const claimChest = useProgressStore((s) => s.claimChest);
  const syncHeartRegeneration = useProgressStore((s) => s.syncHeartRegeneration);

  const placementDismissed = useSettingsStore((s) => s.placementDismissed);
  const dismissPlacement = useSettingsStore((s) => s.dismissPlacement);
  const pushToast = useToastStore((s) => s.push);

  const [showCoursePicker, setShowCoursePicker] = useState(false);
  const [guideUnit, setGuideUnit] = useState<Unit | null>(null);
  const [selectedLessonModal, setSelectedLessonModal] = useState<{
    lesson: Lesson;
    isCompleted: boolean;
  } | null>(null);
  const [openedChest, setOpenedChest] = useState<{ label: string; gems: number } | null>(null);
  const [showPlacement, setShowPlacement] = useState(false);

  const [loadedUnits, setLoadedUnits] = useState<Unit[]>(
    () => getCourseById(activeCourseId).units
  );
  const [isLoadingCourse, setIsLoadingCourse] = useState<boolean>(
    () => !hasLoadedUnits(activeCourseId)
  );

  useEffect(() => {
    syncHeartRegeneration();
  }, [syncHeartRegeneration]);

  useEffect(() => {
    if (openCoursePickerSignal > 0) {
      setShowCoursePicker(true);
    }
  }, [openCoursePickerSignal]);

  useEffect(() => {
    let cancelled = false;
    const syncUnits = getCourseById(activeCourseId).units;
    if (hasLoadedUnits(activeCourseId)) {
      setLoadedUnits(syncUnits);
      setIsLoadingCourse(false);
      return;
    }
    setIsLoadingCourse(true);
    loadCourseUnits(activeCourseId).then((units) => {
      if (!cancelled) {
        setLoadedUnits(units);
        setIsLoadingCourse(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeCourseId]);

  const activeConfig = getCourseConfigById(activeCourseId);
  const ActiveCourseIcon = getCourseMiniIcon(activeConfig.id);

  const availableCourses = useMemo(
    () => COURSE_CONFIGS.filter((c) => c.status !== 'proximamente'),
    []
  );
  const upcomingCourses = useMemo(
    () => COURSE_CONFIGS.filter((c) => c.status === 'proximamente'),
    []
  );

  const allCourseLessons = useMemo(
    () => loadedUnits.flatMap((u) => u.lessons),
    [loadedUnits]
  );

  const currentLessonId = useMemo(() => {
    const firstIncomplete = allCourseLessons.find((l) => !completedLessons[l.id]);
    return firstIncomplete?.id ?? allCourseLessons[allCourseLessons.length - 1]?.id ?? null;
  }, [allCourseLessons, completedLessons]);

  const completedCountInCourse = allCourseLessons.filter((l) => Boolean(completedLessons[l.id])).length;
  const totalInCourse = allCourseLessons.length || activeConfig.lessonCountHint;
  const coursePct = totalInCourse > 0 ? Math.round((completedCountInCourse / totalInCourse) * 100) : 0;

  const totalCompletedAcrossAll = Object.keys(completedLessons).length;
  const showPlacementRow = !placementDismissed && totalCompletedAcrossAll === 0;

  return (
    <div className="space-y-8">
      {/* Desktop Clean Course Header (Mobile already has compact course button in top bar) */}
      <div className="hidden lg:flex items-center justify-between gap-4">
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.tap();
              setShowCoursePicker(true);
            }}
            className="inline-flex items-center gap-2.5 min-h-[48px] px-4 py-2 rounded-[16px] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <ActiveCourseIcon className="w-5 h-5 text-[var(--trail-progress)] shrink-0" aria-hidden="true" />
            <h1 className="font-display text-2xl font-extrabold tracking-tight truncate">
              {activeConfig.title}
            </h1>
            <ChevronDown className="w-5 h-5 text-[var(--text-secondary)] shrink-0" aria-hidden="true" />
          </button>
        </div>

        <span className="text-sm font-bold text-[var(--text-secondary)] shrink-0">
          {coursePct}% completado
        </span>
      </div>

      {/* Subtle Placement Prompt only for brand-new users with 0 completed lessons */}
      {showPlacementRow && (
        <div className="rounded-[16px] bg-[var(--bg-surface)] px-4 py-3.5 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            ¿Ya sabes algo de programación? Haz una prueba breve de nivel.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.tap();
                setShowPlacement(true);
              }}
              className="min-h-[40px] px-3.5 py-1.5 rounded-[12px] bg-[var(--bg-surface-muted)] text-[var(--text-primary)] text-xs font-extrabold hover:brightness-95 cursor-pointer"
            >
              Probar nivel
            </button>
            <button
              type="button"
              onClick={() => dismissPlacement()}
              aria-label="Cerrar sugerencia de prueba de nivel"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* EL RASTRO DE BYTE — Units & Serpentine Trail */}
      {isLoadingCourse ? (
        <div className="py-20 text-center space-y-2">
          <p className="font-display text-lg font-extrabold text-[var(--text-primary)]">
            Cargando {activeConfig.title}...
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            Preparando el camino de Byte
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {loadedUnits.map((unit, uIdx) => {
            const prevUnit = uIdx > 0 ? loadedUnits[uIdx - 1] : null;
            const isUnitUnlocked =
              uIdx === 0 ||
              Boolean(prevUnit?.lessons.every((l) => Boolean(completedLessons[l.id])));
            const isUnitComplete = unit.lessons.every((l) => Boolean(completedLessons[l.id]));
            const chestId = `unit-chest-${unit.id}`;
            const chestClaimed = claimedChests.includes(chestId);

            return (
              <ByteTrailPath
                key={unit.id}
                unit={unit}
                unitIndex={uIdx}
                isLastUnit={uIdx === loadedUnits.length - 1}
                completedLessons={completedLessons}
                currentLessonId={currentLessonId}
                isUnitUnlocked={isUnitUnlocked}
                chestClaimed={chestClaimed}
                isUnitComplete={isUnitComplete}
                onSelectLesson={(lesson, isCompleted) =>
                  setSelectedLessonModal({ lesson, isCompleted })
                }
                onOpenGuide={(u) => setGuideUnit(u)}
                onClaimChest={() => {
                  const reward = uIdx === loadedUnits.length - 1 ? 60 : 30;
                  const claimed = claimChest(chestId, reward);
                  if (claimed) {
                    setOpenedChest({
                      label:
                        uIdx === loadedUnits.length - 1
                          ? `Meta de ${activeConfig.shortTitle}`
                          : `Muda de piel · Unidad ${uIdx + 1}`,
                      gems: reward,
                    });
                    pushToast(`+${reward} gemas ganadas`, 'success');
                  }
                }}
              />
            );
          })}
        </div>
      )}

      {/* MINIMALIST COURSE SELECTOR MODAL */}
      <Modal
        open={showCoursePicker}
        onClose={() => setShowCoursePicker(false)}
        title="Elige un curso"
      >
        <div className="space-y-3">
          <div className="space-y-2">
            {availableCourses.map((course) => {
              const Icon = getCourseMiniIcon(course.id);
              const isSelected = course.id === activeCourseId;
              const units = getCourseById(course.id).units;
              const lessons = units.flatMap((u) => u.lessons);
              const done = lessons.filter((l) => Boolean(completedLessons[l.id])).length;
              const total = lessons.length || course.lessonCountHint;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;

              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => {
                    soundEngine.tap();
                    haptics.light();
                    setActiveCourse(course.id);
                    setShowCoursePicker(false);
                  }}
                  className={[
                    'w-full min-h-[64px] px-4 py-3 rounded-[16px] flex items-center gap-3.5 text-left transition-colors cursor-pointer',
                    isSelected
                      ? 'bg-[var(--brand-primary-soft)] text-[var(--text-primary)]'
                      : 'bg-[var(--bg-surface-muted)] hover:brightness-95 text-[var(--text-primary)]',
                  ].join(' ')}
                >
                  <div className="w-10 h-10 rounded-[12px] bg-[var(--bg-surface)] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[var(--trail-progress)]" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-extrabold truncate">
                        {course.title}
                      </span>
                      <span className="text-xs font-bold text-[var(--text-secondary)] shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[var(--trail-empty)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--trail-progress)]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  {isSelected && (
                    <Check className="w-5 h-5 text-[var(--trail-progress)] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {upcomingCourses.length > 0 && (
            <div className="pt-2 text-xs font-medium text-[var(--text-secondary)]">
              Próximamente: {upcomingCourses.slice(0, 5).map((c) => c.shortTitle).join(' · ')}
              {upcomingCourses.length > 5 ? ` y ${upcomingCourses.length - 5} más.` : '.'}
            </div>
          )}
        </div>
      </Modal>

      {/* LESSON START / REVIEW MODAL */}
      <Modal
        open={Boolean(selectedLessonModal)}
        onClose={() => setSelectedLessonModal(null)}
        title={selectedLessonModal?.lesson.title ?? ''}
      >
        {selectedLessonModal && (
          <div className="space-y-5">
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {selectedLessonModal.lesson.subtitle}
            </p>
            <div className="flex items-center gap-4 text-sm font-bold text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>{selectedLessonModal.lesson.estimatedMinutes} min</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[var(--accent-warm)]" aria-hidden="true" />
                <span>+{selectedLessonModal.lesson.xpReward} XP</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                const { lesson, isCompleted } = selectedLessonModal;
                soundEngine.tap();
                setSelectedLessonModal(null);
                onStartLesson?.(lesson, isCompleted);
              }}
              className="w-full min-h-[52px] py-3.5 px-5 rounded-[16px] bg-[var(--action-primary)] hover:bg-[var(--action-primary-hover)] text-[var(--action-primary-text)] border-b-[4px] border-[var(--action-primary-depth)] active:translate-y-[2px] active:border-b-[2px] font-display font-extrabold text-base inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" aria-hidden="true" />
              <span>
                {selectedLessonModal.isCompleted ? 'Practicar de nuevo' : 'Empezar lección'}
              </span>
            </button>
          </div>
        )}
      </Modal>

      {/* UNIT GUIDE MODAL ("Guía") */}
      <Modal
        open={Boolean(guideUnit)}
        onClose={() => setGuideUnit(null)}
        title={guideUnit ? `Guía · ${guideUnit.title}` : ''}
      >
        {guideUnit && (
          <div className="space-y-4">
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {guideUnit.description}
            </p>
            <div className="space-y-2.5">
              {guideUnit.lessons.map((l, i) => (
                <div
                  key={l.id}
                  className="rounded-[14px] bg-[var(--bg-surface-muted)] px-4 py-3 space-y-0.5"
                >
                  <p className="font-display text-sm font-extrabold text-[var(--text-primary)]">
                    {i + 1}. {l.title}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {l.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* CHEST / MILESTONE REWARD MODAL */}
      <ChestModal
        open={Boolean(openedChest)}
        onClose={() => setOpenedChest(null)}
        chestLabel={openedChest?.label ?? ''}
        gemsReward={openedChest?.gems ?? 30}
      />

      {/* PLACEMENT TEST MODAL */}
      <PlacementTestModal
        open={showPlacement}
        onClose={() => setShowPlacement(false)}
      />
    </div>
  );
}
