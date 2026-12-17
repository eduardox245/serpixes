import { HeroId } from '../types/game';
import { getHeroFrames } from './spriteLoader';

export type HeroMood = 'idle' | 'walk' | 'happy' | 'angry';

export function drawPixelHero(
  ctx: CanvasRenderingContext2D,
  heroId: HeroId,
  x: number,
  y: number,
  facing: 1 | -1,
  walking: boolean,
  tick: number,
  isControlled: boolean,
  scale = 1,
  mood: HeroMood = walking ? 'walk' : 'idle'
) {
  const isMage = heroId === 'mage';
  const levitate = isMage ? -3 + Math.sin(tick * 0.1) * 2.5 : 0;
  const walkBob = walking
    ? Math.abs(Math.sin(tick * 0.28)) * -5
    : mood === 'happy'
    ? -Math.abs(Math.sin(tick * 0.26)) * 7
    : Math.sin(tick * 0.08) * 1.4;
  const legOffset = walking && !isMage ? Math.sin(tick * 0.34) * 3.5 : 0;
  const capeSway = Math.sin(tick * (walking ? 0.28 : 0.1)) * 2;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  // Soft ground shadow
  ctx.fillStyle = 'rgba(4, 6, 14, 0.6)';
  ctx.beginPath();
  ctx.ellipse(0, 15, isMage ? 12 : 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Golden selection ring under controlled hero
  if (isControlled) {
    ctx.strokeStyle = mood === 'happy' ? '#34d399' : 'rgba(250, 204, 21, 0.88)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 15, 17 + Math.sin(tick * 0.12) * 1.5, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.scale(facing, 1);
  ctx.translate(0, Math.round(walkBob + levitate));

  // Render real transparent 16-bit spritesheet frame when loaded!
  const sheet = getHeroFrames(heroId);
  if (sheet && sheet.ready) {
    const frames =
      (mood === 'angry' || mood === 'happy') && sheet.attack.length > 0
        ? sheet.attack
        : walking && sheet.walk.length > 0
        ? sheet.walk
        : sheet.idle;
    const frameIdx =
      frames.length > 1
        ? Math.floor(tick / (walking ? 7 : 18)) % frames.length
        : 0;
    const frame = frames[frameIdx];
    const drawH = 56;
    const drawW = Math.round((frame.width / frame.height) * drawH);

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(frame, Math.round(-drawW / 2), Math.round(14 - drawH), drawW, drawH);

    // Subtle 16-bit mood overlays (Happy sparkles / Angry battle aura)
    if (mood === 'happy') {
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-18, -32 + Math.sin(tick * 0.3) * 4, 4, 4);
      ctx.fillStyle = '#34d399';
      ctx.fillRect(16, -36 + Math.cos(tick * 0.3) * 4, 4, 4);
    } else if (mood === 'angry') {
      ctx.strokeStyle = 'rgba(251, 113, 133, 0.75)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -14, 24 + Math.sin(tick * 0.3) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
    return;
  }

  // Fallback procedural 16-bit sprite (used only while sheets decode)
  if (!isMage) {
    ctx.fillStyle = heroId === 'knight' ? '#475569' : heroId === 'ranger' ? '#451a03' : '#292524';
    ctx.fillRect(-9, 7 + legOffset, 6, 8);
    ctx.fillRect(3, 7 - legOffset, 6, 8);
    if (heroId === 'knight') {
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-8, 7 + legOffset, 3, 5);
      ctx.fillRect(4, 7 - legOffset, 3, 5);
    }
  }

  if (heroId === 'knight') {
    // Flowing Crimson Cape (3-tone 16-bit shading)
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(-16 + capeSway * 0.4, -7, 8, 17);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(-14 + capeSway * 0.4, -6, 6, 14);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-13 + capeSway * 0.4, -5, 3, 9);

    // Polished Plate Armor + Gold Pauldrons & Belt
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-12, -9, 24, 17);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(-10, -7, 20, 13);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(-8, -7, 16, 8);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-6, -6, 10, 3);
    // Gold Trim & Pauldrons
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-12, -8, 5, 5);
    ctx.fillRect(7, -8, 5, 5);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(-10, 3, 20, 3);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-2, 2, 5, 4);

    // Helmet + Plume + Glowing Eyes
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(-5, -34, 10, 5);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-9, -31, 9, 5);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-12, -28, 24, 20);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(-10, -26, 20, 16);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-10, -26, 20, 6);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-8, -25, 10, 2);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-10, -12, 20, 2);
    // Visor
    ctx.fillStyle = '#090d1a';
    ctx.fillRect(-6, -20, 15, 6);
    ctx.fillStyle = mood === 'angry' ? '#fb7185' : '#38bdf8';
    ctx.fillRect(-3, -18, 4, 3);
    ctx.fillRect(4, -18, 4, 3);

    // Weapon / State Prop
    if (mood === 'angry') {
      // Drawn gleaming broadsword!
      ctx.fillStyle = '#facc15';
      ctx.fillRect(10, -8, 4, 9);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(14, -7, 15, 5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(15, -6, 12, 2);
    } else if (mood === 'happy') {
      // Waving armored gauntlet!
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(11, -18 + Math.sin(tick * 0.4) * 3, 6, 10);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(11, -11 + Math.sin(tick * 0.4) * 3, 6, 3);
    } else {
      // Sheathed broadsword at hip
      ctx.fillStyle = '#475569';
      ctx.fillRect(10, -2, 4, 12);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(8, -3, 8, 3);
    }
  } else if (heroId === 'ranger') {
    // Quiver with Colorful Arrows
    ctx.fillStyle = '#451a03';
    ctx.fillRect(-15, -16, 7, 16);
    ctx.fillStyle = '#34d399';
    ctx.fillRect(-14, -21, 3, 6);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-11, -20, 3, 5);

    // Emerald Tunic + Brown Leather Straps
    ctx.fillStyle = '#022c22';
    ctx.fillRect(-11, -9, 22, 17);
    ctx.fillStyle = '#059669';
    ctx.fillRect(-9, -7, 18, 13);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(-7, -7, 12, 6);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-6, -7, 3, 13);
    ctx.fillRect(-9, 2, 18, 3);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-1, 2, 4, 3);

    // Detailed Emerald Hood + Flowing Red Hair
    ctx.fillStyle = '#022c22';
    ctx.fillRect(-13, -29, 26, 21);
    ctx.fillStyle = '#047857';
    ctx.fillRect(-11, -27, 22, 17);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(-9, -27, 16, 5);
    // Rebellious Red Hair flowing out!
    ctx.fillStyle = '#c2410c';
    ctx.fillRect(-13, -21, 7, 14);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(-11, -22, 14, 5);
    ctx.fillStyle = '#fdba74';
    ctx.fillRect(-8, -21, 7, 2);

    // Face & Mood Eyes
    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(-5, -18, 14, 9);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-2, -16, 3, 4);
    if (mood === 'happy') {
      // Winking right eye + smile!
      ctx.fillRect(4, -14, 4, 2);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, -11, 5, 2);
    } else {
      ctx.fillRect(4, -16, 3, 4);
      if (mood === 'angry') {
        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(-3, -18, 5, 2);
        ctx.fillRect(3, -18, 5, 2);
      }
    }

    // Decorated Recurve Bow
    const bowPull = mood === 'angry' ? 4 : 0;
    ctx.fillStyle = '#92400e';
    ctx.fillRect(10 + bowPull, -20, 3, 22);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(8 + bowPull, -21, 4, 3);
    ctx.fillRect(8 + bowPull, 1, 4, 3);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(9, -19, 1, 20);
    if (mood === 'angry') {
      ctx.fillStyle = '#34d399';
      ctx.fillRect(6, -10, 14, 2);
    }
  } else if (heroId === 'mage') {
    // Deep Purple Robe + Golden Runes + Potion Belt
    ctx.fillStyle = '#2e1065';
    ctx.fillRect(-13, -9, 26, 21);
    ctx.fillStyle = '#4c1d95';
    ctx.fillRect(-11, -7, 22, 17);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-2, -6, 4, 15);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-11, 1, 22, 3);
    // Glowing Potion Vials on Belt
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-9, 0, 3, 5);
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(6, 0, 3, 5);

    // Deep Violet Hood + Glowing Eyes + White Beard
    ctx.fillStyle = '#2e1065';
    ctx.fillRect(-13, -29, 26, 21);
    ctx.fillStyle = '#581c87';
    ctx.fillRect(-11, -27, 22, 17);
    ctx.fillStyle = '#7e22ce';
    ctx.fillRect(-9, -27, 16, 5);
    ctx.fillStyle = '#0f0720';
    ctx.fillRect(-6, -20, 15, 8);
    ctx.fillStyle = mood === 'angry' ? '#fde047' : '#22d3ee';
    ctx.fillRect(-3, -18, 3, 3);
    ctx.fillRect(4, -18, 3, 3);
    // White Wizard Beard
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-6, -12, 14, 8);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(-4, -5, 10, 4);

    // Wooden Staff + Orbiting Cyan Energy Orb
    const orbPulse = Math.sin(tick * 0.2) * 2;
    ctx.fillStyle = '#78350f';
    ctx.fillRect(12, -18, 3, 28);
    ctx.fillStyle = mood === 'angry' ? '#fde047' : '#06b6d4';
    ctx.fillRect(9, -27 + orbPulse * 0.5, 9, 9);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(12, -24 + orbPulse * 0.5, 3, 3);

    if (mood === 'happy') {
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-16, -22 + Math.sin(tick * 0.3) * 4, 4, 4);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(18, -30 + Math.cos(tick * 0.3) * 4, 4, 4);
    }
  } else {
    // Engineer: Tool Backpack + Gear
    ctx.fillStyle = '#451a03';
    ctx.fillRect(-16, -9, 7, 15);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-15, -6, 4, 4);

    // Orange & Brown Work Overalls + Patches
    ctx.fillStyle = '#431407';
    ctx.fillRect(-12, -9, 24, 17);
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(-10, -7, 20, 13);
    ctx.fillStyle = '#fb923c';
    ctx.fillRect(-6, -7, 12, 7);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-10, -7, 3, 13);
    ctx.fillRect(7, -7, 3, 13);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-1, -1, 4, 4);

    // Hair + Welding Goggles + Face
    ctx.fillStyle = '#451a03';
    ctx.fillRect(-12, -28, 24, 20);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(-10, -27, 20, 6);
    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(-8, -18, 17, 9);
    // Welding Goggles
    ctx.fillStyle = '#334155';
    ctx.fillRect(-11, -23, 22, 6);
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(-8, -22, 6, 4);
    ctx.fillRect(2, -22, 6, 4);
    // Eyes
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-3, -16, 3, 3);
    if (mood === 'happy') {
      ctx.fillRect(4, -15, 4, 2); // Wink
    } else {
      ctx.fillRect(4, -16, 3, 3);
    }

    // Tool / Hologram Prop
    if (mood === 'angry') {
      // Raised steel wrench!
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(11, -20, 4, 14);
      ctx.fillRect(9, -23, 8, 5);
    } else if (mood === 'happy') {
      // Thumbs up!
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(11, -12, 6, 6);
      ctx.fillRect(13, -16, 3, 4);
    } else {
      // Small Floating Cyan Holographic Device in hand
      ctx.fillStyle = 'rgba(34, 211, 238, 0.8)';
      ctx.fillRect(11, -16 + Math.sin(tick * 0.16) * 2, 9, 7);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(13, -14 + Math.sin(tick * 0.16) * 2, 5, 2);
    }
  }

  ctx.restore();
}
