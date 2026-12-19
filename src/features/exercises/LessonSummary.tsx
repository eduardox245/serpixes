import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Clock, Flame, Target, Zap } from 'lucide-react';
import { useByteStageStore } from '@/core/store/useByteStageStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { AnimatedCounter } from '@/shared/components/AnimatedCounter';
import { Button } from '@/shared/components/Button';
import { LevelUpModal } from '@/shared/components/LevelUpModal';
import { Mascot } from '@/shared/components/Mascot';

export interface LessonSummaryStats {
  lessonTitle: string;
  earnedXp: number;
  comboBonusXp: number;
  accuracy: number;
  elapsedSeconds: number;
  streakDays: number;
  isPracticeMode: boolean;
  leveledUpTo?: number;
  learnedPoints?: string[];
  nextLessonTeaser?: string;
}

interface LessonSummaryProps {
  stats: LessonSummaryStats;
  onFinish: () => void;
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function LessonSummary({ stats, onFinish }: LessonSummaryProps) {
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const [phase, setPhase] = useState<'celebration' | 'stats'>(() =>
    reducedMotion || import.meta.env.MODE === 'test' ? 'stats' : 'celebration'
  );
  const [showLevelUp, setShowLevelUp] = useState(Boolean(stats.leveledUpTo));

  useEffect(() => {
    if (phase !== 'celebration') return;
    const timer = window.setTimeout(() => setPhase('stats'), 2100);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    useByteStageStore.getState().clear();
    try {
      const reduced =
        reducedMotion ||
        (typeof window !== 'undefined' &&
          window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
      if (!reduced) {
        confetti({
          particleCount: 80,
          spread: 84,
          origin: { y: 0.56 },
          colors: ['#2FC88A', '#FF6B57', '#F2B544', '#FF8A24'],
        });
      }
    } catch {
      // Ignore canvas unavailability in headless test environments
    }
  }, [reducedMotion]);

  const isPerfect = stats.accuracy >= 100;
  const accuracyLabel =
    stats.accuracy >= 95 ? 'Increíble' : stats.accuracy >= 75 ? 'Muy bien' : 'Precisión';
  const speedLabel = stats.elapsedSeconds <= 150 ? 'Veloz' : 'Tiempo';

  return (
    <div className="min-h-[100dvh] relative overflow-hidden flex flex-col items-center justify-center px-5 py-8 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <AnimatePresence mode="wait">
        {phase === 'celebration' ? (
          /* PHASE 1: Clean Palette C celebration splash */
          <motion.div
            key="celebration-splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.28 }}
            onClick={() => setPhase('stats')}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center cursor-pointer select-none py-10"
          >
            <div className="relative w-full flex items-center justify-center py-8">
              <motion.div
                initial={{ scaleX: 0.6, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                aria-hidden="true"
                className="absolute inset-x-[-20vw] h-48 sm:h-56 -skew-y-3 bg-[var(--trail-progress)]/20"
              />

              <motion.div
                initial={{ y: 36, scale: 0.72 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="relative z-10"
              >
                <Mascot mood="completa_unidad" size={216} interactive={false} />
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 22 }}
              className="mt-6 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]"
            >
              {stats.isPracticeMode ? '¡Práctica completada!' : '¡Lección completada!'}
            </motion.h1>
          </motion.div>
        ) : (
          /* PHASE 2: Minimalist Palette C summary */
          <motion.div
            key="summary-stats"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="w-full max-w-[460px] flex flex-col items-center text-center space-y-6"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            >
              <Mascot
                mood={isPerfect ? 'completa_unidad' : 'acierto'}
                size={164}
                followCursor
                className="mx-auto"
              />
            </motion.div>

            <div className="space-y-1.5">
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {isPerfect ? '¡Lección perfecta!' : '¡Excelente trabajo!'}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-[var(--text-secondary)]">
                {isPerfect
                  ? '0 errores. Dominaste cada ejercicio.'
                  : `Terminaste ${stats.lessonTitle}.`}
              </p>
            </div>

            {/* 3 clean flat Palette C stat tiles */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
              }}
              className="w-full grid grid-cols-3 gap-3"
            >
              <motion.div
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                className="rounded-[20px] bg-[var(--bg-surface)] p-4 flex flex-col items-center gap-1.5"
              >
                <Zap className="w-5 h-5 text-[var(--accent-warm)] fill-current" aria-hidden="true" />
                <span className="font-display text-xl font-extrabold text-[var(--text-primary)] tabular-nums">
                  +<AnimatedCounter value={stats.earnedXp} />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  XP total
                </span>
              </motion.div>

              <motion.div
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                className="rounded-[20px] bg-[var(--bg-surface)] p-4 flex flex-col items-center gap-1.5"
              >
                <Target className="w-5 h-5 text-[var(--trail-progress)]" aria-hidden="true" />
                <span className="font-display text-xl font-extrabold text-[var(--text-primary)] tabular-nums">
                  {stats.accuracy}%
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  {accuracyLabel}
                </span>
              </motion.div>

              <motion.div
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                className="rounded-[20px] bg-[var(--bg-surface)] p-4 flex flex-col items-center gap-1.5"
              >
                <Clock className="w-5 h-5 text-[var(--color-gems)]" aria-hidden="true" />
                <span className="font-display text-xl font-extrabold text-[var(--text-primary)] tabular-nums">
                  {formatTime(stats.elapsedSeconds)}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  {speedLabel}
                </span>
              </motion.div>
            </motion.div>

            {/* Compact streak + combo bonus */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--accent-streak-soft)] text-[var(--color-streak)]">
                <Flame className="w-4 h-4 fill-current" aria-hidden="true" />
                Racha: {stats.streakDays} {stats.streakDays === 1 ? 'día' : 'días'}
              </span>
              {stats.comboBonusXp > 0 && (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--brand-primary-soft)] text-[var(--trail-progress)]">
                  +{stats.comboBonusXp} XP por combo
                </span>
              )}
            </div>

            {stats.learnedPoints && stats.learnedPoints.length > 0 && (
              <div className="w-full text-left p-5 rounded-[20px] bg-[var(--bg-surface)] space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--trail-progress)]">
                  Lo que aprendiste hoy
                </p>
                <ul className="space-y-1.5 text-sm font-semibold text-[var(--text-secondary)]">
                  {stats.learnedPoints.slice(0, 3).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[var(--trail-progress)] font-black">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="w-full pt-2">
              <Button variant="primary" size="lg" fullWidth onClick={onFinish}>
                Reclamar +{stats.earnedXp} XP
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {stats.leveledUpTo && (
        <LevelUpModal
          open={showLevelUp}
          level={stats.leveledUpTo}
          onClose={() => setShowLevelUp(false)}
        />
      )}
    </div>
  );
}
