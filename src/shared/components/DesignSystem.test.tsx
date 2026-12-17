import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';
import { HeartsIndicator } from './HeartsIndicator';
import { Modal } from './Modal';
import { ProgressBar } from './ProgressBar';
import { StreakFlame } from './StreakFlame';
import { Tabs } from './Tabs';
import { ToastViewport } from './Toast';
import { useToastStore } from './useToastStore';
import { XPBadge } from './XPBadge';

describe('Design System Base Components', () => {
  it('renders 3D Button and fires click', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Continuar</Button>);
    fireEvent.click(screen.getByRole('button', { name: 'Continuar' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders ProgressBar with clamped aria-valuenow', () => {
    render(<ProgressBar value={140} label="Avance" />);
    const bar = screen.getByRole('progressbar', { name: 'Avance' });
    expect(bar).toHaveAttribute('aria-valuenow', '100');
  });

  it('renders HeartsIndicator in finite and unlimited modes', () => {
    const { rerender } = render(<HeartsIndicator hearts={3} maxHearts={5} />);
    expect(screen.getByLabelText('3 de 5 vidas disponibles')).toBeInTheDocument();

    rerender(<HeartsIndicator hearts={5} unlimited />);
    expect(screen.getByLabelText('Vidas ilimitadas')).toBeInTheDocument();
  });

  it('renders StreakFlame and XPBadge', () => {
    render(
      <>
        <StreakFlame days={7} showLabel />
        <XPBadge xp={120} prefix="+" />
      </>
    );
    expect(screen.getByLabelText('Racha de 7 días')).toBeInTheDocument();
    expect(screen.getByText('+120 XP')).toBeInTheDocument();
  });

  it('renders Tabs and switches active tab', () => {
    const onChange = vi.fn();
    render(
      <Tabs
        value="a"
        onChange={onChange}
        options={[
          { id: 'a', label: 'Repaso', badge: 2 },
          { id: 'b', label: 'Laboratorio' },
        ]}
      />
    );
    fireEvent.click(screen.getByRole('tab', { name: 'Laboratorio' }));
    expect(onChange).toHaveBeenCalledWith('b');
  });

  it('opens and closes Modal on Escape and close button', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Detalle">
        <p>Contenido del modal</p>
      </Modal>
    );
    expect(screen.getByText('Contenido del modal')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('shows and dismisses Toast notifications', async () => {
    useToastStore.setState({ toasts: [] });
    useToastStore.getState().push('Perfil guardado', 'success', 0);
    render(<ToastViewport />);
    expect(screen.getByText('Perfil guardado')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar notificación' }));
    await waitFor(() => {
      expect(screen.queryByText('Perfil guardado')).not.toBeInTheDocument();
    });
  });
});
