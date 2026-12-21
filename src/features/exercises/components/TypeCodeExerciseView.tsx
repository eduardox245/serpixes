import { Suspense, lazy } from 'react';
import { CheckCircle2, Circle, EyeOff, Loader2 } from 'lucide-react';
import type { TypeCodeExercise } from '../schema';
import type { TestCheckResult } from '../validator';

const CodeMirrorEditor = lazy(() =>
  import('./CodeMirrorEditor').then((m) => ({ default: m.CodeMirrorEditor }))
);

interface TypeCodeExerciseViewProps {
  exercise: TypeCodeExercise;
  code: string;
  onChangeCode: (code: string) => void;
  disabled: boolean;
  passedTests?: TestCheckResult[];
}

export function TypeCodeExerciseView({
  exercise,
  code,
  onChangeCode,
  disabled,
  passedTests,
}: TypeCodeExerciseViewProps) {
  const visibleTests = exercise.tests.filter((t) => !t.hidden);
  const hiddenTests = exercise.tests.filter((t) => t.hidden);
  const hiddenPassedCount = hiddenTests.filter(
    (t) => passedTests?.find((r) => r.id === t.id)?.passed
  ).length;

  return (
    <div className="space-y-4">
      <Suspense
        fallback={
          <div className="min-h-[160px] rounded-[var(--radius-md)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center gap-2 text-xs font-extrabold text-[var(--text-secondary)]">
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Preparando el editor...</span>
          </div>
        }
      >
        <CodeMirrorEditor
          value={code}
          onChange={onChangeCode}
          language={exercise.language}
          readOnly={disabled}
        />
      </Suspense>

      <div className="rounded-[var(--radius-md)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3.5 space-y-2">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
          Comprobaciones
        </p>
        <ul className="space-y-1.5">
          {visibleTests.map((test) => {
            const result = passedTests?.find((r) => r.id === test.id);
            const passed = result?.passed ?? false;
            return (
              <li
                key={test.id}
                className="flex items-center gap-2 text-xs sm:text-sm font-bold"
              >
                {passed ? (
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--semantic-success)] shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="w-4 h-4 text-[var(--text-muted)] shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={
                    passed ? 'text-[var(--semantic-success)]' : 'text-[var(--text-secondary)]'
                  }
                >
                  {test.description}
                </span>
              </li>
            );
          })}
        </ul>

        {hiddenTests.length > 0 && (
          <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
            <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              Pruebas ocultas:{' '}
              {passedTests
                ? `${hiddenPassedCount}/${hiddenTests.length} superadas`
                : `${hiddenTests.length} verificaciones adicionales`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
