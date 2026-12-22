import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NoSqlPlayground } from './NoSqlPlayground';

describe('NoSqlPlayground (visual NoSQL demo & accessibility)', () => {
  it('executes default find query and displays JSON result + accessible controls', async () => {
    render(<NoSqlPlayground />);

    const textarea = screen.getByLabelText('Consulta NoSQL');
    const runBtn = screen.getByRole('button', { name: /Ejecutar consulta/i });

    expect(textarea).toBeInTheDocument();
    expect(runBtn.className).toContain('min-h-[48px]');

    fireEvent.click(runBtn);

    expect(await screen.findByText(/Se encontraron 2 documento\(s\)/i)).toBeInTheDocument();
    expect(screen.getByTestId('nosql-result-panel')).toHaveTextContent('Café pasado');
  });

  it('inserts a document via preset, updates live collection count, and resets cleanly', async () => {
    render(<NoSqlPlayground />);

    fireEvent.click(screen.getByRole('button', { name: /Insertar documento/i }));
    fireEvent.click(screen.getByRole('button', { name: /Ejecutar consulta/i }));

    expect(await screen.findByText(/Documento insertado con _id 200/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /productos \(6\)/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reiniciar colecciones/i }));
    expect(await screen.findByText(/Colecciones restauradas/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /productos \(5\)/i })).toBeInTheDocument();
  });
});
