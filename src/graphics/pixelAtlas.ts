/**
 * NEONBYTE 16-Bit Soul-Knight Pixel Art Atlas
 * Pre-renders crisp pixel-grid sprites, tilesets, props, ornate portal frames,
 * animated 4-frame torches, and Glitch Guardian / Boss sprites onto offscreen
 * canvases so 60 FPS rendering is authentic 16-bit pixel art with zero flat shapes.
 */

export interface PixelAtlas {
  stoneTiles: HTMLCanvasElement[];
  woodTiles: HTMLCanvasElement[];
  wallTile: HTMLCanvasElement;
  wallVineTile: HTMLCanvasElement;
  carpet: HTMLCanvasElement;
  torchFrames: HTMLCanvasElement[];
  table: HTMLCanvasElement;
  weaponRack: HTMLCanvasElement;
  bookshelf: HTMLCanvasElement;
  barrel: HTMLCanvasElement;
  crate: HTMLCanvasElement;
  chestClosed: HTMLCanvasElement;
  chestOpen: HTMLCanvasElement;
  crystalBlue: HTMLCanvasElement;
  crystalGreen: HTMLCanvasElement;
  crystalMagenta: HTMLCanvasElement;
  crystalAmber: HTMLCanvasElement;
  pillar: HTMLCanvasElement;
  portalFrames: Record<'logic' | 'python' | 'web' | 'js' | 'all', HTMLCanvasElement>;
  guardianFrames: HTMLCanvasElement[];
  bossFrames: HTMLCanvasElement[];
}

let cachedAtlas: PixelAtlas | null = null;

type PxHelper = {
  p: (x: number, y: number, color: string) => void;
  r: (x: number, y: number, w: number, h: number, color: string) => void;
  ctx: CanvasRenderingContext2D;
};

function makeSprite(w: number, h: number, draw: (h: PxHelper) => void): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  const helper: PxHelper = {
    ctx,
    p: (x, y, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(x), Math.floor(y), 1, 1);
    },
    r: (x, y, rw, rh, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(rw), Math.floor(rh));
    },
  };
  draw(helper);
  return c;
}

const OUTLINE = '#0b0e18';

function buildStoneTiles(): HTMLCanvasElement[] {
  const variants: HTMLCanvasElement[] = [];
  for (let v = 0; v < 4; v++) {
    variants.push(
      makeSprite(16, 16, ({ p, r }) => {
        // Mortar base
        r(0, 0, 16, 16, '#141926');
        // Main beveled slab
        r(1, 1, 14, 14, v === 2 ? '#293044' : '#2d354b');
        // Top-left bevel highlight
        r(1, 1, 13, 1, '#3d4864');
        r(1, 1, 1, 13, '#38425c');
        // Bottom-right shadow bevel
        r(1, 14, 14, 1, '#1d2233');
        r(14, 1, 1, 14, '#1d2233');
        // Subtle texture dither
        p(4, 5, '#353f59');
        p(10, 4, '#252c3f');
        p(6, 11, '#252c3f');
        p(11, 10, '#36405b');

        if (v === 1) {
          // Hairline crack
          p(5, 3, '#171c2b');
          p(6, 4, '#171c2b');
          p(6, 5, '#171c2b');
          p(7, 6, '#171c2b');
          p(5, 4, '#3e4a66');
        } else if (v === 2) {
          // Subtle dungeon moss corner
          p(1, 13, '#1f4d3a');
          p(2, 13, '#2d6a4f');
          p(2, 14, '#1b4332');
          p(3, 14, '#2d6a4f');
        } else if (v === 3) {
          // Split twin-stone cobble
          r(1, 7, 14, 1, '#141926');
          r(1, 8, 13, 1, '#3b4661');
          r(8, 1, 1, 6, '#141926');
          r(9, 1, 1, 6, '#3b4661');
        }
      })
    );
  }
  return variants;
}

function buildWoodTiles(): HTMLCanvasElement[] {
  const variants: HTMLCanvasElement[] = [];
  for (let v = 0; v < 3; v++) {
    variants.push(
      makeSprite(16, 16, ({ p, r }) => {
        // Horizontal warm oak planks (2 planks per 16x16 tile)
        r(0, 0, 16, 16, '#24140d');
        // Top plank
        r(0, 1, 16, 6, v === 1 ? '#5c3a23' : '#664128');
        r(0, 1, 16, 1, '#7d5234');
        r(0, 6, 16, 1, '#472b19');
        // Bottom plank
        r(0, 8, 16, 7, v === 2 ? '#583721' : '#613e26');
        r(0, 8, 16, 1, '#784e31');
        r(0, 14, 16, 1, '#422716');
        // Vertical board joints + nails
        const jointTop = v === 0 ? 11 : v === 1 ? 5 : 13;
        const jointBot = v === 0 ? 4 : v === 1 ? 12 : 7;
        r(jointTop, 1, 1, 6, '#24140d');
        p(jointTop - 2, 2, '#1f1410');
        p(jointTop - 2, 5, '#1f1410');
        r(jointBot, 8, 1, 7, '#24140d');
        p(jointBot + 2, 9, '#1f1410');
        p(jointBot + 2, 13, '#1f1410');
        // Wood grain highlights
        r(2, 3, 4, 1, '#734a2e');
        r(9, 11, 5, 1, '#70472c');
        if (v === 1) {
          p(8, 4, '#3d2415');
          p(9, 4, '#3d2415');
        }
      })
    );
  }
  return variants;
}

function buildWallTile(withVines: boolean): HTMLCanvasElement {
  return makeSprite(16, 24, ({ p, r }) => {
    // Top 2.5D stone cap (y 0..6)
    r(0, 0, 16, 7, '#1a2030');
    r(0, 1, 16, 5, '#3b4560');
    r(0, 1, 16, 1, '#525f82');
    r(7, 1, 1, 5, '#252c40');
    // Shadow lip under cap
    r(0, 7, 16, 1, '#111521');
    // Front stone bricks (y 8..22)
    r(0, 8, 16, 15, '#151926');
    // Row 1
    r(0, 8, 7, 4, '#2c344a');
    r(0, 8, 7, 1, '#3c4764');
    r(8, 8, 8, 4, '#272f44');
    r(8, 8, 8, 1, '#37415c');
    // Row 2 (staggered)
    r(0, 13, 3, 4, '#262e42');
    r(4, 13, 8, 4, '#2e374e');
    r(4, 13, 8, 1, '#3f4b69');
    r(13, 13, 3, 4, '#272f44');
    // Row 3
    r(0, 18, 8, 4, '#232a3d');
    r(0, 18, 8, 1, '#323c56');
    r(9, 18, 7, 4, '#21283a');
    r(9, 18, 7, 1, '#2f3952');
    // Base mortar
    r(0, 22, 16, 2, '#0e111b');

    if (withVines) {
      const vine = [
        [3, 5], [3, 6], [4, 7], [4, 8], [3, 9], [3, 10], [4, 11],
        [5, 8], [2, 10], [4, 12], [5, 13], [4, 14],
      ];
      for (const [vx, vy] of vine) {
        p(vx, vy, vy % 2 === 0 ? '#22c55e' : '#15803d');
        if (vy > 6) p(vx - 1, vy, '#14532d');
      }
    }
  });
}

function buildCarpet(): HTMLCanvasElement {
  const w = 136;
  const h = 92;
  return makeSprite(w, h, ({ p }) => {
    const cx = w / 2;
    const cy = h / 2;
    const rx = w / 2 - 2;
    const ry = h / 2 - 2;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const nx = (x - cx) / rx;
        const ny = (y - cy) / ry;
        const d = Math.sqrt(nx * nx + ny * ny);
        if (d > 1.0) continue;
        if (d > 0.96) {
          p(x, y, '#291712');
        } else if (d > 0.89) {
          // Gold embroidered border with pixel pattern
          const pattern = ((x + y) % 4 === 0);
          p(x, y, pattern ? '#f59e0b' : '#b45309');
        } else if (d > 0.84) {
          p(x, y, '#451a1a');
        } else if (d > 0.78) {
          p(x, y, (x ^ y) & 2 ? '#92400e' : '#78350f');
        } else {
          // Woven warm terracotta-crimson carpet body
          const weave = ((x + y * 2) % 6 === 0);
          const innerRing = Math.abs(d - 0.56) < 0.03;
          if (innerRing) {
            p(x, y, '#d97706');
          } else {
            p(x, y, weave ? '#7c2d25' : '#6b231d');
          }
        }
      }
    }
  });
}

function buildTorchFrames(): HTMLCanvasElement[] {
  const frames: HTMLCanvasElement[] = [];
  for (let f = 0; f < 4; f++) {
    frames.push(
      makeSprite(12, 20, ({ p, r }) => {
        // Iron wall mount & wooden handle
        r(4, 11, 4, 2, '#475569');
        r(5, 13, 2, 5, '#78350f');
        r(4, 17, 4, 2, '#334155');
        p(4, 11, '#94a3b8');
        // Bowl
        r(3, 9, 6, 2, '#1e293b');
        r(4, 10, 4, 1, '#64748b');
        // Animated 4-frame pixel flame
        const sway = f === 1 ? -1 : f === 3 ? 1 : 0;
        const tall = f === 0 || f === 2 ? 1 : 0;
        // Outer red-orange flame
        r(3, 5, 6, 4, '#ea580c');
        r(4 + sway, 3 - tall, 4, 3, '#f97316');
        p(5 + sway, 2 - tall, '#dc2626');
        // Bright yellow core
        r(4, 5, 4, 4, '#facc15');
        r(5 + sway, 4, 2, 2, '#fef08a');
        // White hot center
        r(5, 6, 2, 2, '#ffffff');
        // Floating spark
        if (f === 0) p(3, 1, '#fde047');
        if (f === 1) p(8, 2, '#fb923c');
        if (f === 2) p(6, 0, '#fde047');
        if (f === 3) p(4, 1, '#fb923c');
      })
    );
  }
  return frames;
}

function buildTable(): HTMLCanvasElement {
  return makeSprite(72, 38, ({ p, r }) => {
    // Drop shadow
    r(3, 33, 66, 4, 'rgba(0,0,0,0.45)');
    // Legs
    r(5, 25, 6, 10, OUTLINE);
    r(6, 26, 4, 8, '#4a2c18');
    r(61, 25, 6, 10, OUTLINE);
    r(62, 26, 4, 8, '#4a2c18');
    // Front apron
    r(3, 22, 66, 6, OUTLINE);
    r(4, 23, 64, 4, '#59361e');
    r(4, 23, 64, 1, '#3b2212');
    // Tabletop outer outline
    r(2, 2, 68, 22, OUTLINE);
    // Tabletop planks
    r(3, 3, 66, 20, '#7c4d2b');
    r(3, 3, 66, 2, '#9a6239');
    r(3, 9, 66, 1, '#59351d');
    r(3, 15, 66, 1, '#59351d');
    r(3, 21, 66, 2, '#5c371e');
    // Iron corner brackets
    r(3, 3, 3, 3, '#64748b');
    r(66, 3, 3, 3, '#64748b');
    r(3, 20, 3, 3, '#475569');
    r(66, 20, 3, 3, '#475569');

    // Parchment Dungeon Map in center
    r(22, 6, 24, 13, '#78350f');
    r(23, 7, 22, 11, '#fef3c7');
    r(24, 8, 20, 9, '#fde68a');
    // Map inked path & glowing blue X
    r(26, 10, 4, 2, '#92400e');
    r(30, 12, 5, 1, '#b45309');
    r(36, 10, 4, 3, '#0284c7');
    p(37, 11, '#38bdf8');
    p(38, 11, '#e0f2fe');

    // Glowing Brass Lantern (right side)
    r(53, 5, 7, 10, OUTLINE);
    r(54, 6, 5, 2, '#92400e');
    r(54, 8, 5, 5, '#facc15');
    r(55, 9, 3, 3, '#fef9c3');
    r(54, 13, 5, 1, '#78350f');
    p(56, 4, '#d97706');

    // Wooden Tankard / Mug (left side)
    r(11, 8, 6, 7, OUTLINE);
    r(12, 9, 4, 5, '#94a3b8');
    r(12, 9, 4, 2, '#e2e8f0');
    r(16, 10, 2, 3, '#64748b');

    // Rolled Scroll
    r(48, 16, 12, 4, OUTLINE);
    r(49, 17, 10, 2, '#fef3c7');
    r(53, 17, 2, 2, '#dc2626');
  });
}

function buildWeaponRack(): HTMLCanvasElement {
  return makeSprite(44, 32, ({ p, r }) => {
    // Shadow
    r(3, 28, 38, 3, 'rgba(0,0,0,0.45)');
    // Wooden stand frame
    r(4, 3, 36, 26, OUTLINE);
    r(5, 4, 34, 24, '#3b2214');
    // Vertical posts
    r(5, 4, 3, 24, '#6e4226');
    r(36, 4, 3, 24, '#6e4226');
    // Horizontal crossbars
    r(5, 7, 34, 3, '#855231');
    r(5, 22, 34, 3, '#6e4226');
    // Back recess
    r(8, 10, 28, 12, '#1e1410');

    // Sword 1: Steel Broadsword
    r(11, 5, 2, 16, '#cbd5e1');
    r(11, 5, 1, 15, '#f8fafc');
    r(9, 19, 6, 2, '#f59e0b');
    r(11, 21, 2, 4, '#78350f');

    // Sword 2: Neon Cyan Energy Blade
    r(18, 4, 2, 17, '#06b6d4');
    r(18, 5, 1, 15, '#a5f3fc');
    r(16, 19, 6, 2, '#334155');
    r(18, 21, 2, 4, '#1e293b');

    // Sword 3: Emerald Runeblade
    r(25, 5, 2, 16, '#10b981');
    r(25, 6, 1, 14, '#a7f3d0');
    r(23, 19, 6, 2, '#d97706');
    r(25, 21, 2, 4, '#78350f');

    // Recurve Bow
    p(32, 6, '#92400e');
    p(33, 7, '#b45309');
    r(34, 8, 1, 11, '#b45309');
    p(33, 19, '#b45309');
    p(32, 20, '#92400e');
    r(31, 7, 1, 13, '#e2e8f0');
  });
}

function buildBookshelf(): HTMLCanvasElement {
  return makeSprite(36, 34, ({ p, r }) => {
    r(2, 31, 32, 3, 'rgba(0,0,0,0.4)');
    r(2, 1, 32, 31, OUTLINE);
    r(3, 2, 30, 29, '#6e4226');
    r(3, 2, 30, 2, '#8a5533');
    // 3 shelves
    const shelfYs = [5, 13, 21];
    const bookColors = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#06b6d4', '#ec4899'];
    shelfYs.forEach((sy, row) => {
      r(5, sy, 26, 6, '#1a1210');
      r(5, sy + 6, 26, 2, '#52301b');
      let bx = 6;
      let idx = row * 3;
      while (bx < 29) {
        if (row === 1 && bx === 22) {
          // Glowing cyan potion flask
          r(bx, sy + 2, 4, 4, '#06b6d4');
          r(bx + 1, sy + 1, 2, 1, '#e2e8f0');
          p(bx + 1, sy + 3, '#cffafe');
          bx += 5;
        } else if (row === 2 && bx === 12) {
          // Glowing magenta potion
          r(bx, sy + 2, 4, 4, '#d946ef');
          r(bx + 1, sy + 1, 2, 1, '#e2e8f0');
          p(bx + 1, sy + 3, '#fae8ff');
          bx += 5;
        } else {
          const bw = 2 + (idx % 2);
          const bh = 5 + (idx % 2);
          const col = bookColors[idx % bookColors.length];
          r(bx, sy + (6 - bh), bw, bh, col);
          p(bx, sy + (6 - bh) + 1, 'rgba(255,255,255,0.35)');
          bx += bw + 1;
          idx++;
        }
      }
    });
  });
}

function buildBarrel(): HTMLCanvasElement {
  return makeSprite(16, 20, ({ p, r }) => {
    r(2, 17, 12, 3, 'rgba(0,0,0,0.45)');
    r(3, 1, 10, 17, OUTLINE);
    r(2, 4, 12, 11, OUTLINE);
    // Wood staves
    r(4, 2, 8, 15, '#7c4a28');
    r(3, 5, 10, 9, '#8a542e');
    r(5, 2, 2, 15, '#9e6339');
    r(10, 2, 2, 15, '#5e361c');
    // Top rim
    r(4, 2, 8, 2, '#59331a');
    r(5, 2, 6, 1, '#7c4a28');
    // Iron bands
    r(3, 5, 10, 2, '#475569');
    r(4, 5, 4, 1, '#94a3b8');
    r(3, 12, 10, 2, '#475569');
    r(4, 12, 4, 1, '#94a3b8');
    p(11, 6, '#1e293b');
    p(11, 13, '#1e293b');
  });
}

function buildCrate(): HTMLCanvasElement {
  return makeSprite(18, 20, ({ p, r }) => {
    r(2, 17, 14, 3, 'rgba(0,0,0,0.45)');
    r(1, 1, 16, 17, OUTLINE);
    // Top face
    r(2, 2, 14, 4, '#9a6338');
    r(2, 2, 14, 1, '#b57847');
    // Front face
    r(2, 6, 14, 11, '#7c4d2b');
    r(3, 7, 12, 9, '#663e22');
    // Diagonal brace
    for (let i = 0; i < 9; i++) {
      r(3 + i, 7 + i, 2, 1, '#8c5832');
    }
    // Corner nails
    p(3, 7, '#1e293b');
    p(14, 7, '#1e293b');
    p(3, 15, '#1e293b');
    p(14, 15, '#1e293b');
  });
}

function buildChest(open: boolean): HTMLCanvasElement {
  return makeSprite(20, 18, ({ p, r }) => {
    r(2, 15, 16, 3, 'rgba(0,0,0,0.45)');
    r(2, 3, 16, 13, OUTLINE);
    if (!open) {
      // Closed lid
      r(3, 4, 14, 4, '#92400e');
      r(3, 4, 14, 1, '#b45309');
      // Gold trim
      r(3, 7, 14, 2, '#f59e0b');
      r(3, 7, 14, 1, '#fde047');
      // Lower box
      r(3, 9, 14, 6, '#78350f');
      // Gold vertical bands
      r(4, 4, 2, 11, '#d97706');
      r(14, 4, 2, 11, '#d97706');
      // Clasp
      r(8, 7, 4, 4, '#facc15');
      p(9, 9, '#451a03');
    } else {
      // Open lid tilted back
      r(3, 1, 14, 5, OUTLINE);
      r(4, 2, 12, 3, '#78350f');
      r(4, 2, 12, 1, '#f59e0b');
      // Glowing gold treasure inside
      r(3, 6, 14, 3, '#facc15');
      r(5, 5, 10, 2, '#fef08a');
      p(7, 4, '#ffffff');
      p(12, 5, '#38bdf8');
      // Lower box
      r(3, 9, 14, 6, '#78350f');
      r(3, 9, 14, 1, '#f59e0b');
      r(8, 9, 4, 3, '#facc15');
    }
  });
}

function buildCrystal(main: string, light: string, dark: string): HTMLCanvasElement {
  return makeSprite(20, 24, ({ p, r }) => {
    // Center tall shard
    r(7, 3, 6, 17, OUTLINE);
    r(8, 4, 4, 15, main);
    r(8, 4, 2, 13, light);
    r(11, 6, 1, 13, dark);
    p(9, 3, light);
    p(9, 5, '#ffffff');
    // Left shard
    r(2, 10, 5, 10, OUTLINE);
    r(3, 11, 3, 8, main);
    r(3, 11, 1, 6, light);
    // Right shard
    r(13, 11, 5, 9, OUTLINE);
    r(14, 12, 3, 7, dark);
    r(14, 12, 1, 5, main);
    // Base stones
    r(3, 19, 14, 3, '#1e293b');
    r(4, 20, 12, 1, '#334155');
  });
}

function buildPillar(): HTMLCanvasElement {
  return makeSprite(16, 30, ({ p, r }) => {
    r(2, 27, 12, 3, 'rgba(0,0,0,0.45)');
    r(2, 1, 12, 27, OUTLINE);
    // Capital
    r(3, 2, 10, 4, '#475569');
    r(3, 2, 10, 1, '#64748b');
    // Shaft
    r(4, 6, 8, 17, '#334155');
    r(4, 6, 2, 17, '#475569');
    r(10, 6, 2, 17, '#1e293b');
    // Glowing runes
    p(7, 9, '#38bdf8');
    p(8, 10, '#38bdf8');
    p(7, 12, '#38bdf8');
    p(7, 15, '#38bdf8');
    p(8, 16, '#38bdf8');
    p(7, 19, '#38bdf8');
    // Base
    r(3, 23, 10, 4, '#475569');
    r(3, 23, 10, 1, '#64748b');
  });
}

function buildPortalFrame(kind: 'logic' | 'python' | 'web' | 'js' | 'all'): HTMLCanvasElement {
  // 44x52 native pixel portal frame with hollow transparent interior (x 9..34, y 10..45)
  return makeSprite(44, 52, ({ p, r }) => {
    const drawBaseFrame = (outer: string, mid: string, light: string, trim: string) => {
      // Top beam
      r(4, 5, 36, 6, OUTLINE);
      r(5, 6, 34, 4, mid);
      r(5, 6, 34, 1, light);
      // Left pillar
      r(4, 10, 6, 38, OUTLINE);
      r(5, 10, 4, 37, mid);
      r(5, 10, 1, 36, light);
      // Right pillar
      r(34, 10, 6, 38, OUTLINE);
      r(35, 10, 4, 37, mid);
      r(38, 10, 1, 36, outer);
      // Base stone threshold
      r(2, 46, 40, 5, OUTLINE);
      r(3, 47, 38, 3, mid);
      r(3, 47, 38, 1, trim);
    };

    if (kind === 'logic') {
      drawBaseFrame('#1e3a8a', '#1d4ed8', '#60a5fa', '#38bdf8');
      // Corner tech circuit nodes
      r(3, 4, 6, 6, '#38bdf8');
      r(4, 5, 4, 4, '#0c4a6e');
      r(5, 6, 2, 2, '#bae6fd');
      r(35, 4, 6, 6, '#38bdf8');
      r(36, 5, 4, 4, '#0c4a6e');
      r(37, 6, 2, 2, '#bae6fd');
      // Glowing circuit traces along sides
      for (let y = 14; y <= 40; y += 6) {
        r(6, y, 2, 3, '#38bdf8');
        r(36, y, 2, 3, '#38bdf8');
        p(2, y + 1, '#38bdf8');
        p(41, y + 1, '#38bdf8');
      }
      // Top data antenna ticks
      r(14, 2, 2, 3, '#38bdf8');
      r(21, 1, 2, 4, '#bae6fd');
      r(28, 2, 2, 3, '#38bdf8');
    } else if (kind === 'python') {
      drawBaseFrame('#14532d', '#2d4a3e', '#4ade80', '#22c55e');
      // Coiled emerald serpents along left & right stone columns
      for (let y = 11; y <= 43; y += 4) {
        const off = (y % 8 === 3) ? 1 : 0;
        r(4 + off, y, 5, 3, '#16a34a');
        r(5 + off, y, 2, 1, '#86efac');
        r(35 - off, y, 5, 3, '#16a34a');
        r(36 - off, y, 2, 1, '#86efac');
      }
      // Crown Emerald Gem at top center
      r(18, 1, 8, 9, OUTLINE);
      r(19, 2, 6, 7, '#10b981');
      r(20, 3, 4, 5, '#4ade80');
      r(21, 4, 2, 2, '#ecfdf5');
      // Serpent heads flanking the gem
      r(12, 4, 6, 4, '#15803d');
      p(16, 5, '#fef08a');
      r(26, 4, 6, 4, '#15803d');
      p(27, 5, '#fef08a');
    } else if (kind === 'web') {
      drawBaseFrame('#312e81', '#1e293b', '#38bdf8', '#e879f9');
      // Jagged cyan & magenta crystal clusters on corners and crown
      const drawShard = (x: number, y: number, w: number, h: number, col: string, hi: string) => {
        r(x - 1, y - 1, w + 2, h + 2, OUTLINE);
        r(x, y, w, h, col);
        r(x, y, Math.max(1, Math.floor(w / 2)), h - 1, hi);
      };
      drawShard(19, 1, 6, 8, '#06b6d4', '#cffafe');
      drawShard(13, 3, 4, 6, '#d946ef', '#f5d0fe');
      drawShard(27, 3, 4, 6, '#d946ef', '#f5d0fe');
      drawShard(2, 6, 5, 9, '#06b6d4', '#a5f3fc');
      drawShard(37, 6, 5, 9, '#e879f9', '#fae8ff');
      drawShard(2, 37, 5, 9, '#d946ef', '#f5d0fe');
      drawShard(37, 37, 5, 9, '#06b6d4', '#a5f3fc');
      // Neon inner rim
      r(9, 10, 1, 36, '#22d3ee');
      r(34, 10, 1, 36, '#e879f9');
    } else if (kind === 'js') {
      drawBaseFrame('#78350f', '#b45309', '#fbbf24', '#fde047');
      // Clockwork golden gears on corners & top
      const drawGear = (cx: number, cy: number, rad: number) => {
        r(cx - rad, cy - rad, rad * 2 + 1, rad * 2 + 1, OUTLINE);
        r(cx - rad + 1, cy - rad + 1, rad * 2 - 1, rad * 2 - 1, '#f59e0b');
        r(cx - rad + 1, cy - rad + 1, rad, 1, '#fef08a');
        // Teeth
        p(cx, cy - rad - 1, '#fbbf24');
        p(cx, cy + rad + 1, '#d97706');
        p(cx - rad - 1, cy, '#fbbf24');
        p(cx + rad + 1, cy, '#d97706');
        // Hub
        r(cx - 1, cy - 1, 3, 3, '#451a03');
        p(cx, cy, '#fde047');
      };
      drawGear(6, 7, 4);
      drawGear(37, 7, 4);
      drawGear(22, 4, 3);
      drawGear(6, 43, 4);
      drawGear(37, 43, 4);
      // Glowing amber bolts
      for (let y = 16; y <= 34; y += 6) {
        r(6, y, 2, 2, '#fef08a');
        r(36, y, 2, 2, '#fef08a');
      }
    } else {
      // 'all' purple arcane portal
      drawBaseFrame('#3b0764', '#581c87', '#c084fc', '#e879f9');
      r(18, 2, 8, 7, OUTLINE);
      r(19, 3, 6, 5, '#a855f7');
      r(20, 4, 4, 3, '#f3e8ff');
      for (let y = 14; y <= 38; y += 6) {
        r(6, y, 2, 3, '#d8b4fe');
        r(36, y, 2, 3, '#d8b4fe');
      }
    }
  });
}

function buildGuardianFrames(isBoss: boolean): HTMLCanvasElement[] {
  const frames: HTMLCanvasElement[] = [];
  for (let f = 0; f < 2; f++) {
    const bob = f === 1 ? 1 : 0;
    frames.push(
      makeSprite(36, 40, ({ p, r }) => {
        const primary = isBoss ? '#581c87' : '#334155';
        const armorMid = isBoss ? '#7e22ce' : '#475569';
        const armorHi = isBoss ? '#a855f7' : '#94a3b8';
        const trim = isBoss ? '#facc15' : '#06b6d4';
        const eyeCol = isBoss ? '#fb7185' : '#e879f9';

        // Horns
        r(7, 3 + bob, 4, 6, OUTLINE);
        r(8, 4 + bob, 2, 4, trim);
        r(25, 3 + bob, 4, 6, OUTLINE);
        r(26, 4 + bob, 2, 4, trim);

        // Helmet / Head
        r(10, 6 + bob, 16, 11, OUTLINE);
        r(11, 7 + bob, 14, 9, armorMid);
        r(11, 7 + bob, 14, 2, armorHi);
        // Dark visor slit
        r(12, 11 + bob, 12, 4, '#090d16');
        // Glowing menacing eyes
        r(13, 12 + bob, 3, 2, eyeCol);
        p(14, 12 + bob, '#ffffff');
        r(20, 12 + bob, 3, 2, eyeCol);
        p(21, 12 + bob, '#ffffff');

        // Heavy Pauldrons (shoulders)
        r(3, 16 + bob, 8, 9, OUTLINE);
        r(4, 17 + bob, 6, 7, primary);
        r(4, 17 + bob, 6, 2, armorHi);
        r(25, 16 + bob, 8, 9, OUTLINE);
        r(26, 17 + bob, 6, 7, primary);
        r(26, 17 + bob, 6, 2, armorHi);

        // Armored Torso
        r(10, 17 + bob, 16, 13, OUTLINE);
        r(11, 18 + bob, 14, 11, primary);
        r(12, 18 + bob, 12, 2, armorMid);
        // Glowing Glitch Energy Core in chest
        r(15, 20 + bob, 6, 6, '#090d16');
        r(16, 21 + bob, 4, 4, eyeCol);
        r(17, 22 + bob, 2, 2, '#ffffff');

        // Gauntlets / Arms
        r(4, 25 + bob, 5, 6, OUTLINE);
        r(5, 26 + bob, 3, 4, armorMid);
        r(27, 25 + bob, 5, 6, OUTLINE);
        r(28, 26 + bob, 3, 4, armorMid);

        // Armored Greaves / Legs
        r(11, 30, 6, 8, OUTLINE);
        r(12, 31, 4, 6, armorMid);
        r(19, 30, 6, 8, OUTLINE);
        r(20, 31, 4, 6, armorMid);

        // Glitch pixel artifacts floating around armor
        if (f === 0) {
          r(1, 13, 3, 1, '#e879f9');
          r(32, 20, 3, 1, '#22d3ee');
          p(30, 10, '#fb7185');
        } else {
          r(2, 22, 3, 1, '#22d3ee');
          r(31, 14, 4, 1, '#e879f9');
          p(5, 11, '#fb7185');
        }
      })
    );
  }
  return frames;
}

export function getPixelAtlas(): PixelAtlas {
  if (cachedAtlas) return cachedAtlas;
  cachedAtlas = {
    stoneTiles: buildStoneTiles(),
    woodTiles: buildWoodTiles(),
    wallTile: buildWallTile(false),
    wallVineTile: buildWallTile(true),
    carpet: buildCarpet(),
    torchFrames: buildTorchFrames(),
    table: buildTable(),
    weaponRack: buildWeaponRack(),
    bookshelf: buildBookshelf(),
    barrel: buildBarrel(),
    crate: buildCrate(),
    chestClosed: buildChest(false),
    chestOpen: buildChest(true),
    crystalBlue: buildCrystal('#0284c7', '#38bdf8', '#1e3a8a'),
    crystalGreen: buildCrystal('#10b981', '#6ee7b7', '#065f46'),
    crystalMagenta: buildCrystal('#d946ef', '#f5d0fe', '#701a75'),
    crystalAmber: buildCrystal('#f59e0b', '#fde047', '#92400e'),
    pillar: buildPillar(),
    portalFrames: {
      logic: buildPortalFrame('logic'),
      python: buildPortalFrame('python'),
      web: buildPortalFrame('web'),
      js: buildPortalFrame('js'),
      all: buildPortalFrame('all'),
    },
    guardianFrames: buildGuardianFrames(false),
    bossFrames: buildGuardianFrames(true),
  };
  return cachedAtlas;
}
