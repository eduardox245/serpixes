import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AUTH_SEGURIDAD_UNIT1_LESSONS } from '@content/auth-seguridad/unidad-1/lecciones';
import { AUTH_SEGURIDAD_UNIT2_LESSONS } from '@content/auth-seguridad/unidad-2/lecciones';
import { LessonPlayer } from './LessonPlayer';

describe('Curso Autenticación y seguridad básica — verificación de 3 lecciones', () => {
  it('Lección 1 (sec-u1-l1): muestra aviso ético, falla y corrige opción múltiple 403', async () => {
    const lesson1 = AUTH_SEGURIDAD_UNIT1_LESSONS[0];
    render(<LessonPlayer lesson={lesson1} onExit={vi.fn()} />);

    expect(screen.getByText(/no asesoría legal/i)).toBeTruthy();
    expect(screen.getByText(/ninguna medida garantiza seguridad total/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Ver ejemplo/i }));
    fireEvent.click(screen.getByRole('button', { name: /Empezar/i }));

    // Fail intentionally with 401 then correct to 403
    fireEvent.click(await screen.findByText(/Unauthorized/i));
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Intentar de nuevo/i })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    fireEvent.click(screen.getByText(/Forbidden/i));
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/Continuar/i)).toBeTruthy();
    });
  });

  it('Lección 5 (sec-u1-l5): ejecuta http_request GET /api/limite-demo y recibe 429', async () => {
    const lesson5 = AUTH_SEGURIDAD_UNIT1_LESSONS[4];
    const ex1 = lesson5.exercises[0];
    render(
      <LessonPlayer
        lesson={{ ...lesson5, exercises: [ex1] }}
        isPracticeMode
        onExit={vi.fn()}
      />
    );

    fireEvent.click(await screen.findByRole('button', { name: /Enviar/i }));
    await waitFor(() => {
      expect(screen.getByTestId('http-response-panel').textContent).toContain('429');
    });

    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/torniquete frena/i)).toBeTruthy();
    });
  });

  it('Lección 10 (sec-u2-l4): IDOR en express_handler falla sin chequeo de dueño y acierta con 403', async () => {
    const lesson10 = AUTH_SEGURIDAD_UNIT2_LESSONS[3];
    const ex2 = lesson10.exercises[1];
    render(
      <LessonPlayer
        lesson={{ ...lesson10, exercises: [ex2] }}
        isPracticeMode
        onExit={vi.fn()}
      />
    );

    const editor = await screen.findByLabelText(/Código Express/i);

    // Fail with starterCode (missing owner check)
    fireEvent.click(screen.getByRole('button', { name: /Probar rutas/i }));
    await waitFor(() => {
      expect(screen.getByTestId('express-result-panel').textContent).toContain('HTTP 200');
    });
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Intentar de nuevo/i })).toBeTruthy();
    });

    // Retry with solutionCode
    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Probar rutas/i })).not.toBeDisabled();
    });
    fireEvent.change(editor, {
      target: { value: ex2.type === 'express_handler' ? ex2.solutionCode : '' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Probar rutas/i }));
    await waitFor(() => {
      expect(screen.getByTestId('express-result-panel').textContent).toContain('HTTP 403');
    });
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/IDOR cerrado/i)).toBeTruthy();
    });
  });
});
