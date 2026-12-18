import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { getByteEvolution, useByteStore } from '@/core/store/useByteStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { ByteBrain } from '@/shared/byte/ByteBrain';
import { getByteMessageForPose, getContextualByteMessage } from '@/shared/byte/byteMessages';
import { BYTE_ANIMATION_CATALOG } from '@/shared/byte/types';
import { Byte } from './Byte';

describe('Byte Procedural Rig, 45-Animation Catalog, Shop & Evolution (Stages 1-3)', () => {
  beforeEach(() => {
    useProgressStore.getState().resetProgress();
    useByteStore.getState().resetByteCompanion();
  });

  it('buys and equips cosmetic accessories with gems and tracks Byte evolution', () => {
    // Starts with 50 gems -> can buy hat (40 gems), leaves 10 gems
    const okBuy = useByteStore.getState().buyAccessory('hat');
    expect(okBuy.ok).toBe(true);
    expect(useProgressStore.getState().gems).toBe(10);
    expect(useByteStore.getState().equippedAccessories).toContain('hat');

    // Toggle equip off and back on
    useByteStore.getState().toggleEquipAccessory('hat');
    expect(useByteStore.getState().equippedAccessories).not.toContain('hat');

    // Insufficient gems for cape (120)
    const failBuy = useByteStore.getState().buyAccessory('cape');
    expect(failBuy.ok).toBe(false);

    // Evolution stages
    expect(getByteEvolution(0, 0, 0).stage).toBe(1);
    expect(getByteEvolution(200, 7, 5).stage).toBe(2);
    expect(getByteEvolution(500, 30, 12).stage).toBe(3);
    expect(getByteEvolution(1200, 100, 24).stage).toBe(4);
  });
  it('contains all 45 categorized animations and renders cleanly', () => {
    expect(BYTE_ANIMATION_CATALOG).toHaveLength(45);
    for (const item of BYTE_ANIMATION_CATALOG.slice(0, 12)) {
      const { container, unmount } = render(
        <Byte bodyPose={item.id} accessories={['hat', 'glasses']} size={100} />
      );
      expect(container.querySelector('canvas')).not.toBeNull();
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

  it('ByteBrain interrupts lower-priority events and resolves contextual messages <= 12 words', () => {
    const brain = new ByteBrain();
    brain.enqueue({ id: 'e1', pose: 'pensando', priority: 1, durationMs: 2000 });
    expect(brain.step(0.1).pose).toBe('pensando');

    brain.enqueue({ id: 'e2', pose: 'acierto_combo', priority: 3, durationMs: 500 });
    expect(brain.step(0.1).pose).toBe('acierto_combo');
    expect(brain.step(0.6).pose).toBe('neutral');

    const msgMorning = getContextualByteMessage({ hour: 9, streakDays: 0, daysAway: 0 });
    const msgReturn = getContextualByteMessage({ hour: 15, streakDays: 0, daysAway: 5 });
    const msgPose = getByteMessageForPose('acierto_combo');
    for (const m of [msgMorning, msgReturn, msgPose]) {
      expect(m.trim().split(/\s+/).length).toBeLessThanOrEqual(12);
    }
  });
});
