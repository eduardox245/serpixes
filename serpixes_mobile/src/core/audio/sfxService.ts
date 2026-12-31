import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';

/**
 * Servicio nativo de audio 100 % offline para iOS (Expo Go y build nativo) y Android.
 * Usa `expo-audio` para reproducir tanto los 4 MP3 reales de logros del proyecto
 * (bronce, plata, oro, diamante/mítico) como los efectos rápidos de juego.
 */

export type SfxName = 'correct' | 'wrong' | 'combo' | 'chest' | 'unlock';
export type RankRaritySound = 'bronce' | 'plata' | 'oro' | 'diamante' | 'mitico';

type SfxDispatcher = (jsCode: string) => void;

const SFX_ASSETS: Record<SfxName, number> = {
  correct: require('../../../assets/audio/sfx-correct.wav'),
  wrong: require('../../../assets/audio/sfx-wrong.wav'),
  combo: require('../../../assets/audio/sfx-combo.wav'),
  chest: require('../../../assets/audio/sfx-chest.wav'),
  unlock: require('../../../assets/audio/sonido-gold.mp3'),
};

const RANK_MP3_ASSETS: Record<RankRaritySound, number> = {
  bronce: require('../../../assets/audio/sonido-bronze.mp3'),
  plata: require('../../../assets/audio/sonido-silver.mp3'),
  oro: require('../../../assets/audio/sonido-gold.mp3'),
  diamante: require('../../../assets/audio/sonido-diamond.mp3'),
  mitico: require('../../../assets/audio/sonido-diamond.mp3'),
};

let enabledFlag = true;
let audioModeConfigured = false;
let activeRankPlayer: AudioPlayer | null = null;
const playerCache = new Map<string, AudioPlayer>();

function ensureAudioMode() {
  if (audioModeConfigured) return;
  audioModeConfigured = true;
  void setAudioModeAsync({
    playsInSilentMode: true,
    interruptionMode: 'mixWithOthers',
  }).catch(() => {});
}

function getOrCreatePlayer(key: string, source: number): AudioPlayer | null {
  try {
    ensureAudioMode();
    let player = playerCache.get(key);
    if (!player) {
      player = createAudioPlayer(source);
      playerCache.set(key, player);
    }
    return player;
  } catch {
    return null;
  }
}

/** Conservado por compatibilidad con OfflineRunnerHost (el audio ahora es 100 % nativo). */
export function attachSfxDispatcher(_fn: SfxDispatcher | null) {
  // Audio nativo vía expo-audio; no depende del WebView.
}

export function setSfxEnabled(enabled: boolean) {
  enabledFlag = enabled;
  if (!enabled) {
    stopRankUnlockSound();
  }
}

export function playGameSfx(name: SfxName, _combo = 1) {
  if (!enabledFlag) return;
  const asset = SFX_ASSETS[name];
  if (!asset) return;
  const player = getOrCreatePlayer(`sfx_${name}`, asset);
  if (!player) return;
  try {
    void player.seekTo(0).catch(() => {});
    player.play();
  } catch {
    // Ignorar errores transitorios de audio
  }
}

export function playRankUnlockSound(rarity: RankRaritySound) {
  if (!enabledFlag) return;
  stopRankUnlockSound();
  const asset = RANK_MP3_ASSETS[rarity] ?? RANK_MP3_ASSETS.oro;
  const player = getOrCreatePlayer(`rank_${rarity}`, asset);
  if (!player) return;
  activeRankPlayer = player;
  try {
    void player.seekTo(0).catch(() => {});
    player.play();
  } catch {
    // Ignorar errores transitorios de audio
  }
}

export function stopRankUnlockSound() {
  if (!activeRankPlayer) return;
  try {
    activeRankPlayer.pause();
  } catch {
    // Ignorar
  }
  activeRankPlayer = null;
}
