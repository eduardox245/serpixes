import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getAllLessons } from '@content/catalog';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { LessonPlayer } from './LessonPlayer';
import type { Lesson } from './schema';

const miniLesson: Lesson = {
  id: 'test-lesson-1',
  courseId: 'fundamentos',
  unitId: 'u1',
  order: 1,
  title: 'Lección de prueba',
  subtitle: 'Verifica el flujo completo.',
  conceptAnalogy: 'Una variable es como una caja con etiqueta.',
  estimatedMinutes: 2,
  xpReward: 25,
  isMiniProject: false,
  exercises: [
    {
      id: 'test-ex-1',
      type: 'tap_fill',
      language: 'python',
      prompt: 'Comprueba si `puntos` es distinto de `0`.',
      codeTemplate: 'puntos ___ 0',
      options: ['!=', '=='],
      answer: '!=',
      expectedOutput: 'True',
      hints: ['El signo ! delante de = significa distinto de.'],
      feedbackCorrect: 'Exacto, `!=` comprueba desigualdad.',
      feedbackWrong: 'Asegúrate de escribir `!=`.',
      xp: 10,
    },
    {
      id: 'test-ex-2',
      type: 'multiple_choice',
      prompt: '¿Qué símbolo guarda un valor en una variable?',
      options: [
        { id: 'a', label: '=', explanation: 'Un solo igual guarda el valor.' },
        { id: 'b', label: '==', explanation: 'Dos iguales sirven para comparar.' },
      ],
      correctOptionId: 'a',
      hints: ['Es un solo signo igual.'],
      feedbackCorrect: 'Muy bien.',
      feedbackWrong: 'Usa un solo igual.',
      xp: 10,
    },
  ],
};

describe('LessonPlayer & 10 Sample Lessons', () => {
  beforeEach(() => {
    useSettingsStore.setState({ heartsEnabled: true, soundEnabled: false });
    useProgressStore.setState({
      xp: 0,
      dailyXp: 0,
      streakDays: 0,
      lastActiveDate: null,
      hearts: 5,
      maxHearts: 5,
      gems: 50,
      completedLessons: {},
      reviewQueue: {},
    });
  });

  it('provides at least 10 valid lessons covering all 8 exercise types', () => {
    const lessons = getAllLessons();
    expect(lessons.length).toBeGreaterThanOrEqual(10);

    const typesFound = new Set(lessons.flatMap((l) => l.exercises.map((e) => e.type)));
    expect(typesFound).toEqual(
      new Set([
        'tap_fill',
        'multiple_choice',
        'reorder',
        'predict_output',
        'find_bug',
        'type_code',
        'match_pairs',
        'mini_project',
      ])
    );
  });

  it('handles wrong answer (loses heart, shows feedback), retry, combo, and LessonSummary', async () => {
    const onExit = vi.fn();
    render(<LessonPlayer lesson={miniLesson} onExit={onExit} />);

    // Tap wrong option '=='
    fireEvent.click(screen.getByRole('button', { name: '==' }));
    fireEvent.click(screen.getByRole('button', { name: 'Comprobar' }));

    expect(await screen.findByText('Casi lo tienes')).toBeInTheDocument();
    expect(useProgressStore.getState().hearts).toBe(4);
    expect(useProgressStore.getState().reviewQueue['test-ex-1']).toBeDefined();

    // Retry and pick right option '!='
    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    fireEvent.click(screen.getByRole('button', { name: /Hueco 1 con ==/i }));
    fireEvent.click(screen.getByRole('button', { name: '!=' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Comprobar' }));

    expect(await screen.findByText('¡Correcto!')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Continuar' }));

    // Exercise 2: answer correctly -> triggers combo and summary
    const radios = await screen.findAllByRole('radio');
    fireEvent.click(radios[0]);
    fireEvent.click(await screen.findByRole('button', { name: 'Comprobar' }));
    expect(await screen.findByText('¡Correcto!')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Ver resumen' }));
    expect(await screen.findByText('¡Excelente trabajo!')).toBeInTheDocument();
    expect(screen.getByText('50%')).toBeInTheDocument(); // 1st try on 1 of 2 exercises
    expect(useProgressStore.getState().completedLessons['test-lesson-1']).toBeDefined();
  });

  it('does not lose hearts in practice mode', async () => {
    render(<LessonPlayer lesson={miniLesson} isPracticeMode onExit={() => {}} />);

    expect(screen.getByText('Sin vidas')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '==' }));
    fireEvent.click(screen.getByRole('button', { name: 'Comprobar' }));

    expect(await screen.findByText('Casi lo tienes')).toBeInTheDocument();
    expect(useProgressStore.getState().hearts).toBe(5);
  });
});
