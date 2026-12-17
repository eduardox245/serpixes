import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { HeroId, WorldDef } from '../types/game';
import { PLAYABLE_HEROES, getHeroById } from '../data/heroes';
import { drawPixelHero } from '../graphics/pixelHero';
import { preloadAllHeroSheets } from '../graphics/spriteLoader';
import { getPixelAtlas } from '../graphics/pixelAtlas';
import { getPngAsset, preloadPngAssets } from '../graphics/pngAssets';
import { drawPixelPortal, drawPixelTorch, PortalStyleKey } from '../graphics/pixelEffects';
import { sfx } from '../audio/sfx';

interface HomeViewProps {
  worlds: WorldDef[];
  completedLevels: string[];
  selectedHeroId?: HeroId;
  onSelectHero: (heroId: HeroId) => void;
  onSelectCourse: (world: WorldDef) => void;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface PortalDef {
  id: string;
  style: PortalStyleKey;
  worldId?: number;
  label: string;
  sublabel: string;
  color: string;
  x: number;
  y: number;
  radius: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

interface NpcState {
  id: HeroId;
  x: number;
  y: number;
  facing: 1 | -1;
}

interface RenderItem {
  sortY: number;
  draw: () => void;
}

const ROOM_W = 960;
const ROOM_H = 540;
const WALL_TOP = 104;
const WALL_BOTTOM = 492;
const WALL_LEFT = 56;
const WALL_RIGHT = 904;

// Real AABB solid colliders matching the 16-bit furniture sprites
const OBSTACLES: Rect[] = [
  { x: 416, y: 248, w: 128, h: 56 }, // Central oak map table
  { x: 344, y: 84, w: 72, h: 36 },   // Left bookshelf
  { x: 544, y: 84, w: 72, h: 36 },   // Right bookshelf
  { x: 112, y: 92, w: 84, h: 36 },   // Weapon rack
  { x: 74, y: 416, w: 72, h: 52 },   // Bottom-left crates & barrel
  { x: 174, y: 432, w: 42, h: 32 },  // Treasure chest
];

const TORCHES = [
  { x: 186, y: 74 },
  { x: 322, y: 74 },
  { x: 480, y: 74 },
  { x: 638, y: 74 },
  { x: 786, y: 74 },
  { x: 56, y: 214 },
  { x: 904, y: 214 },
];

const INITIAL_HERO_SPOTS: Record<HeroId, { x: number; y: number; facing: 1 | -1 }> = {
  knight: { x: 364, y: 278, facing: 1 },
  ranger: { x: 596, y: 278, facing: -1 },
  mage: { x: 426, y: 356, facing: 1 },
  engineer: { x: 534, y: 356, facing: -1 },
};

function rectCircleIntersects(r: Rect, cx: number, cy: number, radius: number): boolean {
  const nearestX = Math.max(r.x, Math.min(cx, r.x + r.w));
  const nearestY = Math.max(r.y, Math.min(cy, r.y + r.h));
  const dx = cx - nearestX;
  const dy = cy - nearestY;
  return dx * dx + dy * dy < radius * radius;
}

function canStandAt(x: number, y: number): boolean {
  const r = 13;
  if (x - r < WALL_LEFT || x + r > WALL_RIGHT || y - r < WALL_TOP || y + r > WALL_BOTTOM) {
    return false;
  }
  for (const obs of OBSTACLES) {
    if (rectCircleIntersects(obs, x, y, r)) return false;
  }
  return true;
}

export const HomeView: React.FC<HomeViewProps> = ({
  worlds,
  completedLevels,
  selectedHeroId,
  onSelectHero,
  onSelectCourse,
}) => {
  const activeHero = getHeroById(selectedHeroId);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [allCoursesOpen, setAllCoursesOpen] = useState(false);

  const activeHeroRef = useRef<HeroId>(activeHero.id);
  activeHeroRef.current = activeHero.id;

  const onSelectHeroRef = useRef(onSelectHero);
  onSelectHeroRef.current = onSelectHero;
  const onSelectCourseRef = useRef(onSelectCourse);
  onSelectCourseRef.current = onSelectCourse;
  const worldsRef = useRef(worlds);
  worldsRef.current = worlds;
  const completedRef = useRef(completedLevels);
  completedRef.current = completedLevels;
  const modalOpenRef = useRef(allCoursesOpen);
  modalOpenRef.current = allCoursesOpen;

  const playerPosRef = useRef<{ x: number; y: number; facing: 1 | -1 }>({
    x: 480,
    y: 418,
    facing: 1,
  });
  const walkTargetRef = useRef<{ x: number; y: number } | null>(null);
  const npcsRef = useRef<NpcState[]>(
    PLAYABLE_HEROES.filter((h) => h.id !== activeHero.id).map((h) => ({
      id: h.id,
      ...INITIAL_HERO_SPOTS[h.id],
    }))
  );
  const particlesRef = useRef<DustParticle[]>([]);
  const portalCooldownRef = useRef<number>(0);
  const happyTimerRef = useRef<number>(0);

  useEffect(() => {
    const hasActiveInNpc = npcsRef.current.some((n) => n.id === activeHero.id);
    if (hasActiveInNpc) {
      npcsRef.current = PLAYABLE_HEROES.filter((h) => h.id !== activeHero.id).map((h) => ({
        id: h.id,
        ...INITIAL_HERO_SPOTS[h.id],
      }));
    }
  }, [activeHero.id]);

  useEffect(() => {
    preloadAllHeroSheets();
    preloadPngAssets();
    const atlas = getPixelAtlas();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const keys = new Set<string>();
    let rafId = 0;
    let tick = 0;
    let lastTime = performance.now();
    let camX = 0;
    let camY = 0;

    // Pre-build ambient floating dust motes
    const motes = Array.from({ length: 24 }, (_, i) => ({
      x: WALL_LEFT + ((i * 89) % (WALL_RIGHT - WALL_LEFT)),
      y: WALL_TOP + ((i * 53) % (WALL_BOTTOM - WALL_TOP)),
      speed: 0.14 + (i % 4) * 0.05,
      phase: i * 0.9,
    }));

    const getPortals = (): PortalDef[] => {
      const countFor = (id: number) => {
        const w = worldsRef.current.find((x) => x.id === id);
        if (!w) return '';
        const done = w.levels.filter((l) => completedRef.current.includes(l.id)).length;
        return `${done}/${w.levels.length}`;
      };
      return [
        { id: 'p-logic', style: 'logic', worldId: 1, label: 'Lógica', sublabel: countFor(1), color: '#38bdf8', x: 256, y: 122, radius: 42 },
        { id: 'p-python', style: 'python', worldId: 2, label: 'Python', sublabel: countFor(2), color: '#34d399', x: 704, y: 122, radius: 42 },
        { id: 'p-html', style: 'web', worldId: 3, label: 'HTML & CSS', sublabel: countFor(3), color: '#f472b6', x: 112, y: 294, radius: 42 },
        { id: 'p-js', style: 'js', worldId: 4, label: 'JavaScript', sublabel: countFor(4), color: '#fbbf24', x: 848, y: 294, radius: 42 },
        { id: 'p-all', style: 'all', label: 'Todos los cursos', sublabel: 'SQL • POO • +', color: '#c084fc', x: 814, y: 424, radius: 38 },
      ];
    };

    const spawnBurst = (x: number, y: number, color: string, count = 16) => {
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 1.2 + Math.random() * 2.4;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 0.6,
          life: 1,
          color,
          size: 3 + Math.floor(Math.random() * 3),
        });
      }
    };

    const findNearbyInteractable = () => {
      const px = playerPosRef.current.x;
      const py = playerPosRef.current.y;

      for (const npc of npcsRef.current) {
        if (Math.hypot(npc.x - px, npc.y - py) < 56) {
          return { kind: 'hero' as const, npc };
        }
      }
      for (const portal of getPortals()) {
        if (Math.hypot(portal.x - px, portal.y + 12 - py) < 62) {
          return { kind: 'portal' as const, portal };
        }
      }
      return null;
    };

    const triggerInteraction = () => {
      if (modalOpenRef.current) return;
      const nearby = findNearbyInteractable();
      if (!nearby) return;

      if (nearby.kind === 'hero') {
        const prevHeroId = activeHeroRef.current;
        const prevPos = { ...playerPosRef.current };
        const targetNpc = nearby.npc;

        playerPosRef.current = { x: targetNpc.x, y: targetNpc.y, facing: targetNpc.facing };
        npcsRef.current = npcsRef.current.map((n) =>
          n.id === targetNpc.id ? { id: prevHeroId, x: prevPos.x, y: prevPos.y, facing: prevPos.facing } : n
        );
        walkTargetRef.current = null;
        happyTimerRef.current = 1.1;
        spawnBurst(playerPosRef.current.x, playerPosRef.current.y - 10, '#facc15', 20);
        sfx.playSuccess();
        onSelectHeroRef.current(targetNpc.id);
      } else if (nearby.kind === 'portal') {
        if (nearby.portal.worldId) {
          const course = worldsRef.current.find((w) => w.id === nearby.portal.worldId);
          if (course) {
            sfx.playClick();
            onSelectCourseRef.current(course);
          }
        } else {
          sfx.playClick();
          setAllCoursesOpen(true);
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (modalOpenRef.current) {
        if (e.key === 'Escape') setAllCoursesOpen(false);
        return;
      }
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        e.preventDefault();
        keys.add(k);
        walkTargetRef.current = null;
      } else if (k === 'e' || k === 'enter' || k === ' ') {
        e.preventDefault();
        triggerInteraction();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.key.toLowerCase());
    };

    const onBlur = () => {
      keys.clear();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);

    // Layer 0 & 1: Pre-baked 16-bit tiled dungeon floor & 2.5D stone walls
    const drawDungeonArchitecture = () => {
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = '#070a13';
      ctx.fillRect(0, 0, ROOM_W, ROOM_H);

      const tileSize = 64;
      const sueloPng = getPngAsset('suelo_tileset');
      const muroPng = getPngAsset('muro_tileset');

      // Floor grid: real 16-bit stone tileset PNG + cozy inner wooden planks
      for (let ty = WALL_TOP; ty < WALL_BOTTOM; ty += tileSize) {
        for (let tx = WALL_LEFT; tx < WALL_RIGHT; tx += tileSize) {
          const drawW = Math.min(tileSize, WALL_RIGHT - tx);
          const drawH = Math.min(tileSize, WALL_BOTTOM - ty);
          if (sueloPng) {
            ctx.drawImage(sueloPng, 0, 0, sueloPng.naturalWidth, sueloPng.naturalHeight, tx, ty, drawW, drawH);
          } else {
            const tile = atlas.stoneTiles[(Math.floor(tx / 32) * 5 + Math.floor(ty / 32) * 3) % 4];
            ctx.drawImage(tile, tx, ty, drawW, drawH);
          }
        }
      }

      // Cozy inner oak wood floor platform in the center
      for (let ty = WALL_TOP + 48; ty < WALL_BOTTOM - 48; ty += 32) {
        for (let tx = WALL_LEFT + 96; tx < WALL_RIGHT - 128; tx += 32) {
          const gx = Math.floor((tx - WALL_LEFT) / 32);
          const gy = Math.floor((ty - WALL_TOP) / 32);
          const tile = atlas.woodTiles[(gx * 3 + gy * 7) % atlas.woodTiles.length];
          ctx.drawImage(tile, tx, ty, 32, 32);
        }
      }

      // Transition dark wood trim around inner plank floor
      ctx.strokeStyle = '#1b110c';
      ctx.lineWidth = 3;
      ctx.strokeRect(WALL_LEFT + 96, WALL_TOP + 48, WALL_RIGHT - WALL_LEFT - 192, WALL_BOTTOM - WALL_TOP - 96);

      // Subtle glowing temple floor energy veins radiating from central Command Core to the 4 portals
      const veins: Array<{ x1: number; y1: number; x2: number; y2: number; color: string; phase: number }> = [
        { x1: 420, y1: 230, x2: 256, y2: 148, color: '#38bdf8', phase: 0.0 },
        { x1: 540, y1: 230, x2: 704, y2: 148, color: '#34d399', phase: 0.25 },
        { x1: 360, y1: 294, x2: 142, y2: 294, color: '#f472b6', phase: 0.5 },
        { x1: 600, y1: 294, x2: 818, y2: 294, color: '#fbbf24', phase: 0.75 },
      ];
      ctx.save();
      for (const v of veins) {
        // Carved stone conduit groove
        ctx.strokeStyle = 'rgba(7, 10, 19, 0.72)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(v.x1, v.y1);
        ctx.lineTo(v.x2, v.y2);
        ctx.stroke();

        // Contained glowing energy vein
        ctx.strokeStyle = `${v.color}55`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(v.x1, v.y1);
        ctx.lineTo(v.x2, v.y2);
        ctx.stroke();

        // Traveling pulse packet from Command Table -> Portal
        const t = (tick * 0.012 + v.phase) % 1;
        const px = Math.round(v.x1 + (v.x2 - v.x1) * t);
        const py = Math.round(v.y1 + (v.y2 - v.y1) * t);
        ctx.fillStyle = v.color;
        ctx.fillRect(px - 2, py - 2, 4, 4);
      }
      ctx.restore();

      // Ornate woven circular dungeon carpet under central table
      const rugW = Math.round(atlas.carpet.width * 2.35);
      const rugH = Math.round(atlas.carpet.height * 2.35);
      ctx.drawImage(atlas.carpet, Math.round(480 - rugW / 2), Math.round(284 - rugH / 2), rugW, rugH);

      // Top 2.5D Stone Masonry Wall using real muro_tileset.png
      const wallH = 64;
      for (let tx = 24; tx < ROOM_W - 24; tx += 64) {
        const drawW = Math.min(64, ROOM_W - 24 - tx);
        if (muroPng) {
          ctx.drawImage(muroPng, 0, 0, muroPng.naturalWidth, muroPng.naturalHeight, tx, WALL_TOP - wallH, drawW, wallH);
        } else {
          ctx.drawImage(atlas.wallTile, tx, WALL_TOP - 48, drawW, 48);
        }
      }
      // Crisp top stone battlement trim
      ctx.fillStyle = '#090d16';
      ctx.fillRect(24, WALL_TOP - wallH, ROOM_W - 48, 3);
      ctx.fillStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.fillRect(24, WALL_TOP - wallH + 3, ROOM_W - 48, 2);

      // Cast floor shadow under top wall
      const wallShadow = ctx.createLinearGradient(0, WALL_TOP, 0, WALL_TOP + 22);
      wallShadow.addColorStop(0, 'rgba(5, 8, 18, 0.65)');
      wallShadow.addColorStop(1, 'rgba(5, 8, 18, 0)');
      ctx.fillStyle = wallShadow;
      ctx.fillRect(WALL_LEFT, WALL_TOP, WALL_RIGHT - WALL_LEFT, 22);

      // Left & Right 2.5D thick stone side walls
      for (let ty = WALL_TOP - 24; ty < WALL_BOTTOM + 24; ty += 48) {
        if (muroPng) {
          ctx.drawImage(muroPng, 24, ty, 32, 48);
          ctx.drawImage(muroPng, WALL_RIGHT, ty, 32, 48);
        } else {
          ctx.drawImage(atlas.stoneTiles[0], 24, ty, 32, 48);
          ctx.drawImage(atlas.stoneTiles[1], WALL_RIGHT, ty, 32, 48);
        }
      }
      // Bottom perimeter stone battlements
      for (let tx = 24; tx < ROOM_W - 24; tx += 48) {
        if (muroPng) {
          ctx.drawImage(muroPng, tx, WALL_BOTTOM, 48, 28);
        } else {
          ctx.drawImage(atlas.stoneTiles[Math.floor(tx / 32) % 4], tx, WALL_BOTTOM, 48, 28);
        }
      }
      // Inner shadow frame along side walls
      ctx.fillStyle = 'rgba(5, 8, 18, 0.45)';
      ctx.fillRect(WALL_LEFT, WALL_TOP, 10, WALL_BOTTOM - WALL_TOP);
      ctx.fillRect(WALL_RIGHT - 10, WALL_TOP, 10, WALL_BOTTOM - WALL_TOP);
    };

    const drawPortalLabel = (p: PortalDef, isNear: boolean) => {
      const ly = p.y + 46;
      const text = p.sublabel ? `${p.label} (${p.sublabel})` : p.label;
      ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
      const tw = ctx.measureText(text).width + 18;
      const lx = Math.round(p.x - tw / 2);

      ctx.fillStyle = isNear ? 'rgba(15, 23, 42, 0.96)' : 'rgba(9, 13, 24, 0.86)';
      ctx.strokeStyle = isNear ? '#fde047' : p.color;
      ctx.lineWidth = isNear ? 2 : 1.25;
      ctx.beginPath();
      ctx.roundRect(lx, ly, tw, 22, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isNear ? '#fef08a' : '#f8fafc';
      ctx.textAlign = 'center';
      ctx.fillText(text, p.x, ly + 15);
      ctx.textAlign = 'left';
    };

    const drawSpeechBubble = (x: number, y: number, title: string, accent: string) => {
      ctx.save();
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      const tw = ctx.measureText(title).width + 22;
      const bx = Math.round(Math.max(16, Math.min(ROOM_W - tw - 16, x - tw / 2)));
      const by = Math.round(Math.max(14, y - 60 + Math.sin(tick * 0.12) * 2.5));

      ctx.fillStyle = 'rgba(10, 15, 28, 0.96)';
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx, by, tw, 26, 7);
      ctx.fill();
      ctx.stroke();

      // Pointer triangle
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(x - 5, by + 26);
      ctx.lineTo(x + 5, by + 26);
      ctx.lineTo(x, by + 32);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.fillText(title, bx + tw / 2, by + 17);
      ctx.restore();
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      tick += 1;
      if (portalCooldownRef.current > 0) portalCooldownRef.current -= dt;
      if (happyTimerRef.current > 0) happyTimerRef.current = Math.max(0, happyTimerRef.current - dt);

      // 1. Movement & AABB Collision Physics
      let vx = 0;
      let vy = 0;
      if (!modalOpenRef.current) {
        if (keys.has('w') || keys.has('arrowup')) vy -= 1;
        if (keys.has('s') || keys.has('arrowdown')) vy += 1;
        if (keys.has('a') || keys.has('arrowleft')) vx -= 1;
        if (keys.has('d') || keys.has('arrowright')) vx += 1;

        if (vx === 0 && vy === 0 && walkTargetRef.current) {
          const dx = walkTargetRef.current.x - playerPosRef.current.x;
          const dy = walkTargetRef.current.y - playerPosRef.current.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 6) {
            walkTargetRef.current = null;
          } else {
            vx = dx / dist;
            vy = dy / dist;
          }
        }
      }

      const moving = vx !== 0 || vy !== 0;
      if (moving) {
        const len = Math.hypot(vx, vy) || 1;
        const speed = 190 * dt;
        const nx = playerPosRef.current.x + (vx / len) * speed;
        const ny = playerPosRef.current.y + (vy / len) * speed;
        if (vx < -0.1) playerPosRef.current.facing = -1;
        else if (vx > 0.1) playerPosRef.current.facing = 1;

        if (canStandAt(nx, playerPosRef.current.y)) playerPosRef.current.x = nx;
        if (canStandAt(playerPosRef.current.x, ny)) playerPosRef.current.y = ny;

        if (tick % 9 === 0) {
          particlesRef.current.push({
            x: playerPosRef.current.x,
            y: playerPosRef.current.y + 14,
            vx: -vx * 0.4 + (Math.random() - 0.5) * 0.4,
            vy: -0.25,
            life: 0.65,
            color: '#d6d3d1',
            size: 3,
          });
        }
      }

      // Smooth subtle camera follow (keeps dungeon room alive without clipping)
      const targetCamX = Math.max(-14, Math.min(14, (480 - playerPosRef.current.x) * 0.035));
      const targetCamY = Math.max(-8, Math.min(8, (270 - playerPosRef.current.y) * 0.035));
      camX += (targetCamX - camX) * 0.08;
      camY += (targetCamY - camY) * 0.08;

      const portals = getPortals();
      const nearby = findNearbyInteractable();

      // Auto-enter portal when walking right into its vortex center
      if (!modalOpenRef.current && portalCooldownRef.current <= 0) {
        for (const p of portals) {
          if (Math.hypot(p.x - playerPosRef.current.x, p.y + 10 - playerPosRef.current.y) < 34) {
            portalCooldownRef.current = 1.2;
            walkTargetRef.current = null;
            if (p.worldId) {
              const course = worldsRef.current.find((w) => w.id === p.worldId);
              if (course) {
                sfx.playClick();
                onSelectCourseRef.current(course);
              }
            } else {
              sfx.playClick();
              setAllCoursesOpen(true);
            }
            break;
          }
        }
      }

      // --- MULTI-LAYER RENDER PASS ---
      ctx.save();
      ctx.fillStyle = '#070a13';
      ctx.fillRect(0, 0, ROOM_W, ROOM_H);
      ctx.translate(Math.round(camX), Math.round(camY));

      // Layer 0 & 1: Architecture
      drawDungeonArchitecture();

      // Layer 2: 5 Unique Ornate Animated 16-bit Portals
      for (const p of portals) {
        const isNear = nearby?.kind === 'portal' && nearby.portal.id === p.id;
        drawPixelPortal(ctx, atlas, p.style, p.x, p.y, tick, isNear, p.style === 'all' ? 1.45 : 1.62);
      }

      // Layer 3: Y-Sorted Props + Player + NPC Heroes
      const renderQueue: RenderItem[] = [];

      // Bookshelves
      renderQueue.push({
        sortY: 126,
        draw: () => {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(atlas.bookshelf, 344, 62, 72, 68);
          ctx.drawImage(atlas.bookshelf, 544, 62, 72, 68);
        },
      });

      // Weapon rack (top-left)
      renderQueue.push({
        sortY: 132,
        draw: () => {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(atlas.weaponRack, 112, 72, 88, 64);
        },
      });

      // Corner glowing crystal clusters
      renderQueue.push({
        sortY: 148,
        draw: () => {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(atlas.crystalBlue, 62, 102, 38, 46);
          ctx.drawImage(atlas.crystalGreen, 858, 102, 38, 46);
        },
      });

      // Central Oak Map Table using real mesa_lobby.png
      renderQueue.push({
        sortY: 294,
        draw: () => {
          ctx.imageSmoothingEnabled = false;
          const mesaPng = getPngAsset('mesa_lobby');
          if (mesaPng) {
            const tw = 148;
            const th = Math.round((mesaPng.naturalHeight / mesaPng.naturalWidth) * tw);
            ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
            ctx.beginPath();
            ctx.ellipse(480, 304, 68, 14, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.drawImage(mesaPng, Math.round(480 - tw / 2), Math.round(272 - th / 2), tw, th);
          } else {
            ctx.drawImage(atlas.table, 408, 232, 144, 76);
          }
        },
      });

      // Bottom-left Crates, Barrels & Embossed Chest
      renderQueue.push({
        sortY: 454,
        draw: () => {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(atlas.crate, 76, 412, 36, 40);
          ctx.drawImage(atlas.barrel, 114, 418, 32, 40);
          ctx.drawImage(atlas.chestClosed, 174, 426, 40, 36);
          ctx.drawImage(atlas.crystalMagenta, 64, 444, 34, 42);
        },
      });

      // Top-right decorative barrel
      renderQueue.push({
        sortY: 156,
        draw: () => {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(atlas.barrel, 820, 118, 32, 40);
        },
      });

      // NPC Heroes (idle breathing around central table)
      for (const npc of npcsRef.current) {
        renderQueue.push({
          sortY: npc.y + 14,
          draw: () => {
            drawPixelHero(ctx, npc.id, npc.x, npc.y, npc.facing, false, tick + npc.x, false, 1, 'idle');
          },
        });
      }

      // Active Controlled Player Hero
      renderQueue.push({
        sortY: playerPosRef.current.y + 14,
        draw: () => {
          const mood = happyTimerRef.current > 0 ? 'happy' : 'idle';
          drawPixelHero(
            ctx,
            activeHeroRef.current,
            playerPosRef.current.x,
            playerPosRef.current.y,
            playerPosRef.current.facing,
            moving,
            tick,
            true,
            1,
            mood
          );
        },
      });

      // Sort by Y depth for authentic 2.5D overlap!
      renderQueue.sort((a, b) => a.sortY - b.sortY);
      for (const item of renderQueue) {
        item.draw();
      }

      // Layer 4: Animated 4-Frame Wall Torches + Warm Flicker Halos
      TORCHES.forEach((t, idx) => {
        drawPixelTorch(ctx, atlas, t.x, t.y, tick, idx, 2);
      });

      // Floating dungeon dust motes
      for (const m of motes) {
        const my = m.y - ((tick * m.speed) % 40);
        const mx = m.x + Math.sin(tick * 0.03 + m.phase) * 6;
        ctx.fillStyle = 'rgba(254, 243, 199, 0.35)';
        ctx.fillRect(Math.round(mx), Math.round(my), 2, 2);
      }

      // Walk-click indicator
      if (walkTargetRef.current) {
        const wt = walkTargetRef.current;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(wt.x, wt.y, 6 + Math.sin(tick * 0.25) * 2.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Burst & footstep particles
      particlesRef.current = particlesRef.current.filter((pt) => {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life -= 0.035;
        if (pt.life <= 0) return false;
        ctx.globalAlpha = pt.life;
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
        ctx.globalAlpha = 1;
        return true;
      });

      // Layer 5: Crisp Portal Badges & Interaction Speech Bubbles
      for (const p of portals) {
        const isNear = nearby?.kind === 'portal' && nearby.portal.id === p.id;
        drawPortalLabel(p, isNear);
      }

      if (nearby?.kind === 'hero') {
        const heroMeta = getHeroById(nearby.npc.id);
        drawSpeechBubble(
          nearby.npc.x,
          nearby.npc.y,
          `[E] Cambiar a ${heroMeta.name}`,
          '#facc15'
        );
      } else if (nearby?.kind === 'portal') {
        drawSpeechBubble(
          nearby.portal.x,
          nearby.portal.y - 12,
          `[E] Entrar a ${nearby.portal.label}`,
          nearby.portal.color
        );
      }

      ctx.restore();
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    // Strict cleanup on view unmount (zero memory/listener leaks)
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      keys.clear();
    };
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * ROOM_W;
    const cy = ((e.clientY - rect.top) / rect.height) * ROOM_H;
    walkTargetRef.current = {
      x: Math.max(WALL_LEFT + 16, Math.min(WALL_RIGHT - 16, cx)),
      y: Math.max(WALL_TOP + 16, Math.min(WALL_BOTTOM - 16, cy)),
    };
  };

  return (
    <div className="lobby-stage-wrap">
      {/* Multi-Layer Y-Sorted 16-Bit Pixel Art Lobby */}
      <div className="lobby-room-frame">
        <canvas
          ref={canvasRef}
          width={ROOM_W}
          height={ROOM_H}
          onClick={handleCanvasClick}
          className="lobby-canvas"
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            cursor: 'pointer',
            imageRendering: 'pixelated',
          }}
        />
      </div>

      {/* Discreet Bottom Control Legend + Active Hero */}
      <div
        style={{
          width: 'min(100%, 1120px)',
          marginTop: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          flexWrap: 'wrap',
        }}
      >
        <div
          className="rpg-panel"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '6px 14px 6px 8px',
          }}
        >
          <img
            src={activeHero.sprite}
            alt={activeHero.name}
            style={{ width: 30, height: 30, imageRendering: 'pixelated' }}
          />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5, color: '#f4f2ff', fontWeight: 700 }}>{activeHero.name}</span>
          <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>• {activeHero.role}</span>
        </div>

        <div
          className="rpg-panel"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 12.5,
            color: 'var(--text-muted)',
            padding: '7px 14px',
          }}
        >
          Moverse: <strong style={{ color: '#00F0FF' }}>WASD / Flechas</strong> (o clic) • Interactuar:{' '}
          <strong style={{ color: '#FFB800' }}>E o Enter</strong>
        </div>
      </div>

      {/* Clean Modal for All 9 Worlds */}
      {allCoursesOpen && (
        <div className="clean-modal-backdrop" onClick={() => setAllCoursesOpen(false)}>
          <div className="clean-modal" style={{ width: 'min(680px, 94vw)' }} onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                padding: '16px 22px',
                borderBottom: '1px solid var(--border-soft)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ fontSize: 17, fontWeight: 800, color: '#f8fafc' }}>
                Todos los cursos (9 mundos)
              </div>
              <button className="window-btn" onClick={() => setAllCoursesOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: 18, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {worlds.map((course) => {
                const total = course.levels.length;
                const done = course.levels.filter((l) => completedLevels.includes(l.id)).length;
                return (
                  <button
                    key={course.id}
                    className="lesson-row-card"
                    style={{ padding: '14px 18px' }}
                    onClick={() => {
                      setAllCoursesOpen(false);
                      onSelectCourse(course);
                    }}
                  >
                    <div>
                      <div className="pixel-label" style={{ fontSize: 9.5, color: course.accentColor, marginBottom: 4 }}>
                        {course.code} {total > 0 ? `• ${done}/${total} LECCIONES` : ''}
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#f8fafc' }}>{course.name}</div>
                      <div style={{ fontSize: 13.5, color: '#94a3b8' }}>{course.subtitle}</div>
                    </div>
                    <ArrowRight size={16} color={course.accentColor} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
