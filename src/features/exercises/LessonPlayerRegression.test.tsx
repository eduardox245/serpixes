import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { Exercise, Lesson } from './schema';

// Mock CodeMirrorEditor as a simple controlled textarea so type_code tests run fast and deterministically
vi.mock('./components/CodeMirrorEditor', () => ({
  CodeMirrorEditor: ({
    value,
    onChange,
    language,
    readOnly,
  }: {
    value: string;
    onChange: (val: string) => void;
    language: string;
    readOnly?: boolean;
  }) => (
    <textarea
      aria-label={`Editor ${language}`}
      value={value}
      disabled={readOnly}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}));

// Mock runCode so all 5 type_code languages return deterministic stdout matching student code
vi.mock('@/core/runners', () => ({
  runCode: vi.fn(async ({ code }: { code: string }) => ({
    ok: true,
    stdout: code.includes('OK_SOL') ? 'OK' : 'WRONG',
    stderr: '',
    durationMs: 1,
  })),
}));

import { LessonPlayer } from './LessonPlayer';

function makeLesson(exercises: Exercise[]): Lesson {
  return {
    id: 'reg-lesson',
    courseId: 'fundamentos',
    unitId: 'fund-u1',
    order: 1,
    title: 'Regresión de editores',
    subtitle: 'Comprueba retención al reintentar y reinicio al avanzar.',
    conceptAnalogy: 'Un cuaderno que conserva tu borrador al corregir y abre hoja nueva al avanzar.',
    estimatedMinutes: 3,
    xpReward: 20,
    isMiniProject: false,
    exercises,
  };
}

describe('LessonPlayer key={exercise.id} regression suite', () => {
  it.each(['python', 'javascript', 'typescript', 'sql', 'html'] as const)(
    'type_code (%s): preserves student code on fail+retry and resets editor on next exercise',
    async (lang) => {
      const ex1: Exercise = {
        id: `reg-tc-${lang}-1`,
        type: 'type_code',
        language: lang,
        prompt: `Ejercicio 1 (${lang})`,
        starterCode: `starter_${lang}_1`,
        solutionCode: `OK_SOL_${lang}_1`,
        tests: [{ id: 't1', description: 'Salida OK', expectedStdout: 'OK' }],
        hints: ['Pista 1'],
        feedbackCorrect: '¡Bien!',
        feedbackWrong: 'Intenta otra vez.',
        xp: 10,
      };
      const ex2: Exercise = {
        id: `reg-tc-${lang}-2`,
        type: 'type_code',
        language: lang,
        prompt: `Ejercicio 2 (${lang})`,
        starterCode: `starter_${lang}_2`,
        solutionCode: `OK_SOL_${lang}_2`,
        tests: [{ id: 't2', description: 'Salida OK', expectedStdout: 'OK' }],
        hints: ['Pista 2'],
        feedbackCorrect: '¡Bien 2!',
        feedbackWrong: 'Intenta otra vez.',
        xp: 10,
      };

      render(<LessonPlayer lesson={makeLesson([ex1, ex2])} isPracticeMode onExit={vi.fn()} />);

      const editor1 = (await screen.findByLabelText(`Editor ${lang}`)) as HTMLTextAreaElement;
      expect(editor1.value).toBe(`starter_${lang}_1`);

      // Edit to a wrong value and submit
      fireEvent.change(editor1, { target: { value: `my_wrong_${lang}` } });
      fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /Intentar de nuevo/i })).toBeTruthy();
      });

      // Retry -> student's edited code MUST be preserved
      fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
      await waitFor(() => {
        expect(screen.getByLabelText(`Editor ${lang}`)).not.toBeDisabled();
      });
      expect((screen.getByLabelText(`Editor ${lang}`) as HTMLTextAreaElement).value).toBe(
        `my_wrong_${lang}`
      );

      // Fix code, pass, and advance to exercise 2 -> editor MUST reset to starter_2
      fireEvent.change(screen.getByLabelText(`Editor ${lang}`), {
        target: { value: `OK_SOL_${lang}_1` },
      });
      fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
      fireEvent.click(await screen.findByRole('button', { name: /Continuar/i }));

      await waitFor(() => {
        expect((screen.getByLabelText(`Editor ${lang}`) as HTMLTextAreaElement).value).toBe(
          `starter_${lang}_2`
        );
      });
    }
  );

  it('http_request: preserves student path on fail+retry and resets on next exercise', async () => {
    const ex1: Exercise = {
      id: 'reg-http-1',
      type: 'http_request',
      language: 'http',
      prompt: 'HTTP 1',
      initialMethod: 'GET',
      initialPath: '/api/productos',
      expectedMethod: 'GET',
      expectedPath: '/api/estado',
      expectedStatus: 200,
      solutionRequest: { method: 'GET', path: '/api/estado' },
      hints: ['Usa /api/estado'],
      feedbackCorrect: '¡Bien HTTP 1!',
      feedbackWrong: 'Ruta incorrecta.',
      xp: 10,
    };
    const ex2: Exercise = {
      id: 'reg-http-2',
      type: 'http_request',
      language: 'http',
      prompt: 'HTTP 2',
      initialMethod: 'GET',
      initialPath: '/api/pedidos',
      expectedMethod: 'GET',
      expectedPath: '/api/productos',
      expectedStatus: 200,
      solutionRequest: { method: 'GET', path: '/api/productos' },
      hints: ['Usa /api/productos'],
      feedbackCorrect: '¡Bien HTTP 2!',
      feedbackWrong: 'Ruta incorrecta.',
      xp: 10,
    };

    render(<LessonPlayer lesson={makeLesson([ex1, ex2])} isPracticeMode onExit={vi.fn()} />);

    const pathInput = (await screen.findByLabelText(/Ruta de la petición/i)) as HTMLInputElement;
    fireEvent.change(pathInput, { target: { value: '/api/equivocada' } });
    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));
    await waitFor(() => {
      expect(screen.getByTestId('http-response-panel')).toBeTruthy();
    });

    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Intentar de nuevo/i }));
    await waitFor(() => {
      expect(screen.getByLabelText(/Ruta de la petición/i)).not.toBeDisabled();
    });

    // Preserved after retry
    expect((screen.getByLabelText(/Ruta de la petición/i) as HTMLInputElement).value).toBe(
      '/api/equivocada'
    );

    // Fix & advance -> resets to ex2 initialPath
    fireEvent.change(screen.getByLabelText(/Ruta de la petición/i), {
      target: { value: '/api/estado' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));
    await waitFor(() => {
      expect(screen.getByTestId('http-response-panel').textContent).toContain('200');
    });
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Continuar/i }));

    await waitFor(() => {
      expect((screen.getByLabelText(/Ruta de la petición/i) as HTMLInputElement).value).toBe(
        '/api/pedidos'
      );
    });
  });

  it('nosql_query: preserves student query on fail+retry and resets on next exercise', async () => {
    const ex1: Exercise = {
      id: 'reg-nosql-1',
      type: 'nosql_query',
      language: 'nosql',
      prompt: 'NoSQL 1',
      initialQuery: 'db.productos.find({})',
      requiredTokens: ['$gt'],
      expectedArrayLength: 3,
      solutionQuery: 'db.productos.find({ precio: { $gt: 6 } })',
      hints: ['Usa $gt'],
      feedbackCorrect: '¡Bien NoSQL 1!',
      feedbackWrong: 'Falta $gt.',
      xp: 10,
    };
    const ex2: Exercise = {
      id: 'reg-nosql-2',
      type: 'nosql_query',
      language: 'nosql',
      prompt: 'NoSQL 2',
      initialQuery: 'db.pedidos.find({})',
      expectedArrayLength: 3,
      solutionQuery: 'db.pedidos.find({})',
      hints: ['Usa pedidos'],
      feedbackCorrect: '¡Bien NoSQL 2!',
      feedbackWrong: 'Error.',
      xp: 10,
    };

    render(<LessonPlayer lesson={makeLesson([ex1, ex2])} isPracticeMode onExit={vi.fn()} />);

    const editor = (await screen.findByLabelText(/Consulta NoSQL/i)) as HTMLTextAreaElement;
    fireEvent.change(editor, { target: { value: 'db.productos.find({ precio: 1 })' } });
    fireEvent.click(screen.getByRole('button', { name: /Ejecutar consulta/i }));
    await waitFor(() => {
      expect(screen.getByTestId('nosql-result-panel')).toBeTruthy();
    });

    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Intentar de nuevo/i }));
    await waitFor(() => {
      expect(screen.getByLabelText(/Consulta NoSQL/i)).not.toBeDisabled();
    });

    // Preserved after retry
    expect((screen.getByLabelText(/Consulta NoSQL/i) as HTMLTextAreaElement).value).toBe(
      'db.productos.find({ precio: 1 })'
    );

    // Fix & advance -> resets to ex2 initialQuery
    fireEvent.change(screen.getByLabelText(/Consulta NoSQL/i), {
      target: { value: 'db.productos.find({ precio: { $gt: 6 } })' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Ejecutar consulta/i }));
    await waitFor(() => {
      expect(screen.getByTestId('nosql-result-panel').textContent).toContain('3 documento(s)');
    });
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Continuar/i }));

    await waitFor(() => {
      expect((screen.getByLabelText(/Consulta NoSQL/i) as HTMLTextAreaElement).value).toBe(
        'db.pedidos.find({})'
      );
    });
  });

  it('express_handler: preserves student code on fail+retry and resets on next exercise', async () => {
    const ex1: Exercise = {
      id: 'reg-exp-1',
      type: 'express_handler',
      language: 'express',
      prompt: 'Express 1',
      starterCode: `app.get('/a', (req, res) => res.json({ a: 0 }));`,
      solutionCode: `app.get('/a', (req, res) => res.json({ a: 1 }));`,
      testCases: [
        {
          id: 't1',
          description: 'Devuelve a: 1',
          request: { method: 'GET', path: '/a' },
          expectedStatus: 200,
          expectedJsonIncludes: ['"a": 1'],
        },
      ],
      hints: ['Cambia 0 por 1'],
      feedbackCorrect: '¡Bien Express 1!',
      feedbackWrong: 'Error.',
      xp: 10,
    };
    const ex2: Exercise = {
      id: 'reg-exp-2',
      type: 'express_handler',
      language: 'express',
      prompt: 'Express 2',
      starterCode: `app.get('/b', (req, res) => res.json({ b: 2 }));`,
      solutionCode: `app.get('/b', (req, res) => res.json({ b: 2 }));`,
      testCases: [
        {
          id: 't2',
          description: 'Devuelve b: 2',
          request: { method: 'GET', path: '/b' },
          expectedStatus: 200,
          expectedJsonIncludes: ['"b": 2'],
        },
      ],
      hints: ['Listo'],
      feedbackCorrect: '¡Bien Express 2!',
      feedbackWrong: 'Error.',
      xp: 10,
    };

    render(<LessonPlayer lesson={makeLesson([ex1, ex2])} isPracticeMode onExit={vi.fn()} />);

    const editor = (await screen.findByLabelText(/Código Express/i)) as HTMLTextAreaElement;
    fireEvent.change(editor, {
      target: { value: `app.get('/a', (req, res) => res.json({ a: 99 }));` },
    });
    fireEvent.click(screen.getByRole('button', { name: /Probar rutas/i }));
    await waitFor(() => {
      expect(screen.getByTestId('express-result-panel').textContent).toContain('99');
    });

    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Intentar de nuevo/i }));
    await waitFor(() => {
      expect(screen.getByLabelText(/Código Express/i)).not.toBeDisabled();
    });

    // Preserved after retry
    expect((screen.getByLabelText(/Código Express/i) as HTMLTextAreaElement).value).toContain('99');

    // Fix & advance -> resets to ex2 starterCode
    fireEvent.change(screen.getByLabelText(/Código Express/i), {
      target: { value: `app.get('/a', (req, res) => res.json({ a: 1 }));` },
    });
    fireEvent.click(screen.getByRole('button', { name: /Probar rutas/i }));
    await waitFor(() => {
      expect(screen.getByTestId('express-result-panel').textContent).toContain('"a": 1');
    });
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Continuar/i }));

    await waitFor(() => {
      expect((screen.getByLabelText(/Código Express/i) as HTMLTextAreaElement).value).toBe(
        `app.get('/b', (req, res) => res.json({ b: 2 }));`
      );
    });
  });
});
