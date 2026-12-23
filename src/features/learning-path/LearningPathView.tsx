import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Clock, Lock, Play, Sparkles, Star, X } from 'lucide-react';
import {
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
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { ByteTrailPath } from './ByteTrailPath';
import { getCourseVisual } from './CourseCoverArt';

const CourseSelectorModal = lazy(() =>
  import('./CourseSelectorModal').then((m) => ({ default: m.CourseSelectorModal }))
);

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
  const [courseSwitchGreeting, setCourseSwitchGreeting] = useState<string | null>(null);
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
  const activeVisual = getCourseVisual(activeConfig.id);
  const ActiveCourseIcon = getCourseMiniIcon(activeConfig.id);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);

  const handleSelectCourse = (courseId: string) => {
    setActiveCourse(courseId);
    const visual = getCourseVisual(courseId);
    setCourseSwitchGreeting(visual.byteGreeting);
  };

  useEffect(() => {
    if (!courseSwitchGreeting) return;
    const t = window.setTimeout(() => setCourseSwitchGreeting(null), 3600);
    return () => window.clearTimeout(t);
  }, [courseSwitchGreeting]);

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
            <ActiveCourseIcon
              className="w-5 h-5 shrink-0"
              style={{ color: activeVisual.coverBg }}
              aria-hidden="true"
            />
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

      {/* Byte brief welcome banner when switching courses */}
      <AnimatePresence>
        {courseSwitchGreeting && (
          <motion.div
            key={courseSwitchGreeting}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            role="status"
            aria-live="polite"
            className="rounded-[18px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-2.5 flex items-center gap-3 shadow-[var(--shadow-sm)]"
            style={{ borderLeftWidth: '5px', borderLeftColor: activeVisual.coverBg }}
          >
            <Mascot mood="greeting" size={44} interactive={false} />
            <p className="text-sm font-extrabold text-[var(--text-primary)]">
              {courseSwitchGreeting}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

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
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCourseId}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="space-y-10"
          >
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
                  courseAccent={{
                    bg: activeVisual.coverBg,
                    depth: activeVisual.coverDepth,
                    text: activeVisual.badgeText,
                  }}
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
          </motion.div>
        </AnimatePresence>
      )}

      {/* VARIANT A: GALERÍA DE PORTADAS COURSE SELECTOR MODAL */}
      {showCoursePicker && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-50 bg-[var(--bg-overlay)] backdrop-blur-sm flex items-center justify-center">
              <div className="w-72 h-24 rounded-[20px] bg-[var(--bg-surface)] animate-pulse" />
            </div>
          }
        >
          <CourseSelectorModal
            open={showCoursePicker}
            activeCourseId={activeCourseId}
            completedLessons={completedLessons}
            onClose={() => setShowCoursePicker(false)}
            onSelectCourse={handleSelectCourse}
          />
        </Suspense>
      )}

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

      {/* UNIT GUIDE MODAL ("Guía" — Dirección K) */}
      <Modal
        open={Boolean(guideUnit)}
        onClose={() => setGuideUnit(null)}
        title={guideUnit ? `Guía · ${guideUnit.title}` : ''}
      >
        {guideUnit && (() => {
          const totalMin = guideUnit.lessons.reduce((acc, l) => acc + (l.estimatedMinutes ?? 4), 0);
          const nextLesson =
            guideUnit.lessons.find((l) => !completedLessons[l.id]) ?? guideUnit.lessons[0];
          const allDone = guideUnit.lessons.every((l) => Boolean(completedLessons[l.id]));
          const summaryPoints = guideUnit.lessons.slice(0, 3).map((l) => l.title);

          return (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#E6F7EE] dark:bg-[#192B24] border-2 border-[#1D1A26] dark:border-[#38D996]/40 p-3.5 flex items-center gap-3.5">
                <div className="rounded-xl bg-[#FFFDF6] dark:bg-[#232030] border-2 border-[#1D1A26] dark:border-[#FAF6EE]/25 p-1 shadow-[2px_2px_0_#1D1A26] shrink-0">
                  <Mascot mood="greeting" size={62} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#11744F] dark:text-[#6EE7B7]">
                      Nota de campo
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#1D1A26] text-[#FFFDF6] text-[10px] font-black">
                      {guideUnit.lessons.length} lecciones · {totalMin} min
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#2A2438] dark:text-[#E5DFF2] mt-1 leading-snug">
                    {guideUnit.description}
                  </p>
                </div>
              </div>

              <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                {guideUnit.lessons.map((l, i) => {
                  const rec = completedLessons[l.id];
                  const isDone = Boolean(rec);
                  const isCurrent = nextLesson?.id === l.id && !allDone;
                  const isLocked = !isDone && !isCurrent;

                  return (
                    <button
                      key={l.id}
                      type="button"
                      disabled={isLocked}
                      onClick={() => {
                        setGuideUnit(null);
                        onStartLesson?.(l, isDone);
                      }}
                      className={`w-full text-left rounded-xl px-3.5 py-2.5 border-2 flex items-center gap-3 transition-transform ${
                        isCurrent
                          ? 'bg-[#FFEAE5] dark:bg-[#352124] border-[#1D1A26] dark:border-[#FF6B57] shadow-[3px_3px_0_#1D1A26] cursor-pointer'
                          : isDone
                          ? 'bg-[#FFFDF6] dark:bg-[#221E2E] border-[#1D1A26]/70 dark:border-[#38D996]/40 cursor-pointer'
                          : 'bg-[#F4EFE4] dark:bg-[#1B1824] border-dashed border-[#1D1A26]/35 dark:border-[#49425E] opacity-65 cursor-not-allowed'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg border-2 border-[#1D1A26] flex items-center justify-center shrink-0 ${
                          isDone
                            ? 'bg-[#1AA36B] text-white'
                            : isCurrent
                            ? 'bg-[#E85A47] text-white'
                            : 'bg-[#E4DAC7] dark:bg-[#2C273B] text-[#1D1A26] dark:text-[#9D95B0]'
                        }`}
                      >
                        {isDone ? (
                          <Check className="w-4 h-4 stroke-[3]" />
                        ) : isCurrent ? (
                          <Play className="w-3.5 h-3.5 fill-current" />
                        ) : (
                          <Lock className="w-3.5 h-3.5" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-black text-[#1D1A26] dark:text-[#FFFDF6] truncate">
                          {i + 1}. {l.title}
                        </p>
                        <p className="text-[11px] font-semibold text-[#554E63] dark:text-[#B4ACC9] truncate">
                          {l.estimatedMinutes ?? 4} min · {l.subtitle}
                        </p>
                      </div>

                      {isDone ? (
                        <div className="flex items-center gap-0.5 shrink-0" aria-label="Completada">
                          <Star className="w-3.5 h-3.5 text-[#E49B24] fill-[#E49B24]" />
                          <Star className="w-3.5 h-3.5 text-[#E49B24] fill-[#E49B24]" />
                          {rec?.masteryLevel === 2 && (
                            <Star className="w-3.5 h-3.5 text-[#E49B24] fill-[#E49B24]" />
                          )}
                        </div>
                      ) : isCurrent ? (
                        <span className="px-2 py-0.5 rounded bg-[#1D1A26] text-[#F6CE6B] text-[10px] font-black uppercase shrink-0">
                          Activa
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#FAF4E6] dark:bg-[#221E2E] border-2 border-dashed border-[#1D1A26]/40 dark:border-[#49425E] px-3.5 py-2.5">
                <p className="text-[10px] font-black uppercase tracking-wider text-[#554E63] dark:text-[#B4ACC9] mb-1">
                  Lo que dominarás
                </p>
                <ul className="text-xs font-bold text-[#1D1A26] dark:text-[#EAE4F5] space-y-0.5">
                  {summaryPoints.map((pt, idx) => (
                    <li key={idx}>• {pt}</li>
                  ))}
                </ul>
              </div>

              {nextLesson && (
                <button
                  type="button"
                  onClick={() => {
                    setGuideUnit(null);
                    onStartLesson?.(nextLesson, allDone);
                  }}
                  className="w-full min-h-[48px] rounded-xl bg-[#E85A47] hover:bg-[#d94d3b] text-[#FFFDF6] border-2 border-[#1D1A26] shadow-[4px_4px_0_#1D1A26] active:translate-y-0.5 font-black text-sm uppercase tracking-wider cursor-pointer"
                >
                  {allDone ? 'Repasar unidad' : `Continuar · ${nextLesson.title}`}
                </button>
              )}
            </div>
          );
        })()}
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
