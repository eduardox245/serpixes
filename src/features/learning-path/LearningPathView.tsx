import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ChevronRight,
  Clock,
  Gift,
  Lock,
  Play,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { COURSES, getCourseById } from '@content/catalog';
import type { Lesson } from '@/features/exercises/schema';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { Mascot } from '@/shared/components/Mascot';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

const NODE_OFFSETS = [0, -44, -24, 34, 48, 18, -32];

export function LearningPathView() {
  const activeCourseId = useProgressStore((s) => s.activeCourseId);
  const setActiveCourse = useProgressStore((s) => s.setActiveCourse);
  const completedLessons = useProgressStore((s) => s.completedLessons);
  const claimedChests = useProgressStore((s) => s.claimedChests);
  const claimChest = useProgressStore((s) => s.claimChest);
  const dailyXp = useProgressStore((s) => s.dailyXp);
  const dailyGoalXp = useSettingsStore((s) => s.dailyGoalXp);

  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [chestToast, setChestToast] = useState<string | null>(null);

  const course = getCourseById(activeCourseId);
  const dailyGoalPct = Math.min(100, (dailyXp / Math.max(1, dailyGoalXp)) * 100);

  // Flatten lesson order to determine unlocked vs locked progression
  const allLessons = course.units.flatMap((u) => u.lessons);
  const firstUncompletedIndex = allLessons.findIndex((l) => !completedLessons[l.id]);
  const activeLessonIndex = firstUncompletedIndex === -1 ? allLessons.length - 1 : firstUncompletedIndex;

  const handleClaimChest = (chestId: string, gems: number, unlocked: boolean) => {
    if (!unlocked) return;
    const claimed = claimChest(chestId, gems);
    if (claimed) {
      soundEngine.lessonComplete();
      haptics.success();
      setChestToast(`Cofre abierto: +${gems} gemas añadidas a tu cuenta.`);
      setTimeout(() => setChestToast(null), 3200);
    }
  };

  return (
    <div className="space-y-6">
      {/* Course Switcher */}
      <section aria-label="Rutas de aprendizaje">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1">
          {COURSES.map((item) => {
            const isSelected = item.id === course.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.tap();
                  setActiveCourse(item.id);
                }}
                className={[
                  'shrink-0 px-4 py-2.5 rounded-full text-sm font-bold border transition-colors cursor-pointer',
                  isSelected
                    ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
                ].join(' ')}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>
      </section>

      {/* Daily Goal Banner */}
      <Card className="p-4 sm:p-5">
        <div className="flex items-center gap-4">
          <Mascot mood={dailyGoalPct >= 100 ? 'celebrating' : 'idle'} size={52} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1.5 text-sm font-extrabold">
                <Target className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
                <span>Meta diaria</span>
              </div>
              <span className="text-xs font-extrabold text-[var(--text-secondary)]">
                {dailyXp} / {dailyGoalXp} XP
              </span>
            </div>
            <ProgressBar
              value={dailyGoalPct}
              label="Progreso de la meta diaria"
              colorVar={dailyGoalPct >= 100 ? 'var(--semantic-success)' : 'var(--brand-primary)'}
            />
            <p className="text-xs text-[var(--text-muted)] mt-1.5">
              {dailyGoalPct >= 100
                ? 'Meta diaria cumplida. Sigue practicando para reforzar lo aprendido.'
                : 'Completa una lección corta de 3 a 5 minutos para mantener el ritmo.'}
            </p>
          </div>
        </div>
      </Card>

      {chestToast && (
        <div
          role="status"
          className="px-4 py-3 rounded-[var(--radius-md)] bg-[var(--semantic-success-soft)] border border-[var(--semantic-success)]/30 text-[var(--semantic-success)] text-sm font-bold flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{chestToast}</span>
        </div>
      )}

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
        <div className="space-y-8">
          {course.units.map((unit) => {
            const unitCompletedCount = unit.lessons.filter(
              (l) => Boolean(completedLessons[l.id])
            ).length;
            const unitAllDone =
              unit.lessons.length > 0 && unitCompletedCount === unit.lessons.length;
            const chestId = `chest-${unit.id}`;
            const chestClaimed = claimedChests.includes(chestId);

            return (
              <section key={unit.id} aria-labelledby={`unit-title-${unit.id}`}>
                {/* Unit Header */}
                <div
                  className="rounded-[var(--radius-lg)] p-5 text-white shadow-[var(--shadow-md)] mb-6"
                  style={{ backgroundColor: unit.accentHex }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider opacity-85">
                        Unidad {unit.order}
                      </p>
                      <h2
                        id={`unit-title-${unit.id}`}
                        className="text-lg sm:text-xl font-extrabold mt-0.5"
                      >
                        {unit.title}
                      </h2>
                      <p className="text-sm opacity-90 mt-1 max-w-xl">
                        {unit.description}
                      </p>
                    </div>
                    <span className="shrink-0 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold">
                      {unitCompletedCount}/{unit.lessons.length}
                    </span>
                  </div>
                </div>

                {/* Curving Vertical Lesson Nodes */}
                <div className="flex flex-col items-center gap-5 py-2">
                  {unit.lessons.map((lesson, idx) => {
                    const globalIdx = allLessons.findIndex((l) => l.id === lesson.id);
                    const isCompleted = Boolean(completedLessons[lesson.id]);
                    const isCurrent = globalIdx === activeLessonIndex && !isCompleted;
                    const isUnlocked = isCompleted || globalIdx <= activeLessonIndex;
                    const offsetX = NODE_OFFSETS[idx % NODE_OFFSETS.length];

                    return (
                      <div
                        key={lesson.id}
                        className="flex flex-col items-center"
                        style={{ transform: `translateX(${offsetX}px)` }}
                      >
                        <motion.button
                          type="button"
                          whileTap={isUnlocked ? { scale: 0.94 } : undefined}
                          onClick={() => {
                            if (!isUnlocked) return;
                            soundEngine.tap();
                            haptics.light();
                            setSelectedLesson(lesson);
                          }}
                          disabled={!isUnlocked}
                          aria-label={`${lesson.title}${isCompleted ? ', completada' : isCurrent ? ', lección actual' : ', bloqueada'}`}
                          className={[
                            'relative w-[74px] h-[74px] rounded-full flex items-center justify-center transition-all cursor-pointer',
                            isCompleted
                              ? 'bg-[var(--semantic-success)] text-white shadow-[0_6px_0_var(--semantic-success-depth)]'
                              : isCurrent
                              ? 'bg-[var(--brand-primary)] text-white shadow-[0_6px_0_var(--brand-primary-depth)] ring-4 ring-[var(--brand-primary)]/25'
                              : 'bg-[var(--bg-surface-muted)] text-[var(--text-muted)] border-2 border-[var(--border-subtle)] cursor-not-allowed',
                          ].join(' ')}
                        >
                          {isCompleted ? (
                            <Check className="w-7 h-7 stroke-[3]" aria-hidden="true" />
                          ) : isCurrent ? (
                            <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                          ) : (
                            <Lock className="w-6 h-6" aria-hidden="true" />
                          )}
                        </motion.button>

                        <div className="mt-2 text-center max-w-[190px]">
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
                        </div>
                      </div>
                    );
                  })}

                  {/* Unit Reward Chest */}
                  <button
                    type="button"
                    onClick={() =>
                      handleClaimChest(chestId, unit.chestRewardGems, unitAllDone && !chestClaimed)
                    }
                    disabled={!unitAllDone || chestClaimed}
                    aria-label={
                      chestClaimed
                        ? 'Cofre de unidad ya reclamado'
                        : unitAllDone
                        ? `Abrir cofre de unidad (+${unit.chestRewardGems} gemas)`
                        : 'Completa la unidad para abrir el cofre'
                    }
                    className={[
                      'mt-2 flex items-center gap-2.5 px-4 py-2.5 rounded-[var(--radius-md)] border-2 text-xs font-extrabold transition-all',
                      chestClaimed
                        ? 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                        : unitAllDone
                        ? 'bg-[var(--accent-streak-soft)] border-[var(--accent-streak)] text-[var(--accent-streak)] cursor-pointer hover:scale-105'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)] opacity-70',
                    ].join(' ')}
                  >
                    <Gift className="w-5 h-5" aria-hidden="true" />
                    <span>
                      {chestClaimed
                        ? 'Cofre reclamado'
                        : `Cofre de unidad (+${unit.chestRewardGems} gemas)`}
                    </span>
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Lesson Preview Sheet */}
      {selectedLesson && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lesson-preview-title"
        >
          <Card className="w-full max-w-md p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {selectedLesson.estimatedMinutes} min · +{selectedLesson.xpReward} XP
                </span>
                <h3 id="lesson-preview-title" className="text-xl font-extrabold mt-1">
                  {selectedLesson.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  {selectedLesson.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLesson(null)}
                aria-label="Cerrar vista previa"
                className="p-2 rounded-full text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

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
              <span>Motor de sesión listo en Fase 2</span>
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
                onClick={() => setSelectedLesson(null)}
              >
                <span>Empezar</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
