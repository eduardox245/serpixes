import { Check } from 'lucide-react';
import type { MultipleChoiceExercise } from '../schema';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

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
        <pre className="rounded-[var(--radius-lg)] bg-[var(--bg-code)] text-[var(--text-code)] p-4 text-sm sm:text-base font-mono overflow-x-auto border border-slate-700/80">
          <code>{exercise.codeSnippet}</code>
        </pre>
      )}

      <div className="space-y-3" role="radiogroup" aria-label="Opciones de respuesta">
        {exercise.options.map((opt, idx) => {
          const isSelected = selectedOptionId === opt.id;
          const isCorrectChoice = status !== 'idle' && opt.id === exercise.correctOptionId;
          const isWrongChoice = status === 'wrong' && isSelected && opt.id !== exercise.correctOptionId;

          const cardStyle = isCorrectChoice
            ? 'bg-[var(--semantic-success-soft)] border-[var(--semantic-success)] text-[var(--text-primary)]'
            : isWrongChoice
            ? 'bg-[var(--semantic-danger-soft)] border-[var(--semantic-danger)] text-[var(--text-primary)]'
            : isSelected
            ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] text-[var(--text-primary)]'
            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] border-b-[var(--border-strong)] hover:border-[var(--brand-primary)]/60';

          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => {
                soundEngine.tap();
                haptics.light();
                onSelect(opt.id);
              }}
              className={[
                'w-full flex items-center gap-3.5 p-4 rounded-[var(--radius-lg)] border-2 border-b-4 text-left transition-all cursor-pointer disabled:cursor-default',
                cardStyle,
              ].join(' ')}
            >
              <span
                className={[
                  'w-8 h-8 rounded-[10px] flex items-center justify-center text-xs font-extrabold shrink-0 border',
                  isSelected
                    ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
                ].join(' ')}
              >
                {idx + 1}
              </span>
              <span className="flex-1 text-sm sm:text-base font-bold leading-snug">
                {opt.label}
              </span>
              {isSelected && (
                <Check className="w-5 h-5 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
