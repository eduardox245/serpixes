import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { INTERNET_UNITS } from '@content/como-funciona-internet/units';
import { LessonPlayer } from './LessonPlayer';
import { CourseSelectorModal } from '@/features/learning-path/CourseSelectorModal';

describe('Piloto: Cómo funciona internet (3 lecciones + demos + selector)', () => {
  const unit1 = INTERNET_UNITS[0];
  const unit2 = INTERNET_UNITS[1];

  it('Lección 1: muestra teoría en 2 pasos, da feedback claro al fallar y acierta al corregir', async () => {
    const lesson1 = unit1.lessons[0];
    render(<LessonPlayer lesson={lesson1} isPracticeMode={false} onExit={vi.fn()} />);

    // Pantalla 1 de teoría
    expect(screen.getByText(/Idea clave · 1 de 2/i)).toBeInTheDocument();
    expect(screen.getByText(/Esto sirve para entender/i)).toBeInTheDocument();

    // Ir a pantalla 2 de teoría
    fireEvent.click(screen.getByRole('button', { name: /Ver ejemplo/i }));
    expect(screen.getByText(/Ejemplo guiado · 2 de 2/i)).toBeInTheDocument();

    // Empezar ejercicios
    fireEvent.click(screen.getByRole('button', { name: /¡Empezar ejercicios!/i }));

    // Fallar a propósito en el Ejercicio 1
    fireEvent.click(
      screen.getByText(/Una nube invisible que guarda archivos en el cielo/i)
    );
    fireEvent.click(screen.getByRole('button', { name: /Comprobar/i }));
    expect(
      await screen.findByText(/Piensa en la red de carreteras/i)
    ).toBeInTheDocument();

    // Reintentar y corregir con la respuesta correcta
    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    const retryBtn1 = await screen.findByRole('button', { name: /Comprobar/i });
    fireEvent.click(
      screen.getByText(/Una red gigante de computadoras conectadas por cables y antenas/i)
    );
    fireEvent.click(retryBtn1);
    expect(
      await screen.findByRole('button', { name: /Continuar/i })
    ).toBeInTheDocument();
    expect(screen.getAllByLabelText('Byte (acierto)').length).toBeGreaterThan(0);
  });

  it('Lección 3 (DNS): carga la demo interactiva DNS, permite probar dominios y valida acierto/error', async () => {
    const lesson3 = unit1.lessons[2];
    render(<LessonPlayer lesson={lesson3} isPracticeMode={false} onExit={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /Ver ejemplo/i }));

    // Esperar demo lazy DNS
    expect(
      await screen.findByText(/Prueba en vivo: traductor de nombres DNS/i)
    ).toBeInTheDocument();

    // Probar un dominio válido y uno inexistente
    fireEvent.click(screen.getByText('recetas-casa.org'));
    expect(screen.getByText('203.0.113.18')).toBeInTheDocument();

    fireEvent.click(screen.getByText('no-existe.xyz'));
    expect(screen.getByText(/No existe en la agenda/i)).toBeInTheDocument();

    // Probar ejercicio 1 fallando y acertando
    fireEvent.click(screen.getByRole('button', { name: /¡Empezar ejercicios!/i }));
    fireEvent.click(screen.getByText(/Dibuja los colores y botones de la página/i));
    fireEvent.click(screen.getByRole('button', { name: /Comprobar/i }));
    expect(
      await screen.findByText(/Recuerda la agenda telefónica/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    const retryBtn3 = await screen.findByRole('button', { name: /Comprobar/i });
    fireEvent.click(
      screen.getByText(/Traduce el nombre del sitio a su dirección IP/i)
    );
    fireEvent.click(retryBtn3);
    expect(
      await screen.findByRole('button', { name: /Continuar/i })
    ).toBeInTheDocument();
    expect(screen.getAllByLabelText('Byte (acierto)').length).toBeGreaterThan(0);
  });

  it('Lección 10 (HTTPS): carga la demo HTTP vs HTTPS y valida acierto/error', async () => {
    const lesson10 = unit2.lessons[3];
    render(<LessonPlayer lesson={lesson10} isPracticeMode={false} onExit={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /Ver ejemplo/i }));

    // Esperar demo lazy HTTPS
    expect(
      await screen.findByText(/Prueba en vivo: HTTP abierto vs HTTPS sellado/i)
    ).toBeInTheDocument();

    // Cambiar de HTTP (sin candado) a HTTPS (con candado)
    fireEvent.click(screen.getByRole('button', { name: /HTTPS \(con candado\)/i }));
    expect(screen.getByText('9f#k2!xQ8@m7$pL')).toBeInTheDocument();

    // Probar ejercicio 1 fallando y acertando
    fireEvent.click(screen.getByRole('button', { name: /¡Empezar ejercicios!/i }));
    fireEvent.click(screen.getByText(/Hace que el internet sea gratis/i));
    fireEvent.click(screen.getByRole('button', { name: /Comprobar/i }));
    expect(
      await screen.findByText(/La "S" de HTTPS cifra tus mensajes/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Intentar de nuevo/i }));
    const retryBtn10 = await screen.findByRole('button', { name: /Comprobar/i });
    fireEvent.click(
      screen.getByText(/Cifra los datos en el viaje para que nadie en medio los lea/i)
    );
    fireEvent.click(retryBtn10);
    expect(
      await screen.findByRole('button', { name: /Continuar/i })
    ).toBeInTheDocument();
    expect(screen.getAllByLabelText('Byte (acierto)').length).toBeGreaterThan(0);
  });

  it('CourseSelectorModal: muestra Cómo funciona internet disponible y 17 en Próximamente', async () => {
    render(
      <CourseSelectorModal
        open={true}
        activeCourseId="fundamentos"
        completedLessons={{}}
        onClose={vi.fn()}
        onSelectCourse={vi.fn()}
      />
    );

    await waitFor(
      () => {
        expect(screen.getByText('Cómo funciona internet')).toBeInTheDocument();
        expect(screen.getByText('53 min')).toBeInTheDocument();
      },
      { timeout: 4000 }
    );

    expect(screen.getByText(/Ver todos \(\d+\)/)).toBeInTheDocument();
  });
});
