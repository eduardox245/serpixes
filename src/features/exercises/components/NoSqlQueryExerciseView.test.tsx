import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MockNoSqlRunner } from '@/core/runners/mockNoSql/mockNoSqlRunner';
import type { Lesson, NoSqlQueryExercise } from '../schema';
import { validateExercise } from '../validator';
import { LessonPlayer } from '../LessonPlayer';

const SAMPLE_NOSQL_EXERCISE: NoSqlQueryExercise = {
  id: 'nosql-test-ex-1',
  type: 'nosql_query',
  language: 'nosql',
  prompt: 'Busca los productos con precio mayor a 6 soles.',
  initialQuery: 'db.productos.find({})',
  requiredTokens: ['$gt'],
  expectedArrayLength: 3,
  expectedResultIncludes: ['Queso andino', 'Café pasado', 'Jugo de papaya'],
  solutionQuery: 'db.productos.find({ precio: { $gt: 6 } })',
  hints: [
    'Usa el operador $gt dentro del filtro de precio.',
    'Escribe { precio: { $gt: 6 } } dentro de find().',
    'Consulta completa: db.productos.find({ precio: { $gt: 6 } })',
  ],
  feedbackCorrect: '¡Exacto! Sacaste solo las 3 fichas con precio mayor a 6 soles.',
  feedbackWrong: 'Filtra usando { precio: { $gt: 6 } } para obtener solo los mayores a 6.',
  xp: 15,
};

const SAMPLE_LESSON: Lesson = {
  id: 'nosql-test-l1',
  courseId: 'nosql',
  unitId: 'nosql-u1',
  order: 1,
  title: 'Prueba NoSQL',
  subtitle: 'Consulta fichas flexibles con $gt.',
  conceptAnalogy: 'Un archivero de fichas flexibles donde cada ficha guarda sus datos.',
  estimatedMinutes: 3,
  xpReward: 20,
  isMiniProject: false,
  exercises: [SAMPLE_NOSQL_EXERCISE],
};

describe('nosql_query exercise type', () => {
  it('validates correct, syntax-error, missing-token, and wrong-result submissions', async () => {
    const runner = new MockNoSqlRunner();
    await runner.reset();

    // 1. Wrong filter (missing $gt)
    const wrongRes = await runner.execute('db.productos.find({})');
    const wrongVal = validateExercise(SAMPLE_NOSQL_EXERCISE, {
      type: 'nosql_query',
      query: 'db.productos.find({})',
      result: wrongRes,
    });
    expect(wrongVal.isCorrect).toBe(false);
    expect(wrongVal.message).toContain('$gt');

    // 2. Unsupported operator ($regex)
    const errRes = await runner.execute('db.productos.find({ nombre: { $regex: "Pan" } })');
    const errVal = validateExercise(SAMPLE_NOSQL_EXERCISE, {
      type: 'nosql_query',
      query: 'db.productos.find({ nombre: { $regex: "Pan" } })',
      result: errRes,
    });
    expect(errVal.isCorrect).toBe(false);
    expect(errVal.message).toContain('no incluye $regex');

    // 3. Correct solution
    const okRes = await runner.execute(SAMPLE_NOSQL_EXERCISE.solutionQuery);
    const okVal = validateExercise(SAMPLE_NOSQL_EXERCISE, {
      type: 'nosql_query',
      query: SAMPLE_NOSQL_EXERCISE.solutionQuery,
      result: okRes,
    });
    expect(okVal.isCorrect).toBe(true);
    runner.dispose();
  });

  it('runs inside LessonPlayer: fails on wrong query, shows Spanish feedback, and succeeds on retry', async () => {
    render(
      <LessonPlayer lesson={SAMPLE_LESSON} isPracticeMode onExit={vi.fn()} />
    );

    const textarea = await screen.findByLabelText(/Consulta NoSQL/i);
    const runBtn = screen.getByRole('button', { name: /Ejecutar consulta/i });

    // Run default wrong query (find({}))
    fireEvent.click(runBtn);
    await waitFor(() => {
      expect(screen.getByTestId('nosql-result-panel')).toBeTruthy();
    });

    const checkBtn = await screen.findByRole('button', { name: /Comprobar/i });
    fireEvent.click(checkBtn);

    await waitFor(() => {
      expect(screen.getByText(/\$gt/)).toBeTruthy();
    });

    // Retry with correct solution
    const retryBtn = await screen.findByRole('button', { name: /Intentar de nuevo/i });
    fireEvent.click(retryBtn);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Ejecutar consulta/i })).not.toBeDisabled();
    });

    fireEvent.change(textarea, {
      target: { value: SAMPLE_NOSQL_EXERCISE.solutionQuery },
    });
    fireEvent.click(screen.getByRole('button', { name: /Ejecutar consulta/i }));

    await waitFor(() => {
      expect(screen.getByTestId('nosql-result-panel').textContent).toContain(
        'Se encontraron 3 documento(s)'
      );
    });

    const checkBtn2 = await screen.findByRole('button', { name: /Comprobar/i });
    fireEvent.click(checkBtn2);

    await waitFor(() => {
      expect(screen.getByText(/Sacaste solo las 3 fichas/i)).toBeTruthy();
    });
  });
});
