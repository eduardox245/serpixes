import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { TapFillExercise } from '../schema';
import { SyntaxCode } from './SyntaxCode';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

interface TapFillExerciseViewProps {
  exercise: TapFillExercise;
  filled: (string | null)[];
  onChangeFilled: (next: (string | null)[]) => void;
  disabled: boolean;
  status: 'idle' | 'correct' | 'wrong';
}

/**
 * Deterministic shuffle seeded by exercise ID so chips appear in randomized order
 * without making snapshots or tests flaky.
 */
function shuffleDeterministic(items: string[], seedStr: string): string[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function TapFillExerciseView({
  exercise,
  filled,
  onChangeFilled,
  disabled,
  status,
}: TapFillExerciseViewProps) {
  const segments = exercise.codeTemplate.split('___');
  const blankCount = segments.length - 1;
  const [activeBlankIdx, setActiveBlankIdx] = useState<number>(0);

  const shuffledOptions = useMemo(
    () => shuffleDeterministic(exercise.options, exercise.id),
    [exercise.options, exercise.id]
  );

  const usedCounts: Record<string, number> = {};
  for (const val of filled) {
    if (val !== null) usedCounts[val] = (usedCounts[val] ?? 0) + 1;
  }

  const handleTapOption = (option: string) => {
    if (disabled) return;
    const targetIdx =
      filled[activeBlankIdx] === null
        ? activeBlankIdx
        : (() => {
            const firstEmpty = filled.findIndex((slot) => slot === null);
            return firstEmpty !== -1 ? firstEmpty : activeBlankIdx;
          })();
    const next = [...filled];
    next[targetIdx] = option;
    soundEngine.tap();
    haptics.light();
    onChangeFilled(next);

    const nextEmpty = next.findIndex((slot) => slot === null);
    if (nextEmpty !== -1) setActiveBlankIdx(nextEmpty);
  };

  const handleBlankTap = (blankIdx: number) => {
    if (disabled) return;
    setActiveBlankIdx(blankIdx);
    if (filled[blankIdx] !== null) {
      const next = [...filled];
      next[blankIdx] = null;
      soundEngine.tap();
      onChangeFilled(next);
    } else {
      soundEngine.tap();
    }
  };

  const blankFilledStyle =
    status === 'correct'
      ? 'border-[var(--semantic-success)] bg-[var(--semantic-success)]/20 text-teal-200'
      : status === 'wrong'
      ? 'border-[var(--semantic-danger)] bg-[var(--semantic-danger)]/20 text-rose-200'
      : 'border-sky-400 bg-sky-500/20 text-sky-100';

  return (
    <div className="space-y-5">
      {/* Dark syntax-highlighted code block with glowing interactive blanks */}
      <div className="rounded-[20px] bg-[var(--bg-code)] text-[var(--text-code)] p-5 border border-slate-700/80 shadow-[var(--shadow-md)] overflow-x-auto">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
            {exercise.language}
          </span>
          <span className="text-[11px] font-bold text-slate-500">
            Toca un hueco para seleccionarlo o limpiarlo
          </span>
        </div>

        <pre className="text-base sm:text-lg leading-loose font-mono whitespace-pre-wrap break-words">
          {segments.map((seg, idx) => (
            <span key={idx}>
              <SyntaxCode code={seg} />
              {idx < blankCount && (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => handleBlankTap(idx)}
                  aria-label={
                    filled[idx]
                      ? `Hueco ${idx + 1} con ${filled[idx]}, tocar para quitar`
                      : `Hueco ${idx + 1} vacío`
                  }
                  className={[
                    'inline-flex items-center justify-center align-middle mx-1 px-3.5 min-w-[74px] min-h-[38px] rounded-[12px] border-2 font-mono font-extrabold text-sm transition-all duration-200 cursor-pointer',
                    filled[idx]
                      ? blankFilledStyle
                      : activeBlankIdx === idx && status === 'idle'
                      ? 'border-sky-400 bg-sky-500/15 text-sky-200 ring-4 ring-sky-400/30 shadow-[0_0_16px_rgba(56,189,248,0.28)]'
                      : 'border-dashed border-slate-500 bg-slate-800/70 text-slate-400',
                  ].join(' ')}
                >
                  {filled[idx] ? (
                    <motion.span
                      layoutId={`chip-${exercise.id}-${filled[idx]}`}
                      transition={{ type: 'spring', stiffness: 440, damping: 28 }}
                    >
                      {filled[idx]}
                    </motion.span>
                  ) : (
                    <span className="opacity-70">___</span>
                  )}
                </button>
              )}
            </span>
          ))}
        </pre>
      </div>

      {/* Shuffled large rounded chips with bottom 3D shadow */}
      <div
        className="flex flex-wrap gap-3 justify-center pt-1"
        role="group"
        aria-label="Opciones de código"
      >
        {shuffledOptions.map((option, optIdx) => {
          const isUsed = (usedCounts[option] ?? 0) > 0;
          return (
            <motion.button
              key={`${option}-${optIdx}`}
              type="button"
              disabled={disabled || isUsed}
              whileTap={!disabled && !isUsed ? { scale: 0.94, y: 2 } : undefined}
              onClick={() => handleTapOption(option)}
              className={[
                'min-h-[50px] px-5 py-2.5 rounded-[16px] font-mono text-sm sm:text-base font-extrabold border-2 border-b-4 transition-all duration-150 cursor-pointer select-none shadow-[var(--shadow-sm)]',
                isUsed
                  ? 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-transparent pointer-events-none shadow-none'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] border-b-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--brand-primary)] active:border-b-2 active:translate-y-[2px]',
              ].join(' ')}
            >
              {!isUsed ? (
                <motion.span
                  layoutId={`chip-${exercise.id}-${option}`}
                  transition={{ type: 'spring', stiffness: 440, damping: 28 }}
                >
                  {option}
                </motion.span>
              ) : (
                <span>{option}</span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
