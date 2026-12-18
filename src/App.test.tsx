import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { App } from './App';

describe('App Phase 1 Core Flows', () => {
  beforeEach(() => {
    useProfileStore.setState({ profiles: [], activeProfileId: null });
    useSettingsStore.setState({ theme: 'light', dailyGoalXp: 50 });
  });

  it('completes local auth + 4-step onboarding, navigates all 4 tabs, and supports local profile switching', async () => {
    render(<App />);

    // 1. Local Auth Screen (no account needed)
    expect(screen.getByText('Sin cuenta ni contraseñas')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Empezar ahora/i }));

    // 2. Onboarding Step 1: Name
    const nameInput = await screen.findByLabelText('Tu nombre o apodo');
    fireEvent.change(nameInput, { target: { value: 'Sofía' } });
    fireEvent.click(screen.getByRole('button', { name: /Continuar/i }));

    // Step 2: Goal
    fireEvent.click(
      await screen.findByRole('radio', { name: /Crear mis propias apps y webs/i })
    );
    fireEvent.click(screen.getByRole('button', { name: /Continuar/i }));

    // Step 3: Experience level
    fireEvent.click(
      await screen.findByRole('radio', { name: /Nunca he programado/i })
    );
    fireEvent.click(screen.getByRole('button', { name: /Continuar/i }));

    // Step 4: Daily goal
    fireEvent.click(await screen.findByRole('radio', { name: /Intensa/i }));
    fireEvent.click(screen.getByRole('button', { name: /Crear mi plan y comenzar/i }));

    // Step 5: Optional Google Save Progress ("Más tarde" keeps offline-first mode)
    expect(await screen.findByText('Guarda tu progreso')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Más tarde/i }));

    // 3. Inside App: Home Dashboard -> open active course -> open Unit 1 -> open lesson modal
    expect((await screen.findAllByText('¡Hola, Sofía!')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('0 / 100 XP').length).toBeGreaterThan(0);

    fireEvent.click(screen.getAllByRole('button', { name: /Fundamentos de Programación/i })[0]);
    expect(await screen.findByText('Pensar en pasos y guardar datos')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Pensar en pasos y guardar datos/i }));

    // Open & close lesson modal
    fireEvent.click(await screen.findByRole('button', { name: /Pensar paso a paso/i }));
    expect(await screen.findByRole('button', { name: /Empezar lección/i })).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: 'Cerrar' })[0]);

    // 4. Navigate to Práctica
    fireEvent.click(screen.getAllByRole('button', { name: /Práctica/i })[0]);
    expect(await screen.findByText('Todo al día por hoy')).toBeInTheDocument();

    // 5. Navigate to Logros
    fireEvent.click(screen.getAllByRole('button', { name: /Logros/i })[0]);
    expect(await screen.findByText('Logros e insignias')).toBeInTheDocument();

    // 6. Navigate to Perfil, toggle Dark Mode, and switch profile
    fireEvent.click(screen.getAllByRole('button', { name: /Perfil/i })[0]);
    expect(await screen.findByText('Sofía')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Oscuro' }));
    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    });

    fireEvent.click(screen.getByRole('button', { name: /Cambiar perfil/i }));
    expect(await screen.findByText(/Elige tu perfil local/i)).toBeInTheDocument();
    expect(screen.getByText('Sofía')).toBeInTheDocument();
  });
});
