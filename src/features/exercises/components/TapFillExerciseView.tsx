import { motion } from 'framer-motion';
import type { TapFillExercise } from '../schema';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

interface TapFillExerciseViewProps {
  exercise: TapFillExercise;
  filled: (string | null)[];
  onChangeFilled: (next: (string | null)[]) => void;
  disabled: boolean;
  status: 'idle' | 'correct' | 'wrong';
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

  // Track how many times each option value is currently placed in blanks
  const usedCounts: Record<string, number> = {};
  for (const val of filled) {
    if (val !== null) usedCounts[val] = (usedCounts[val] ?? 0) + 1;
  }

  const handleTapOption = (option: string) => {
    if (disabled) return;
    const firstEmptyIdx = filled.findIndex((slot) => slot === null);
    const targetIdx = firstEmptyIdx !== -1 ? firstEmptyIdx : blankCount - 1;
    const next = [...filled];
    next[targetIdx] = option;
    soundEngine.tap();
    haptics.light();
    onChangeFilled(next);
  };

  const handleClearBlank = (blankIdx: number) => {
    if (disabled || filled[blankIdx] === null) return;
    const next = [...filled];
    next[blankIdx] = null;
    soundEngine.tap();
    onChangeFilled(next);
  };

  const blankBorderColor =
    status === 'correct'
      ? 'border-[var(--semantic-success)] bg-[var(--semantic-success)]/20 text-[#5eead4]'
      : status === 'wrong'
      ? 'border-[var(--semantic-danger)] bg-[var(--semantic-danger)]/20 text-[#fda4af]'
      : 'border-[var(--brand-primary)] bg-[var(--brand-primary)]/20 text-sky-200';

  return (
    <div className="space-y-5">
      {/* Code block with interactive blanks */}
      <div className="rounded-[var(--radius-lg)] bg-[var(--bg-code)] text-[var(--text-code)] p-5 border border-slate-700/80 shadow-[var(--shadow-md)] overflow-x-auto">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
            {exercise.language}
          </span>
          <span className="text-[11px] font-bold text-slate-500">
            Toca un hueco para limpiarlo
          </span>
        </div>

        <pre className="text-base sm:text-lg leading-loose font-mono whitespace-pre-wrap break-words">
          {segments.map((seg, idx) => (
            <span key={idx}>
              <span>{seg}</span>
              {idx < blankCount && (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => handleClearBlank(idx)}
                  aria-label={
                    filled[idx]
                      ? `Hueco ${idx + 1} con ${filled[idx]}, tocar para quitar`
                      : `Hueco ${idx + 1} vacío`
                  }
                  className={[
                    'inline-flex items-center justify-center align-middle mx-1 px-3 min-w-[68px] min-h-[36px] rounded-[10px] border-2 font-mono font-extrabold text-sm transition-colors cursor-pointer',
                    filled[idx]
                      ? blankBorderColor
                      : 'border-dashed border-slate-500 bg-slate-800/70 text-slate-400',
                  ].join(' ')}
                >
                  {filled[idx] ? (
                    <motion.span
                      layoutId={`chip-${exercise.id}-${filled[idx]}`}
                      transition={{ type: 'spring', stiffness: 460, damping: 28 }}
                    >
                      {filled[idx]}
                    </motion.span>
                  ) : (
                    <span className="opacity-60">___</span>
                  )}
                </button>
              )}
            </span>
          ))}
        </pre>
      </div>

      {/* Option Chips Keyboard */}
      <div className="flex flex-wrap gap-2.5 justify-center pt-1" role="group" aria-label="Opciones de código">
        {exercise.options.map((option, optIdx) => {
          const isUsed = (usedCounts[option] ?? 0) > 0;
          return (
            <motion.button
              key={`${option}-${optIdx}`}
              type="button"
              disabled={disabled || isUsed}
              whileTap={!disabled && !isUsed ? { scale: 0.94 } : undefined}
              onClick={() => handleTapOption(option)}
              className={[
                'min-h-[48px] px-4 py-2 rounded-[var(--radius-md)] font-mono text-sm sm:text-base font-extrabold border-2 border-b-4 transition-all cursor-pointer select-none',
                isUsed
                  ? 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-transparent pointer-events-none'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] border-b-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--brand-primary)] active:translate-y-[2px]',
              ].join(' ')}
            >
              {!isUsed ? (
                <motion.span
                  layoutId={`chip-${exercise.id}-${option}`}
                  transition={{ type: 'spring', stiffness: 460, damping: 28 }}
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
