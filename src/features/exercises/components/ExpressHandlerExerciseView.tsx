import { CheckCircle2, XCircle } from 'lucide-react';
import type { MockExpressRunResult } from '@/core/runners/mockExpress/mockExpressTypes';
import type { ExpressHandlerExercise } from '../schema';
import type { TestCheckResult } from '../validator';
import { ExpressPlayground } from './ExpressPlayground';

interface ExpressHandlerExerciseViewProps {
  exercise: ExpressHandlerExercise;
  disabled: boolean;
  hasExecuted: boolean;
  passedTests?: TestCheckResult[];
  onResult: (code: string, result: MockExpressRunResult) => void;
}

export function ExpressHandlerExerciseView({
  exercise,
  disabled,
  hasExecuted,
  passedTests,
  onResult,
}: ExpressHandlerExerciseViewProps) {
  const fixedRequests = exercise.testCases.map((tc) => ({
    method: tc.request.method,
    path: tc.request.path,
    headers: tc.request.headers,
    body: tc.request.body,
  }));

  return (
    <div className="space-y-3 min-w-0">
      <p className="text-xs font-bold text-[var(--text-secondary)]">
        {hasExecuted
          ? 'Rutas probadas en la recepción local. Pulsa "Comprobar" abajo para validar todos los casos.'
          : 'Completa tus rutas Express y pulsa "Probar rutas" para enviar las peticiones de prueba.'}
      </p>

      <div className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 p-3 space-y-1.5">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
          Peticiones que se probarán ({exercise.testCases.length})
        </p>
        <ul className="space-y-1 text-xs font-bold text-[var(--text-primary)]">
          {exercise.testCases.map((tc) => {
            const check = passedTests?.find((p) => p.id === tc.id);
            return (
              <li key={tc.id} className="flex items-center gap-2">
                {check ? (
                  check.passed ? (
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--semantic-success)] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="w-4 h-4 text-[var(--semantic-error)] shrink-0"
                      aria-hidden="true"
                    />
                  )
                ) : (
                  <span
                    className="w-2 h-2 rounded-full bg-[var(--text-muted)] shrink-0 ml-1 mr-1"
                    aria-hidden="true"
                  />
                )}
                <span>
                  <code className="font-mono text-[11px]">
                    {tc.request.method} {tc.request.path}
                  </code>{' '}
                  — {tc.description}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <ExpressPlayground
        compact
        resetKey={exercise.id}
        initialCode={exercise.starterCode}
        fixedRequests={fixedRequests}
        disabled={disabled}
        onResult={onResult}
      />
    </div>
  );
}
