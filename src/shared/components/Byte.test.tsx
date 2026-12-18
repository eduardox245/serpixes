import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ByteBrain } from '@/shared/byte/ByteBrain';
import { STAGE1_BYTE_STATES } from '@/shared/byte/types';
import { Byte } from './Byte';

describe('Byte Procedural Rig & ByteBrain (Stage 1)', () => {
  it('renders all 8 Stage-1 states cleanly with 3-layer props and semantic layer markers', () => {
    for (const item of STAGE1_BYTE_STATES) {
      const { container, unmount } = render(
        <Byte
          bodyPose={item.id}
          faceExpression="auto"
          accessories={['hat', 'glasses']}
          size={120}
        />
      );
      expect(container.querySelector('canvas')).not.toBeNull();
      expect(container.querySelector('[data-layer="body"]')).not.toBeNull();
      expect(container.querySelector('[data-layer="crest"]')).not.toBeNull();
      expect(container.querySelector('[data-layer="scarf"]')).not.toBeNull();
      expect(container.querySelector('[data-layer="eyes"]')).not.toBeNull();
      unmount();
    }
  });

  it('reacts playfully when tapped', () => {
    const { container } = render(<Byte state="neutral" size={96} />);
    const canvas = container.querySelector('canvas');
    expect(canvas).not.toBeNull();
    fireEvent.click(canvas!);
    expect(screen.getByRole('img', { name: /Byte \(riendo por tu toque\)/i })).toBeInTheDocument();
  });

  it('ByteBrain interrupts lower-priority events with higher-priority ones and schedules varied idles', () => {
    const brain = new ByteBrain();
    brain.enqueue({ id: 'e1', pose: 'pensando', priority: 1, durationMs: 2000 });
    expect(brain.step(0.1).pose).toBe('pensando');

    brain.enqueue({ id: 'e2', pose: 'acierto', priority: 3, durationMs: 500 });
    expect(brain.step(0.1).pose).toBe('acierto');

    // After high-priority event finishes, returns to base neutral pose
    expect(brain.step(0.6).pose).toBe('neutral');

    // Manual idle trigger works
    brain.triggerIdleBehavior('watch_fly');
    const flySnap = brain.step(0.2);
    expect(flySnap.idleBehavior).toBe('watch_fly');
    expect(flySnap.flyTarget).not.toBeNull();
  });
});
