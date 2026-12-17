import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Skull, BookOpen, Gamepad2, List } from 'lucide-react';
import { HeroId, LevelNode, WorldDef } from '../types/game';
import { CHARACTERS } from '../data/characters';
import { getHeroById } from '../data/heroes';
import { drawPixelHero } from '../graphics/pixelHero';
import { getPixelAtlas } from '../graphics/pixelAtlas';
import { drawPixelPortal, drawPixelTorch } from '../graphics/pixelEffects';
import { sfx } from '../audio/sfx';

interface CourseMapViewProps {
  course: WorldDef;
  completedLevels: string[];
  selectedHeroId?: HeroId;
  onBackToCourses: () => void;
  onSelectLesson: (level: LevelNode) => void;
}

interface RoomCoord {
  x: number;
  y: number;
}

const CANVAS_W = 960;
const CANVAS_H = 420;

// Computes clean zig-zag floating stone room coordinates across the starry void
function computeDungeonLayout(count: number): RoomCoord[] {
  if (count <= 0) return [];
  const cols = count <= 5 ? count : Math.ceil(count / 2);
  const rows = count <= 5 ? 1 : 2;
  const coords: RoomCoord[] = [];
  const padX = 118;
  const spanX = CANVAS_W - padX * 2;
  const stepX = cols > 1 ? spanX / (cols - 1) : 0;

  for (let i = 0; i < count; i++) {
    if (rows === 1) {
      const x = cols === 1 ? CANVAS_W / 2 : padX + i * stepX;
      const y = i % 2 === 0 ? 238 : 178;
      coords.push({ x, y });
    } else {
      const row = Math.floor(i / cols);
      const colInRow = i % cols;
      // Snake path: row 0 left->right, row 1 right->left for continuous light-bridge flow!
      const col = row === 0 ? colInRow : cols - 1 - colInRow;
      const x = padX + col * stepX;
      const y = row === 0 ? 132 + (col % 2 === 0 ? 12 : -12) : 306 + (col % 2 === 0 ? -12 : 12);
      coords.push({ x, y });
    }
  }
  return coords;
}

export const CourseMapView: React.FC<CourseMapViewProps> = ({
  course,
  completedLevels,
  selectedHeroId,
  onBackToCourses,
  onSelectLesson,
}) => {
  const activeHero = getHeroById(selectedHeroId);
  const levels = course.levels;
  const total = levels.length;
  const doneCount = levels.filter((l) => completedLevels.includes(l.id)).length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  const initialIndex = Math.max(
    0,
    levels.findIndex((l) => !completedLevels.includes(l.id))
  );
  const [selectedIdx, setSelectedIdx] = useState<number>(initialIndex === -1 ? 0 : initialIndex);
  const [showList, setShowList] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const coordsRef = useRef<RoomCoord[]>(computeDungeonLayout(levels.length));
  coordsRef.current = computeDungeonLayout(levels.length);

  const heroPosRef = useRef<{ x: number; y: number; facing: 1 | -1 }>({
    x: coordsRef.current[selectedIdx]?.x ?? 140,
    y: coordsRef.current[selectedIdx]?.y ?? 200,
    facing: 1,
  });
  const targetIdxRef = useRef<number>(selectedIdx);
  targetIdxRef.current = selectedIdx;

  // Reset hero to next uncompleted room when switching course
  useEffect(() => {
    const nextCoords = computeDungeonLayout(levels.length);
    const nextIdx = levels.findIndex((l) => !completedLevels.includes(l.id));
    const idx = nextIdx >= 0 ? nextIdx : 0;
    setSelectedIdx(idx);
    if (nextCoords[idx]) {
      heroPosRef.current = { x: nextCoords[idx].x, y: nextCoords[idx].y, facing: 1 };
    }
  }, [course.id]);

  // Clean keyboard navigation (Arrows / WASD to walk along light-bridges, Enter/E to enter room)
  useEffect(() => {
    if (!levels.length) return;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'arrowright' || k === 'd') {
        e.preventDefault();
        setSelectedIdx((i) => {
          const next = Math.min(levels.length - 1, i + 1);
          if (next !== i) sfx.playClick();
          return next;
        });
      } else if (k === 'arrowleft' || k === 'a') {
        e.preventDefault();
        setSelectedIdx((i) => {
          const next = Math.max(0, i - 1);
          if (next !== i) sfx.playClick();
          return next;
        });
      } else if (k === 'arrowdown' || k === 's') {
        e.preventDefault();
        setSelectedIdx((i) => {
          const next = Math.min(levels.length - 1, i + 1);
          if (next !== i) sfx.playClick();
          return next;
        });
      } else if (k === 'arrowup' || k === 'w') {
        e.preventDefault();
        setSelectedIdx((i) => {
          const next = Math.max(0, i - 1);
          if (next !== i) sfx.playClick();
          return next;
        });
      } else if (k === 'enter' || k === 'e' || k === ' ') {
        const activeTag = (document.activeElement?.tagName || '').toLowerCase();
        if (activeTag === 'button') return;
        e.preventDefault();
        const lvl = levels[targetIdxRef.current];
        if (lvl) onSelectLesson(lvl);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [levels, onSelectLesson]);

  // 60 FPS Soul-Knight Floating Stone-Room Dungeon Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !levels.length) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let tick = 0;

    const atlas = getPixelAtlas();

    const getCourseCrystal = () => {
      if (course.id === 2) return atlas.crystalGreen;
      if (course.id === 3) return atlas.crystalMagenta;
      if (course.id === 4) return atlas.crystalAmber;
      return atlas.crystalBlue;
    };

    // Static cosmic starfield
    const stars = Array.from({ length: 85 }, (_, i) => ({
      x: (i * 137) % CANVAS_W,
      y: (i * 89) % CANVAS_H,
      size: i % 5 === 0 ? 3 : 2,
      phase: i * 0.7,
    }));

    const drawStoneRoom = (
      cx: number,
      cy: number,
      lvl: LevelNode,
      idx: number,
      isDone: boolean,
      isSelected: boolean
    ) => {
      ctx.imageSmoothingEnabled = false;
      const rw = 124;
      const rh = 84;
      const x = Math.round(cx - rw / 2);
      const y = Math.round(cy - rh / 2);

      // Deep floating chamber shadow in the cosmic void
      ctx.fillStyle = 'rgba(2, 4, 14, 0.8)';
      ctx.fillRect(x + 5, y + 12, rw, rh);

      // 2.5D rocky foundation underside
      ctx.fillStyle = '#141928';
      ctx.fillRect(x, y + rh - 4, rw, 10);
      ctx.fillStyle = '#090d18';
      ctx.fillRect(x - 2, y - 2, rw + 4, rh + 10);

      // Tiled 16-bit stone floor inside chamber (24x24 scaled stone slabs)
      const tileSz = 24;
      for (let ty = y + 20; ty < y + rh - 6; ty += tileSz) {
        for (let tx = x + 6; tx < x + rw - 6; tx += tileSz) {
          const drawW = Math.min(tileSz, x + rw - 6 - tx);
          const drawH = Math.min(tileSz, y + rh - 6 - ty);
          const tile = atlas.stoneTiles[(idx + Math.floor(tx / tileSz) + Math.floor(ty / tileSz)) % 4];
          ctx.drawImage(tile, 0, 0, 16, 16, tx, ty, drawW, drawH);
        }
      }

      // Subtle state-based temple floor tint & carved inner frame for clear room hierarchy
      if (isDone) {
        ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
        ctx.fillRect(x + 6, y + 20, rw - 12, rh - 26);
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 7, y + 21, rw - 14, rh - 28);
      } else if (lvl.kind === 'boss') {
        ctx.fillStyle = 'rgba(168, 85, 247, 0.22)';
        ctx.fillRect(x + 6, y + 20, rw - 12, rh - 26);
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 7, y + 21, rw - 14, rh - 28);
      } else if (!isSelected) {
        // Dimmer weathered stone veil on future unvisited chambers so active/completed stand out
        ctx.fillStyle = 'rgba(7, 10, 19, 0.36)';
        ctx.fillRect(x + 6, y + 20, rw - 12, rh - 26);
      }

      // Top 2.5D stone masonry wall with vines
      for (let tx = x; tx < x + rw; tx += 24) {
        const wTile = (idx + Math.floor(tx / 24)) % 3 === 0 ? atlas.wallVineTile : atlas.wallTile;
        const drawW = Math.min(24, x + rw - tx);
        ctx.drawImage(wTile, 0, 0, 16, 24, tx, y, drawW, 24);
      }

      // Side & bottom stone wall trims
      ctx.fillStyle = '#2d374e';
      ctx.fillRect(x, y + 22, 6, rh - 22);
      ctx.fillRect(x + rw - 6, y + 22, 6, rh - 22);
      ctx.fillRect(x, y + rh - 6, rw, 6);
      ctx.fillStyle = '#475569';
      ctx.fillRect(x + 1, y + 22, 2, rh - 26);
      ctx.fillRect(x + rw - 5, y + 22, 2, rh - 26);

      // Selected chamber pulsing temple aura + floating golden chevron pointer
      if (isSelected) {
        ctx.save();
        const pulse = 0.72 + Math.sin(tick * 0.14) * 0.25;
        ctx.strokeStyle = course.accentColor;
        ctx.globalAlpha = pulse;
        ctx.lineWidth = 2.5;
        ctx.shadowColor = course.accentColor;
        ctx.shadowBlur = 12;
        ctx.strokeRect(x - 3, y - 3, rw + 6, rh + 6);
        ctx.restore();

        // Floating golden chevron above active chamber
        const chevY = Math.round(y - 12 + Math.sin(tick * 0.14) * 3);
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.moveTo(cx - 6, chevY - 5);
        ctx.lineTo(cx + 6, chevY - 5);
        ctx.lineTo(cx, chevY + 2);
        ctx.closePath();
        ctx.fill();
      }

      // Authentic 16-bit dungeon props per chamber
      if (idx === 0) {
        // Room 1: Embossed Chest (open when done) + wall torch
        ctx.drawImage(isDone ? atlas.chestOpen : atlas.chestClosed, cx - 16, cy - 2, 32, 28);
        drawPixelTorch(ctx, atlas, x + 22, y + 16, tick, idx, 1.3);
        drawPixelTorch(ctx, atlas, x + rw - 22, y + 16, tick, idx + 3, 1.3);
      } else if (lvl.kind === 'boss') {
        // Final Boss Chamber: Ornate Arcane Portal + twin rune pillars
        ctx.drawImage(atlas.pillar, x + 10, y + 20, 20, 38);
        ctx.drawImage(atlas.pillar, x + rw - 30, y + 20, 20, 38);
        drawPixelPortal(ctx, atlas, 'all', cx, cy + 2, tick, isSelected, 0.82);
      } else if (idx % 2 === 1) {
        // Pillars + Animated Wall Torches
        ctx.drawImage(atlas.pillar, x + 10, y + 22, 20, 38);
        ctx.drawImage(atlas.pillar, x + rw - 30, y + 22, 20, 38);
        drawPixelTorch(ctx, atlas, cx, y + 16, tick, idx, 1.4);
      } else {
        // Course-colored 16-bit Crystal Clusters + Crate
        const crystal = getCourseCrystal();
        ctx.drawImage(crystal, x + 10, y + 24, 24, 28);
        ctx.drawImage(crystal, x + rw - 34, y + 24, 24, 28);
        ctx.drawImage(atlas.crate, x + 14, y + rh - 26, 18, 20);
      }

      // Room number / completed badge at bottom-right corner
      ctx.fillStyle = isDone ? '#059669' : lvl.kind === 'boss' ? '#9333ea' : '#0f172a';
      ctx.fillRect(x + rw - 25, y + rh - 23, 21, 19);
      ctx.strokeStyle = isDone ? '#34d399' : course.accentColor;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + rw - 25, y + rh - 23, 21, 19);
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isDone ? '✓' : lvl.kind === 'boss' ? '★' : String(lvl.order), x + rw - 14.5, y + rh - 13.5);
    };

    const render = () => {
      tick += 1;
      const coords = coordsRef.current;

      // Deep Cosmic Starfield Background
      const bg = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
      bg.addColorStop(0, '#050712');
      bg.addColorStop(0.5, '#0b1024');
      bg.addColorStop(1, '#080b18');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Nebula glow accents
      const neb = ctx.createRadialGradient(CANVAS_W * 0.25, CANVAS_H * 0.3, 10, CANVAS_W * 0.25, CANVAS_H * 0.3, 220);
      neb.addColorStop(0, `${course.themeColor}22`);
      neb.addColorStop(1, 'transparent');
      ctx.fillStyle = neb;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Twinkling Pixel Stars
      for (const s of stars) {
        const a = 0.35 + Math.sin(tick * 0.04 + s.phase) * 0.35;
        ctx.fillStyle = `rgba(226, 232, 240, ${a.toFixed(2)})`;
        ctx.fillRect(s.x, s.y, s.size, s.size);
      }

      // Draw Glowing Dual-Rail Neon Energy Bridges connecting stone chambers
      for (let i = 0; i < coords.length - 1; i++) {
        const a = coords[i];
        const b = coords[i + 1];
        const done = completedLevels.includes(levels[i].id);
        const bridgeColor = done ? '#34d399' : course.accentColor;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = (-dy / len) * 6;
        const ny = (dx / len) * 6;

        // Soft energy walkway fill
        ctx.strokeStyle = `${bridgeColor}33`;
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        // Twin bright neon guard rails
        ctx.strokeStyle = bridgeColor;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(a.x + nx, a.y + ny);
        ctx.lineTo(b.x + nx, b.y + ny);
        ctx.moveTo(a.x - nx, a.y - ny);
        ctx.lineTo(b.x - nx, b.y - ny);
        ctx.stroke();

        // Animated pixel energy packets streaming along the bridge
        for (let p = 0; p < 2; p++) {
          const t = (tick * 0.015 + i * 0.23 + p * 0.5) % 1;
          const px = Math.round(a.x + dx * t);
          const py = Math.round(a.y + dy * t);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(px - 3, py - 3, 6, 6);
          ctx.fillStyle = bridgeColor;
          ctx.fillRect(px - 5, py - 2, 10, 4);
        }
      }

      // Draw Stone Rooms
      levels.forEach((lvl, idx) => {
        const c = coords[idx];
        if (!c) return;
        drawStoneRoom(c.x, c.y, lvl, idx, completedLevels.includes(lvl.id), idx === targetIdxRef.current);
      });

      // Walk Chosen Hero smoothly across the light-bridges toward selected room!
      const target = coords[targetIdxRef.current] || coords[0];
      if (target) {
        const dx = target.x - heroPosRef.current.x;
        const dy = target.y - heroPosRef.current.y;
        const dist = Math.hypot(dx, dy);
        const walking = dist > 2;
        if (walking) {
          if (dx < -1) heroPosRef.current.facing = -1;
          else if (dx > 1) heroPosRef.current.facing = 1;
          heroPosRef.current.x += dx * 0.14;
          heroPosRef.current.y += dy * 0.14;
        } else {
          heroPosRef.current.x = target.x;
          heroPosRef.current.y = target.y;
        }

        drawPixelHero(
          ctx,
          activeHero.id,
          heroPosRef.current.x,
          heroPosRef.current.y - 4,
          heroPosRef.current.facing,
          walking,
          tick,
          true,
          0.95
        );
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [course.accentColor, course.themeColor, levels, completedLevels, activeHero.id]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !levels.length) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
    const clickY = ((e.clientY - rect.top) / rect.height) * CANVAS_H;

    const coords = coordsRef.current;
    let hit = -1;
    for (let i = 0; i < coords.length; i++) {
      if (Math.abs(clickX - coords[i].x) < 62 && Math.abs(clickY - coords[i].y) < 42) {
        hit = i;
        break;
      }
    }

    if (hit >= 0) {
      if (hit === selectedIdx) {
        onSelectLesson(levels[hit]);
      } else {
        sfx.playClick();
        setSelectedIdx(hit);
      }
    }
  };

  const activeLevel = levels[selectedIdx] || levels[0] || null;
  const speaker = activeLevel ? CHARACTERS[activeLevel.speaker] : CHARACTERS.kael;

  return (
    <div className="view-scroll">
      <div className="map-screen" style={{ maxWidth: 1020 }}>
        {/* Header Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button className="btn btn-outline" onClick={onBackToCourses}>
              <ArrowLeft size={16} /> Volver al Lobby
            </button>
            <div>
              <div className="pixel-label" style={{ fontSize: 10, color: course.accentColor }}>
                MAZMORRA {course.code} • {doneCount}/{total} SALAS ({pct}%)
              </div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#f8fafc' }}>{course.name}</h1>
            </div>
          </div>

          {levels.length > 0 && (
            <button
              className="btn btn-outline"
              onClick={() => {
                sfx.playClick();
                setShowList((v) => !v);
              }}
            >
              {showList ? <Gamepad2 size={16} /> : <List size={16} />}
              {showList ? 'Ver mazmorra 2D' : 'Ver lista de salas'}
            </button>
          )}
        </div>

        {levels.length > 0 ? (
          <>
            {!showList && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Floating Stone-Room Dungeon Canvas */}
                <div
                  style={{
                    position: 'relative',
                    borderRadius: 18,
                    overflow: 'hidden',
                    border: `1px solid ${course.accentColor}55`,
                    background: '#050712',
                    boxShadow: '0 22px 48px rgba(0,0,0,0.55)',
                  }}
                >
                  <canvas
                    ref={canvasRef}
                    width={CANVAS_W}
                    height={CANVAS_H}
                    onClick={handleCanvasClick}
                    className="dungeon-map-canvas"
                    style={{
                      width: '100%',
                      height: 'auto',
                      display: 'block',
                      cursor: 'pointer',
                      imageRendering: 'pixelated',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 14,
                      background: 'rgba(7, 10, 20, 0.86)',
                      border: '1px solid var(--border-soft)',
                      borderRadius: 9,
                      padding: '6px 11px',
                      fontSize: 12.5,
                      color: '#cbd5e1',
                    }}
                  >
                    <strong>WASD / Flechas</strong> o <strong>clic</strong> para cruzar puentes • <strong>E / Enter</strong> para entrar
                  </div>
                </div>

                {/* Selected Room RPG Dialogue Bar */}
                {activeLevel && (
                  <div
                    style={{
                      background: 'var(--bg-surface)',
                      border: `1px solid ${course.accentColor}66`,
                      borderRadius: 16,
                      padding: '18px 22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 20,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1, minWidth: 280 }}>
                      <img
                        src={speaker.portrait}
                        alt={speaker.name}
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 12,
                          objectFit: 'cover',
                          imageRendering: 'pixelated',
                          border: `2px solid ${course.accentColor}`,
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                          <span className="pixel-label" style={{ fontSize: 10, color: course.accentColor }}>
                            SALA {activeLevel.order} DE {total}
                          </span>
                          {completedLevels.includes(activeLevel.id) && (
                            <span style={{ fontSize: 12.5, color: '#34d399', fontWeight: 600 }}>✔ Despejada</span>
                          )}
                          {activeLevel.kind === 'boss' && (
                            <span style={{ fontSize: 12.5, color: '#fda4af', fontWeight: 600 }}>★ Sala del Jefe</span>
                          )}
                        </div>
                        <h2 style={{ fontSize: 19, fontWeight: 800, color: '#f8fafc', marginBottom: 3 }}>
                          {activeLevel.title}
                        </h2>
                        <p style={{ fontSize: 14.5, color: '#cbd5e1', lineHeight: 1.5 }}>
                          “{activeLevel.story}”
                        </p>
                      </div>
                    </div>

                    <button
                      className="btn btn-primary"
                      style={{ padding: '12px 22px', fontSize: 15 }}
                      onClick={() => onSelectLesson(activeLevel)}
                    >
                      {completedLevels.includes(activeLevel.id) ? 'Repetir sala' : 'Entrar a la sala'}
                      <ArrowRight size={17} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Quick-Jump Room Strip */}
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: '#94a3b8', marginBottom: 10 }}>
                {showList ? 'Todas las salas de la mazmorra' : 'Salto rápido a cualquier sala'}
              </div>
              <div
                style={
                  showList
                    ? { display: 'flex', flexDirection: 'column', gap: 10 }
                    : { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: 10 }
                }
              >
                {levels.map((lvl, idx) => {
                  const isDone = completedLevels.includes(lvl.id);
                  const isSel = idx === selectedIdx;
                  return (
                    <button
                      key={lvl.id}
                      className="lesson-row-card"
                      style={{
                        padding: showList ? '15px 18px' : '11px 13px',
                        borderColor: isSel ? course.accentColor : undefined,
                        background: isSel ? 'var(--bg-elevated)' : undefined,
                      }}
                      onClick={() => {
                        setSelectedIdx(idx);
                        onSelectLesson(lvl);
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                        <span
                          className="pixel-label"
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 8,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 10,
                            flexShrink: 0,
                            background: isDone
                              ? 'rgba(52,211,153,0.18)'
                              : lvl.kind === 'boss'
                              ? 'rgba(251,113,133,0.18)'
                              : 'rgba(56,189,248,0.14)',
                            color: isDone ? '#34d399' : lvl.kind === 'boss' ? '#fda4af' : course.accentColor,
                          }}
                        >
                          {isDone ? <Check size={14} /> : lvl.kind === 'boss' ? <Skull size={13} /> : lvl.order}
                        </span>
                        <span
                          style={{
                            fontSize: showList ? 16 : 13.5,
                            fontWeight: 600,
                            color: '#f1f5f9',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {lvl.title}
                        </span>
                      </div>
                      {showList && <ArrowRight size={15} color={course.accentColor} />}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-soft)',
              borderRadius: 16,
              padding: 28,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, color: course.accentColor }}>
              <BookOpen size={20} />
              <h2 style={{ fontSize: 19, fontWeight: 700, color: '#f8fafc' }}>Temario planificado</h2>
            </div>
            <ul style={{ paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 16, color: '#cbd5e1' }}>
              {course.syllabus.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
