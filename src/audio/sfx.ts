// Pure Web Audio API 8-bit / 16-bit RPG retro sound synthesizer
// Zero external audio files, safe lazy activation, localStorage persistence.

const AUDIO_STORAGE_KEY = 'neonbyte_audio_prefs_v1';

interface AudioPrefs {
  muted: boolean;
  volume: number;
}

class RetroAudioEngine {
  private ctx: AudioContext | null = null;
  private unlocked = false;
  public muted = false;
  public volume = 0.22;

  constructor() {
    this.loadPrefs();
    if (typeof window !== 'undefined') {
      const unlock = () => {
        this.unlocked = true;
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
      };
      window.addEventListener('pointerdown', unlock, { once: true, passive: true });
      window.addEventListener('keydown', unlock, { once: true, passive: true });
    }
  }

  private loadPrefs() {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      const raw = window.localStorage.getItem(AUDIO_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
      if (typeof parsed.muted === 'boolean') this.muted = parsed.muted;
      if (typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1) {
        this.volume = parsed.volume;
      }
    } catch {
      // Ignore storage read failures
    }
  }

  public savePrefs() {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      window.localStorage.setItem(
        AUDIO_STORAGE_KEY,
        JSON.stringify({ muted: this.muted, volume: this.volume })
      );
    } catch {
      // Ignore storage write failures
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    this.savePrefs();
  }

  public setVolume(volume: number) {
    const clamped = Math.max(0, Math.min(1, volume));
    this.volume = clamped;
    this.muted = clamped === 0;
    this.savePrefs();
  }

  private getContext(): AudioContext | null {
    if (this.muted || this.volume <= 0) return null;
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended' && this.unlocked) {
        this.ctx.resume().catch(() => {});
      }
      if (this.ctx.state === 'suspended') return null;
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playNote(
    freq: number,
    duration: number,
    options: {
      type?: OscillatorType;
      delay?: number;
      gainScale?: number;
      slideTo?: number;
    } = {}
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const { type = 'triangle', delay = 0, gainScale = 1, slideTo } = options;
      const now = ctx.currentTime + delay;

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      // Gentle low-pass filter makes 8-bit square/triangle tones warm and non-fatiguing
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, now);

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
      }

      const peak = Math.max(0.001, this.volume * gainScale * 0.22);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Never block UI on audio errors
    }
  }

  // Ultra-subtle keystroke (muted by default to keep typing calm)
  playKey() {
    // Intentionally silent for peaceful coding
  }

  // Soft retro "blip / pop" for buttons & selections
  playClick() {
    this.playNote(580, 0.045, { type: 'triangle', gainScale: 0.55, slideTo: 720 });
  }

  // Quick ascending RPG menu chime when opening a lesson or changing screen
  playNavigate() {
    this.playNote(440, 0.06, { type: 'triangle', delay: 0, gainScale: 0.6 });
    this.playNote(660, 0.085, { type: 'triangle', delay: 0.055, gainScale: 0.65 });
  }

  // Subtle scan/processing "bweep" when running code
  playRun() {
    this.playNote(360, 0.075, { type: 'square', delay: 0, gainScale: 0.35, slideTo: 520 });
    this.playNote(520, 0.08, { type: 'triangle', delay: 0.065, gainScale: 0.45, slideTo: 640 });
  }

  // Joyful short 8-bit victory / confirmation chord
  playSuccess() {
    this.playNote(523.25, 0.11, { type: 'square', delay: 0, gainScale: 0.42 });      // C5
    this.playNote(659.25, 0.11, { type: 'square', delay: 0.075, gainScale: 0.45 });  // E5
    this.playNote(783.99, 0.12, { type: 'square', delay: 0.15, gainScale: 0.48 });   // G5
    this.playNote(1046.5, 0.2, { type: 'triangle', delay: 0.22, gainScale: 0.7 });   // C6
  }

  // Soft, low "bonk" warning (never harsh or shrill)
  playError() {
    this.playNote(210, 0.11, { type: 'triangle', delay: 0, gainScale: 0.75, slideTo: 155 });
    this.playNote(150, 0.15, { type: 'triangle', delay: 0.09, gainScale: 0.7, slideTo: 120 });
  }

  // Short 4-note retro fanfare for level up or completing an entire course
  playLevelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playNote(n, i === 3 ? 0.28 : 0.11, {
        type: i === 3 ? 'triangle' : 'square',
        delay: i * 0.09,
        gainScale: i === 3 ? 0.85 : 0.5,
      });
    });
  }

  // Gentle sparkle when opening a hint
  playHint() {
    this.playNote(620, 0.07, { type: 'triangle', delay: 0, gainScale: 0.55 });
    this.playNote(880, 0.12, { type: 'triangle', delay: 0.065, gainScale: 0.6 });
  }

  playBuy() {
    this.playSuccess();
  }
}

export const sfx = new RetroAudioEngine();
