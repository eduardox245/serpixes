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

  private tone(freq: number, duration: number, delay = 0, gainPeak = 0.08, type: OscillatorType = 'sine') {
    const ctx = this.getContext();
    if (!ctx) return;

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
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
    this.tone(587.33, 0.12, 0, 0.09, 'sine');
    this.tone(880, 0.18, 0.08, 0.09, 'sine');
  }

  wrong() {
    this.tone(240, 0.14, 0, 0.08, 'triangle');
    this.tone(196, 0.18, 0.09, 0.07, 'triangle');
  }

  lessonComplete() {
    this.tone(523.25, 0.12, 0, 0.09, 'sine');
    this.tone(659.25, 0.12, 0.1, 0.09, 'sine');
    this.tone(783.99, 0.14, 0.2, 0.09, 'sine');
    this.tone(1046.5, 0.28, 0.31, 0.1, 'sine');
  }
}

export const soundEngine = new SoundEngine();
