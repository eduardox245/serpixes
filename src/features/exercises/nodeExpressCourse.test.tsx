import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { NODE_EXPRESS_UNIT1_LESSONS } from '@content/node-express/unidad-1/lecciones';
import { NODE_EXPRESS_UNIT2_LESSONS } from '@content/node-express/unidad-2/lecciones';
import { LessonPlayer } from './LessonPlayer';

describe('Curso Node.js y Express — verificación de 3 lecciones (acierto y fallo)', () => {
  it('Lección 1 (exp-u1-l1): muestra teoría (Express 5 + recepción), falla y corrige opción múltiple', async () => {
    const lesson1 = NODE_EXPRESS_UNIT1_LESSONS[0];
    render(<LessonPlayer lesson={lesson1} onExit={vi.fn()} />);

    expect(screen.getByText(/recepción que atiende cada visita/i)).toBeTruthy();
    expect(screen.getByText(/Express 5/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Ver ejemplo/i }));
    fireEvent.click(screen.getByRole('button', { name: /Empezar/i }));

    fireEvent.click(await screen.findByText(/base de datos de tablas fijas/i));
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Intentar de nuevo/i })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    fireEvent.click(screen.getByText(/La recepción del edificio que dirige/i));
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/Continuar/i)).toBeTruthy();
    });
  });

  it('Lección 5 (exp-u1-l5): POST con express.json() falla con 200 y acierta al cambiar a 201', async () => {
    const lesson5 = NODE_EXPRESS_UNIT1_LESSONS[4];
    const ex4 = lesson5.exercises[3]; // express_handler POST 200 -> 201
    render(
      <LessonPlayer
        lesson={{ ...lesson5, exercises: [ex4] }}
        isPracticeMode
        onExit={vi.fn()}
      />
    );

    const editor = await screen.findByLabelText(/Código Express/i);

    // Fail with starterCode (status 200 instead of 201)
    fireEvent.click(screen.getByRole('button', { name: /Probar rutas/i }));
    await waitFor(() => {
      expect(screen.getByTestId('express-result-panel').textContent).toContain('HTTP 200');
    });
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Intentar de nuevo/i })).toBeTruthy();
    });

    // Fix to status 201
    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Probar rutas/i })).not.toBeDisabled();
    });
    fireEvent.change(editor, {
      target: {
        value: ex4.type === 'express_handler' ? ex4.solutionCode : '',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: /Probar rutas/i }));
    await waitFor(() => {
      expect(screen.getByTestId('express-result-panel').textContent).toContain('HTTP 201');
    });
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/Guardaste la miel en memoria/i)).toBeTruthy();
    });
  });

  it('Lección 9 (exp-u2-l3): middleware de errores de 4 argumentos atrapa next(err) con 500', async () => {
    const lesson9 = NODE_EXPRESS_UNIT2_LESSONS[2];
    const ex4 = lesson9.exercises[3];
    render(
      <LessonPlayer
        lesson={{ ...lesson9, exercises: [ex4] }}
        isPracticeMode
        onExit={vi.fn()}
      />
    );

    const editor = await screen.findByLabelText(/Código Express/i);
    fireEvent.change(editor, {
      target: {
        value: ex4.type === 'express_handler' ? ex4.solutionCode : '',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: /Probar rutas/i }));
    await waitFor(() => {
      expect(screen.getByTestId('express-result-panel').textContent).toContain('Sin stock');
    });
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/Atrapado con elegancia/i)).toBeTruthy();
    });
  });
});
