/**
 * Shared 16-bit Pixel Art VFX helpers using real transparent PNG sprites
 * (portal_logica.png, portal_python.png, portal_web.png, portal_js.png, antorcha.png)
 */
import { PixelAtlas } from './pixelAtlas';
import { getPngAsset, PngAssetKey } from './pngAssets';

export type PortalStyleKey = 'logic' | 'python' | 'web' | 'js' | 'all';

const PORTAL_PALETTES: Record<PortalStyleKey, { core: string; mid: string; outer: string; spark: string }> = {
  logic: { core: '#e0f2fe', mid: '#38bdf8', outer: '#1d4ed8', spark: '#7dd3fc' },
  python: { core: '#dcfce7', mid: '#22c55e', outer: '#15803d', spark: '#86efac' },
  web: { core: '#fae8ff', mid: '#e879f9', outer: '#06b6d4', spark: '#67e8f9' },
  js: { core: '#fef9c3', mid: '#f59e0b', outer: '#b45309', spark: '#fde047' },
  all: { core: '#f3e8ff', mid: '#a855f7', outer: '#581c87', spark: '#d8b4fe' },
};

const PORTAL_PNG_MAP: Partial<Record<PortalStyleKey, PngAssetKey>> = {
  logic: 'portal_logica',
  python: 'portal_python',
  web: 'portal_web',
  js: 'portal_js',
};

/**
 * Draws a real 16-bit PNG portal sprite with floor glow reflection, subtle
 * energy pulse, and rising pixel sparks.
 */
export function drawPixelPortal(
  ctx: CanvasRenderingContext2D,
  atlas: PixelAtlas,
  style: PortalStyleKey,
  cx: number,
  cy: number,
  tick: number,
  isNear: boolean,
  scale = 1.65
) {
  const pal = PORTAL_PALETTES[style];
  const pngKey = PORTAL_PNG_MAP[style];
  const png = pngKey ? getPngAsset(pngKey) : null;

  const targetH = Math.round(48 * scale);
  const pulse = 1 + Math.sin(tick * 0.08 + cx * 0.02) * (isNear ? 0.03 : 0.015);

  // 1. Floor glow reflection pool
  ctx.save();
  const glowR = (isNear ? 58 : 46) + Math.sin(tick * 0.08) * 4;
  const floorGrad = ctx.createRadialGradient(cx, cy + targetH * 0.44, 4, cx, cy + targetH * 0.44, glowR);
  floorGrad.addColorStop(0, pal.mid + (isNear ? '99' : '66'));
  floorGrad.addColorStop(0.55, pal.outer + '33');
  floorGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = floorGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy + targetH * 0.46, glowR, glowR * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  let drawW = Math.round(44 * scale);
  let drawH = targetH;

  if (png) {
    drawH = Math.round(targetH * pulse);
    drawW = Math.round((png.naturalWidth / png.naturalHeight) * drawH);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (isNear) {
      ctx.shadowColor = pal.mid;
      ctx.shadowBlur = 14;
    }
    ctx.drawImage(png, Math.round(cx - drawW / 2), Math.round(cy - drawH / 2), drawW, drawH);
    ctx.restore();
  } else {
    // Fallback for 'all' purple portal or while PNG is still loading
    const frame = atlas.portalFrames[style];
    const fx = Math.round(cx - drawW / 2);
    const fy = Math.round(cy - drawH / 2);
    const ix = Math.round(fx + 9 * scale);
    const iy = Math.round(fy + 10 * scale);
    const iw = Math.round(26 * scale);
    const ih = Math.round(36 * scale);

    ctx.save();
    const vGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, iw * 0.72);
    vGrad.addColorStop(0, pal.core);
    vGrad.addColorStop(0.4, pal.mid);
    vGrad.addColorStop(0.85, pal.outer);
    vGrad.addColorStop(1, '#090d1a');
    ctx.fillStyle = vGrad;
    ctx.fillRect(ix, iy, iw, ih);
    ctx.restore();

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(frame, fx, fy, drawW, drawH);
  }

  // 2. Rising energy sparks around the portal
  const fy = Math.round(cy - drawH / 2);
  for (let i = 0; i < 4; i++) {
    const phase = (tick * 0.028 + i * 0.25) % 1;
    const sx = Math.round(cx + Math.sin(tick * 0.06 + i * 2.1) * (drawW * 0.48));
    const sy = Math.round(fy + drawH - 8 - phase * (drawH * 0.85));
    ctx.fillStyle = i % 2 === 0 ? pal.core : pal.spark;
    ctx.globalAlpha = Math.sin(phase * Math.PI) * (isNear ? 1 : 0.75);
    ctx.fillRect(sx, sy, 3, 3);
  }
  ctx.globalAlpha = 1;
}

/**
 * Draws the real 16-bit PNG dungeon torch (antorcha.png) with warm flickering
 * amber light halo and subtle animated flame bob.
 */
export function drawPixelTorch(
  ctx: CanvasRenderingContext2D,
  atlas: PixelAtlas,
  x: number,
  y: number,
  tick: number,
  seed = 0,
  scale = 2
) {
  const flicker = 52 + Math.sin(tick * 0.22 + seed) * 7 + Math.cos(tick * 0.37 + seed) * 4;
  const grad = ctx.createRadialGradient(x, y - 6, 3, x, y - 6, flicker);
  grad.addColorStop(0, 'rgba(251, 191, 36, 0.38)');
  grad.addColorStop(0.45, 'rgba(249, 115, 22, 0.14)');
  grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y - 6, flicker, 0, Math.PI * 2);
  ctx.fill();

  const torchPng = getPngAsset('antorcha');
  ctx.imageSmoothingEnabled = false;
  if (torchPng) {
    const flamePulse = 1 + Math.sin(tick * 0.28 + seed * 1.7) * 0.04;
    const sh = Math.round(22 * scale * flamePulse);
    const sw = Math.round((torchPng.naturalWidth / torchPng.naturalHeight) * sh);
    ctx.drawImage(torchPng, Math.round(x - sw / 2), Math.round(y - sh / 2), sw, sh);
  } else {
    const frameIdx = Math.floor((tick + seed * 5) / 7) % atlas.torchFrames.length;
    const sprite = atlas.torchFrames[frameIdx];
    const sw = sprite.width * scale;
    const sh = sprite.height * scale;
    ctx.drawImage(sprite, Math.round(x - sw / 2), Math.round(y - sh / 2), sw, sh);
  }
}
