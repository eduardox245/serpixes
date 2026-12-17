/**
 * Loader and cache for real 16-bit pixel-art PNG assets stored in
 * public/assets/sprites/ (and mirrored in assets/sprites/ for Vite publicDir).
 */

export type PngAssetKey =
  | 'portal_logica'
  | 'portal_python'
  | 'portal_web'
  | 'portal_js'
  | 'guardian_glitch'
  | 'mesa_lobby'
  | 'antorcha'
  | 'muro_tileset'
  | 'suelo_tileset';

const ASSET_URLS: Record<PngAssetKey, string> = {
  portal_logica: './sprites/portal_logica.png',
  portal_python: './sprites/portal_python.png',
  portal_web: './sprites/portal_web.png',
  portal_js: './sprites/portal_js.png',
  guardian_glitch: './sprites/guardian_glitch.png',
  mesa_lobby: './sprites/mesa_lobby.png',
  antorcha: './sprites/antorcha.png',
  muro_tileset: './sprites/muro_tileset.png',
  suelo_tileset: './sprites/suelo_tileset.png',
};

const imageCache: Partial<Record<PngAssetKey, HTMLImageElement>> = {};
const loadedKeys = new Set<PngAssetKey>();

export function getPngAsset(key: PngAssetKey): HTMLImageElement | null {
  const existing = imageCache[key];
  if (existing && loadedKeys.has(key) && existing.naturalWidth > 0) {
    return existing;
  }
  if (!existing && typeof window !== 'undefined') {
    const img = new Image();
    img.onload = () => {
      loadedKeys.add(key);
    };
    img.src = ASSET_URLS[key];
    imageCache[key] = img;
  }
  return null;
}

export function preloadPngAssets(): void {
  (Object.keys(ASSET_URLS) as PngAssetKey[]).forEach((k) => {
    getPngAsset(k);
  });
}
