import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MockHttpRunner } from '@/core/runners/mockHttp/mockHttpRunner';
import { HttpRequestExerciseSchema, type HttpRequestExercise, type Lesson } from '../schema';
import { validateHttpRequest } from '../validator';
import { LessonPlayer } from '../LessonPlayer';

const SAMPLE_HTTP_EXERCISE: HttpRequestExercise = {
  id: 'api-test-e1',
  type: 'http_request',
  language: 'http',
  prompt: 'Envía un POST a /api/productos con {"nombre": "Queso", "precio": 9} y Content-Type JSON.',
  initialMethod: 'GET',
  initialPath: '/api/productos',
  initialHeaders: {},
  initialBody: '',
  expectedMethod: 'POST',
  expectedPath: '/api/productos',
  requiredHeaders: { 'Content-Type': 'application/json' },
  requiredBodyFields: ['nombre', 'precio'],
  expectedStatus: 201,
  expectedJsonIncludes: ['Queso'],
  hints: [
    'Cambia el método a POST.',
    'Añade la cabecera Content-Type: application/json.',
    'Escribe {"nombre": "Queso", "precio": 9} en el cuerpo.',
  ],
  feedbackCorrect: '¡Pedido registrado! La cocina creó el producto con 201 Created.',
  feedbackWrong: 'Revisa método POST, cabecera JSON y los campos nombre y precio.',
  xp: 15,
  solutionRequest: {
    method: 'POST',
    path: '/api/productos',
    headers: { 'Content-Type': 'application/json' },
    body: '{"nombre": "Queso", "precio": 9}',
  },
};

describe('http_request exercise schema, validator, and LessonPlayer integration', () => {
  it('validates schema and gives specific waiter/kitchen feedback for each failure type', async () => {
    expect(() => HttpRequestExerciseSchema.parse(SAMPLE_HTTP_EXERCISE)).not.toThrow();

    const runner = new MockHttpRunner();

    // 1. Wrong method
    const getRes = await runner.send({ method: 'GET', path: '/api/productos' });
    const wrongMethod = validateHttpRequest(
      SAMPLE_HTTP_EXERCISE,
      { method: 'GET', path: '/api/productos' },
      getRes
    );
    expect(wrongMethod.isCorrect).toBe(false);
    expect(wrongMethod.message).toContain('verbo GET');
    expect(wrongMethod.message).toContain('POST');

    // 2. Wrong path
    const wrongPathRes = await runner.send({ method: 'POST', path: '/api/otro' });
    const wrongPath = validateHttpRequest(
      SAMPLE_HTTP_EXERCISE,
      { method: 'POST', path: '/api/otro' },
      wrongPathRes
    );
    expect(wrongPath.isCorrect).toBe(false);
    expect(wrongPath.message).toContain('/api/productos');

    // 3. Missing header
    const noHeaderReq = {
      method: 'POST' as const,
      path: '/api/productos',
      headers: {},
      body: '{"nombre": "Queso", "precio": 9}',
    };
    const noHeaderRes = await runner.send(noHeaderReq);
    const missingHeader = validateHttpRequest(SAMPLE_HTTP_EXERCISE, noHeaderReq, noHeaderRes);
    expect(missingHeader.isCorrect).toBe(false);
    expect(missingHeader.message).toContain('Content-Type: application/json');

    // 4. Invalid JSON
    const badJsonReq = {
      method: 'POST' as const,
      path: '/api/productos',
      headers: { 'Content-Type': 'application/json' },
      body: '{nombre: mal}',
    };
    const badJsonRes = await runner.send(badJsonReq);
    const invalidJson = validateHttpRequest(SAMPLE_HTTP_EXERCISE, badJsonReq, badJsonRes);
    expect(invalidJson.isCorrect).toBe(false);
    expect(invalidJson.message).toContain('comanda JSON');

    // 5. Reference solution passes cleanly
    await runner.reset();
    const okRes = await runner.send(SAMPLE_HTTP_EXERCISE.solutionRequest);
    const ok = validateHttpRequest(
      SAMPLE_HTTP_EXERCISE,
      SAMPLE_HTTP_EXERCISE.solutionRequest,
      okRes
    );
    expect(ok.isCorrect).toBe(true);
  });

  it('works end-to-end inside LessonPlayer: fails on wrong method, retries, and succeeds on POST 201', async () => {
    const lesson: Lesson = {
      id: 'api-test-l1',
      courseId: 'apis-rest',
      unitId: 'api-u1',
      order: 1,
      title: 'Prueba HTTP',
      subtitle: 'Enviar peticiones reales al mock',
      conceptAnalogy: 'El mesero lleva tu pedido a la cocina.',
      estimatedMinutes: 3,
      xpReward: 20,
      isMiniProject: false,
      exercises: [SAMPLE_HTTP_EXERCISE],
    };

    render(<LessonPlayer lesson={lesson} isPracticeMode onExit={() => {}} />);

    // Wait for lazy HttpRequestExerciseView to render
    const sendBtn = await screen.findByRole('button', { name: /Enviar/i });

    // Send initial GET (wrong method) -> click Comprobar -> see waiter feedback
    fireEvent.click(sendBtn);
    expect(await screen.findByText('200 OK')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Comprobar/i }));
    expect(await screen.findByText(/verbo GET/i)).toBeInTheDocument();

    // Retry
    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    await screen.findByRole('button', { name: /Comprobar/i });

    // Switch method to POST, add Content-Type JSON, fill body, send & check
    fireEvent.change(screen.getByLabelText('Método HTTP'), { target: { value: 'POST' } });
    fireEvent.click(screen.getByRole('button', { name: /\+ Content-Type JSON/i }));
    fireEvent.change(screen.getByLabelText('Cuerpo JSON de la petición'), {
      target: { value: '{"nombre": "Queso", "precio": 9}' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));

    expect(await screen.findByText('201 Created')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Comprobar/i }));
    expect(await screen.findByText(/La cocina creó el producto con 201 Created/i)).toBeInTheDocument();
  });
});
