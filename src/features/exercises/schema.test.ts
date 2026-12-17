import { describe, expect, it } from 'vitest';
import { COURSES } from '@content/catalog';
import { CourseSchema, ExerciseSchema } from './schema';

describe('Exercise and Curriculum Zod Schemas', () => {
  it('validates the entire curriculum catalog without errors', () => {
    expect(COURSES.length).toBeGreaterThanOrEqual(6);
    for (const course of COURSES) {
      expect(() => CourseSchema.parse(course)).not.toThrow();
    }
  });

  it('validates all 8 supported exercise types', () => {
    const samples = [
      {
        id: 'ex-tap',
        type: 'tap_fill',
        language: 'python',
        prompt: 'Completa el operador de desigualdad.',
        codeTemplate: 'a ___ b',
        options: ['!=', '=='],
        answer: '!=',
        hints: ['Significa distinto de.'],
        feedbackCorrect: 'Correcto, != verifica desigualdad.',
        feedbackWrong: 'Asegúrate de elegir != para comparar desigualdad.',
      },
      {
        id: 'ex-mc',
        type: 'multiple_choice',
        prompt: '¿Qué es una variable?',
        options: [
          { id: 'a', label: 'Una caja con etiqueta', explanation: 'Guarda un valor con nombre.' },
          { id: 'b', label: 'Un monitor', explanation: 'Eso es hardware.' },
        ],
        correctOptionId: 'a',
        hints: ['Piensa en la analogía de la caja.'],
        feedbackCorrect: 'Exacto.',
        feedbackWrong: 'Recuerda que una variable guarda un valor con etiqueta.',
      },
      {
        id: 'ex-reorder',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos.',
        items: ['Paso 2', 'Paso 1'],
        correctOrder: ['Paso 1', 'Paso 2'],
        hints: ['Empieza por el paso 1.'],
        feedbackCorrect: 'Bien ordenado.',
        feedbackWrong: 'Revisa qué paso ocurre primero.',
      },
      {
        id: 'ex-predict',
        type: 'predict_output',
        language: 'python',
        prompt: '¿Qué imprime?',
        code: 'print(2 + 3)',
        options: ['5', '23'],
        correctOutput: '5',
        hints: ['Es una suma de números.'],
        feedbackCorrect: 'Exacto, imprime 5.',
        feedbackWrong: 'Como no hay comillas, Python suma ambos números.',
      },
      {
        id: 'ex-bug',
        type: 'find_bug',
        language: 'python',
        prompt: 'Encuentra la línea con error.',
        lines: ['x = 5', 'prnt(x)'],
        bugLineIndex: 1,
        fixedLine: 'print(x)',
        hints: ['Mira cómo está escrito print.'],
        feedbackCorrect: 'Bien visto.',
        feedbackWrong: 'Revisa la segunda línea: falta una letra en print.',
      },
      {
        id: 'ex-type',
        type: 'type_code',
        language: 'javascript',
        prompt: 'Imprime Hola.',
        starterCode: '',
        solutionCode: 'console.log("Hola");',
        tests: [{ id: 't1', description: 'Imprime Hola', expectedStdout: 'Hola' }],
        hints: ['Usa console.log()'],
        feedbackCorrect: 'Excelente.',
        feedbackWrong: 'Asegúrate de usar console.log("Hola").',
      },
      {
        id: 'ex-match',
        type: 'match_pairs',
        prompt: 'Une concepto con analogía.',
        pairs: [
          { id: 'p1', left: 'Variable', right: 'Caja con etiqueta' },
          { id: 'p2', left: 'Función', right: 'Receta de cocina' },
        ],
        hints: ['Cada analogía corresponde a su concepto.'],
        feedbackCorrect: 'Todas las parejas coinciden.',
        feedbackWrong: 'Intenta relacionar cada término con su ejemplo cotidiano.',
      },
      {
        id: 'ex-mini',
        type: 'mini_project',
        language: 'python',
        prompt: 'Construye un programa que salude usando tu nombre.',
        title: 'Saludo personalizado',
        brief: 'Guarda tu nombre en una variable y muéstralo con print.',
        starterCode: '',
        solutionCode: 'nombre = "Ana"\nprint(nombre)',
        checklist: ['Crear variable nombre', 'Mostrarla con print'],
        hints: ['Usa = para guardar y print() para mostrar.'],
        feedbackCorrect: 'Completaste tu primer mini proyecto.',
        feedbackWrong: 'Verifica que creaste la variable y la imprimiste.',
      },
    ];

    for (const sample of samples) {
      expect(() => ExerciseSchema.parse(sample)).not.toThrow();
    }
  });

  it('rejects exercises with more than 3 progressive hints', () => {
    const result = ExerciseSchema.safeParse({
      id: 'ex-too-many-hints',
      type: 'predict_output',
      language: 'python',
      prompt: '¿Qué imprime?',
      code: 'print(1)',
      options: ['1', '2'],
      correctOutput: '1',
      hints: ['Pista 1', 'Pista 2', 'Pista 3', 'Pista 4'],
      feedbackCorrect: 'Bien.',
      feedbackWrong: 'Revisa el valor dentro de print.',
    });
    expect(result.success).toBe(false);
  });
});
