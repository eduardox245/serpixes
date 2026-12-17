import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App Phase 1 Core Flows', () => {
  it('renders the vertical learning path, opens lesson preview with analogy, and switches tabs and theme', () => {
    render(<App />);

    expect(screen.getByText('Pensar en pasos')).toBeInTheDocument();
    expect(screen.getByText('Meta diaria')).toBeInTheDocument();

    const firstLessonBtn = screen.getByRole('button', {
      name: /Qué es un algoritmo/i,
    });
    fireEvent.click(firstLessonBtn);

    expect(screen.getByText('Idea clave antes del código')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
    expect(screen.queryByText('Idea clave antes del código')).not.toBeInTheDocument();

    const profileButtons = screen.getAllByRole('button', { name: 'Perfil' });
    fireEvent.click(profileButtons[0]);
    expect(screen.getByText('Tu perfil')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Oscuro' }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    const reviewButtons = screen.getAllByRole('button', { name: /Repasar/i });
    fireEvent.click(reviewButtons[0]);
    expect(screen.getByText('Repaso inteligente')).toBeInTheDocument();
  });
});
