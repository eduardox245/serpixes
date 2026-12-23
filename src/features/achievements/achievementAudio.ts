import { useSettingsStore } from '@/core/store/useSettingsStore';
import {
  getAchievementVoiceUrl,
  type AchievementRarity,
  type BadgeArtworkId,
} from './achievementsCatalog';

let actx: AudioContext | null = null;
let reverbNode: ConvolverNode | null = null;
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
    const len = Math.floor(actx.sampleRate * 1.35);
    const buf = actx.createBuffer(2, len, actx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8);
      }
    }
    reverbNode = actx.createConvolver();
    reverbNode.buffer = buf;
    const revGain = actx.createGain();
    revGain.gain.value = 0.26;
    reverbNode.connect(revGain);
    revGain.connect(actx.destination);
  }
  if (actx.state === 'suspended') {
    void actx.resume();
  }
  return actx;
}

export function playAchievementWhoosh(): void {
  if (!isSoundAllowed()) return;
  try {
    const c = getAudioContext();
    if (!c) return;
    const now = c.currentTime;
    const len = Math.floor(c.sampleRate * 0.62);
    const nbuf = c.createBuffer(1, len, c.sampleRate);
    const nd = nbuf.getChannelData(0);
    for (let i = 0; i < len; i++) nd[i] = Math.random() * 2 - 1;
    const noise = c.createBufferSource();
    noise.buffer = nbuf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 2.2;
    bp.frequency.setValueAtTime(220, now);
    bp.frequency.exponentialRampToValueAtTime(2800, now + 0.5);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.001, now);
    ng.gain.linearRampToValueAtTime(0.22, now + 0.4);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(c.destination);
    if (reverbNode) ng.connect(reverbNode);
    noise.start(now);
    noise.stop(now + 0.62);

    const sub = c.createOscillator();
    const sg = c.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(55, now);
    sub.frequency.exponentialRampToValueAtTime(160, now + 0.52);
    sg.gain.setValueAtTime(0.001, now);
    sg.gain.linearRampToValueAtTime(0.16, now + 0.42);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    sub.connect(sg);
    sg.connect(c.destination);
    sub.start(now);
    sub.stop(now + 0.6);
  } catch {
    // Ignore audio errors in restricted environments
  }
}

export function playAchievementFanfare(rarity: AchievementRarity): void {
  if (!isSoundAllowed()) return;
  try {
    const c = getAudioContext();
    if (!c) return;
    const now = c.currentTime;

    const kick = c.createOscillator();
    const kg = c.createGain();
    kick.type = 'sine';
    kick.frequency.setValueAtTime(140, now);
    kick.frequency.exponentialRampToValueAtTime(38, now + 0.24);
    kg.gain.setValueAtTime(0.42, now);
    kg.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    kick.connect(kg);
    kg.connect(c.destination);
    kick.start(now);
    kick.stop(now + 0.36);

    const chords: Record<AchievementRarity, number[]> = {
      bronce: [261.63, 329.63, 392.0, 523.25],
      plata: [293.66, 369.99, 440.0, 587.33],
      oro: [329.63, 415.3, 493.88, 659.25, 739.99],
      diamante: [349.23, 440.0, 523.25, 659.25, 783.99],
      mitico: [392.0, 493.88, 587.33, 739.99, 987.77],
    };
    const freqs = chords[rarity] ?? chords.oro;
    freqs.forEach((freq, idx) => {
      const t = now + idx * 0.045;
      [1, 2].forEach((mult, mIdx) => {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = mIdx === 0 ? 'triangle' : 'sine';
        o.frequency.setValueAtTime(freq * mult, t);
        const lp = c.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 2600;
        const amp = mIdx === 0 ? 0.13 : 0.055;
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(amp, t + 0.025);
        g.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
        o.connect(lp);
        lp.connect(g);
        g.connect(c.destination);
        if (reverbNode) g.connect(reverbNode);
        o.start(t);
        o.stop(t + 1.15);
      });
    });
  } catch {
    // Ignore audio errors
  }
}

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];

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
    g.gain.linearRampToValueAtTime(0.08, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    o.connect(g);
    g.connect(c.destination);
    if (reverbNode) g.connect(reverbNode);
    o.start(now);
    o.stop(now + 0.17);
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
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, i) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine';
      const t = now + i * 0.055;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.085, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      o.connect(g);
      g.connect(c.destination);
      if (reverbNode) g.connect(reverbNode);
      o.start(t);
      o.stop(t + 0.65);
    });
  } catch {
    // Ignore
  }
}

export async function playAchievementVoice(id: BadgeArtworkId): Promise<void> {
  if (!isSoundAllowed()) return;
  try {
    const c = getAudioContext();
    if (!c) return;
    let buffer = decodedVoiceCache.get(id);
    if (!buffer) {
      const res = await fetch(getAchievementVoiceUrl(id));
      if (!res.ok) return;
      const arr = await res.arrayBuffer();
      buffer = await c.decodeAudioData(arr.slice(0));
      decodedVoiceCache.set(id, buffer);
    }
    const src = c.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = 0.94;

    const low = c.createBiquadFilter();
    low.type = 'lowshelf';
    low.frequency.value = 180;
    low.gain.value = 6.5;

    const pres = c.createBiquadFilter();
    pres.type = 'peaking';
    pres.frequency.value = 3000;
    pres.Q.value = 1.2;
    pres.gain.value = 4.5;

    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 12;
    comp.ratio.value = 5;

    const dry = c.createGain();
    dry.gain.value = 1.25;
    const wet = c.createGain();
    wet.gain.value = 0.4;

    src.connect(low);
    low.connect(pres);
    pres.connect(comp);
    comp.connect(dry);
    dry.connect(c.destination);
    if (reverbNode) {
      comp.connect(wet);
      wet.connect(reverbNode);
    }
    src.start(c.currentTime);
  } catch {
    // Fallback silently if audio decode/fetch fails in test/offline edge
  }
}
