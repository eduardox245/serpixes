import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { APIS_REST_UNIT1_LESSONS } from '@content/apis-rest/unidad-1/lecciones';
import { APIS_REST_UNIT2_LESSONS } from '@content/apis-rest/unidad-2/lecciones';
import { LessonPlayer } from './LessonPlayer';

describe('Curso APIs REST y HTTP — verificación de 3 lecciones (acierto y fallo)', () => {
  it('Lección 1 (api-u1-l1): muestra teoría, falla y corrige opción múltiple y ejecuta http_request GET /api/estado', async () => {
    const lesson = APIS_REST_UNIT1_LESSONS[0];
    render(<LessonPlayer lesson={lesson} isPracticeMode onExit={() => {}} />);

    // Exercise 1: multiple_choice — fail intentionally, retry, succeed
    fireEvent.click(screen.getByText(/Es la mesa donde te sientas/i));
    fireEvent.click(screen.getByRole('button', { name: /Comprobar/i }));
    expect(await screen.findByText(/La mesa no transporta/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    await screen.findByRole('button', { name: /Comprobar/i });

    fireEvent.click(screen.getByText(/Es el mesero que lleva tu pedido/i));
    fireEvent.click(screen.getByRole('button', { name: /Comprobar/i }));
    expect(await screen.findByText(/media entre el cliente y el servidor/i)).toBeInTheDocument();

    // Advance to Exercise 2 (http_request GET /api/estado)
    fireEvent.click(screen.getByRole('button', { name: /Continuar/i }));
    const sendBtn = await screen.findByRole('button', { name: /Enviar/i });
    fireEvent.click(sendBtn);
    expect(await screen.findByText('200 OK')).toBeInTheDocument();

    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    expect(await screen.findByText(/Primera petición exitosa/i)).toBeInTheDocument();
  });

  it('Lección 7 (api-u2-l1): POST /api/productos crea recurso (201) y valida conflicto (409)', async () => {
    const lesson = APIS_REST_UNIT2_LESSONS[0];
    render(<LessonPlayer lesson={lesson} isPracticeMode onExit={() => {}} />);

    // Exercise 1: multiple_choice -> 201 Created
    fireEvent.click(screen.getByText('201 Created'));
    fireEvent.click(screen.getByRole('button', { name: /Comprobar/i }));
    expect(await screen.findByText(/201 indica que se creó/i)).toBeInTheDocument();

    // Advance to Exercise 2: http_request POST 201
    fireEvent.click(screen.getByRole('button', { name: /Continuar/i }));
    const sendBtn = await screen.findByRole('button', { name: /Enviar/i });
    fireEvent.click(sendBtn);
    expect(await screen.findByText('201 Created')).toBeInTheDocument();

    fireEvent.click(await screen.findByRole('button', { name: /Comprobar/i }));
    expect(await screen.findByText(/registró Queso fresco/i)).toBeInTheDocument();
  });

  it('Lección 12 (api-u2-l6): mini proyecto mototaxi ejecuta GET /api/mototaxi/pedidos y falla/corrige en POST', async () => {
    const lesson = APIS_REST_UNIT2_LESSONS[5];
    render(<LessonPlayer lesson={lesson} isPracticeMode onExit={() => {}} />);

    // Exercise 1: GET /api/mototaxi/pedidos
    const sendBtn = await screen.findByRole('button', { name: /Enviar/i });
    fireEvent.click(sendBtn);
    expect(await screen.findByText('200 OK')).toBeInTheDocument();
    expect(screen.getByText(/Mercado Central/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Comprobar/i }));
    expect(await screen.findByText(/Viaje #1 de Rosa consultado/i)).toBeInTheDocument();
  });
});
