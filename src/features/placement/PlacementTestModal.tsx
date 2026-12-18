import { useState } from 'react';
import { CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { COURSES } from '@content/catalog';
import { useProgressStore } from '@/core/store/useProgressStore';
import { soundEngine } from '@/shared/audio/soundEngine';
import { Button } from '@/shared/components/Button';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { useToastStore } from '@/shared/components/useToastStore';

interface PlacementQuestion {
  id: string;
  level: 1 | 2 | 3;
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
}

const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    id: 'pq-1',
    level: 1,
    prompt: '¿Qué es un algoritmo en programación?',
    options: [
      'Una lista ordenada de pasos claros para resolver una tarea.',
      'Un cable especial dentro de la computadora.',
      'Un número que nunca cambia.',
    ],
    correctIndex: 0,
  },
  {
    id: 'pq-2',
    level: 1,
    prompt: '¿Qué muestra este código en pantalla?',
    code: 'pan = 3\nleche = 5\nprint(pan + leche)',
    options: ['8', '35', 'pan + leche'],
    correctIndex: 0,
  },
  {
    id: 'pq-3',
    level: 1,
    prompt: '¿Cuál de estas líneas guarda un texto correctamente en Python?',
    options: ['cliente = "Rosa"', 'cliente = Rosa', '1cliente = "Rosa"'],
    correctIndex: 0,
  },
  {
    id: 'pq-4',
    level: 2,
    prompt: '¿Qué imprime este f-string?',
    code: 'vuelto = 6\nprint(f"Vuelto: S/ {vuelto}")',
    options: ['Vuelto: S/ 6', 'Vuelto: S/ {vuelto}', 'f"Vuelto: S/ 6"'],
    correctIndex: 0,
  },
  {
    id: 'pq-5',
    level: 2,
    prompt: '¿Qué imprime esta decisión en Python?',
    code: 'dinero = 10\nif dinero >= 15:\n    print("Alcanza")\nelse:\n    print("Falta")',
    options: ['Falta', 'Alcanza', 'Alcanza y Falta'],
    correctIndex: 0,
  },
  {
    id: 'pq-6',
    level: 2,
    prompt: 'En `compras = ["pan", "leche", "café"]`, ¿qué devuelve `compras[0]`?',
    options: ['"pan"', '"leche"', '0'],
    correctIndex: 0,
  },
  {
    id: 'pq-7',
    level: 3,
    prompt: '¿Qué imprime este bucle `for`?',
    code: 'for p in ["arroz", "pollo"]:\n    print(p)',
    options: ['arroz y debajo pollo', 'p y debajo p', 'Nada, da error'],
    correctIndex: 0,
  },
  {
    id: 'pq-8',
    level: 3,
    prompt: 'En un bucle `while turnos > 0:`, ¿qué evita un bucle infinito?',
    options: [
      'Reducir `turnos` en cada vuelta (`turnos = turnos - 1`).',
      'Dejar `turnos` sin cambios.',
      'Aumentar `turnos` en cada vuelta.',
    ],
    correctIndex: 0,
  },
  {
    id: 'pq-9',
    level: 3,
    prompt: '¿Qué devuelve `calcular_vuelto(50, 32)`?',
    code: 'def calcular_vuelto(pago, gasto):\n    return pago - gasto',
    options: ['18', '82', 'Nada, porque falta print()'],
    correctIndex: 0,
  },
];

interface PlacementTestModalProps {
  open: boolean;
  onClose: () => void;
}

export function PlacementTestModal({ open, onClose }: PlacementTestModalProps) {
  const skipLessonsByPlacement = useProgressStore((s) => s.skipLessonsByPlacement);
  const setActiveCourse = useProgressStore((s) => s.setActiveCourse);
  const pushToast = useToastStore((s) => s.push);

  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const resetAndClose = () => {
    setStepIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setFinished(false);
    onClose();
  };

  const currentQ = PLACEMENT_QUESTIONS[stepIndex];

  const handleNext = () => {
    if (selectedOption === null) return;
    soundEngine.tap();
    const isRight = selectedOption === currentQ.correctIndex;
    const nextCorrect = correctCount + (isRight ? 1 : 0);
    setCorrectCount(nextCorrect);
    setSelectedOption(null);

    if (stepIndex + 1 >= PLACEMENT_QUESTIONS.length) {
      setFinished(true);
    } else {
      setStepIndex((i) => i + 1);
    }
  };

  const getRecommendation = () => {
    const fundCourse = COURSES.find((c) => c.id === 'fundamentos');
    const pyCourse = COURSES.find((c) => c.id === 'python');
    const fundU1 = fundCourse?.units[0]?.lessons.map((l) => l.id) ?? [];
    const fundU2 = fundCourse?.units[1]?.lessons.map((l) => l.id) ?? [];
    const pyU1 = pyCourse?.units[0]?.lessons.map((l) => l.id) ?? [];

    if (correctCount >= 8) {
      return {
        label: 'Nivel intermedio en Python',
        description:
          'Dominas Fundamentos y la Unidad 1 de Python. Puedes saltar directo a Python Unidad 2 (bucles y funciones).',
        skipIds: [...fundU1, ...fundU2, ...pyU1],
        targetCourse: 'python',
      };
    }
    if (correctCount >= 6) {
      return {
        label: 'Listo para Python desde cero',
        description:
          'Ya conoces bien las bases de lógica y programación. Puedes saltar Fundamentos y empezar directo en Python Unidad 1.',
        skipIds: [...fundU1, ...fundU2],
        targetCourse: 'python',
      };
    }
    if (correctCount >= 4) {
      return {
        label: 'Bases iniciales claras',
        description:
          'Ya manejas algoritmos, variables y cuentas básicas. Puedes saltar Fundamentos Unidad 1 y empezar en la Unidad 2.',
        skipIds: [...fundU1],
        targetCourse: 'fundamentos',
      };
    }
    return {
      label: 'Mejor empezar desde cero',
      description:
        'Te recomendamos iniciar en la Lección 1 de Fundamentos para construir una base súper sólida paso a paso.',
      skipIds: [] as string[],
      targetCourse: 'fundamentos',
    };
  };

  const rec = getRecommendation();

  const handleApplyPlacement = () => {
    if (rec.skipIds.length > 0) {
      skipLessonsByPlacement(rec.skipIds);
      setActiveCourse(rec.targetCourse);
      pushToast(
        `¡Listo! Se marcaron ${rec.skipIds.length} lecciones como dominadas.`,
        'success'
      );
    } else {
      setActiveCourse('fundamentos');
    }
    resetAndClose();
  };

  return (
    <Modal
      open={open}
      onClose={resetAndClose}
      title="Prueba de nivel inicial (opcional)"
    >
      {!finished ? (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-extrabold text-[var(--text-muted)]">
              <span>
                Pregunta {stepIndex + 1} de {PLACEMENT_QUESTIONS.length}
              </span>
              <span>Sin límite de tiempo</span>
            </div>
            <ProgressBar
              value={((stepIndex + 1) / PLACEMENT_QUESTIONS.length) * 100}
              label={`Pregunta ${stepIndex + 1} de ${PLACEMENT_QUESTIONS.length}`}
            />
          </div>

          <p className="text-sm sm:text-base font-extrabold text-[var(--text-primary)] leading-snug">
            {currentQ.prompt}
          </p>

          {currentQ.code && (
            <pre className="p-3 rounded-xl bg-[var(--bg-code)] text-[var(--text-code)] font-mono text-xs sm:text-sm overflow-x-auto">
              <code>{currentQ.code}</code>
            </pre>
          )}

          <div className="space-y-2">
            {currentQ.options.map((opt, idx) => {
              const selected = selectedOption === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedOption(idx)}
                  aria-pressed={selected}
                  className={[
                    'w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all cursor-pointer min-h-[48px]',
                    selected
                      ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]',
                  ].join(' ')}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={resetAndClose}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              className="flex-1"
              disabled={selectedOption === null}
              onClick={handleNext}
            >
              {stepIndex + 1 === PLACEMENT_QUESTIONS.length ? 'Ver resultado' : 'Siguiente'}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-center">
          <Mascot mood={correctCount >= 6 ? 'celebrating' : 'happy'} size={68} className="mx-auto" />
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {correctCount} de {PLACEMENT_QUESTIONS.length} aciertos
              </span>
            </p>
            <h3 className="text-lg font-extrabold">{rec.label}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{rec.description}</p>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <Button variant="primary" fullWidth onClick={handleApplyPlacement}>
              {rec.skipIds.length > 0 ? (
                <>
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Saltar {rec.skipIds.length} lecciones dominadas</span>
                </>
              ) : (
                <>
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Empezar desde la Lección 1</span>
                </>
              )}
            </Button>
            {rec.skipIds.length > 0 && (
              <Button variant="secondary" fullWidth onClick={resetAndClose}>
                Prefiero empezar desde el principio
              </Button>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
