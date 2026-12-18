import type { ByteBodyPose } from './types';

export type ByteSpriteAnimationName =
  | 'idle'
  | 'happy'
  | 'celebrate'
  | 'sad'
  | 'thinking'
  | 'sleep'
  | 'surprised'
  | 'greeting';

export interface ByteSpriteAnimationMeta {
  name: ByteSpriteAnimationName;
  fps: number;
  loop: boolean;
  frameCount: number;
  frameWidth: number;
  frameHeight: number;
  durationMs: number;
  sheetUrl: string;
}

export const BYTE_SPRITE_FRAME_SIZE = 256;

export const BYTE_SPRITE_ANIMATIONS: Record<ByteSpriteAnimationName, ByteSpriteAnimationMeta> = {
  idle: {
    name: 'idle',
    fps: 24,
    loop: true,
    frameCount: 36,
    frameWidth: 256,
    frameHeight: 256,
    durationMs: 1500,
    sheetUrl: './assets/byte/sheets/idle.png',
  },
  happy: {
    name: 'happy',
    fps: 24,
    loop: true,
    frameCount: 24,
    frameWidth: 256,
    frameHeight: 256,
    durationMs: 1000,
    sheetUrl: './assets/byte/sheets/happy.png',
  },
  celebrate: {
    name: 'celebrate',
    fps: 24,
    loop: true,
    frameCount: 32,
    frameWidth: 256,
    frameHeight: 256,
    durationMs: 1333,
    sheetUrl: './assets/byte/sheets/celebrate.png',
  },
  sad: {
    name: 'sad',
    fps: 24,
    loop: true,
    frameCount: 24,
    frameWidth: 256,
    frameHeight: 256,
    durationMs: 1000,
    sheetUrl: './assets/byte/sheets/sad.png',
  },
  thinking: {
    name: 'thinking',
    fps: 24,
    loop: true,
    frameCount: 28,
    frameWidth: 256,
    frameHeight: 256,
    durationMs: 1167,
    sheetUrl: './assets/byte/sheets/thinking.png',
  },
  sleep: {
    name: 'sleep',
    fps: 24,
    loop: true,
    frameCount: 32,
    frameWidth: 256,
    frameHeight: 256,
    durationMs: 1333,
    sheetUrl: './assets/byte/sheets/sleep.png',
  },
  surprised: {
    name: 'surprised',
    fps: 24,
    loop: false,
    frameCount: 20,
    frameWidth: 256,
    frameHeight: 256,
    durationMs: 833,
    sheetUrl: './assets/byte/sheets/surprised.png',
  },
  greeting: {
    name: 'greeting',
    fps: 24,
    loop: true,
    frameCount: 28,
    frameWidth: 256,
    frameHeight: 256,
    durationMs: 1167,
    sheetUrl: './assets/byte/sheets/greeting.png',
  },
};

/** Maps any semantic ByteBodyPose from the app to one of the 8 core sprite sheet animations. */
export function mapPoseToSpriteAnimation(pose: ByteBodyPose): ByteSpriteAnimationName {
  switch (pose) {
    case 'saludo':
    case 'reencuentro':
    case 'recordatorio':
      return 'greeting';
    case 'acierto':
    case 'risa':
    case 'orgullo':
    case 'tocado':
    case 'doble_toque':
    case 'gana_corazon':
    case 'gana_gemas':
    case 'abre_cofre':
    case 'logro_nuevo':
    case 'error_repetido':
      return 'happy';
    case 'acierto_combo':
    case 'acierto_perfecto':
    case 'completa_unidad':
    case 'sube_nivel':
    case 'racha_aumenta':
    case 'aplaudir_cola':
    case 'meta_diaria':
      return 'celebrate';
    case 'error':
    case 'pierde_corazon':
    case 'tristeza_leve':
    case 'racha_riesgo':
    case 'racha_rota':
    case 'encogerse':
      return 'sad';
    case 'pensando':
    case 'confusion':
    case 'leyendo_lupa':
    case 'linterna_codigo':
    case 'cartel_pista':
    case 'asomarse_pista':
    case 'senalando':
    case 'escribir_aire':
    case 'contar_cola':
    case 'empujar_bloque':
      return 'thinking';
    case 'dormido':
    case 'inactivo_duerme':
    case 'bostezo':
      return 'sleep';
    case 'sorpresa':
    case 'idea':
    case 'inflarse':
    case 'mantener_presionado':
    case 'arrastrar':
    case 'cambio_tema':
      return 'surprised';
    case 'neutral':
    default:
      return 'idle';
  }
}

// Shared in-memory image cache so switching animations never flickers
const sheetImageCache = new Map<ByteSpriteAnimationName, HTMLImageElement>();
let preloadStarted = false;

export function getOrLoadSpriteSheet(name: ByteSpriteAnimationName): HTMLImageElement | null {
  if (typeof Image === 'undefined') return null;
  const cached = sheetImageCache.get(name);
  if (cached) return cached;

  const img = new Image();
  img.decoding = 'async';
  img.src = BYTE_SPRITE_ANIMATIONS[name].sheetUrl;
  sheetImageCache.set(name, img);
  return img;
}

export function preloadByteSpriteSheets(): void {
  if (preloadStarted || typeof Image === 'undefined') return;
  preloadStarted = true;
  (Object.keys(BYTE_SPRITE_ANIMATIONS) as ByteSpriteAnimationName[]).forEach((name) => {
    getOrLoadSpriteSheet(name);
  });
}
