import { Fragment, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ChevronRight,
  Clock,
  Compass,
  Crown,
  Gift,
  Lock,
  Play,
  Snowflake,
  Target,
} from 'lucide-react';
import { COURSES, getCourseById } from '@content/catalog';
import { getRunnerForLanguage } from '@/core/runners';
import type { Lesson } from '@/features/exercises/schema';
import { PlacementTestModal } from '@/features/placement/PlacementTestModal';
import { UnitSceneIllustration } from './UnitSceneIllustration';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { ChestModal } from '@/shared/components/ChestModal';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { XPBadge } from '@/shared/components/XPBadge';
import { useToastStore } from '@/shared/components/useToastStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

const NODE_OFFSETS = [0, -44, -24, 34, 48, 18, -32];

interface LearningPathViewProps {
  onStartLesson?: (lesson: Lesson, isPracticeMode?: boolean) => void;
}

export function LearningPathView({ onStartLesson }: LearningPathViewProps = {}) {
  const activeCourseId = useProgressStore((s) => s.activeCourseId);
  const setActiveCourse = useProgressStore((s) => s.setActiveCourse);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const claimedChests = useProgressStore((s) => s.claimedChests);
  const claimChest = useProgressStore((s) => s.claimChest);
  const dailyXp = useProgressStore((s) => s.dailyXp);
  const streakDays = useProgressStore((s) => s.streakDays);
  const streakFreezes = useProgressStore((s) => s.streakFreezes);
  const syncHeartRegeneration = useProgressStore((s) => s.syncHeartRegeneration);
  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);
  const bytePresence = useSettingsStore((s) => s.bytePresence);

  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [openedChest, setOpenedChest] = useState<{ label: string; gems: number } | null>(null);
  const [showPlacement, setShowPlacement] = useState(false);
  const pushToast = useToastStore((s) => s.push);

  useEffect(() => {
    syncHeartRegeneration();
  }, [syncHeartRegeneration]);

  const course = getCourseById(activeCourseId);
  const isGuidedOnlyCourse =
    getRunnerForLanguage(course.language)?.id === 'remote-runner' ||
    course.language === 'http' ||
    course.language === 'pseudocode';
  const dailyGoalPct = Math.min(100, (dailyXp / Math.max(1, dailyGoalXp)) * 100);

  const allLessons = course.units.flatMap((u) => u.lessons);
  const firstUncompletedIndex = allLessons.findIndex((l) => !completedLessons[l.id]);
  const activeLessonIndex =
    firstUncompletedIndex === -1 ? Math.max(0, allLessons.length - 1) : firstUncompletedIndex;

  const handleClaimChest = (chestId: string, gems: number, unlocked: boolean, label: string) => {
    if (!unlocked) return;
    const claimed = claimChest(chestId, gems);
    if (claimed) {
      soundEngine.chestOpen();
      haptics.success();
      setOpenedChest({ label, gems });
      pushToast(`Cofre abierto: +${gems} gemas añadidas a tu cuenta.`, 'success');
    }
  };

  const streakAtRisk = streakDays > 0 && dailyXp === 0;

  return (
    <div className="space-y-6">
      {/* Course / Language Switcher with per-course progress */}
      <section aria-label="Selector de curso y lenguaje">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1">
          {COURSES.map((item) => {
            const isSelected = item.id === course.id;
            const totalInCourse = item.units.reduce((acc, u) => acc + u.lessons.length, 0);
            const doneInCourse = item.units.reduce(
              (acc, u) => acc + u.lessons.filter((l) => Boolean(completedLessons[l.id])).length,
              0
            );
            const pct = totalInCourse > 0 ? Math.round((doneInCourse / totalInCourse) * 100) : 0;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.tap();
                  setActiveCourse(item.id);
                }}
                aria-pressed={isSelected}
                className={[
                  'shrink-0 inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-[var(--radius-sm)] text-sm font-extrabold border-2 transition-all cursor-pointer',
                  isSelected
                    ? 'bg-[var(--brand-primary)] text-[var(--brand-primary-text)] border-[var(--brand-primary)] border-b-4 border-b-[var(--brand-primary-depth)]'
                    : 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] border-b-4 border-b-[var(--border-strong)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                <span>{item.shortTitle}</span>
                {totalInCourse > 0 && (
                  <span
                    className={[
                      'text-[11px] px-1.5 py-0.5 rounded-full font-extrabold',
                      isSelected
                        ? 'bg-black/15 text-[var(--brand-primary-text)]'
                        : 'bg-[var(--bg-surface-muted)] text-[var(--text-muted)]',
                    ].join(' ')}
                  >
                    {pct}%
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily Goal + Streak Freeze Card */}
      <Card variant="elevated" className="p-4 sm:p-5">
        <div className="flex items-center gap-4">
          <Mascot
            mood={
              dailyGoalPct >= 100 && streakDays >= 3
                ? 'racha_fuego'
                : dailyGoalPct >= 100
                ? 'acierto_grande'
                : streakAtRisk
                ? 'dormido'
                : 'neutral'
            }
            size={56}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1.5 text-sm font-extrabold">
                <Target className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                <span>Meta diaria</span>
              </div>
              <div className="flex items-center gap-2.5">
                {streakFreezes > 0 && (
                  <span
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--accent-gems)]"
                    title="Protectores de racha disponibles"
                  >
                    <Snowflake className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{streakFreezes}</span>
                  </span>
                )}
                <span className="text-xs font-extrabold text-[var(--text-secondary)]">
                  {dailyXp} / {dailyGoalXp} XP
                </span>
              </div>
            </div>
            <ProgressBar
              value={dailyGoalPct}
              label="Progreso de la meta diaria"
              colorVar={dailyGoalPct >= 100 ? 'var(--semantic-success)' : 'var(--brand-secondary)'}
            />
            <p className="text-xs text-[var(--text-muted)] mt-1.5">
              {dailyGoalPct >= 100
                ? 'Meta diaria cumplida. Sigue practicando para ganar coronas de maestría.'
                : streakAtRisk
                ? `Tu racha de ${streakDays} días está en riesgo hoy. Completa una lección corta para despertarla.`
                : 'Completa una lección corta de 3 a 5 minutos para mantener el ritmo.'}
            </p>
          </div>
        </div>
      </Card>

      {/* Optional Initial Placement Test Banner */}
      {(course.id === 'fundamentos' || course.id === 'python') && (
        <Card variant="tinted" className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Compass className="w-5 h-5 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-extrabold">¿Ya sabes algo de programación?</p>
              <p className="text-xs text-[var(--text-secondary)]">
                Haz una prueba opcional de 9 preguntas para saltar las lecciones que ya dominas.
              </p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              soundEngine.tap();
              setShowPlacement(true);
            }}
          >
            Prueba de nivel
          </Button>
        </Card>
      )}

      <PlacementTestModal open={showPlacement} onClose={() => setShowPlacement(false)} />

      {/* Units Vertical Path */}
      {course.units.length === 0 ? (
        <Card className="p-8 text-center space-y-3">
          <Mascot mood="thinking" size={64} className="mx-auto" />
          <h2 className="text-lg font-extrabold">{course.title}</h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            {course.description} Las unidades interactivas de esta ruta se cargarán en la fase de currículo.
          </p>
          <div className="pt-2">
            <Button variant="secondary" onClick={() => setActiveCourse('fundamentos')}>
              Volver a Fundamentos
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-10">
          {course.units.map((unit) => {
            const unitCompletedCount = unit.lessons.filter(
              (l) => Boolean(completedLessons[l.id])
            ).length;
            const unitPct =
              unit.lessons.length > 0
                ? Math.round((unitCompletedCount / unit.lessons.length) * 100)
                : 0;
            const unitAllDone =
              unit.lessons.length > 0 && unitCompletedCount === unit.lessons.length;

            // Intermediate chest unlocked after completing the first half of the unit
            const midPointIdx = unit.lessons.length >= 4 ? Math.floor(unit.lessons.length / 2) - 1 : -1;
            const midChestId = `chest-mid-${unit.id}`;
            const midChestUnlocked = midPointIdx >= 0 && unitCompletedCount > midPointIdx;
            const midChestClaimed = claimedChests.includes(midChestId);

            const endChestId = `chest-${unit.id}`;
            const endChestClaimed = claimedChests.includes(endChestId);

            return (
              <section key={unit.id} aria-labelledby={`unit-title-${unit.id}`}>
                {/* Sticky Unit Header */}
                <div
                  className="sticky top-14 lg:top-2 z-10 rounded-[var(--radius-lg)] p-4 sm:p-5 text-white shadow-[var(--shadow-md)] mb-7"
                  style={{ backgroundColor: unit.accentHex }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="hidden sm:flex shrink-0 p-1.5 rounded-[16px] bg-white/15">
                        <UnitSceneIllustration unitId={unit.id} size={56} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-85 flex items-center gap-2">
                          <span>
                            Unidad {unit.order} · {course.shortTitle}
                          </span>
                          {isGuidedOnlyCourse && (
                            <span className="px-2 py-0.5 rounded-full bg-white/25 text-[10px] font-extrabold">
                              Práctica guiada
                            </span>
                          )}
                        </p>
                        <h2
                          id={`unit-title-${unit.id}`}
                          className="text-lg sm:text-xl font-extrabold mt-0.5 truncate"
                        >
                          {unit.title}
                        </h2>
                        <p className="text-xs sm:text-sm opacity-90 mt-1 line-clamp-2 max-w-xl">
                          {unit.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold">
                      {unitCompletedCount}/{unit.lessons.length}
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full rounded-full bg-black/20 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-300"
                      style={{ width: `${unitPct}%` }}
                    />
                  </div>
                </div>

                {/* Curving Vertical Lesson Nodes */}
                <div className="flex flex-col items-center gap-6 py-2">
                  {unit.lessons.map((lesson, idx) => {
                    const globalIdx = allLessons.findIndex((l) => l.id === lesson.id);
                    const record = completedLessons[lesson.id];
                    const isCompleted = Boolean(record);
                    const isMastered = record?.masteryLevel === 2;
                    const isCurrent = globalIdx === activeLessonIndex && !isCompleted;
                    const isUnlocked = isCompleted || globalIdx <= activeLessonIndex;
                    const offsetX = NODE_OFFSETS[idx % NODE_OFFSETS.length];

                    return (
                      <Fragment key={lesson.id}>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 24, delay: idx * 0.04 }}
                          className="relative flex flex-col items-center"
                          style={{ transform: `translateX(${offsetX}px)` }}
                        >
                          {isCurrent && (
                            <motion.div
                              animate={{ y: [0, -4, 0] }}
                              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                              className="mb-2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-surface-elevated)] border-2 border-[var(--brand-primary)] text-[var(--brand-primary)] text-[11px] font-extrabold uppercase tracking-wider shadow-[var(--shadow-sm)]"
                            >
                              {bytePresence !== 'summary_only' && (
                                <Mascot
                                  mood={streakDays >= 3 ? 'racha_aumenta' : 'saludo'}
                                  size={28}
                                  interactive={false}
                                />
                              )}
                              <span>Empezar</span>
                            </motion.div>
                          )}

                          <motion.button
                            type="button"
                            animate={isCurrent ? { scale: [1, 1.045, 1] } : undefined}
                            transition={
                              isCurrent
                                ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                                : undefined
                            }
                            whileHover={isUnlocked ? { scale: 1.06 } : undefined}
                            whileTap={isUnlocked ? { scale: 0.94 } : undefined}
                            onClick={() => {
                              if (!isUnlocked) return;
                              soundEngine.tap();
                              haptics.light();
                              setSelectedLesson(lesson);
                            }}
                            disabled={!isUnlocked}
                            aria-label={`${lesson.title}${
                              isMastered
                                ? ', maestría con corona'
                                : isCompleted
                                ? ', completada'
                                : isCurrent
                                ? ', lección actual'
                                : ', bloqueada'
                            }`}
                            className={[
                              'relative w-[76px] h-[76px] rounded-full flex items-center justify-center transition-all cursor-pointer',
                              isMastered
                                ? 'bg-[var(--accent-streak)] text-[var(--accent-streak-text)] shadow-[0_6px_0_var(--accent-streak-depth)]'
                                : isCompleted
                                ? 'bg-[var(--semantic-success)] text-[var(--semantic-success-text)] shadow-[0_6px_0_var(--semantic-success-depth)]'
                                : isCurrent
                                ? 'bg-[var(--brand-primary)] text-[var(--brand-primary-text)] shadow-[0_6px_0_var(--brand-primary-depth)]'
                                : 'bg-[var(--bg-surface-muted)] text-[var(--text-muted)] border-2 border-[var(--border-subtle)] cursor-not-allowed',
                            ].join(' ')}
                          >
                            {isMastered ? (
                              <Crown className="w-7 h-7 fill-current" aria-hidden="true" />
                            ) : isCompleted ? (
                              <Check className="w-7 h-7 stroke-[3]" aria-hidden="true" />
                            ) : isCurrent ? (
                              <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                            ) : (
                              <Lock className="w-6 h-6" aria-hidden="true" />
                            )}
                          </motion.button>

                          <div className="mt-2 text-center max-w-[196px]">
                            <p
                              className={[
                                'text-xs font-extrabold leading-snug',
                                isUnlocked
                                  ? 'text-[var(--text-primary)]'
                                  : 'text-[var(--text-muted)]',
                              ].join(' ')}
                            >
                              {lesson.title}
                            </p>
                            {isMastered && (
                              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--accent-xp)]">
                                Maestría
                              </span>
                            )}
                          </div>
                        </motion.div>

                        {/* Intermediate Reward Chest */}
                        {idx === midPointIdx && (
                          <ChestButton
                            label="Cofre intermedio"
                            gems={15}
                            unlocked={midChestUnlocked}
                            claimed={midChestClaimed}
                            onClick={() =>
                              handleClaimChest(
                                midChestId,
                                15,
                                midChestUnlocked && !midChestClaimed,
                                'Cofre intermedio'
                              )
                            }
                          />
                        )}
                      </Fragment>
                    );
                  })}

                  {/* End-of-Unit Reward Chest */}
                  <ChestButton
                    label="Cofre de unidad"
                    gems={unit.chestRewardGems}
                    unlocked={unitAllDone}
                    claimed={endChestClaimed}
                    onClick={() =>
                      handleClaimChest(
                        endChestId,
                        unit.chestRewardGems,
                        unitAllDone && !endChestClaimed,
                        'Cofre de unidad'
                      )
                    }
                  />
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Lesson Preview Modal / BottomSheet */}
      <Modal
        open={selectedLesson !== null}
        onClose={() => setSelectedLesson(null)}
        title={selectedLesson?.title}
      >
        {selectedLesson && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {selectedLesson.estimatedMinutes} min
              </span>
              <XPBadge xp={selectedLesson.xpReward} size="sm" prefix="+" />
            </div>

            <p className="text-sm text-[var(--text-secondary)]">
              {selectedLesson.subtitle}
            </p>

            <div className="p-4 rounded-[var(--radius-md)] bg-[var(--brand-primary-soft)] border border-[var(--brand-primary)]/20">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)] mb-1">
                Idea clave antes del código
              </p>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {selectedLesson.conceptAnalogy}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
              <span>{selectedLesson.exercises.length} ejercicios interactivos</span>
              <span>
                {completedLessons[selectedLesson.id]?.masteryLevel === 2
                  ? 'Corona de maestría obtenida'
                  : completedLessons[selectedLesson.id]
                  ? 'Repite al 100 % para ganar corona'
                  : 'Feedback inmediato'}
              </span>
            </div>

            <div className="flex gap-3 pt-1">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setSelectedLesson(null)}
              >
                Cerrar
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={() => {
                  const target = selectedLesson;
                  setSelectedLesson(null);
                  onStartLesson?.(target, false);
                }}
              >
                <span>
                  {completedLessons[selectedLesson.id] ? 'Practicar de nuevo' : 'Empezar'}
                </span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ChestModal
        open={openedChest !== null}
        gemsReward={openedChest?.gems ?? 0}
        chestLabel={openedChest?.label ?? 'Cofre de recompensa'}
        onClose={() => setOpenedChest(null)}
      />
    </div>
  );
}

function ChestButton({
  label,
  gems,
  unlocked,
  claimed,
  onClick,
}: {
  label: string;
  gems: number;
  unlocked: boolean;
  claimed: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      whileTap={unlocked && !claimed ? { scale: 0.95 } : undefined}
      onClick={onClick}
      disabled={!unlocked || claimed}
      aria-label={
        claimed
          ? `${label} ya reclamado`
          : unlocked
          ? `Abrir ${label} (+${gems} gemas)`
          : `Completa las lecciones anteriores para abrir ${label}`
      }
      className={[
        'mt-1 flex items-center gap-2.5 px-4 py-2.5 rounded-[var(--radius-md)] border-2 border-b-4 text-xs font-extrabold transition-all',
        claimed
          ? 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-muted)]'
          : unlocked
          ? 'bg-[var(--accent-streak-soft)] border-[var(--accent-streak)] text-[var(--accent-streak)] cursor-pointer hover:scale-105'
          : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)] opacity-70',
      ].join(' ')}
    >
      <Gift className="w-5 h-5" aria-hidden="true" />
      <span>
        {claimed ? `${label} reclamado` : `${label} (+${gems} gemas)`}
      </span>
    </motion.button>
  );
}
