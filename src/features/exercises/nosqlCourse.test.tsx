import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { NOSQL_UNIT1_LESSONS } from '@content/nosql/unidad-1/lecciones';
import { NOSQL_UNIT2_LESSONS } from '@content/nosql/unidad-2/lecciones';
import { LessonPlayer } from './LessonPlayer';

describe('Curso NoSQL y MongoDB — verificación de 3 lecciones (acierto y fallo)', () => {
  it('Lección 1 (nosql-u1-l1): muestra teoría (mongosh), falla y corrige opción múltiple', async () => {
    const lesson1 = NOSQL_UNIT1_LESSONS[0];
    render(<LessonPlayer lesson={lesson1} onExit={vi.fn()} />);

    // Theory card 1/2
    expect(screen.getByText(/archivero de fichas flexibles/i)).toBeTruthy();
    expect(screen.getByText(/mongosh/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Ver ejemplo/i }));

    // Theory card 2/2 -> start exercises
    fireEvent.click(screen.getByRole('button', { name: /Empezar/i }));

    // Exercise 1: fail intentionally then retry correctly
    const wrongOpt = await screen.findByText(/hoja de Excel donde todas las filas/i);
    fireEvent.click(wrongOpt);
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/Intentar de nuevo/i)).toBeTruthy();
    });

    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    fireEvent.click(screen.getByText(/Un archivero de fichas flexibles donde cada ficha/i));
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/Continuar/i)).toBeTruthy();
    });
  });

  it('Lección 5 (nosql-u1-l5): ejecuta nosql_query con $gt (falla y luego acierta)', async () => {
    const lesson5 = NOSQL_UNIT1_LESSONS[4];
    const ex3 = lesson5.exercises[2]; // nosql_query $gt: 6
    const miniLesson = { ...lesson5, exercises: [ex3] };
    render(<LessonPlayer lesson={miniLesson} isPracticeMode onExit={vi.fn()} />);

    const textarea = await screen.findByLabelText(/Consulta NoSQL/i);

    // Fail with unsupported operator ($regex) -> non-blaming suggestion
    fireEvent.change(textarea, {
      target: { value: 'db.productos.find({ nombre: { $regex: "Pan" } })' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Ejecutar consulta/i }));
    await waitFor(() => {
      expect(screen.getByTestId('nosql-result-panel').textContent).toContain('no incluye $regex');
    });
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Intentar de nuevo/i })).toBeTruthy();
    });

    // Retry with valid $gt query
    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Ejecutar consulta/i })).not.toBeDisabled();
    });
    fireEvent.change(textarea, {
      target: { value: 'db.productos.find({ precio: { $gt: 6 } })' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Ejecutar consulta/i }));
    await waitFor(() => {
      expect(screen.getByTestId('nosql-result-panel').textContent).toContain('Queso andino');
    });
    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/3 productos que superan los 6 soles/i)).toBeTruthy();
    });
  });

  it('Lección 12 (nosql-u2-l6 mini proyecto): valida actualización $inc en almacén', async () => {
    const miniProject = NOSQL_UNIT2_LESSONS[5];
    const ex3 = miniProject.exercises[2]; // $inc stock: -2
    const miniLesson = { ...miniProject, exercises: [ex3] };
    render(<LessonPlayer lesson={miniLesson} isPracticeMode onExit={vi.fn()} />);

    const textarea = await screen.findByLabelText(/Consulta NoSQL/i);
    fireEvent.change(textarea, {
      target: {
        value: 'db.productos.updateOne({ nombre: "Jugo de papaya" }, { $inc: { stock: -2 } })',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: /Ejecutar consulta/i }));
    await waitFor(() => {
      expect(screen.getByTestId('nosql-result-panel').textContent).toContain('"modifiedCount": 1');
    });

    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    await waitFor(() => {
      expect(screen.getByText(/Estación 3 lista/i)).toBeTruthy();
    });
  });
});
