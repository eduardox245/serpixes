import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HttpRequestPlayground } from './HttpRequestPlayground';

describe('HttpRequestPlayground (visual REST demo)', () => {
  it('sends GET /api/productos and displays 200 OK with JSON body', async () => {
    render(<HttpRequestPlayground />);

    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));

    expect(await screen.findByText('200 OK')).toBeInTheDocument();
    expect(screen.getByText(/Pan francés/)).toBeInTheDocument();
  });

  it('shows 401 on protected /api/pedidos and succeeds with 200 after toggling demo token', async () => {
    render(<HttpRequestPlayground />);

    fireEvent.click(screen.getByRole('button', { name: /Ruta protegida/i }));
    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));

    expect(await screen.findByText('401 Unauthorized')).toBeInTheDocument();
    expect(screen.getByText(/Authorization: Bearer serpixes-demo-token/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Añadir token demo/i }));
    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));

    expect(await screen.findByText('200 OK')).toBeInTheDocument();
    expect(screen.getByText(/Autorización válida/)).toBeInTheDocument();
  });
});
