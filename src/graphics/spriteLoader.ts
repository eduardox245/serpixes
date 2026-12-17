import { HeroId } from '../types/game';

interface NormBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface HeroSpriteFrames {
  idle: HTMLCanvasElement[];
  walk: HTMLCanvasElement[];
  attack: HTMLCanvasElement[];
  ready: boolean;
}

const SHEET_CONFIG: Record<HeroId, { src: string; idle: NormBox[]; walk: NormBox[]; attack?: NormBox[] }> = {
  ranger: {
    src: './heroes/sheet_ranger.jpg',
    idle: [
      { x: 0.05, y: 0.05, w: 0.30, h: 0.31 },
      { x: 0.35, y: 0.05, w: 0.30, h: 0.31 },
    ],
    walk: [
      { x: 0.05, y: 0.36, w: 0.30, h: 0.31 },
      { x: 0.35, y: 0.36, w: 0.30, h: 0.31 },
      { x: 0.65, y: 0.36, w: 0.30, h: 0.31 },
      { x: 0.35, y: 0.67, w: 0.30, h: 0.31 },
    ],
    attack: [
      { x: 0.65, y: 0.67, w: 0.30, h: 0.31 },
    ],
  },
  // High-detail Knight v2 sheet: top-left idle, top-center raised sword attack/celebrate, bottom 4 walk frames!
  knight: {
    src: './heroes/sheet_knight_v2.jpg',
    idle: [
      { x: 0.06, y: 0.06, w: 0.34, h: 0.44 },
    ],
    attack: [
      { x: 0.40, y: 0.06, w: 0.39, h: 0.44 },
    ],
    walk: [
      { x: 0.03, y: 0.56, w: 0.24, h: 0.38 },
      { x: 0.27, y: 0.56, w: 0.24, h: 0.38 },
      { x: 0.51, y: 0.56, w: 0.24, h: 0.38 },
      { x: 0.74, y: 0.56, w: 0.24, h: 0.38 },
    ],
  },
  // High-detail Wizard (left half of v2 sheet)
  mage: {
    src: './heroes/sheet_mage_eng_v2.jpg',
    idle: [
      { x: 0.10, y: 0.04, w: 0.34, h: 0.40 },
    ],
    walk: [
      { x: 0.02, y: 0.44, w: 0.24, h: 0.28 },
      { x: 0.28, y: 0.44, w: 0.21, h: 0.28 },
      { x: 0.26, y: 0.71, w: 0.23, h: 0.26 },
    ],
    attack: [
      { x: 0.02, y: 0.44, w: 0.24, h: 0.28 },
    ],
  },
  // High-detail Engineer (right half of v2 sheet)
  engineer: {
    src: './heroes/sheet_mage_eng_v2.jpg',
    idle: [
      { x: 0.62, y: 0.06, w: 0.28, h: 0.38 },
    ],
    walk: [
      { x: 0.53, y: 0.45, w: 0.19, h: 0.27 },
      { x: 0.80, y: 0.45, w: 0.19, h: 0.27 },
      { x: 0.68, y: 0.72, w: 0.16, h: 0.25 },
      { x: 0.84, y: 0.72, w: 0.15, h: 0.25 },
    ],
    attack: [
      { x: 0.53, y: 0.72, w: 0.16, h: 0.25 },
    ],
  },
};

function extractTransparentFrame(img: HTMLImageElement, box: NormBox): HTMLCanvasElement {
  const sx = Math.floor(box.x * img.naturalWidth);
  const sy = Math.floor(box.y * img.naturalHeight);
  const sw = Math.max(16, Math.floor(box.w * img.naturalWidth));
  const sh = Math.max(16, Math.floor(box.h * img.naturalHeight));

  const targetH = 96;
  const targetW = Math.max(32, Math.round((sw / sh) * targetH));

  const work = document.createElement('canvas');
  work.width = targetW;
  work.height = targetH;
  const wctx = work.getContext('2d', { willReadFrequently: true });
  if (!wctx) return work;

  wctx.imageSmoothingEnabled = false;
  wctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);

  const imgData = wctx.getImageData(0, 0, targetW, targetH);
  const data = imgData.data;

  const bgR = data[0];
  const bgG = data[1];
  const bgB = data[2];

  const isBg = (idx: number) => {
    const dr = data[idx] - bgR;
    const dg = data[idx + 1] - bgG;
    const db = data[idx + 2] - bgB;
    return dr * dr + dg * dg + db * db < 40 * 40;
  };

  const visited = new Uint8Array(targetW * targetH);
  const queue = new Int32Array(targetW * targetH);
  let head = 0;
  let tail = 0;

  const push = (px: number, py: number) => {
    const pos = py * targetW + px;
    if (visited[pos]) return;
    if (!isBg(pos * 4)) return;
    visited[pos] = 1;
    queue[tail++] = pos;
  };

  for (let x = 0; x < targetW; x++) {
    push(x, 0);
    push(x, targetH - 1);
  }
  for (let y = 0; y < targetH; y++) {
    push(0, y);
    push(targetW - 1, y);
  }

  while (head < tail) {
    const pos = queue[head++];
    data[pos * 4 + 3] = 0;
    const px = pos % targetW;
    const py = (pos - px) / targetW;
    if (px > 0) push(px - 1, py);
    if (px < targetW - 1) push(px + 1, py);
    if (py > 0) push(px, py - 1);
    if (py < targetH - 1) push(px, py + 1);
  }

  wctx.putImageData(imgData, 0, 0);

  let minX = targetW;
  let minY = targetH;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < targetH; y++) {
    for (let x = 0; x < targetW; x++) {
      if (data[(y * targetW + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) return work;

  const cw = maxX - minX + 1;
  const ch = maxY - minY + 1;
  const cropped = document.createElement('canvas');
  cropped.width = cw;
  cropped.height = ch;
  const cctx = cropped.getContext('2d');
  if (cctx) {
    cctx.imageSmoothingEnabled = false;
    cctx.drawImage(work, minX, minY, cw, ch, 0, 0, cw, ch);
  }
  return cropped;
}

const cache: Partial<Record<HeroId, HeroSpriteFrames>> = {};
const loading = new Set<HeroId>();

export function getHeroFrames(heroId: HeroId): HeroSpriteFrames | null {
  if (cache[heroId]?.ready) return cache[heroId]!;
  if (loading.has(heroId) || typeof window === 'undefined') return null;

  loading.add(heroId);
  const cfg = SHEET_CONFIG[heroId];
  const img = new Image();
  img.onload = () => {
    try {
      const idle = cfg.idle.map((b) => extractTransparentFrame(img, b));
      const walk = cfg.walk.map((b) => extractTransparentFrame(img, b));
      const attack = (cfg.attack || cfg.idle).map((b) => extractTransparentFrame(img, b));
      cache[heroId] = { idle, walk, attack, ready: true };
    } catch {
      // Fallback gracefully
    }
  };
  img.src = cfg.src;
  return null;
}

export function preloadAllHeroSheets() {
  (['knight', 'ranger', 'mage', 'engineer'] as HeroId[]).forEach((id) => getHeroFrames(id));
}
