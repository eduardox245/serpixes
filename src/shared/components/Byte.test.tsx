import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ALL_BYTE_STATES, Byte } from './Byte';

describe('Byte Mascot & 14-State Machine', () => {
  it('renders all 14 choreographed states cleanly with layered SVG IDs', () => {
    for (const item of ALL_BYTE_STATES) {
      const { container, unmount } = render(<Byte state={item.id} size={96} />);
      expect(container.querySelector('#byte-cuerpo')).not.toBeNull();
      expect(container.querySelector('#byte-vientre')).not.toBeNull();
      expect(container.querySelector('#byte-cabeza')).not.toBeNull();
      expect(container.querySelector('#byte-bufanda')).not.toBeNull();
      expect(container.querySelector('#byte-cresta')).not.toBeNull();
      expect(container.querySelector('#byte-boca')).not.toBeNull();
      expect(container.querySelector('#byte-cola')).not.toBeNull();
      unmount();
    }
  });

  it('reacts playfully when tapped (transitions to tocado state)', () => {
    render(<Byte state="neutral" size={96} />);
    const el = screen.getByRole('img', { name: /Byte \(neutral\)/i });
    fireEvent.click(el);
    expect(screen.getByRole('img', { name: /Byte \(riendo por tu toque\)/i })).toBeInTheDocument();
  });
});
