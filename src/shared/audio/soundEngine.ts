import { useSettingsStore } from '@/core/store/useSettingsStore';

class SoundEngine {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (!useSettingsStore.getState().soundEnabled) return null;
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private tone(
    freq: number,
    duration: number,
    delay = 0,
    gainPeak = 0.08,
    type: OscillatorType = 'sine'
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const vol = useSettingsStore.getState().soundVolume ?? 0.7;
    if (vol <= 0.01) return;
    const scaledPeak = Math.max(0.0002, gainPeak * vol);

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(scaledPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  tap() {
    this.tone(520, 0.045, 0, 0.04, 'triangle');
  }

  correct() {
    this.tone(587.33, 0.12, 0, 0.08, 'sine');
    this.tone(880, 0.18, 0.08, 0.08, 'sine');
  }

  wrong() {
    this.tone(240, 0.14, 0, 0.075, 'triangle');
    this.tone(196, 0.18, 0.09, 0.065, 'triangle');
  }

  streak() {
    this.tone(659.25, 0.1, 0, 0.07, 'sine');
    this.tone(783.99, 0.1, 0.07, 0.07, 'sine');
    this.tone(987.77, 0.16, 0.14, 0.08, 'sine');
  }

  chestOpen() {
    this.tone(523.25, 0.1, 0, 0.08, 'triangle');
    this.tone(659.25, 0.1, 0.08, 0.08, 'triangle');
    this.tone(783.99, 0.12, 0.16, 0.08, 'sine');
    this.tone(1046.5, 0.24, 0.24, 0.09, 'sine');
  }

  levelUp() {
    this.tone(440, 0.1, 0, 0.08, 'sine');
    this.tone(554.37, 0.1, 0.09, 0.08, 'sine');
    this.tone(659.25, 0.12, 0.18, 0.08, 'sine');
    this.tone(880, 0.14, 0.28, 0.09, 'sine');
    this.tone(1108.73, 0.3, 0.38, 0.09, 'sine');
  }

  lessonComplete() {
    this.tone(523.25, 0.12, 0, 0.09, 'sine');
    this.tone(659.25, 0.12, 0.1, 0.09, 'sine');
    this.tone(783.99, 0.14, 0.2, 0.09, 'sine');
    this.tone(1046.5, 0.28, 0.31, 0.1, 'sine');
  }
}

export const soundEngine = new SoundEngine();
