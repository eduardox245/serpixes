import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, Clock, Flame, Star, Target, Zap } from 'lucide-react';
import { useByteStageStore } from '@/core/store/useByteStageStore';
import { AnimatedCounter } from '@/shared/components/AnimatedCounter';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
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
  const [showLevelUp, setShowLevelUp] = useState(Boolean(stats.leveledUpTo));
  useEffect(() => {
    useByteStageStore.getState().trigger('lesson_complete', {
      label: stats.isPracticeMode ? '¡Práctica superada!' : '¡Lección completada!',
    });
    try {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        confetti({
          particleCount: 75,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#22C58B', '#7C63FF', '#FF8A24', '#FFC800', '#1CB0F6'],
        });
      }
    } catch {
      // Ignore canvas unavailability in headless test environments
    }
  }, [stats.isPracticeMode]);

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 py-8 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className="w-full max-w-md space-y-6 text-center"
      >
        <div className="space-y-3">
          <motion.div
            initial={{ y: 40, scale: 0.6, rotate: -10 }}
            animate={{ y: [0, -14, 0], scale: [1, 1.06, 1], rotate: [0, -4, 4, 0] }}
            transition={{
              y: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
              scale: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="inline-block"
          >
            <Mascot mood="completa_unidad" size={142} followCursor className="mx-auto" />
          </motion.div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] text-xs font-extrabold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{stats.isPracticeMode ? 'Práctica completada' : 'Lección completada'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            ¡Excelente trabajo!
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Terminaste <strong className="text-[var(--text-primary)]">{stats.lessonTitle}</strong>.
          </p>

          {/* Staggered stars snapping in based on accuracy */}
          <div className="flex items-center justify-center gap-2 pt-1" aria-label={`Calificación de precisión: ${stats.accuracy}%`}>
            {[1, 2, 3].map((starIdx) => {
              const earned =
                starIdx === 1 ||
                (starIdx === 2 && stats.accuracy >= 70) ||
                (starIdx === 3 && stats.accuracy >= 95);
              return (
                <motion.span
                  key={starIdx}
                  initial={{ scale: 0, rotate: -35, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 18,
                    delay: 0.15 + starIdx * 0.14,
                  }}
                >
                  <Star
                    className={`w-7 h-7 ${
                      earned
                        ? 'text-[var(--accent-streak)] fill-current'
                        : 'text-[var(--border-strong)]'
                    }`}
                    aria-hidden="true"
                  />
                </motion.span>
              );
            })}
          </div>
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
          }}
          className="grid grid-cols-2 gap-3"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 14, scale: 0.94 }, show: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="p-4 rounded-[var(--radius-md)] bg-[var(--accent-xp-soft)] border-2 border-[var(--accent-streak)]/30 space-y-1"
          >
            <div className="flex items-center justify-center gap-1.5 text-[var(--accent-xp)]">
              <Zap className="w-5 h-5 fill-current" aria-hidden="true" />
              <span className="font-display text-xl font-extrabold">
                +<AnimatedCounter value={stats.earnedXp} /> XP
              </span>
            </div>
            <p className="text-xs font-bold text-[var(--text-secondary)]">
              {stats.comboBonusXp > 0
                ? `Incluye +${stats.comboBonusXp} XP por combo`
                : 'Experiencia ganada'}
            </p>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 14, scale: 0.94 }, show: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="p-4 rounded-[var(--radius-md)] bg-[var(--semantic-success-soft)] border-2 border-[var(--semantic-success)]/30 space-y-1"
          >
            <div className="flex items-center justify-center gap-1.5 text-[var(--semantic-success)]">
              <Target className="w-5 h-5" aria-hidden="true" />
              <span className="font-display text-xl font-extrabold">{stats.accuracy}%</span>
            </div>
            <p className="text-xs font-bold text-[var(--text-secondary)]">Precisión</p>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 14, scale: 0.94 }, show: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="p-4 rounded-[var(--radius-md)] bg-[var(--brand-secondary-soft)] border-2 border-[var(--brand-secondary)]/30 space-y-1"
          >
            <div className="flex items-center justify-center gap-1.5 text-[var(--brand-secondary)]">
              <Clock className="w-5 h-5" aria-hidden="true" />
              <span className="font-display text-xl font-extrabold">
                {formatTime(stats.elapsedSeconds)}
              </span>
            </div>
            <p className="text-xs font-bold text-[var(--text-secondary)]">Tiempo</p>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 14, scale: 0.94 }, show: { opacity: 1, y: 0, scale: 1 } }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="p-4 rounded-[var(--radius-md)] bg-[var(--action-primary-soft)] border-2 border-[var(--action-primary)]/30 space-y-1"
          >
            <div className="flex items-center justify-center gap-1.5 text-[var(--action-primary)]">
              <Flame className="w-5 h-5 fill-current" aria-hidden="true" />
              <span className="font-display text-xl font-extrabold">
                {stats.streakDays} {stats.streakDays === 1 ? 'día' : 'días'}
              </span>
            </div>
            <p className="text-xs font-bold text-[var(--text-secondary)]">Racha actual</p>
          </motion.div>
        </motion.div>

        {stats.learnedPoints && stats.learnedPoints.length > 0 && (
          <Card variant="featured" className="p-4 text-left space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-secondary)]">
              Lo que aprendiste hoy
            </p>
            <ul className="space-y-1.5">
              {stats.learnedPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm font-bold">
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--semantic-success)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            {stats.nextLessonTeaser && (
              <p className="pt-2 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Siguiente paso:</strong>{' '}
                {stats.nextLessonTeaser}
              </p>
            )}
          </Card>
        )}

        <Button variant="primary" size="lg" fullWidth onClick={onFinish}>
          Continuar
        </Button>
      </motion.div>

      <LevelUpModal
        open={showLevelUp && Boolean(stats.leveledUpTo)}
        level={stats.leveledUpTo ?? 1}
        onClose={() => setShowLevelUp(false)}
      />
    </div>
  );
}
