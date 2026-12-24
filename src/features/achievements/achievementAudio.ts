import { useSettingsStore } from '@/core/store/useSettingsStore';
import {
  getAchievementVoiceUrl,
  type AchievementRarity,
  type BadgeArtworkId,
} from './achievementsCatalog';

let actx: AudioContext | null = null;
let reverbNode: ConvolverNode | null = null;
let unlockedForIos = false;
const decodedVoiceCache = new Map<string, AudioBuffer>();

function isSoundAllowed(): boolean {
  try {
    return useSettingsStore.getState().soundEnabled !== false;
  } catch {
    return true;
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!actx) {
    actx = new Ctx();
    const len = Math.floor(actx.sampleRate * 1.55);
    const buf = actx.createBuffer(2, len, actx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
      }
    }
    reverbNode = actx.createConvolver();
    reverbNode.buffer = buf;
    const revGain = actx.createGain();
    revGain.gain.value = 0.32;
    reverbNode.connect(revGain);
    revGain.connect(actx.destination);
  }
  if (actx.state === 'suspended') {
    void actx.resume();
  }
  return actx;
}

/**
 * Unlocks Web Audio on iOS Safari / WKWebView inside a direct user gesture.
 * Plays a 1-sample silent buffer so subsequent setTimeout-triggered SFX & voices always play on iPhone.
 */
export function unlockAchievementAudio(): void {
  if (typeof window === 'undefined') return;
  try {
    const c = getAudioContext();
    if (!c) return;
    if (c.state === 'suspended') {
      void c.resume();
    }
    if (!unlockedForIos) {
      const silent = c.createBuffer(1, 1, 22050);
      const src = c.createBufferSource();
      src.buffer = silent;
      src.connect(c.destination);
      src.start(0);
      unlockedForIos = true;
    }
  } catch {
    // Ignore in headless/test environments
  }
}

/** Pre-fetches and decodes a voice clip while inside a user gesture so playback has 0ms lag on iOS. */
export async function preloadAchievementVoice(id: BadgeArtworkId): Promise<void> {
  if (!isSoundAllowed()) return;
  try {
    const c = getAudioContext();
    if (!c || decodedVoiceCache.has(id)) return;
    const res = await fetch(getAchievementVoiceUrl(id));
    if (!res.ok) return;
    const arr = await res.arrayBuffer();
    const decoded = await c.decodeAudioData(arr.slice(0));
    decodedVoiceCache.set(id, decoded);
  } catch {
    // Fallback will handle playback
  }
}

export function playAchievementWhoosh(): void {
  if (!isSoundAllowed()) return;
  try {
    const c = getAudioContext();
    if (!c) return;
    const now = c.currentTime;
    const len = Math.floor(c.sampleRate * 0.56);
    const nbuf = c.createBuffer(1, len, c.sampleRate);
    const nd = nbuf.getChannelData(0);
    for (let i = 0; i < len; i++) nd[i] = Math.random() * 2 - 1;
    const noise = c.createBufferSource();
    noise.buffer = nbuf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 2.6;
    bp.frequency.setValueAtTime(180, now);
    bp.frequency.exponentialRampToValueAtTime(3400, now + 0.48);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.001, now);
    ng.gain.linearRampToValueAtTime(0.3, now + 0.38);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.54);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(c.destination);
    if (reverbNode) ng.connect(reverbNode);
    noise.start(now);
    noise.stop(now + 0.56);
  } catch {
    // Ignore
  }
}

/** V2 Punchy Arcade Brass Ensemble + Sub-Bass Drop + Cymbal Crash */
export function playAchievementFanfare(rarity: AchievementRarity): void {
  if (!isSoundAllowed()) return;
  try {
    const c = getAudioContext();
    if (!c) return;
    const now = c.currentTime;

    // 1. Massive Sub-Bass Impact Drop
    const kick = c.createOscillator();
    const kg = c.createGain();
    kick.type = 'sine';
    kick.frequency.setValueAtTime(165, now);
    kick.frequency.exponentialRampToValueAtTime(34, now + 0.32);
    kg.gain.setValueAtTime(0.62, now);
    kg.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
    kick.connect(kg);
    kg.connect(c.destination);
    kick.start(now);
    kick.stop(now + 0.48);

    // 2. Crisp Cymbal Sparkle Burst
    const clen = Math.floor(c.sampleRate * 0.42);
    const cbuf = c.createBuffer(1, clen, c.sampleRate);
    const cd = cbuf.getChannelData(0);
    for (let i = 0; i < clen; i++) cd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / clen, 2.2);
    const crash = c.createBufferSource();
    crash.buffer = cbuf;
    const hp = c.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 4800;
    const cg = c.createGain();
    cg.gain.setValueAtTime(0.15, now);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    crash.connect(hp);
    hp.connect(cg);
    cg.connect(c.destination);
    if (reverbNode) cg.connect(reverbNode);
    crash.start(now);

    // 3. Punchy Brass Fanfare Chord (detuned dual-saw through resonant lowpass envelope)
    const roots: Record<AchievementRarity, number> = {
      bronce: 220.0,
      plata: 246.94,
      oro: 261.63,
      diamante: 293.66,
      mitico: 329.63,
    };
    const r = roots[rarity] ?? 261.63;
    const chord = [r, r * 1.25, r * 1.5, r * 2];
    chord.forEach((freq) => {
      [-5, 5].forEach((detune) => {
        const o = c.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq, now);
        o.detune.value = detune;
        const lp = c.createBiquadFilter();
        lp.type = 'lowpass';
        lp.Q.value = 1.6;
        lp.frequency.setValueAtTime(500, now);
        lp.frequency.exponentialRampToValueAtTime(2800, now + 0.08);
        lp.frequency.exponentialRampToValueAtTime(1100, now + 0.9);
        const g = c.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.065, now + 0.035);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
        o.connect(lp);
        lp.connect(g);
        g.connect(c.destination);
        if (reverbNode) g.connect(reverbNode);
        o.start(now);
        o.stop(now + 0.98);
      });
    });
  } catch {
    // Ignore
  }
}

const PENTATONIC = [659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0];

export function playXpCoinTick(stepIndex: number): void {
  if (!isSoundAllowed()) return;
  try {
    const c = getAudioContext();
    if (!c) return;
    const now = c.currentTime;
    const f = PENTATONIC[Math.min(PENTATONIC.length - 1, Math.floor(stepIndex / 2))];
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.088, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    o.connect(g);
    g.connect(c.destination);
    if (reverbNode) g.connect(reverbNode);
    o.start(now);
    o.stop(now + 0.16);
  } catch {
    // Ignore
  }
}

export function playCardShimmer(): void {
  if (!isSoundAllowed()) return;
  try {
    const c = getAudioContext();
    if (!c) return;
    const now = c.currentTime;
    [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((freq, i) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine';
      const t = now + i * 0.048;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.088, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      o.connect(g);
      g.connect(c.destination);
      if (reverbNode) g.connect(reverbNode);
      o.start(t);
      o.stop(t + 0.64);
    });
  } catch {
    // Ignore
  }
}

/**
 * V2 Booming Arena Announcer Voice:
 * Main deep voice (0.92x) + Sub-Octave shadow layer (0.72x) + Bass boost + 75ms Stadium Slapback + Reverb.
 * Includes HTMLAudioElement fallback if Web Audio decoding is blocked on iOS.
 */
export async function playAchievementVoice(id: BadgeArtworkId): Promise<void> {
  if (!isSoundAllowed()) return;
  const url = getAchievementVoiceUrl(id);
  try {
    const c = getAudioContext();
    if (!c) throw new Error('No AudioContext');
    if (c.state === 'suspended') {
      await c.resume();
    }
    let buffer = decodedVoiceCache.get(id);
    if (!buffer) {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Fetch failed');
      const arr = await res.arrayBuffer();
      buffer = await c.decodeAudioData(arr.slice(0));
      decodedVoiceCache.set(id, buffer);
    }

    const now = c.currentTime;
    const master = c.createDynamicsCompressor();
    master.threshold.value = -20;
    master.knee.value = 10;
    master.ratio.value = 6;

    const low = c.createBiquadFilter();
    low.type = 'lowshelf';
    low.frequency.value = 160;
    low.gain.value = 8.5;

    const pres = c.createBiquadFilter();
    pres.type = 'peaking';
    pres.frequency.value = 3200;
    pres.Q.value = 1.2;
    pres.gain.value = 5.5;

    const slap = c.createDelay();
    slap.delayTime.value = 0.075;
    const slapGain = c.createGain();
    slapGain.gain.value = 0.24;

    low.connect(pres);
    pres.connect(master);
    master.connect(c.destination);
    if (reverbNode) {
      master.connect(reverbNode);
      master.connect(slap);
      slap.connect(slapGain);
      slapGain.connect(reverbNode);
    }

    // Layer 1: Heroic deep main voice
    const mainSrc = c.createBufferSource();
    mainSrc.buffer = buffer;
    mainSrc.playbackRate.value = 0.92;
    const mainGain = c.createGain();
    mainGain.gain.value = 1.35;
    mainSrc.connect(mainGain);
    mainGain.connect(low);

    // Layer 2: Booming sub-octave shadow voice
    const subSrc = c.createBufferSource();
    subSrc.buffer = buffer;
    subSrc.playbackRate.value = 0.72;
    const subLp = c.createBiquadFilter();
    subLp.type = 'lowpass';
    subLp.frequency.value = 420;
    const subGain = c.createGain();
    subGain.gain.value = 0.42;
    subSrc.connect(subLp);
    subLp.connect(subGain);
    subGain.connect(low);

    mainSrc.start(now);
    subSrc.start(now + 0.012);
  } catch {
    // Fallback for restricted WebViews / iOS Safari if AudioContext decode/resume fails
    try {
      const audio = new Audio(url);
      audio.volume = 1.0;
      await audio.play();
    } catch {
      // Ignore in test/headless
    }
  }
}
