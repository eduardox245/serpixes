import { describe, expect, it } from 'vitest';
import type {
  FindBugExercise,
  MatchPairsExercise,
  MiniProjectExercise,
  MultipleChoiceExercise,
  PredictOutputExercise,
  ReorderExercise,
  TapFillExercise,
  TypeCodeExercise,
} from './schema';
import { simulateBasicOutput, validateExercise } from './validator';

describe('Exercise Validators (all 8 types)', () => {
  it('validates tap_fill with single and multiple blanks and whitespace normalization', () => {
    const ex: TapFillExercise = {
      id: 'tf-1',
      type: 'tap_fill',
      language: 'python',
      prompt: 'Comprueba desigualdad.',
      codeTemplate: 'puntos ___ 0',
      options: ['!=', '=='],
      answer: '!=',
      expectedOutput: 'True',
      hints: ['Usa !=.'],
      feedbackCorrect: 'Bien hecho.',
      feedbackWrong: 'Asegúrate de escribir !=.',
      xp: 10,
    };

    const ok = validateExercise(ex, { type: 'tap_fill', filled: [' != '] });
    expect(ok.isCorrect).toBe(true);
    expect(ok.output).toBe('True');

    const fail = validateExercise(ex, { type: 'tap_fill', filled: ['=='] });
    expect(fail.isCorrect).toBe(false);
    expect(fail.message).toContain('!=');
  });

  it('validates multiple_choice and returns option-specific explanation', () => {
    const ex: MultipleChoiceExercise = {
      id: 'mc-1',
      type: 'multiple_choice',
      prompt: '¿Qué es una variable?',
      options: [
        { id: 'a', label: 'Caja con etiqueta', explanation: 'Guarda un dato con nombre.' },
        { id: 'b', label: 'Monitor', explanation: 'Eso es pantalla física.' },
      ],
      correctOptionId: 'a',
      hints: ['Piensa en guardar datos.'],
      feedbackCorrect: 'Exacto.',
      feedbackWrong: 'Recuerda la analogía de la caja.',
      xp: 10,
    };

    const ok = validateExercise(ex, { type: 'multiple_choice', selectedOptionId: 'a' });
    expect(ok.isCorrect).toBe(true);
    expect(ok.message).toContain('Guarda un dato');

    const fail = validateExercise(ex, { type: 'multiple_choice', selectedOptionId: 'b' });
    expect(fail.isCorrect).toBe(false);
    expect(fail.message).toContain('pantalla física');
  });

  it('validates reorder sequence', () => {
    const ex: ReorderExercise = {
      id: 'ro-1',
      type: 'reorder',
      language: 'pseudocode',
      prompt: 'Ordena los pasos.',
      items: ['Paso 2', 'Paso 1'],
      correctOrder: ['Paso 1', 'Paso 2'],
      hints: ['Empieza por el 1.'],
      feedbackCorrect: 'Orden correcto.',
      feedbackWrong: 'Revisa cuál paso va primero.',
      xp: 10,
    };

    expect(validateExercise(ex, { type: 'reorder', order: ['Paso 1', 'Paso 2'] }).isCorrect).toBe(true);
    expect(validateExercise(ex, { type: 'reorder', order: ['Paso 2', 'Paso 1'] }).isCorrect).toBe(false);
  });

  it('validates predict_output with normalized line endings', () => {
    const ex: PredictOutputExercise = {
      id: 'po-1',
      type: 'predict_output',
      language: 'python',
      prompt: '¿Qué imprime?',
      code: 'print("A")\nprint("B")',
      options: ['A\nB', 'B\nA'],
      correctOutput: 'A\nB',
      hints: ['De arriba hacia abajo.'],
      feedbackCorrect: 'Exacto.',
      feedbackWrong: 'Ejecuta línea por línea.',
      xp: 10,
    };

    expect(validateExercise(ex, { type: 'predict_output', selectedOutput: 'A\r\nB' }).isCorrect).toBe(true);
    expect(validateExercise(ex, { type: 'predict_output', selectedOutput: 'B\nA' }).isCorrect).toBe(false);
  });

  it('validates find_bug by line index', () => {
    const ex: FindBugExercise = {
      id: 'fb-1',
      type: 'find_bug',
      language: 'python',
      prompt: 'Toca la línea con error.',
      lines: ['x = 1', 'prnt(x)'],
      bugLineIndex: 1,
      fixedLine: 'print(x)',
      hints: ['Mira la línea 2.'],
      feedbackCorrect: 'Buen ojo.',
      feedbackWrong: 'Fíjate en la palabra prnt.',
      xp: 10,
    };

    expect(validateExercise(ex, { type: 'find_bug', selectedLineIndex: 1 }).isCorrect).toBe(true);
    expect(validateExercise(ex, { type: 'find_bug', selectedLineIndex: 0 }).isCorrect).toBe(false);
  });

  it('validates match_pairs when all pairs match', () => {
    const ex: MatchPairsExercise = {
      id: 'mp-1',
      type: 'match_pairs',
      prompt: 'Une cada concepto.',
      pairs: [
        { id: 'p1', left: 'Variable', right: 'Caja con etiqueta' },
        { id: 'p2', left: 'Lista', right: 'Lista de compras' },
      ],
      hints: ['Asocia cada analogía.'],
      feedbackCorrect: 'Todas coinciden.',
      feedbackWrong: 'Revisa las parejas.',
      xp: 10,
    };

    expect(
      validateExercise(ex, {
        type: 'match_pairs',
        matchedPairs: { p1: 'Caja con etiqueta', p2: 'Lista de compras' },
      }).isCorrect
    ).toBe(true);

    expect(
      validateExercise(ex, {
        type: 'match_pairs',
        matchedPairs: { p1: 'Lista de compras', p2: 'Caja con etiqueta' },
      }).isCorrect
    ).toBe(false);
  });

  it('validates type_code using basic output simulation and assertions', () => {
    const ex: TypeCodeExercise = {
      id: 'tc-1',
      type: 'type_code',
      language: 'python',
      prompt: 'Guarda nombre = "Ana" y saluda.',
      starterCode: '',
      solutionCode: 'nombre = "Ana"\nprint(f"Hola {nombre}")',
      tests: [
        { id: 't1', description: 'Imprime Hola Ana', expectedStdout: 'Hola Ana' },
        { id: 't2', description: 'Usa variable nombre', assertionCode: 'nombre' },
      ],
      hints: ['Usa print() y f-string.'],
      feedbackCorrect: 'Excelente código.',
      feedbackWrong: 'Asegúrate de imprimir Hola Ana.',
      xp: 15,
    };

    expect(simulateBasicOutput('nombre = "Ana"\nprint(f"Hola {nombre}")')).toBe('Hola Ana');

    const ok = validateExercise(ex, {
      type: 'type_code',
      code: 'nombre = "Ana"\nprint(f"Hola {nombre}")',
    });
    expect(ok.isCorrect).toBe(true);
    expect(ok.output).toBe('Hola Ana');

    const fail = validateExercise(ex, {
      type: 'type_code',
      code: 'print("Otro")',
    });
    expect(fail.isCorrect).toBe(false);
  });

  it('validates mini_project requiring checklist completion and passing tests', () => {
    const ex: MiniProjectExercise = {
      id: 'proj-1',
      type: 'mini_project',
      language: 'python',
      prompt: 'Crea un saludo personalizado.',
      title: 'Tarjeta de saludo',
      brief: 'Crea una variable nombre y muéstrala con print().',
      starterCode: '',
      solutionCode: 'nombre = "Leo"\nprint(nombre)',
      checklist: ['Crear variable nombre', 'Mostrarla con print()'],
      tests: [{ id: 't1', description: 'Usa print', assertionCode: 'print(' }],
      hints: ['Escribe nombre = "Leo" y luego print(nombre).'],
      feedbackCorrect: 'Mini proyecto completado.',
      feedbackWrong: 'Asegúrate de incluir print().',
      xp: 25,
    };

    const missingChecklist = validateExercise(ex, {
      type: 'mini_project',
      code: 'nombre = "Leo"\nprint(nombre)',
      checkedItems: [0],
    });
    expect(missingChecklist.isCorrect).toBe(false);
    expect(missingChecklist.message).toContain('lista de verificación');

    const ok = validateExercise(ex, {
      type: 'mini_project',
      code: 'nombre = "Leo"\nprint(nombre)',
      checkedItems: [0, 1],
    });
    expect(ok.isCorrect).toBe(true);
  });
});
