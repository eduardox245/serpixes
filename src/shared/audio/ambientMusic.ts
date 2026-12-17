/**
 * Optional soft ambient focus music synthesized with Web Audio API.
 * Disabled by default; starts only when explicitly toggled on by the user.
 */
class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private playing = false;

  // Soft warm major-9 chord progression (C - F - Am - G)
  private readonly chords = [
    [261.63, 329.63, 392.0],
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [196.0, 246.94, 293.66],
  ];

  private playChord(freqs: number[]) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    for (const freq of freqs) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.015, now + 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 3.5);
    }
  }

  start() {
    if (this.playing || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.playing = true;
      this.playChord(this.chords[this.stepIndex % this.chords.length]);
      this.stepIndex += 1;
      this.timerId = window.setInterval(() => {
        if (!this.playing) return;
        this.playChord(this.chords[this.stepIndex % this.chords.length]);
        this.stepIndex += 1;
      }, 3600);
    } catch {
      this.playing = false;
    }
  }

  stop() {
    this.playing = false;
    if (this.timerId !== null && typeof window !== 'undefined') {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  isPlaying(): boolean {
    return this.playing;
  }
}

export const ambientMusic = new AmbientMusicEngine();
