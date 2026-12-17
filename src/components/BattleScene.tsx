import React, { useEffect, useRef } from 'react';
import { HeroId, LevelNode } from '../types/game';
import { drawPixelHero } from '../graphics/pixelHero';
import { getPixelAtlas } from '../graphics/pixelAtlas';
import { getPngAsset, preloadPngAssets } from '../graphics/pngAssets';
import { drawPixelTorch } from '../graphics/pixelEffects';

export type BattleState = 'idle' | 'charging' | 'victory' | 'miss';

interface BattleSceneProps {
  courseId?: number;
  level: LevelNode;
  heroId: HeroId;
  accentColor: string;
  state: BattleState;
  isCompleted: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
  size: number;
}

// Generous 236px full-body RPG battle stage so BOTH characters' feet, stone floor,
// torches, and heads are 100% visible with zero clipping!
const BANNER_HEIGHT = 236;

export const BattleScene: React.FC<BattleSceneProps> = ({
  courseId = 1,
  level,
  heroId,
  accentColor,
  state,
  isCompleted,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<BattleState>(state);
  const completedRef = useRef<boolean>(isCompleted);

  stateRef.current = state;
  completedRef.current = isCompleted;

  useEffect(() => {
    const atlas = getPixelAtlas();
    preloadPngAssets();
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1:1 square pixel aspect ratio matching wrapper width (zero horizontal stretch)
    const syncSize = () => {
      const targetW = Math.max(360, Math.round(wrap.clientWidth || 480));
      if (canvas.width !== targetW || canvas.height !== BANNER_HEIGHT) {
        canvas.width = targetW;
        canvas.height = BANNER_HEIGHT;
      }
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(wrap);

    let rafId = 0;
    let tick = 0;
    let prevState: BattleState = stateRef.current;
    let animTimer = 0;
    let displayHp = completedRef.current ? 0 : 100;
    let targetHp = completedRef.current ? 0 : 100;
    let shakePower = 0;
    let sparks: Spark[] = [];
    let floatText: { text: string; y: number; alpha: number; color: string } | null = null;

    const embers = Array.from({ length: 20 }, (_, i) => ({
      offsetX: ((i * 73) % 100) / 100,
      baseY: 54 + ((i * 41) % 130),
      speed: 0.2 + (i % 4) * 0.06,
      phase: i * 1.1,
    }));

    const spawnBurst = (cx: number, cy: number, color: string, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.45;
        const speed = 1.8 + Math.random() * 3.8;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.3,
          color: i % 3 === 0 ? '#fde047' : i % 3 === 1 ? color : '#38bdf8',
          life: 1,
          size: 3 + Math.floor(Math.random() * 3),
        });
      }
    };

    const drawDungeonBackdrop = (w: number, h: number, midX: number) => {
      ctx.imageSmoothingEnabled = false;
      const floorY = 140;

      // 1. Recessed dungeon stone brick back wall using real muro_tileset.png
      const muroPng = getPngAsset('muro_tileset');
      const sueloPng = getPngAsset('suelo_tileset');
      ctx.fillStyle = '#0d101c';
      ctx.fillRect(0, 0, w, floorY);

      if (muroPng) {
        const tileW = 72;
        for (let ty = 0; ty < floorY; ty += tileW) {
          for (let tx = 0; tx < w; tx += tileW) {
            ctx.drawImage(muroPng, tx, ty, tileW, tileW);
          }
        }
        // Subtle moody darkening glaze so torches & sprites pop cleanly
        ctx.fillStyle = 'rgba(7, 10, 20, 0.34)';
        ctx.fillRect(0, 0, w, floorY);
      } else {
        const brickW = 32;
        const brickH = 22;
        for (let row = 0; row < 7; row++) {
          const by = row * brickH;
          const shift = (row % 2) * 16;
          for (let bx = -16; bx < w + 16; bx += brickW) {
            const idx = Math.abs(Math.floor((bx + row * 19) / brickW)) % 3;
            ctx.fillStyle = idx === 0 ? '#1c2135' : idx === 1 ? '#171b2d' : '#222840';
            ctx.fillRect(bx + shift + 1, by + 1, brickW - 2, brickH - 2);
          }
        }
      }

      // 2. Iron dungeon cell bars on right bay
      const grateX = Math.round(midX + Math.min(115, w * 0.22) - 34);
      ctx.fillStyle = '#070912';
      ctx.fillRect(grateX, 30, 68, floorY - 30);
      ctx.fillStyle = '#283047';
      for (let gx = grateX + 6; gx < grateX + 66; gx += 12) {
        ctx.fillRect(gx, 30, 4, floorY - 30);
      }
      ctx.fillRect(grateX, 62, 68, 4);
      ctx.fillRect(grateX, 102, 68, 4);

      // 3. Hanging iron chains on left bay
      const chain1 = Math.round(midX - Math.min(128, w * 0.27));
      const chain2 = chain1 + 36;
      for (const cx of [chain1, chain2]) {
        const len = cx === chain1 ? 82 : 66;
        for (let cy = 8; cy < len; cy += 8) {
          ctx.fillStyle = '#090c14';
          ctx.fillRect(cx - 2, cy, 6, 7);
          ctx.fillStyle = '#3c445c';
          ctx.fillRect(cx - 1, cy + 1, 4, 5);
          ctx.fillStyle = '#0d101c';
          ctx.fillRect(cx, cy + 2, 2, 3);
        }
      }

      // 4. Vertical stone pilasters + 4 animated flickering wall torches
      const pillarXs = [
        Math.round(w * 0.08),
        Math.round(midX - Math.min(82, w * 0.16)),
        Math.round(midX + Math.min(82, w * 0.16)),
        Math.round(w * 0.92),
      ];
      for (let i = 0; i < pillarXs.length; i++) {
        const px = pillarXs[i];
        ctx.fillStyle = '#0a0d16';
        ctx.fillRect(px - 16, 0, 32, floorY + 2);
        ctx.fillStyle = '#262d44';
        ctx.fillRect(px - 14, 0, 28, floorY);
        ctx.fillStyle = '#353e5c';
        ctx.fillRect(px - 13, 0, 5, floorY);
        ctx.fillStyle = '#181c2c';
        ctx.fillRect(px + 9, 0, 5, floorY);
        for (let py = 22; py < floorY; py += 24) {
          ctx.fillStyle = '#101422';
          ctx.fillRect(px - 14, py, 28, 2);
        }
        drawPixelTorch(ctx, atlas, px, 72, tick, i + 1, 1.85);
      }

      // 5. Full Stone Flagstone Floor using real suelo_tileset.png
      const tileSz = 64;
      for (let ty = floorY; ty < h; ty += tileSz) {
        for (let tx = 0; tx < w; tx += tileSz) {
          if (sueloPng) {
            ctx.drawImage(sueloPng, tx, ty, tileSz, tileSz);
          } else {
            const tile = atlas.stoneTiles[(Math.floor(tx / 32) * 5 + Math.floor((ty - floorY) / 32) * 3) % 4];
            ctx.drawImage(tile, tx, ty, tileSz, tileSz);
          }
        }
      }

      // Cast wall shadow onto floor
      const wallShadow = ctx.createLinearGradient(0, floorY, 0, floorY + 22);
      wallShadow.addColorStop(0, 'rgba(5, 8, 16, 0.8)');
      wallShadow.addColorStop(1, 'rgba(5, 8, 16, 0)');
      ctx.fillStyle = wallShadow;
      ctx.fillRect(0, floorY, w, 22);

      // Warm torchlight reflection pool across center floor
      const floorGlow = ctx.createRadialGradient(midX, floorY + 40, 14, midX, floorY + 40, 180);
      floorGlow.addColorStop(0, `rgba(251, 146, 60, ${(0.18 + Math.sin(tick * 0.14) * 0.03).toFixed(3)})`);
      floorGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = floorGlow;
      ctx.fillRect(0, floorY, w, h - floorY);

      // Subtle etched glowing runic arena sigil + reactive temple floor energy conduit
      const curBattle = stateRef.current;
      const conduitColor =
        curBattle === 'victory' || completedRef.current
          ? '#34d399'
          : curBattle === 'miss'
          ? '#fb7185'
          : accentColor;
      ctx.save();
      // Horizontal floor energy vein linking Hero <-> Guardian
      ctx.fillStyle = 'rgba(7, 10, 19, 0.7)';
      ctx.fillRect(midX - 130, floorY + 44, 260, 5);
      ctx.fillStyle = `${conduitColor}66`;
      ctx.fillRect(midX - 128, floorY + 45, 256, 3);
      const pulseX = midX - 124 + ((tick * 3) % 248);
      ctx.fillStyle = conduitColor;
      ctx.fillRect(pulseX, floorY + 44, 12, 4);

      ctx.strokeStyle = `${conduitColor}60`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(midX, floorY + 46, 56, 15, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `${conduitColor}2e`;
      ctx.beginPath();
      ctx.ellipse(midX, floorY + 46, 34, 9, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Course-coherent reactive temple relics on the back stone wall
      if (courseId === 1) {
        // Lógica: Binary circuit switches on center wall (flip bright cyan-emerald on victory!)
        const swOn = curBattle === 'victory' || completedRef.current;
        for (let s = -1; s <= 1; s++) {
          const sx = midX + s * 26 - 8;
          const sy = 56;
          ctx.fillStyle = '#090d16';
          ctx.fillRect(sx, sy, 16, 22);
          ctx.fillStyle = '#252d44';
          ctx.fillRect(sx + 1, sy + 1, 14, 20);
          ctx.fillStyle = swOn ? '#34d399' : curBattle === 'miss' ? '#fb7185' : '#38bdf8';
          ctx.fillRect(sx + 4, swOn ? sy + 4 : sy + 12, 8, 6);
        }
      } else if (courseId === 2) {
        // Python: Glowing Emerald Crystal Conduits flanking center
        ctx.drawImage(atlas.crystalGreen, midX - 58, floorY - 30, 26, 32);
        ctx.drawImage(atlas.crystalGreen, midX + 32, floorY - 30, 26, 32);
      } else if (courseId === 3) {
        // HTML & CSS: Cyan & Magenta Prism Crystals flanking center
        ctx.drawImage(atlas.crystalBlue, midX - 58, floorY - 30, 26, 32);
        ctx.drawImage(atlas.crystalMagenta, midX + 32, floorY - 30, 26, 32);
      } else if (courseId === 4) {
        // JavaScript: Rotating golden temple gears embedded in center wall
        const spin = tick * (curBattle === 'victory' ? 0.08 : 0.025);
        for (const [gx, gy, gr, dir] of [
          [midX - 18, 72, 13, 1],
          [midX + 10, 82, 10, -1],
        ] as const) {
          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(spin * dir);
          ctx.strokeStyle = '#d97706';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, gr, 0, Math.PI * 2);
          ctx.stroke();
          for (let t = 0; t < 6; t++) {
            const a = (Math.PI * 2 * t) / 6;
            ctx.fillStyle = '#fbbf24';
            ctx.fillRect(Math.cos(a) * (gr + 1) - 2, Math.sin(a) * (gr + 1) - 2, 4, 4);
          }
          ctx.fillStyle = '#0d101c';
          ctx.beginPath();
          ctx.arc(0, 0, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else {
        // Other courses (SQL/POO/etc.): Glowing Blue Runic Crystals
        ctx.drawImage(atlas.crystalBlue, midX - 54, floorY - 28, 24, 30);
        ctx.drawImage(atlas.crystalBlue, midX + 30, floorY - 28, 24, 30);
      }
      ctx.restore();

      // Pixel rubble stones along wall base
      const drawRubble = (rx: number, ry: number, rw: number, rh: number) => {
        ctx.fillStyle = '#090d16';
        ctx.fillRect(rx - 1, ry - 1, rw + 2, rh + 2);
        ctx.fillStyle = '#333b54';
        ctx.fillRect(rx, ry, rw, rh);
        ctx.fillStyle = '#4c5778';
        ctx.fillRect(rx, ry, rw, 2);
      };
      drawRubble(16, floorY - 6, 18, 10);
      drawRubble(30, floorY - 2, 14, 8);
      drawRubble(midX - 42, floorY - 4, 14, 8);
      drawRubble(midX + 28, floorY - 5, 16, 9);
      drawRubble(w - 38, floorY - 6, 18, 10);
    };

    const drawHexShield = (cx: number, cy: number, shieldHit: boolean) => {
      ctx.save();
      const r = 48 + (shieldHit ? Math.sin(tick * 0.85) * 4 : 0);
      ctx.strokeStyle = shieldHit ? '#fb7185' : accentColor;
      ctx.fillStyle = shieldHit ? 'rgba(251, 113, 133, 0.28)' : `${accentColor}14`;
      ctx.lineWidth = shieldHit ? 3.5 : 2;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        const px = cx - 22 + Math.cos(a) * r * 0.62;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    const drawHeroProjectile = (startX: number, endX: number, progress: number) => {
      const curX = startX + (endX - startX) * progress;
      const cy = 148;

      if (tick % 2 === 0) {
        sparks.push({
          x: curX - 16,
          y: cy + (Math.random() - 0.5) * 18,
          vx: -1.4 - Math.random() * 1.4,
          vy: (Math.random() - 0.5) * 1.1,
          color: Math.random() > 0.45 ? '#fde047' : '#38bdf8',
          life: 0.78,
          size: 3,
        });
      }

      ctx.save();
      if (heroId === 'ranger') {
        ctx.shadowColor = '#fb7185';
        ctx.shadowBlur = 12;
        ctx.fillStyle = '#fb7185';
        ctx.fillRect(Math.round(curX - 42), cy - 3, 46, 6);
        ctx.fillStyle = '#67e8f9';
        ctx.fillRect(Math.round(curX - 38), cy - 2, 42, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(curX - 32), cy - 1, 36, 2);
        ctx.beginPath();
        ctx.moveTo(curX + 14, cy);
        ctx.lineTo(curX - 2, cy - 9);
        ctx.lineTo(curX + 2, cy);
        ctx.lineTo(curX - 2, cy + 9);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(Math.round(curX - 46), cy - 6, 10, 3);
        ctx.fillRect(Math.round(curX - 46), cy + 3, 10, 3);
      } else if (heroId === 'mage') {
        ctx.shadowColor = '#c084fc';
        ctx.shadowBlur = 14;
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(startX, cy);
        for (let sx = startX + 20; sx < curX; sx += 20) {
          ctx.lineTo(sx, cy + Math.sin(sx * 0.18 + tick) * 11);
        }
        ctx.lineTo(curX, cy);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#f0abfc';
        ctx.beginPath();
        ctx.arc(curX, cy, 11, 0, Math.PI * 2);
        ctx.fill();
      } else if (heroId === 'engineer') {
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 12;
        ctx.fillStyle = '#f97316';
        ctx.fillRect(Math.round(curX - 26), cy - 6, 30, 12);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(Math.round(curX - 18), cy - 3, 22, 6);
        ctx.fillStyle = '#fb7185';
        ctx.fillRect(Math.round(curX - 42 - (tick % 8)), cy - 4, 16, 8);
      } else {
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 14;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(curX - 10, cy, 34, -Math.PI * 0.44, Math.PI * 0.44);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(curX - 6, cy, 32, -Math.PI * 0.38, Math.PI * 0.38);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawGlitchScanlines = (ex: number, feetY: number, sw: number, sh: number) => {
      for (let i = 0; i < 6; i++) {
        const seed = (Math.floor(tick / 5) * 17 + i * 31) % 100;
        const gx = ex - sw * 0.56 + (seed % 10) * (sw * 0.12);
        const gy = feetY - sh + 10 + ((seed * 7) % 80) * (sh / 100);
        const gw = 7 + (seed % 12);
        ctx.fillStyle = i % 2 === 0 ? '#22d3ee' : '#fb7185';
        ctx.globalAlpha = 0.72;
        ctx.fillRect(Math.round(gx), Math.round(gy), gw, 2);
      }
      ctx.globalAlpha = 1;
    };

    const render = () => {
      tick += 1;
      const w = canvas.width;
      const h = canvas.height;
      const midX = Math.round(w / 2);
      // Responsive close duel spacing so hero & guardian never touch edges or feel empty
      const duelOffset = Math.round(Math.min(132, w * 0.26));
      const heroBaseX = midX - duelOffset;
      const enemyX = midX + duelOffset;
      // Shared ground baseline where BOTH characters' boots stand cleanly on stone tiles!
      const feetBaselineY = 196;

      const curState = stateRef.current;

      if (curState !== prevState) {
        animTimer = 0;
        if (curState === 'victory') {
          targetHp = 0;
          shakePower = 8;
          spawnBurst(enemyX, feetBaselineY - 46, accentColor, 32);
          floatText = {
            text: level.kind === 'boss' ? '¡JEFE DERROTADO!' : '¡ESCUDO ROTO! -100 HP',
            y: 64,
            alpha: 1,
            color: '#fde047',
          };
        } else if (curState === 'miss') {
          shakePower = 6;
          spawnBurst(enemyX - 42, feetBaselineY - 46, '#fb7185', 18);
          floatText = {
            text: '¡ESCUDO ACTIVO! Ajusta tu código',
            y: 64,
            alpha: 1,
            color: '#fda4af',
          };
        }
        prevState = curState;
      }
      animTimer += 1;
      if (shakePower > 0.2) shakePower *= 0.85;
      else shakePower = 0;

      displayHp += (targetHp - displayHp) * 0.12;

      ctx.save();
      ctx.clearRect(0, 0, w, h);

      if (shakePower > 0) {
        const sx = Math.round((Math.random() - 0.5) * shakePower * 2);
        const sy = Math.round((Math.random() - 0.5) * shakePower * 1.4);
        ctx.translate(sx, sy);
      }

      // 1. Detailed 16-bit Dungeon Backdrop
      drawDungeonBackdrop(w, h, midX);

      // 2. Ambient floating dungeon embers
      for (const em of embers) {
        const ey = em.baseY - ((tick * em.speed) % 48);
        const ex = em.offsetX * w + Math.sin(tick * 0.04 + em.phase) * 8;
        ctx.fillStyle = em.phase % 2 > 1 ? 'rgba(253, 224, 71, 0.5)' : 'rgba(56, 189, 248, 0.35)';
        ctx.fillRect(Math.round(ex), Math.round(ey), 2, 2);
      }

      // 3. Chosen Hero on Left — FULL BODY standing cleanly on feetBaselineY!
      const heroAttacking = (curState === 'victory' || curState === 'miss') && animTimer < 28;
      const lunge = heroAttacking ? Math.sin((animTimer / 28) * Math.PI) * 26 : 0;
      const heroX = heroBaseX + lunge;
      const heroMood =
        curState === 'victory'
          ? animTimer < 18
            ? 'angry'
            : 'happy'
          : curState === 'miss' && animTimer < 26
          ? 'angry'
          : 'idle';

      // drawPixelHero draws ground shadow at y + 15*scale, so y = feetBaselineY - 22 puts feet right at y=196!
      drawPixelHero(ctx, heroId, heroX, feetBaselineY - 22, 1, false, tick, false, 1.48, heroMood);

      // 4. Projectile Flight across center
      if (heroAttacking) {
        const progress = Math.min(1, animTimer / 18);
        const targetEndX = curState === 'victory' ? enemyX - 12 : enemyX - 46;
        drawHeroProjectile(heroBaseX + 34, targetEndX, progress);
      }

      // 5. Real High-Detail 16-Bit Glitch Guardian on Right (or Open Victory Chest)
      const defeated = completedRef.current || curState === 'victory';

      if (defeated) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(atlas.chestOpen, enemyX - 28, feetBaselineY - 44, 56, 48);
        const sparkY = feetBaselineY - 56 + Math.sin(tick * 0.16) * 4;
        ctx.fillStyle = '#fde047';
        ctx.fillRect(enemyX - 4, sparkY, 8, 8);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(enemyX - 2, sparkY + 2, 4, 4);
      } else {
        const hitFlash = curState === 'miss' && animTimer >= 14 && animTimer < 26;
        const bob = Math.sin(tick * 0.085) * 3;
        const guardianPng = getPngAsset('guardian_glitch');
        const fallbackFrames = level.kind === 'boss' ? atlas.bossFrames : atlas.guardianFrames;
        const sprite = guardianPng || fallbackFrames[Math.floor(tick / 16) % fallbackFrames.length];

        const natW = sprite instanceof HTMLImageElement ? sprite.naturalWidth : sprite.width;
        const natH = sprite instanceof HTMLImageElement ? sprite.naturalHeight : sprite.height;
        const drawH = level.kind === 'boss' ? 92 : 84;
        const drawW = Math.round((natW / Math.max(1, natH)) * drawH);

        // Ground shadow right under Guardian's armored boots
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.beginPath();
        ctx.ellipse(enemyX, feetBaselineY, drawW * 0.34, 9, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw full-body 16-bit Glitch Guardian standing cleanly on feetBaselineY!
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
          sprite,
          Math.round(enemyX - drawW / 2),
          Math.round(feetBaselineY - drawH + 4 + bob),
          drawW,
          drawH
        );

        // Flickering cyan/crimson glitch streaks around armor
        drawGlitchScanlines(enemyX, feetBaselineY + bob, drawW, drawH);

        // Shimmering Hex Shield
        drawHexShield(enemyX, feetBaselineY - drawH * 0.5, hitFlash);
      }

      // 6. Sparks & Impact Particles
      sparks = sparks.filter((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.08;
        s.life -= 0.032;
        if (s.life <= 0) return false;
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
        ctx.globalAlpha = 1;
        return true;
      });

      // 7. Subtle Foreground Vignette
      const vig = ctx.createRadialGradient(midX, h * 0.52, w * 0.25, midX, h * 0.52, w * 0.68);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(4, 6, 14, 0.48)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      // 8. Floating Combat Callout Text
      if (floatText && floatText.alpha > 0) {
        ctx.save();
        ctx.globalAlpha = floatText.alpha;
        ctx.font = 'bold 13px Inter, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#090d18';
        ctx.fillText(floatText.text, midX + 1, floatText.y + 1);
        ctx.fillStyle = floatText.color;
        ctx.fillText(floatText.text, midX, floatText.y);
        ctx.restore();
        floatText.y -= 0.26;
        floatText.alpha -= 0.011;
      }

      // 9. Top-Left Arena Tag + Top-Right Guardian HP HUD
      ctx.fillStyle = 'rgba(8, 11, 22, 0.85)';
      ctx.fillRect(10, 10, 126, 22);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(10, 10, 126, 22);
      ctx.font = 'bold 10px monospace';
      ctx.fillStyle = accentColor;
      ctx.textAlign = 'left';
      ctx.fillText('⚔ SALA DE COMBATE', 18, 24);

      const barW = 142;
      const barX = w - barW - 14;
      const barY = 10;
      ctx.fillStyle = 'rgba(8, 11, 22, 0.88)';
      ctx.fillRect(barX - 6, barY - 4, barW + 12, 26);
      ctx.strokeStyle = defeated ? '#34d399' : '#475569';
      ctx.lineWidth = 1.25;
      ctx.strokeRect(barX - 6, barY - 4, barW + 12, 26);

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(barX, barY + 11, barW, 7);
      const hpRatio = Math.max(0, Math.min(1, displayHp / 100));
      ctx.fillStyle = level.kind === 'boss' ? '#a855f7' : '#ef4444';
      ctx.fillRect(barX, barY + 11, Math.round(barW * hpRatio), 7);

      ctx.font = 'bold 10px monospace';
      ctx.fillStyle = defeated ? '#6ee7b7' : '#f8fafc';
      ctx.textAlign = 'left';
      ctx.fillText(
        defeated ? 'SALA DESPEJADA' : level.kind === 'boss' ? 'JEFE GLITCH' : 'GUARDIÁN GLITCH',
        barX,
        barY + 7
      );
      ctx.textAlign = 'right';
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(`${Math.round(displayHp)}%`, barX + barW, barY + 7);

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [courseId, heroId, accentColor, level.id, level.kind]);

  return (
    <div
      ref={wrapRef}
      className="battle-room-banner"
      style={{
        background: '#080b16',
        border: '1px solid var(--border-soft)',
        borderRadius: 14,
        overflow: 'hidden',
        flexShrink: 0,
        height: BANNER_HEIGHT,
      }}
    >
      <canvas
        ref={canvasRef}
        width={480}
        height={BANNER_HEIGHT}
        className="battle-room-canvas"
        style={{
          width: '100%',
          height: BANNER_HEIGHT,
          display: 'block',
          imageRendering: 'pixelated',
        }}
      />
    </div>
  );
};
