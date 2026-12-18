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
          particleCount: 85,
          spread: 88,
          origin: { y: 0.56 },
          colors: ['#22C58B', '#FFC800', '#1CB0F6', '#FF8A24', '#7C63FF'],
        });
      }
    } catch {
      // Ignore canvas unavailability in headless test environments
    }
  }, [reducedMotion]);

  const isPerfect = stats.accuracy >= 100;
  const accuracyLabel =
    stats.accuracy >= 95 ? 'INCREÍBLE' : stats.accuracy >= 75 ? 'MUY BIEN' : 'PRECISIÓN';
  const speedLabel = stats.elapsedSeconds <= 150 ? 'VELOZ' : 'TIEMPO';

  return (
    <div className="min-h-[100dvh] relative overflow-hidden flex flex-col items-center justify-center px-5 py-8 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <AnimatePresence mode="wait">
        {phase === 'celebration' ? (
          /* PHASE 1: Full-screen diagonal speedlines celebration splash */
          <motion.div
            key="celebration-splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.28 }}
            onClick={() => setPhase('stats')}
            className="w-full max-w-2xl flex flex-col items-center justify-center text-center cursor-pointer select-none py-10"
          >
            {/* Diagonal dynamic speedlines band sweeping behind Byte */}
            <div className="relative w-full flex items-center justify-center py-10">
              <motion.div
                initial={{ x: '-35%', opacity: 0 }}
                animate={{ x: '0%', opacity: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                aria-hidden="true"
                className="absolute inset-x-[-20vw] h-52 sm:h-64 -skew-y-6 bg-gradient-to-r from-[#22C58B] via-[#5BF0B2] to-[#22C58B] overflow-hidden shadow-lg"
              >
                <motion.div
                  animate={{ x: ['-25%', '25%'] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, transparent 0px, transparent 18px, #FFFFFF 18px, #FFFFFF 28px)',
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ x: -240, y: 60, scale: 0.65, rotate: -18 }}
                animate={{
                  x: [-240, 12, 0],
                  y: [60, -24, 0],
                  scale: [0.65, 1.12, 1],
                  rotate: [-18, 8, 0],
                }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                <Mascot mood="completa_unidad" size={220} interactive={false} />
              </motion.div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 24, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.25, type: 'spring', stiffness: 320, damping: 20 }}
              className="mt-8 font-display text-4xl sm:text-5xl font-black tracking-tight text-[#FFC800] drop-shadow-[0_3px_0_rgba(180,120,0,0.45)]"
            >
              {stats.isPracticeMode ? '¡Práctica completada!' : '¡Lección completada!'}
            </motion.h1>
          </motion.div>
        ) : (
          /* PHASE 2: Clean 3-column colored-header stat cards + big claim CTA */
          <motion.div
            key="summary-stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="w-full max-w-[460px] flex flex-col items-center text-center space-y-6"
          >
            {/* Animated protagonist Byte with zero box around it */}
            <motion.div
              initial={{ scale: 0.7, y: 28 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 340, damping: 18 }}
            >
              <Mascot
                mood={isPerfect ? 'completa_unidad' : 'acierto'}
                size={168}
                followCursor
                className="mx-auto"
              />
            </motion.div>

            <div className="space-y-1.5">
              <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#FFC800]">
                {isPerfect ? '¡Presume tu avance!' : '¡Excelente trabajo!'}
              </h1>
              <p className="text-sm sm:text-base font-bold text-[var(--text-secondary)]">
                {isPerfect
                  ? '0 errores. ¡Se te da genial programar!'
                  : `Terminaste ${stats.lessonTitle}.`}
              </p>
            </div>

            {/* 3 crisp colored-header stat cards (XP TOTAL / PRECISIÓN / VELOCIDAD) */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
              }}
              className="w-full grid grid-cols-3 gap-3"
            >
              {/* XP TOTAL */}
              <motion.div
                variants={{ hidden: { opacity: 0, y: 16, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
                className="rounded-[18px] bg-[#FFC800] p-[2.5px] shadow-sm"
              >
                <div className="py-1.5 text-[11px] font-black uppercase tracking-wider text-[#2A1B00]">
                  XP TOTAL
                </div>
                <div className="rounded-[15px] bg-[var(--bg-canvas)] py-3.5 px-2 flex items-center justify-center gap-1.5 text-[#FFC800]">
                  <Zap className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                  <span className="font-display text-xl font-black">
                    <AnimatedCounter value={stats.earnedXp} />
                  </span>
                </div>
              </motion.div>

              {/* PRECISIÓN */}
              <motion.div
                variants={{ hidden: { opacity: 0, y: 16, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
                className="rounded-[18px] bg-[#22C58B] p-[2.5px] shadow-sm"
              >
                <div className="py-1.5 text-[11px] font-black uppercase tracking-wider text-white">
                  {accuracyLabel}
                </div>
                <div className="rounded-[15px] bg-[var(--bg-canvas)] py-3.5 px-2 flex items-center justify-center gap-1.5 text-[#22C58B]">
                  <Target className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="font-display text-xl font-black">{stats.accuracy}%</span>
                </div>
              </motion.div>

              {/* VELOCIDAD */}
              <motion.div
                variants={{ hidden: { opacity: 0, y: 16, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
                className="rounded-[18px] bg-[#1CB0F6] p-[2.5px] shadow-sm"
              >
                <div className="py-1.5 text-[11px] font-black uppercase tracking-wider text-white">
                  {speedLabel}
                </div>
                <div className="rounded-[15px] bg-[var(--bg-canvas)] py-3.5 px-2 flex items-center justify-center gap-1.5 text-[#1CB0F6]">
                  <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="font-display text-xl font-black">
                    {formatTime(stats.elapsedSeconds)}
                  </span>
                </div>
              </motion.div>
            </motion.div>

            {/* Compact streak + combo bonus pill */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FF8A24]/15 text-[#FF8A24]">
                <Flame className="w-4 h-4 fill-current" aria-hidden="true" />
                Racha: {stats.streakDays} {stats.streakDays === 1 ? 'día' : 'días'}
              </span>
              {stats.comboBonusXp > 0 && (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#7C63FF]/15 text-[#7C63FF]">
                  +{stats.comboBonusXp} XP por combo
                </span>
              )}
            </div>

            {stats.learnedPoints && stats.learnedPoints.length > 0 && (
              <div className="w-full text-left p-4 rounded-[18px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] space-y-1.5">
                <p className="text-[11px] font-black uppercase tracking-wider text-[var(--brand-primary)]">
                  Lo que aprendiste hoy
                </p>
                <ul className="space-y-1 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                  {stats.learnedPoints.slice(0, 3).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#22C58B] font-black">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="w-full pt-2">
              <Button variant="primary" size="lg" fullWidth onClick={onFinish}>
                RECLAMAR +{stats.earnedXp} XP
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
