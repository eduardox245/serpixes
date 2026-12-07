// Soft 2D RPG / lo-fi chiptune background music sequencer using pure Web Audio API.
// Zero external files, low-pass filtered warm triangle/sine waves, smooth crossfades, localStorage persistence.

const BGM_STORAGE_KEY = 'neonbyte_bgm_prefs_v1';

export type BgmTrackId = 'home' | 'logic' | 'python' | 'html' | 'javascript' | 'sql' | 'oop';

interface TrackDef {
  id: BgmTrackId;
  bpm: number;
  // MIDI note numbers (0 = rest), 32 eighth-note steps = 4 bars
  melody: number[];
  bass: number[];
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Cozy, melodic 4-bar RPG loops (C4=60, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, C5=72)
const TRACKS: Record<BgmTrackId, TrackDef> = {
  // Peaceful starting village RPG theme (C major, 92 BPM)
  home: {
    id: 'home',
    bpm: 92,
    melody: [
      64, 0, 67, 0, 72, 0, 71, 67,  69, 0, 67, 0, 64, 0, 0, 0,
      62, 0, 64, 0, 67, 0, 69, 67,  64, 0, 62, 0, 60, 0, 0, 0,
    ],
    bass: [
      48, 0, 0, 0, 55, 0, 0, 0,  53, 0, 0, 0, 48, 0, 0, 0,
      50, 0, 0, 0, 55, 0, 0, 0,  48, 0, 55, 0, 48, 0, 0, 0,
    ],
  },
  // Adventurous village melody (C major / G major lift, 96 BPM)
  logic: {
    id: 'logic',
    bpm: 96,
    melody: [
      60, 64, 67, 0, 72, 0, 67, 0,  69, 72, 71, 67, 64, 0, 0, 0,
      62, 65, 69, 0, 67, 0, 64, 0,  62, 64, 62, 0, 60, 0, 0, 0,
    ],
    bass: [
      48, 0, 0, 0, 52, 0, 0, 0,  53, 0, 0, 0, 48, 0, 0, 0,
      50, 0, 0, 0, 55, 0, 0, 0,  55, 0, 50, 0, 48, 0, 0, 0,
    ],
  },
  // Natural, curious woodland flow for Python (F major / D minor color, 100 BPM)
  python: {
    id: 'python',
    bpm: 100,
    melody: [
      65, 0, 69, 72, 74, 0, 72, 0,  69, 67, 65, 0, 67, 0, 0, 0,
      62, 0, 65, 69, 72, 0, 69, 67, 65, 0, 64, 0, 65, 0, 0, 0,
    ],
    bass: [
      53, 0, 0, 0, 57, 0, 0, 0,  50, 0, 0, 0, 55, 0, 0, 0,
      50, 0, 0, 0, 53, 0, 0, 0,  48, 0, 55, 0, 53, 0, 0, 0,
    ],
  },
  // Bright, clean, creative theme for HTML & CSS (G major, 104 BPM)
  html: {
    id: 'html',
    bpm: 104,
    melody: [
      67, 71, 74, 0, 76, 0, 74, 71,  72, 0, 71, 69, 67, 0, 0, 0,
      64, 67, 71, 0, 74, 0, 71, 0,   69, 71, 69, 66, 67, 0, 0, 0,
    ],
    bass: [
      55, 0, 0, 0, 59, 0, 0, 0,  48, 0, 0, 0, 55, 0, 0, 0,
      52, 0, 0, 0, 59, 0, 0, 0,  50, 0, 54, 0, 55, 0, 0, 0,
    ],
  },
  // Smooth rhythmic synth-chill vibe for JavaScript (A minor / C major, 106 BPM)
  javascript: {
    id: 'javascript',
    bpm: 106,
    melody: [
      69, 0, 72, 0, 76, 74, 72, 0,  67, 0, 71, 0, 74, 72, 71, 0,
      65, 0, 69, 0, 72, 71, 69, 0,  64, 67, 71, 0, 69, 0, 0, 0,
    ],
    bass: [
      45, 0, 52, 0, 45, 0, 0, 0,  43, 0, 50, 0, 43, 0, 0, 0,
      41, 0, 48, 0, 41, 0, 0, 0,  40, 0, 47, 0, 45, 0, 0, 0,
    ],
  },
  // Calm crystalline vault ambience for SQL (E minor / G major, 90 BPM)
  sql: {
    id: 'sql',
    bpm: 90,
    melody: [
      64, 0, 67, 0, 71, 0, 67, 0,  66, 0, 69, 0, 71, 0, 0, 0,
      67, 0, 71, 0, 74, 0, 71, 69, 67, 0, 66, 0, 64, 0, 0, 0,
    ],
    bass: [
      40, 0, 0, 0, 47, 0, 0, 0,  42, 0, 0, 0, 47, 0, 0, 0,
      43, 0, 0, 0, 50, 0, 0, 0,  47, 0, 42, 0, 40, 0, 0, 0,
    ],
  },
  // Warm workshop groove for OOP (F major, 98 BPM)
  oop: {
    id: 'oop',
    bpm: 98,
    melody: [
      65, 69, 72, 0, 70, 69, 67, 0,  69, 72, 74, 0, 72, 0, 0, 0,
      70, 69, 67, 0, 65, 67, 69, 0,  67, 65, 64, 0, 65, 0, 0, 0,
    ],
    bass: [
      53, 0, 0, 0, 46, 0, 0, 0,  53, 0, 0, 0, 48, 0, 0, 0,
      46, 0, 0, 0, 53, 0, 0, 0,  48, 0, 52, 0, 53, 0, 0, 0,
    ],
  },
};

class RetroBgmEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private timerId: number | null = null;

  private unlocked = false;
  private step = 0;
  private nextNoteTime = 0;
  private currentTrackId: BgmTrackId = 'home';

  public enabled = true;
  public volume = 0.16; // Calm, low default volume (16%)

  constructor() {
    this.loadPrefs();
    if (typeof window !== 'undefined') {
      const unlock = () => {
        this.unlocked = true;
        if (this.enabled && this.volume > 0) {
          this.startLoop();
        }
      };
      window.addEventListener('pointerdown', unlock, { once: true, passive: true });
      window.addEventListener('keydown', unlock, { once: true, passive: true });
    }
  }

  private loadPrefs() {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      const raw = window.localStorage.getItem(BGM_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { enabled?: boolean; volume?: number };
      if (typeof parsed.enabled === 'boolean') this.enabled = parsed.enabled;
      if (typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1) {
        this.volume = parsed.volume;
      }
    } catch {
      // Ignore storage failures
    }
  }

  private savePrefs() {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      window.localStorage.setItem(
        BGM_STORAGE_KEY,
        JSON.stringify({ enabled: this.enabled, volume: this.volume })
      );
    } catch {
      // Ignore storage failures
    }
  }

  private ensureAudioGraph(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();

        this.filter = this.ctx.createBiquadFilter();
        this.filter.type = 'lowpass';
        this.filter.frequency.setValueAtTime(1250, this.ctx.currentTime);
        this.filter.Q.setValueAtTime(0.7, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.targetGain(), this.ctx.currentTime);

        this.filter.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended' && this.unlocked) {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx.state === 'running';
    } catch {
      return false;
    }
  }

  private targetGain(): number {
    if (!this.enabled || this.volume <= 0) return 0.0001;
    // Keep BGM gentle so it sits comfortably beneath SFX and study focus
    return Math.max(0.0001, this.volume * 0.24);
  }

  private scheduleStep(stepIndex: number, time: number, stepDuration: number) {
    if (!this.ctx || !this.filter) return;
    const track = TRACKS[this.currentTrackId] || TRACKS.home;
    const melMidi = track.melody[stepIndex % track.melody.length];
    const bassMidi = track.bass[stepIndex % track.bass.length];

    if (melMidi > 0) {
      this.triggerVoice(midiToFreq(melMidi), time, stepDuration * 1.45, 'triangle', 0.65);
    }
    if (bassMidi > 0) {
      this.triggerVoice(midiToFreq(bassMidi), time, stepDuration * 2.2, 'sine', 0.45);
    }
  }

  private triggerVoice(
    freq: number,
    time: number,
    duration: number,
    type: OscillatorType,
    level: number
  ) {
    if (!this.ctx || !this.filter) return;
    try {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, time);

      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(level, time + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(env);
      env.connect(this.filter);
      osc.start(time);
      osc.stop(time + duration + 0.03);
    } catch {
      // Never throw
    }
  }

  private tick = () => {
    if (!this.enabled || this.volume <= 0) return;
    if (!this.ensureAudioGraph() || !this.ctx) return;

    const track = TRACKS[this.currentTrackId] || TRACKS.home;
    const stepDuration = 60 / track.bpm / 2; // eighth note

    // Prevent drift if tab was backgrounded
    if (this.nextNoteTime < this.ctx.currentTime - 0.5) {
      this.nextNoteTime = this.ctx.currentTime + 0.05;
    }

    while (this.nextNoteTime < this.ctx.currentTime + 0.32) {
      this.scheduleStep(this.step, this.nextNoteTime, stepDuration);
      this.nextNoteTime += stepDuration;
      this.step = (this.step + 1) % track.melody.length;
    }
  };

  private startLoop() {
    if (!this.enabled || this.volume <= 0 || !this.unlocked) return;
    this.ensureAudioGraph();
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.targetGain(), now, 0.12);
      if (this.nextNoteTime < now) {
        this.nextNoteTime = now + 0.06;
      }
    }
    if (this.timerId === null && typeof window !== 'undefined') {
      this.timerId = window.setInterval(this.tick, 140);
    }
  }

  private stopLoop() {
    if (this.timerId !== null && typeof window !== 'undefined') {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
    }
  }

  public setTrack(trackId: BgmTrackId) {
    if (this.currentTrackId === trackId) return;
    if (this.ctx && this.masterGain && this.enabled && this.unlocked) {
      const now = this.ctx.currentTime;
      // Smooth fade down -> switch theme -> fade up
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
      setTimeout(() => {
        this.currentTrackId = trackId;
        this.step = 0;
        if (this.ctx && this.masterGain && this.enabled) {
          const t = this.ctx.currentTime;
          this.nextNoteTime = t + 0.05;
          this.masterGain.gain.setTargetAtTime(this.targetGain(), t, 0.16);
        }
      }, 220);
    } else {
      this.currentTrackId = trackId;
      this.step = 0;
    }
  }

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
    this.unlocked = true;
    this.savePrefs();
    if (enabled && this.volume > 0) {
      this.startLoop();
    } else {
      this.stopLoop();
    }
  }

  public setVolume(volume: number) {
    const clamped = Math.max(0, Math.min(1, volume));
    this.volume = clamped;
    this.enabled = clamped > 0;
    this.unlocked = true;
    this.savePrefs();
    if (this.enabled) {
      this.startLoop();
    } else {
      this.stopLoop();
    }
  }
}

export const bgm = new RetroBgmEngine();

export function trackForWorldId(worldId: number): BgmTrackId {
  if (worldId === 1) return 'logic';
  if (worldId === 2) return 'python';
  if (worldId === 3) return 'html';
  if (worldId === 4) return 'javascript';
  if (worldId === 6) return 'sql';
  if (worldId === 5) return 'oop';
  return 'home';
}
