import { Bug, CheckCircle2 } from 'lucide-react';
import type { FindBugExercise } from '../schema';
import { SyntaxCode } from './SyntaxCode';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

interface FindBugExerciseViewProps {
  exercise: FindBugExercise;
  selectedLineIndex: number | null;
  onSelectLine: (index: number) => void;
  disabled: boolean;
  status: 'idle' | 'correct' | 'wrong';
}

export function FindBugExerciseView({
  exercise,
  selectedLineIndex,
  onSelectLine,
  disabled,
  status,
}: FindBugExerciseViewProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-[var(--radius-lg)] bg-[var(--bg-code)] text-[var(--text-code)] p-3 sm:p-4 border border-slate-700/80 shadow-[var(--shadow-md)] space-y-1.5">
        <div className="flex items-center gap-2 px-2 pb-2 mb-1 border-b border-slate-800 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
          <Bug className="w-3.5 h-3.5 text-[var(--accent-streak)]" aria-hidden="true" />
          <span>Toca la línea con el error</span>
        </div>

        {exercise.lines.map((line, idx) => {
          const isSelected = selectedLineIndex === idx;
          const isBugLine = idx === exercise.bugLineIndex;

          const rowStyle =
            status !== 'idle' && isBugLine
              ? 'bg-teal-500/20 border-teal-400 text-teal-100'
              : status === 'wrong' && isSelected && !isBugLine
              ? 'bg-rose-500/20 border-rose-400 text-rose-100'
              : isSelected
              ? 'bg-blue-500/25 border-blue-400 text-white'
              : 'bg-transparent border-transparent hover:bg-slate-800/80 text-slate-200';

          return (
            <button
              key={idx}
              type="button"
              disabled={disabled}
              onClick={() => {
                soundEngine.tap();
                haptics.light();
                onSelectLine(idx);
              }}
              aria-pressed={isSelected}
              className={[
                'w-full flex items-center gap-3 px-3 py-2.5 min-h-[48px] rounded-[var(--radius-sm)] border-2 text-left font-mono text-sm transition-colors cursor-pointer disabled:cursor-default',
                rowStyle,
              ].join(' ')}
            >
              <span className="w-6 text-xs text-slate-500 font-bold select-none shrink-0">
                {idx + 1}
              </span>
              <code className="flex-1 whitespace-pre-wrap break-all">
                <SyntaxCode code={line} />
              </code>
            </button>
          );
        })}
      </div>

      {status === 'correct' && (
        <div className="p-3.5 rounded-[var(--radius-md)] bg-[var(--semantic-success-soft)] border border-[var(--semantic-success)]/30 flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-[var(--semantic-success)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm">
            <p className="font-extrabold text-[var(--semantic-success)]">Versión corregida:</p>
            <code className="block mt-1 font-mono font-bold text-[var(--text-primary)]">
              {exercise.fixedLine}
            </code>
          </div>
        </div>
      )}
    </div>
  );
}
