import { motion } from 'framer-motion';
import { Check, Terminal, X } from 'lucide-react';
import type { PredictOutputExercise } from '../schema';
import { SyntaxCode } from './SyntaxCode';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

interface PredictOutputExerciseViewProps {
  exercise: PredictOutputExercise;
  selectedOutput: string | null;
  onSelect: (output: string) => void;
  disabled: boolean;
  status: 'idle' | 'correct' | 'wrong';
}

export function PredictOutputExerciseView({
  exercise,
  selectedOutput,
  onSelect,
  disabled,
  status,
}: PredictOutputExerciseViewProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-[18px] bg-[var(--bg-code)] text-[var(--text-code)] p-5 border-2 border-[var(--border-subtle)] shadow-[var(--shadow-md)] overflow-x-auto">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10 text-[11px] font-extrabold uppercase tracking-wider text-slate-300">
          <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{exercise.language}</span>
        </div>
        <pre className="text-sm sm:text-base font-mono leading-relaxed whitespace-pre-wrap">
          <code>
            <SyntaxCode code={exercise.code} />
          </code>
        </pre>
      </div>

      <div className="space-y-3" role="radiogroup" aria-label="Posibles salidas en pantalla">
        {exercise.options.map((opt, idx) => {
          const isSelected = selectedOutput === opt;
          const isCorrectChoice = status !== 'idle' && opt === exercise.correctOutput;
          const isWrongChoice = status === 'wrong' && isSelected && opt !== exercise.correctOutput;
          const letter = OPTION_LETTERS[idx] ?? String(idx + 1);

          const style = isCorrectChoice
            ? 'bg-[var(--semantic-success)] text-white border-[var(--semantic-success)] border-b-[var(--semantic-success-depth)]'
            : isWrongChoice
            ? 'bg-[var(--semantic-danger-soft)] text-[var(--text-primary)] border-[var(--semantic-danger)] border-b-[var(--semantic-danger-depth)]'
            : isSelected
            ? 'bg-[var(--unit-accent,var(--brand-primary))] text-white border-[var(--unit-accent,var(--brand-primary))] border-b-[var(--unit-accent-depth,var(--brand-primary-depth))]'
            : 'bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)] border-b-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] hover:border-[var(--unit-accent,var(--brand-primary))]';

          const badgeStyle = isCorrectChoice
            ? 'bg-white/25 text-white border-white/40'
            : isWrongChoice
            ? 'bg-[var(--semantic-danger)] text-white border-[var(--semantic-danger)]'
            : isSelected
            ? 'bg-white/20 text-white border-white/35'
            : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]';

          return (
            <motion.button
              key={opt}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              animate={
                isWrongChoice
                  ? { x: [0, -7, 7, -4, 4, 0] }
                  : isCorrectChoice
                  ? { scale: [1, 1.025, 1] }
                  : undefined
              }
              transition={{ duration: 0.3 }}
              onClick={() => {
                soundEngine.tap();
                haptics.light();
                onSelect(opt);
              }}
              className={[
                'w-full min-h-[64px] flex items-center gap-4 px-4 py-3.5 rounded-[18px] border-2 border-b-4 text-left font-mono text-[16px] sm:text-[17px] font-bold whitespace-pre-wrap transition-all cursor-pointer disabled:cursor-default active:translate-y-[2px] active:border-b-2',
                style,
              ].join(' ')}
            >
              <span
                className={[
                  'w-9 h-9 rounded-[12px] flex items-center justify-center font-sans text-sm font-extrabold shrink-0 border-2',
                  badgeStyle,
                ].join(' ')}
              >
                {letter}
              </span>
              <span className="flex-1">{opt}</span>
              {isCorrectChoice && (
                <span className="w-7 h-7 rounded-full bg-white text-[var(--semantic-success)] flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                </span>
              )}
              {isWrongChoice && (
                <span className="w-7 h-7 rounded-full bg-[var(--semantic-danger)] text-white flex items-center justify-center shrink-0">
                  <X className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
