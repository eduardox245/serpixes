import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MockExpressRunner } from '@/core/runners/mockExpress/mockExpressRunner';
import type { ExpressHandlerExercise, Lesson } from '../schema';
import { validateExercise } from '../validator';
import { LessonPlayer } from '../LessonPlayer';
import { ExpressPlayground } from './ExpressPlayground';

const SAMPLE_EXPRESS_EXERCISE: ExpressHandlerExercise = {
  id: 'exp-test-ex-1',
  type: 'express_handler',
  language: 'express',
  prompt: 'Crea una ruta GET /api/bodega/:id que devuelva el id en JSON y 404 para otras rutas.',
  starterCode: `app.get('/api/bodega/:id', (req, res) => {\n  res.json({ id: 'mal' });\n});`,
  solutionCode: `app.get('/api/bodega/:id', (req, res) => {\n  res.status(200).json({ id: req.params.id });\n});`,
  requiredTokens: ['req.params.id'],
  testCases: [
    {
      id: 'tc-1',
      description: 'Devuelve el parámetro :id recibido en la URL',
      request: { method: 'GET', path: '/api/bodega/42' },
      expectedStatus: 200,
      expectedJsonIncludes: ['"42"'],
    },
    {
      id: 'tc-2',
      description: 'Devuelve 404 para rutas no registradas',
      request: { method: 'GET', path: '/api/otra' },
      expectedStatus: 404,
    },
  ],
  hints: [
    'Lee el parámetro dinámico con `req.params.id`.',
    'Devuelve `{ id: req.params.id }` dentro de `res.json(...)`.',
    'Solución: `app.get("/api/bodega/:id", (req, res) => res.json({ id: req.params.id }));`',
  ],
  feedbackCorrect: '¡Exacto! Tu recepción leyó el número de puerta con `req.params.id`.',
  feedbackWrong: 'Usa `req.params.id` dentro de `res.json({ id: req.params.id })`.',
  xp: 15,
};

const SAMPLE_LESSON: Lesson = {
  id: 'exp-test-l1',
  courseId: 'node-express',
  unitId: 'exp-u1',
  order: 1,
  title: 'Prueba Express',
  subtitle: 'Lee parámetros dinámicos en la recepción.',
  conceptAnalogy: 'Express es la recepción de un edificio que dirige cada pedido a su oficina.',
  estimatedMinutes: 3,
  xpReward: 20,
  isMiniProject: false,
  exercises: [SAMPLE_EXPRESS_EXERCISE],
};

describe('ExpressPlayground & express_handler exercise type', () => {
  it('renders ExpressPlayground in Sandbox mode and executes default GET request', async () => {
    render(<ExpressPlayground />);
    expect(screen.getByLabelText(/Código Express/i)).toBeTruthy();
    expect(screen.getByLabelText(/Método HTTP de prueba/i)).toBeTruthy();
    expect(screen.getByLabelText(/Ruta de prueba/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Ejecutar petición/i }));
    await waitFor(() => {
      expect(screen.getByTestId('express-result-panel').textContent).toContain('Hola Rosa');
    });
  });

  it('validates starterCode as failing and solutionCode as passing', async () => {
    const runner = new MockExpressRunner();
    const reqs = SAMPLE_EXPRESS_EXERCISE.testCases.map((tc) => tc.request);

    const badRun = await runner.run(SAMPLE_EXPRESS_EXERCISE.starterCode, reqs);
    const badVal = validateExercise(SAMPLE_EXPRESS_EXERCISE, {
      type: 'express_handler',
      code: SAMPLE_EXPRESS_EXERCISE.starterCode,
      runResult: badRun,
    });
    expect(badVal.isCorrect).toBe(false);
    expect(badVal.message).toContain('req.params.id');

    const okRun = await runner.run(SAMPLE_EXPRESS_EXERCISE.solutionCode, reqs);
    const okVal = validateExercise(SAMPLE_EXPRESS_EXERCISE, {
      type: 'express_handler',
      code: SAMPLE_EXPRESS_EXERCISE.solutionCode,
      runResult: okRun,
    });
    expect(okVal.isCorrect).toBe(true);
    expect(okVal.passedTests?.every((t) => t.passed)).toBe(true);
  });

  it('runs inside LessonPlayer: fails on starter code, shows feedback, and passes on retry', async () => {
    render(<LessonPlayer lesson={SAMPLE_LESSON} isPracticeMode onExit={vi.fn()} />);

    const editor = await screen.findByLabelText(/Código Express/i);
    fireEvent.click(screen.getByRole('button', { name: /Probar rutas/i }));

    await waitFor(() => {
      expect(screen.getByTestId('express-result-panel').textContent).toContain('mal');
    });

    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Intentar de nuevo/i })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Probar rutas/i })).not.toBeDisabled();
    });
    fireEvent.change(editor, { target: { value: SAMPLE_EXPRESS_EXERCISE.solutionCode } });
    fireEvent.click(screen.getByRole('button', { name: /Probar rutas/i }));

    await waitFor(() => {
      expect(screen.getByTestId('express-result-panel').textContent).toContain('"42"');
    });

    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/Tu recepción leyó el número de puerta/i)).toBeTruthy();
    });
  });
});
