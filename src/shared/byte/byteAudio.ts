import { useSettingsStore } from '@/core/store/useSettingsStore';
import { haptics } from '@/shared/haptics/haptics';
import type { ByteBodyPose } from './types';

/**
 * ByteAudio — Byte never speaks human words; she makes short, warm, cute
 * vocalizations (soft hisses, trills, giggles, "mmm", sighs, glass taps)
 * synthesized cleanly with Web Audio API.
 */
class ByteAudioEngine {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    const s = useSettingsStore.getState();
    if (!s.soundEnabled || !s.byteSoundEnabled || s.soundVolume <= 0.01) return null;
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

  private chirp(
    startFreq: number,
    endFreq: number,
    duration: number,
    delay = 0,
    peak = 0.07,
    type: OscillatorType = 'sine'
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    const vol = useSettingsStore.getState().soundVolume ?? 0.7;
    const scaled = Math.max(0.0002, peak * vol);

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, start);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), start + duration);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(scaled, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  /** Soft snake hiss using filtered noise burst */
  private softHiss(duration = 0.14, delay = 0, peak = 0.03) {
    const ctx = this.getContext();
    if (!ctx) return;
    const vol = useSettingsStore.getState().soundVolume ?? 0.7;
    const sampleRate = ctx.sampleRate;
    const length = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / length) * Math.PI);
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 3400;
    filter.Q.value = 2.2;

    const gain = ctx.createGain();
    gain.gain.value = peak * vol;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(ctx.currentTime + delay);
  }

  playForPose(pose: ByteBodyPose) {
    switch (pose) {
      case 'saludo':
      case 'reencuentro':
        this.chirp(480, 740, 0.12, 0, 0.065, 'sine');
        this.chirp(660, 880, 0.14, 0.1, 0.065, 'sine');
        this.softHiss(0.09, 0.18, 0.02);
        haptics.light();
        break;

      case 'acierto':
      case 'aplaudir_cola':
      case 'meta_diaria':
        this.chirp(580, 860, 0.11, 0, 0.07, 'sine');
        this.chirp(860, 1080, 0.14, 0.09, 0.07, 'sine');
        haptics.success();
        break;

      case 'acierto_combo':
      case 'acierto_perfecto':
      case 'sube_nivel':
      case 'completa_unidad':
      case 'logro_nuevo':
        this.chirp(520, 680, 0.09, 0, 0.07, 'triangle');
        this.chirp(680, 880, 0.09, 0.08, 0.075, 'sine');
        this.chirp(880, 1240, 0.22, 0.16, 0.08, 'sine');
        haptics.success();
        break;

      case 'risa':
      case 'tocado':
      case 'mantener_presionado':
      case 'doble_toque':
        this.chirp(620, 820, 0.07, 0, 0.06, 'sine');
        this.chirp(700, 940, 0.07, 0.07, 0.06, 'sine');
        this.chirp(760, 1020, 0.09, 0.14, 0.06, 'sine');
        haptics.light();
        break;

      case 'error':
      case 'error_repetido':
      case 'pierde_corazon':
      case 'racha_rota':
        this.chirp(310, 220, 0.16, 0, 0.065, 'triangle');
        this.chirp(240, 270, 0.14, 0.16, 0.05, 'sine');
        haptics.error();
        break;

      case 'pensando':
      case 'confusion':
      case 'leyendo_lupa':
      case 'linterna_codigo':
        // Cute "mmm?" hum
        this.chirp(260, 315, 0.2, 0, 0.05, 'triangle');
        break;

      case 'idea':
      case 'gana_gemas':
      case 'gana_corazon':
      case 'abre_cofre':
        this.chirp(720, 1320, 0.14, 0, 0.07, 'sine');
        this.chirp(1040, 1520, 0.12, 0.08, 0.05, 'sine');
        haptics.light();
        break;

      case 'sorpresa':
      case 'inflarse':
        this.chirp(360, 860, 0.14, 0, 0.065, 'sine');
        break;

      case 'encogerse':
      case 'tristeza_leve':
      case 'racha_riesgo':
        this.chirp(440, 260, 0.22, 0, 0.055, 'sine');
        break;

      case 'dormido':
      case 'bostezo':
      case 'inactivo_duerme':
        // Soft descending sigh
        this.chirp(340, 210, 0.3, 0, 0.04, 'sine');
        this.softHiss(0.2, 0.1, 0.015);
        break;

      case 'recordatorio':
        // Gentle double glass tap
        this.chirp(920, 880, 0.04, 0, 0.06, 'triangle');
        this.chirp(960, 900, 0.04, 0.12, 0.06, 'triangle');
        break;

      case 'racha_aumenta':
        this.chirp(540, 810, 0.12, 0, 0.07, 'sine');
        this.softHiss(0.14, 0.06, 0.025);
        haptics.success();
        break;

      default:
        this.chirp(480, 560, 0.08, 0, 0.045, 'sine');
        break;
    }
  }
}

export const byteAudio = new ByteAudioEngine();
