import type {
  MockHttpRequest,
  MockHttpResponse,
} from '@/core/runners/mockHttp/mockHttpTypes';
import type { HttpRequestExercise } from '../schema';
import { HttpRequestPlayground } from './HttpRequestPlayground';

interface HttpRequestExerciseViewProps {
  exercise: HttpRequestExercise;
  disabled: boolean;
  hasSent: boolean;
  onResult: (request: MockHttpRequest, response: MockHttpResponse) => void;
}

export function HttpRequestExerciseView({
  exercise,
  disabled,
  hasSent,
  onResult,
}: HttpRequestExerciseViewProps) {
  return (
    <div className="space-y-3 min-w-0">
      <p className="text-xs font-bold text-[var(--text-secondary)]">
        {hasSent
          ? 'Respuesta recibida del servidor simulado. Pulsa "Comprobar" abajo para validar tu petición.'
          : 'Configura el método, la ruta, las cabeceras o el cuerpo JSON y pulsa "Enviar" para probar contra el servidor local.'}
      </p>

      <HttpRequestPlayground
        compact
        resetKey={exercise.id}
        initialMethod={exercise.initialMethod}
        initialPath={exercise.initialPath}
        initialHeaders={exercise.initialHeaders}
        initialBody={exercise.initialBody}
        disabled={disabled}
        onResult={onResult}
      />
    </div>
  );
}
