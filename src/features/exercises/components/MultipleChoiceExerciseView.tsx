import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import type { MultipleChoiceExercise } from '../schema';
import { InlineCodeText } from './InlineCodeText';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

interface MultipleChoiceExerciseViewProps {
  exercise: MultipleChoiceExercise;
  selectedOptionId: string | null;
  onSelect: (optionId: string) => void;
  disabled: boolean;
  status: 'idle' | 'correct' | 'wrong';
}

export function MultipleChoiceExerciseView({
  exercise,
  selectedOptionId,
  onSelect,
  disabled,
  status,
}: MultipleChoiceExerciseViewProps) {
  return (
    <div className="space-y-4">
      {exercise.codeSnippet && (
        <pre className="rounded-[18px] bg-[var(--bg-code)] text-[var(--text-code)] p-4 text-sm sm:text-base font-mono overflow-x-auto border-2 border-[var(--border-subtle)] shadow-[var(--shadow-sm)]">
          <code>{exercise.codeSnippet}</code>
        </pre>
      )}

      <div className="space-y-3" role="radiogroup" aria-label="Opciones de respuesta">
        {exercise.options.map((opt, idx) => {
          const isSelected = selectedOptionId === opt.id;
          const isCorrectChoice = status !== 'idle' && opt.id === exercise.correctOptionId;
          const isWrongChoice = status === 'wrong' && isSelected && opt.id !== exercise.correctOptionId;
          const letter = OPTION_LETTERS[idx] ?? String(idx + 1);

          const cardStyle = isCorrectChoice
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
              key={opt.id}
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
                onSelect(opt.id);
              }}
              className={[
                'w-full min-h-[64px] flex items-center gap-4 px-4 py-3.5 rounded-[18px] border-2 border-b-4 text-left transition-all cursor-pointer disabled:cursor-default active:translate-y-[2px] active:border-b-2',
                cardStyle,
              ].join(' ')}
            >
              <span
                className={[
                  'w-9 h-9 rounded-[12px] flex items-center justify-center text-sm font-extrabold shrink-0 border-2',
                  badgeStyle,
                ].join(' ')}
              >
                {letter}
              </span>
              <span className="flex-1 text-[17px] sm:text-[18px] font-bold leading-snug">
                <InlineCodeText text={opt.label} />
              </span>
              {isCorrectChoice && (
                <motion.span
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                  className="w-7 h-7 rounded-full bg-white text-[var(--semantic-success)] flex items-center justify-center shrink-0"
                >
                  <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                </motion.span>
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
