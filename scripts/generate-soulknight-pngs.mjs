/**
 * Rich 16-Bit Soul Knight Pixel Art RGBA PNG Generator (v2 — Detailed Shading & Dithering)
 * Pure Node.js RGBA PNG output: 100% clean alpha transparency (zero halos),
 * uniform 1px #0b0e18 dark outline, rich 5-tone 16-bit pixel shading, curved swirls,
 * wood grain, stone cracks, and organic layered flames (zero flat white blocks).
 */
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outPublic = path.join(root, 'public', 'assets', 'sprites');
const outAssets = path.join(root, 'assets', 'sprites');

fs.mkdirSync(outPublic, { recursive: true });
fs.mkdirSync(outAssets, { recursive: true });

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodeRGBAtoPNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function hexToRgba(hex) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) : 255;
  return [r, g, b, a];
}

class PixelCanvas {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.buf = Buffer.alloc(w * h * 4);
  }

  p(x, y, hex) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    if (ix < 0 || ix >= this.w || iy < 0 || iy >= this.h) return;
    const [r, g, b, a] = hexToRgba(hex);
    const o = (iy * this.w + ix) * 4;
    this.buf[o] = r;
    this.buf[o + 1] = g;
    this.buf[o + 2] = b;
    this.buf[o + 3] = a;
  }

  r(x, y, w, h, hex) {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        this.p(x + dx, y + dy, hex);
      }
    }
  }

  outline(hex = '#0b0e18') {
    const src = Buffer.from(this.buf);
    const [or, og, ob, oa] = hexToRgba(hex);
    const isOpaque = (x, y) => {
      if (x < 0 || x >= this.w || y < 0 || y >= this.h) return false;
      return src[(y * this.w + x) * 4 + 3] > 0;
    };
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        if (isOpaque(x, y)) continue;
        if (isOpaque(x - 1, y) || isOpaque(x + 1, y) || isOpaque(x, y - 1) || isOpaque(x, y + 1)) {
          const o = (y * this.w + x) * 4;
          this.buf[o] = or;
          this.buf[o + 1] = og;
          this.buf[o + 2] = ob;
          this.buf[o + 3] = oa;
        }
      }
    }
  }

  save(filename, scale = 3) {
    const ow = this.w * scale;
    const oh = this.h * scale;
    const out = Buffer.alloc(ow * oh * 4);
    for (let y = 0; y < oh; y++) {
      const sy = Math.floor(y / scale);
      for (let x = 0; x < ow; x++) {
        const sx = Math.floor(x / scale);
        const so = (sy * this.w + sx) * 4;
        const doff = (y * ow + x) * 4;
        out[doff] = this.buf[so];
        out[doff + 1] = this.buf[so + 1];
        out[doff + 2] = this.buf[so + 2];
        out[doff + 3] = this.buf[so + 3];
      }
    }
    const png = encodeRGBAtoPNG(ow, oh, out);
    fs.writeFileSync(path.join(outPublic, filename), png);
    fs.writeFileSync(path.join(outAssets, filename), png);
    console.log(`Saved 16-bit RGBA PNG (${ow}x${oh}): ${filename}`);
  }
}

// ---------------------------------------------------------------------------
// 1. DETAILED 16-BIT COMPACT PORTALS (32x36 native -> 96x108 crisp 3x PNG)
// Sculpted stone/metal masonry arch + 5-tone swirling vortex (NO flat white box!)
// ---------------------------------------------------------------------------
function buildDetailedPortal(cfg) {
  const c = new PixelCanvas(32, 36);

  // Step 1: Sculpted stone/metal base plinth with bevel & shadow
  c.r(3, 30, 26, 4, cfg.stoneShadow);
  c.r(4, 30, 24, 3, cfg.stoneMid);
  c.r(4, 30, 24, 1, cfg.stoneHi);
  c.p(10, 31, cfg.stoneShadow);
  c.p(21, 31, cfg.stoneShadow);
  c.p(10, 32, cfg.stoneShadow);
  c.p(21, 32, cfg.stoneShadow);

  // Step 2: Left & Right carved masonry columns with brick seams & highlights
  for (const colX of [4, 23]) {
    c.r(colX, 10, 5, 20, cfg.stoneMid);
    c.r(colX, 10, 1, 20, cfg.stoneHi);
    c.r(colX + 4, 10, 1, 20, cfg.stoneShadow);
    // Masonry block seams
    for (const sy of [14, 19, 24]) {
      c.r(colX, sy, 5, 1, cfg.stoneShadow);
      c.r(colX + 1, sy + 1, 3, 1, cfg.stoneHi);
    }
    // Column capital & base collars
    c.r(colX - 1, 10, 7, 2, cfg.stoneHi);
    c.r(colX - 1, 12, 7, 1, cfg.stoneShadow);
    c.r(colX - 1, 28, 7, 2, cfg.stoneMid);
    c.r(colX - 1, 28, 7, 1, cfg.stoneHi);
  }

  // Step 3: Sculpted arched crown with stepped voussoir stones
  c.r(5, 7, 22, 4, cfg.stoneMid);
  c.r(7, 5, 18, 3, cfg.stoneMid);
  c.r(10, 4, 12, 2, cfg.stoneHi);
  c.r(6, 7, 3, 1, cfg.stoneHi);
  c.r(23, 7, 3, 1, cfg.stoneHi);
  // Arch stone seams
  c.p(9, 6, cfg.stoneShadow);
  c.p(9, 7, cfg.stoneShadow);
  c.p(22, 6, cfg.stoneShadow);
  c.p(22, 7, cfg.stoneShadow);
  // Inner dark shadow lip inside arch
  c.r(9, 9, 14, 1, '#0b0e18');

  // Step 4: Rich 5-tone pixel-swirl energy vortex (radial + spiral math, NO white box!)
  const vx0 = 9, vy0 = 10, vw = 14, vh = 20;
  const vcx = vx0 + vw / 2 - 0.5;
  const vcy = vy0 + vh / 2 - 0.5;
  for (let y = vy0; y < vy0 + vh; y++) {
    for (let x = vx0; x < vx0 + vw; x++) {
      const nx = (x - vcx) / (vw * 0.5);
      const ny = (y - vcy) / (vh * 0.5);
      const dist = Math.sqrt(nx * nx + ny * ny);
      const angle = Math.atan2(ny, nx);
      // 2-arm pixel spiral wave
      const spiral = Math.sin(angle * 2.0 + dist * 5.2);
      const val = (1 - Math.min(1, dist)) * 0.72 + (spiral * 0.5 + 0.5) * 0.34;
      const dither = ((x + y) & 1) ? 0.04 : -0.04;
      const v = val + dither;

      let col = cfg.v0;
      if (v > 0.86) col = cfg.v4;
      else if (v > 0.68) col = cfg.v3;
      else if (v > 0.50) col = cfg.v2;
      else if (v > 0.32) col = cfg.v1;
      c.p(x, y, col);
    }
  }
  // Tiny 1px star glints inside vortex (subtle, not a block!)
  c.p(15, 19, cfg.glint);
  c.p(16, 20, cfg.glint);
  c.p(12, 15, cfg.v4);
  c.p(19, 24, cfg.v4);

  // Step 5: Theme-specific 16-bit carved details
  if (cfg.kind === 'logic') {
    // Glowing runic cyan keystone + circuit traces
    c.r(14, 3, 4, 5, '#0284c7');
    c.r(15, 4, 2, 3, '#38bdf8');
    c.p(15, 4, '#bae6fd');
    for (const ry of [15, 20, 25]) {
      c.r(5, ry, 2, 2, '#38bdf8');
      c.p(5, ry, '#bae6fd');
      c.r(25, ry, 2, 2, '#38bdf8');
      c.p(25, ry, '#bae6fd');
    }
  } else if (cfg.kind === 'python') {
    // Faceted emerald crown gem + coiled emerald serpent bands
    c.r(14, 2, 4, 6, '#059669');
    c.r(15, 3, 2, 4, '#34d399');
    c.p(15, 3, '#d1fae5');
    // Coiled emerald scales hugging pillars
    for (const sy of [13, 18, 23]) {
      c.r(4, sy, 5, 2, '#15803d');
      c.r(5, sy, 3, 1, '#4ade80');
      c.r(23, sy + 2, 5, 2, '#15803d');
      c.r(24, sy + 2, 3, 1, '#4ade80');
    }
  } else if (cfg.kind === 'web') {
    // Faceted cyan & magenta crystal shards jutting from crown & corners
    c.r(14, 2, 4, 5, '#06b6d4');
    c.r(15, 2, 2, 3, '#67e8f9');
    c.p(15, 2, '#ecfeff');
    // Left magenta shard
    c.r(4, 5, 4, 4, '#c026d3');
    c.r(5, 5, 2, 2, '#f0abfc');
    // Right cyan shard
    c.r(24, 5, 4, 4, '#0891b2');
    c.r(25, 5, 2, 2, '#67e8f9');
    // Lower crystal clusters
    c.r(2, 26, 3, 4, '#d946ef');
    c.p(3, 26, '#f5d0fe');
    c.r(27, 26, 3, 4, '#06b6d4');
    c.p(28, 26, '#cffafe');
  } else if (cfg.kind === 'js') {
    // Detailed toothed golden crown gear + corner mini-gears & brass rivets
    const drawMiniGear = (gx, gy, outer, hi, hub) => {
      c.r(gx - 2, gy - 2, 5, 5, outer);
      c.r(gx - 1, gy - 1, 3, 3, hi);
      c.p(gx, gy, hub);
      c.p(gx, gy - 3, hi);
      c.p(gx, gy + 3, outer);
      c.p(gx - 3, gy, hi);
      c.p(gx + 3, gy, outer);
    };
    drawMiniGear(16, 4, '#b45309', '#fbbf24', '#451a03');
    drawMiniGear(5, 8, '#92400e', '#f59e0b', '#451a03');
    drawMiniGear(26, 8, '#92400e', '#f59e0b', '#451a03');
    for (const ry of [16, 22]) {
      c.p(6, ry, '#fde047');
      c.p(25, ry, '#fde047');
    }
  }

  c.outline('#0b0e18');
  return c;
}

buildDetailedPortal({
  kind: 'logic',
  stoneShadow: '#161f33',
  stoneMid: '#2a3752',
  stoneHi: '#52678f',
  v0: '#0b1838',
  v1: '#1d4ed8',
  v2: '#0284c7',
  v3: '#38bdf8',
  v4: '#bae6fd',
  glint: '#f0f9ff',
}).save('portal_logica.png', 3);

buildDetailedPortal({
  kind: 'python',
  stoneShadow: '#142420',
  stoneMid: '#29423a',
  stoneHi: '#4a7063',
  v0: '#082418',
  v1: '#15803d',
  v2: '#10b981',
  v3: '#4ade80',
  v4: '#bbf7d0',
  glint: '#ecfdf5',
}).save('portal_python.png', 3);

buildDetailedPortal({
  kind: 'web',
  stoneShadow: '#181430',
  stoneMid: '#2f2957',
  stoneHi: '#59508f',
  v0: '#160b2e',
  v1: '#7e22ce',
  v2: '#d946ef',
  v3: '#22d3ee',
  v4: '#a5f3fc',
  glint: '#fae8ff',
}).save('portal_web.png', 3);

buildDetailedPortal({
  kind: 'js',
  stoneShadow: '#2b190c',
  stoneMid: '#633716',
  stoneHi: '#a15c25',
  v0: '#291204',
  v1: '#92400e',
  v2: '#d97706',
  v3: '#fbbf24',
  v4: '#fef08a',
  glint: '#fffbeb',
}).save('portal_js.png', 3);

// ---------------------------------------------------------------------------
// 2. COMPACT SOUL KNIGHT CHIBI GLITCH GUARDIAN (26x28 -> 78x84 PNG)
// Kept compact & chibi with extra 16-bit metallic speculars & visor depth
// ---------------------------------------------------------------------------
function buildSoulKnightGuardian() {
  const c = new PixelCanvas(26, 28);

  // Armored boots with toe highlight
  c.r(7, 22, 4, 4, '#273145');
  c.r(7, 22, 3, 2, '#475569');
  c.p(8, 22, '#94a3b8');
  c.r(15, 22, 4, 4, '#273145');
  c.r(15, 22, 3, 2, '#475569');
  c.p(16, 22, '#94a3b8');

  // Compact armored torso with bevel shading
  c.r(6, 14, 14, 9, '#2b354a');
  c.r(7, 15, 12, 7, '#3f4c66');
  c.r(7, 15, 12, 2, '#64748b');
  c.r(7, 20, 12, 2, '#1a2234');
  c.r(11, 20, 4, 2, '#0284c7');
  c.r(12, 20, 2, 1, '#38bdf8');
  // Glowing cyan chest core with ring shading
  c.r(10, 16, 6, 4, '#0f172a');
  c.r(11, 16, 4, 3, '#06b6d4');
  c.r(12, 17, 2, 1, '#cffafe');

  // Spiked pauldrons & gauntlets
  c.r(3, 14, 4, 6, '#2b354a');
  c.r(3, 14, 3, 2, '#64748b');
  c.p(4, 14, '#cbd5e1');
  c.r(19, 14, 4, 6, '#2b354a');
  c.r(20, 14, 3, 2, '#64748b');
  c.p(21, 14, '#cbd5e1');

  // Compact pixel glitch sword pointing left
  c.r(1, 18, 4, 2, '#06b6d4');
  c.r(1, 18, 3, 1, '#a5f3fc');
  c.r(4, 17, 2, 4, '#94a3b8');
  c.p(4, 17, '#e2e8f0');

  // Chibi horned dark-steel helmet
  c.r(6, 5, 14, 10, '#3b4761');
  c.r(7, 4, 12, 2, '#64748b');
  c.r(7, 6, 12, 2, '#94a3b8');
  c.r(12, 4, 2, 5, '#cbd5e1'); // central helmet ridge
  // Curved horns with shade
  c.r(4, 2, 2, 4, '#94a3b8');
  c.p(4, 2, '#e2e8f0');
  c.r(20, 2, 2, 4, '#94a3b8');
  c.p(20, 2, '#e2e8f0');
  // Dark visor slot + glowing crimson-magenta eyes
  c.r(7, 9, 11, 4, '#0d1324');
  c.r(8, 10, 3, 2, '#e11d48');
  c.r(8, 10, 2, 1, '#fb7185');
  c.p(9, 10, '#ffe4e6');
  c.r(13, 10, 3, 2, '#e11d48');
  c.r(13, 10, 2, 1, '#fb7185');
  c.p(14, 10, '#ffe4e6');

  c.outline('#0b0e18');
  return c;
}

const guardian = buildSoulKnightGuardian();
guardian.save('guardian_glitch.png', 3);
guardian.save('guardián_glitch.png', 3);

// ---------------------------------------------------------------------------
// 3. DETAILED 16-BIT OAK COMMAND TABLE (52x30 -> 156x90 PNG)
// Wood grain planks, rivets, detailed dungeon map, shaded brass lantern, scroll & mug
// ---------------------------------------------------------------------------
function buildDetailedTable() {
  const c = new PixelCanvas(52, 30);

  // Shaded sturdy legs
  c.r(4, 21, 5, 7, '#3b2213');
  c.r(5, 21, 2, 6, '#5c361e');
  c.r(43, 21, 5, 7, '#3b2213');
  c.r(44, 21, 2, 6, '#5c361e');

  // Front oak apron with shadow under lip
  c.r(3, 19, 46, 4, '#4d2d19');
  c.r(3, 19, 46, 1, '#2e190d');
  c.r(4, 21, 44, 1, '#613a21');

  // Tabletop with 4 detailed wood planks, grain streaks & board joints
  c.r(2, 3, 48, 16, '#754626');
  // Plank 1..4 horizontal seams + top bevel
  c.r(2, 3, 48, 2, '#9c633a');
  c.r(2, 7, 48, 1, '#4f2e18');
  c.r(2, 8, 48, 1, '#8a5530');
  c.r(2, 12, 48, 1, '#4f2e18');
  c.r(2, 13, 48, 1, '#85512d');
  c.r(2, 17, 48, 2, '#59341c');
  // Subtle wood grain & staggered vertical board joints
  c.r(12, 4, 1, 3, '#54311a');
  c.r(34, 8, 1, 4, '#54311a');
  c.r(20, 13, 1, 4, '#54311a');
  c.r(5, 5, 4, 1, '#8c5732');
  c.r(38, 10, 5, 1, '#8c5732');
  c.r(27, 15, 6, 1, '#633a1f');

  // Riveted iron corner plates
  for (const [cx, cy] of [[2, 3], [46, 3], [2, 15], [46, 15]]) {
    c.r(cx, cy, 4, 4, '#334155');
    c.r(cx, cy, 3, 1, '#94a3b8');
    c.r(cx, cy, 1, 3, '#64748b');
    c.p(cx + 2, cy + 2, '#0f172a');
  }

  // Detailed Parchment Dungeon Map in center with curled wooden scroll rollers
  c.r(16, 5, 20, 11, '#b45309'); // dark parchment border
  c.r(17, 6, 18, 9, '#fde68a');
  c.r(18, 6, 16, 8, '#fef3c7');
  // Curled parchment side edges
  c.r(15, 5, 2, 11, '#d97706');
  c.r(15, 6, 1, 9, '#fde68a');
  c.r(35, 5, 2, 11, '#d97706');
  c.r(36, 6, 1, 9, '#b45309');
  // Inked dungeon blueprint rooms & glowing cyan path
  c.r(19, 7, 4, 3, '#0284c7');
  c.r(20, 8, 2, 1, '#7dd3fc');
  c.r(23, 9, 4, 1, '#38bdf8');
  c.r(27, 8, 5, 4, '#0284c7');
  c.r(28, 9, 3, 2, '#38bdf8');
  c.p(29, 9, '#e0f2fe');
  c.p(21, 12, '#b45309');
  c.p(23, 12, '#dc2626'); // red X marker

  // Shaded Brass Lantern (right) with warm amber glass
  c.r(40, 4, 6, 9, '#78350f');
  c.r(41, 3, 4, 2, '#d97706'); // cap
  c.r(41, 6, 4, 5, '#f59e0b');
  c.r(42, 7, 2, 3, '#fde047');
  c.p(42, 7, '#fffbeb');
  c.r(40, 11, 6, 2, '#92400e'); // base

  // Detailed Steel/Oak Tankard Mug (left) with foam rim & handle
  c.r(7, 6, 6, 7, '#475569');
  c.r(8, 7, 4, 5, '#78350f');
  c.r(8, 6, 4, 2, '#e2e8f0'); // foam/metal rim
  c.r(7, 9, 6, 1, '#94a3b8'); // iron band
  c.r(13, 8, 2, 3, '#64748b'); // handle

  // Tied mini scroll (bottom-right)
  c.r(38, 15, 9, 3, '#d97706');
  c.r(39, 15, 7, 2, '#fef3c7');
  c.r(42, 15, 2, 3, '#dc2626');

  c.outline('#0b0e18');
  return c;
}
buildDetailedTable().save('mesa_lobby.png', 3);

// ---------------------------------------------------------------------------
// 4. DETAILED 16-BIT WALL TORCH (14x20 -> 42x60 PNG)
// Organic layered warm flame (NO white block, NO stray detached pixels!)
// ---------------------------------------------------------------------------
function buildDetailedTorch() {
  const c = new PixelCanvas(14, 20);

  // Wall sconce iron bracket + wooden handle
  c.r(5, 11, 4, 2, '#475569');
  c.r(6, 13, 2, 5, '#78350f');
  c.p(6, 13, '#9a5b2c');
  c.r(5, 17, 4, 2, '#334155');
  c.p(6, 17, '#64748b');

  // Riveted iron fire bowl
  c.r(3, 9, 8, 2, '#1e293b');
  c.r(4, 9, 6, 2, '#475569');
  c.r(4, 9, 5, 1, '#94a3b8');

  // Organic teardrop layered flame (deep red -> orange -> gold -> warm cream core)
  // Outer crimson-orange rim
  c.r(4, 6, 6, 3, '#dc2626');
  c.r(4, 4, 6, 3, '#ea580c');
  c.r(5, 2, 4, 3, '#ea580c');
  c.r(6, 1, 2, 2, '#dc2626');
  // Mid bright orange body
  c.r(4, 5, 6, 4, '#f97316');
  c.r(5, 3, 4, 3, '#fb923c');
  c.p(6, 2, '#fb923c');
  // Golden yellow inner flame
  c.r(5, 5, 4, 4, '#facc15');
  c.r(6, 4, 2, 2, '#fde047');
  // Small soft warm cream heart (2x2 max, warm tint #fef9c3, not harsh white block)
  c.r(6, 6, 2, 2, '#fef9c3');

  c.outline('#0b0e18');
  return c;
}
buildDetailedTorch().save('antorcha.png', 3);

// ---------------------------------------------------------------------------
// 5. RICH 16-BIT STONE WALL TILESET (32x32 -> 96x96 opaque PNG)
// Varied slate/indigo stone bricks, bevels, cracks, subtle dithering & moss
// ---------------------------------------------------------------------------
function buildWallTileset() {
  const c = new PixelCanvas(32, 32);
  c.r(0, 0, 32, 32, '#101420'); // deep mortar

  const brickTones = ['#283047', '#232a3f', '#2e3750', '#252d44'];
  const hiTones = ['#3e4a6b', '#35405e', '#455275', '#394563'];
  const shTones = ['#191f30', '#161b2b', '#1d2438', '#171c2c'];

  const courses = [
    { y: 1, h: 6, bricks: [[0, 14], [15, 17]] },
    { y: 8, h: 7, bricks: [[0, 7], [8, 15], [24, 8]] },
    { y: 16, h: 7, bricks: [[0, 15], [16, 16]] },
    { y: 24, h: 7, bricks: [[0, 9], [10, 13], [24, 8]] },
  ];

  courses.forEach((row, rIdx) => {
    row.bricks.forEach(([bx, bw], bIdx) => {
      const t = (rIdx * 3 + bIdx) % brickTones.length;
      c.r(bx, row.y, bw, row.h, brickTones[t]);
      c.r(bx, row.y, bw, 1, hiTones[t]);
      c.r(bx, row.y, 1, row.h - 1, hiTones[t]);
      c.r(bx, row.y + row.h - 1, bw, 1, shTones[t]);
      c.r(bx + bw - 1, row.y + 1, 1, row.h - 1, shTones[t]);
      // Subtle 16-bit stone grain dither
      if (bw >= 10) {
        c.p(bx + 3, row.y + 2, hiTones[t]);
        c.p(bx + bw - 4, row.y + row.h - 3, shTones[t]);
        c.p(bx + Math.floor(bw / 2), row.y + 3, shTones[t]);
      }
    });
  });

  // Organic fine cracks across 2 stones
  for (const [cx, cy] of [[18, 2], [19, 3], [19, 4], [20, 5], [12, 10], [13, 11], [12, 12], [6, 26], [7, 27]]) {
    c.p(cx, cy, '#121724');
    c.p(cx - 1, cy, '#3a4666');
  }

  // Subtle dark emerald dungeon moss tucked into mortar seams
  c.r(3, 7, 4, 2, '#164232');
  c.r(4, 7, 2, 1, '#2a6f52');
  c.r(21, 23, 4, 2, '#164232');
  c.r(22, 23, 2, 1, '#2a6f52');
  return c;
}
buildWallTileset().save('muro_tileset.png', 3);

// ---------------------------------------------------------------------------
// 6. RICH 16-BIT STONE FLOOR TILESET (32x32 -> 96x96 opaque PNG)
// Beveled weathered flagstones with tone variation, branching cracks & pebbles
// ---------------------------------------------------------------------------
function buildFloorTileset() {
  const c = new PixelCanvas(32, 32);
  c.r(0, 0, 32, 32, '#111522'); // mortar seams

  const slabs = [
    { x: 1, y: 1, w: 14, h: 14, base: '#272f44', hi: '#3a4663', sh: '#1a2030' },
    { x: 17, y: 1, w: 14, h: 14, base: '#2c354c', hi: '#414f70', sh: '#1d2436' },
    { x: 1, y: 17, w: 14, h: 14, base: '#2a3348', hi: '#3d4969', sh: '#1c2233' },
    { x: 17, y: 17, w: 14, h: 14, base: '#242b3f', hi: '#36415e', sh: '#181d2c' },
  ];

  for (const s of slabs) {
    c.r(s.x, s.y, s.w, s.h, s.base);
    c.r(s.x, s.y, s.w - 1, 1, s.hi);
    c.r(s.x, s.y, 1, s.h - 1, s.hi);
    c.r(s.x, s.y + s.h - 1, s.w, 1, s.sh);
    c.r(s.x + s.w - 1, s.y, 1, s.h, s.sh);
    // Subtle corner wear + stone grain texture
    c.p(s.x + 3, s.y + 3, s.hi);
    c.p(s.x + s.w - 4, s.y + 4, s.sh);
    c.p(s.x + 4, s.y + s.h - 4, s.sh);
    c.p(s.x + s.w - 5, s.y + s.h - 3, s.hi);
  }

  // Fine branching cracks
  for (const [cx, cy] of [[5, 4], [6, 5], [7, 5], [7, 6], [8, 7], [22, 19], [23, 20], [23, 21], [24, 21]]) {
    c.p(cx, cy, '#141926');
    c.p(cx, cy - 1, '#3d4a69');
  }

  // Tiny embedded pebbles & corner moss speck
  c.r(24, 9, 2, 2, '#3d4969');
  c.p(25, 10, '#181e2e');
  c.r(9, 25, 2, 2, '#36415e');
  c.p(10, 26, '#181e2e');
  c.p(1, 15, '#1d543d');
  c.p(2, 15, '#2d7557');
  return c;
}
buildFloorTileset().save('suelo_tileset.png', 3);
