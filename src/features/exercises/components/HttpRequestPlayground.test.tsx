import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HttpRequestPlayground } from './HttpRequestPlayground';

describe('HttpRequestPlayground (visual REST demo & accessibility)', () => {
  it('renders accessible labels/roles and sends GET /api/productos via keyboard Enter', async () => {
    render(<HttpRequestPlayground />);

    const methodSelect = screen.getByLabelText('Método HTTP');
    const pathInput = screen.getByLabelText('Ruta de la petición');
    const sendButton = screen.getByRole('button', { name: /Enviar/i });

    expect(methodSelect).toBeInTheDocument();
    expect(pathInput).toBeInTheDocument();
    expect(sendButton).toBeInTheDocument();

    // Verify 48px touch target class on primary controls
    expect(methodSelect.className).toContain('min-h-[48px]');
    expect(pathInput.className).toContain('min-h-[48px]');
    expect(sendButton.className).toContain('min-h-[48px]');

    // Operate via keyboard Enter inside path input
    fireEvent.keyDown(pathInput, { key: 'Enter', code: 'Enter' });

    expect(await screen.findByText('200 OK')).toBeInTheDocument();
    expect(screen.getByText(/Pan francés/)).toBeInTheDocument();
  });

  it('shows 401 on protected /api/pedidos and succeeds with 200 after toggling demo token', async () => {
    render(<HttpRequestPlayground />);

    fireEvent.click(screen.getByRole('button', { name: /Protegida/i }));
    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));

    expect(await screen.findByText('401 Unauthorized')).toBeInTheDocument();
    expect(screen.getByText(/Authorization: Bearer serpixes-demo-token/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /\+ Token demo/i }));
    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));

    expect(await screen.findByText('200 OK')).toBeInTheDocument();
    expect(screen.getByText(/Autorización válida/)).toBeInTheDocument();
  });

  it('demonstrates 403 Forbidden, 429 Too Many Requests, and simulated timeout toggle', async () => {
    render(<HttpRequestPlayground />);

    // 403 Forbidden
    fireEvent.click(screen.getByRole('button', { name: /Sin permiso \(403\)/i }));
    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));
    expect(await screen.findByText('403 Forbidden')).toBeInTheDocument();

    // 429 Too Many Requests with Retry-After
    fireEvent.click(screen.getByRole('button', { name: /Límite \(429\)/i }));
    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));
    expect(await screen.findByText('429 Too Many Requests')).toBeInTheDocument();
    expect(screen.getByText(/Retry-After: 5/)).toBeInTheDocument();

    // Simulated timeout switch
    const timeoutSwitch = screen.getByRole('switch', { name: /Simular timeout/i });
    fireEvent.click(timeoutSwitch);
    expect(timeoutSwitch).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(screen.getByRole('button', { name: /Enviar/i }));
    expect(await screen.findByText('TIMEOUT')).toBeInTheDocument();
    expect(screen.getByText('La conexión tardó demasiado.')).toBeInTheDocument();
  });
});
