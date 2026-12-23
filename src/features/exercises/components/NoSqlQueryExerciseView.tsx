import type { NoSqlQueryResult } from '@/core/runners/mockNoSql/mockNoSqlTypes';
import type { NoSqlQueryExercise } from '../schema';
import { NoSqlPlayground } from './NoSqlPlayground';

interface NoSqlQueryExerciseViewProps {
  exercise: NoSqlQueryExercise;
  disabled: boolean;
  hasExecuted: boolean;
  onResult: (query: string, result: NoSqlQueryResult) => void;
}

export function NoSqlQueryExerciseView({
  exercise,
  disabled,
  hasExecuted,
  onResult,
}: NoSqlQueryExerciseViewProps) {
  return (
    <div className="space-y-3 min-w-0">
      <p className="text-xs font-bold text-[var(--text-secondary)]">
        {hasExecuted
          ? 'Consulta ejecutada en el archivero local. Pulsa "Comprobar" abajo para validar tu resultado.'
          : 'Escribe tu consulta NoSQL y pulsa "Ejecutar consulta" para ver las fichas del simulador local.'}
      </p>

      <NoSqlPlayground
        compact
        resetKey={exercise.id}
        initialQuery={exercise.initialQuery}
        disabled={disabled}
        onResult={onResult}
      />
    </div>
  );
}
