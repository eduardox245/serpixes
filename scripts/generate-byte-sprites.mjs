import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const FRAME_SIZE = 256;
const FPS = 24;
const OUT_ROOT = path.resolve(process.cwd(), 'public', 'assets', 'byte');
const FRAMES_ROOT = path.join(OUT_ROOT, 'frames');
const SHEETS_ROOT = path.join(OUT_ROOT, 'sheets');

// Reference palette from Byte character sheet ("Byte — Tu compañera para aprender")
const C = {
  outline: '#232B54',
  body: '#38DAA0',
  bodyShadow: '#22B583',
  bodyHighlight: '#6EF2C2',
  belly: '#FFF3D4',
  bellyShadow: '#EFE0B6',
  beanie: '#7B5CE6',
  beanieCuff: '#6645CC',
  beanieHighlight: '#9A80F5',
  patch: '#FF9B30',
  eye: '#1D2445',
  mouthInner: '#4A1D3D',
  tongue: '#FF6B7E',
  sparkleYellow: '#FFC83D',
  sparkleOrange: '#FF9B30',
  sleepPurple: '#7B5CE6',
};

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

/**
 * Renders one exact 256x256 vector frame of Byte faithful to the reference sheet:
 * turquoise snake, cream belly, dark-navy clean outline, big oval eyes,
 * purple beanie with orange rectangular patch, S-curve coiled body.
 */
function buildByteFrameSvg(params) {
  const {
    // Root locomotion & squash-and-stretch (anchored at bottom center 128, 224)
    offsetX = 0,
    offsetY = 0,
    scaleX = 1,
    scaleY = 1,
    bodyRot = 0,
    // Secondary motion: head, beanie, tail
    headX = 0,
    headY = 0,
    headRot = 0,
    beanieY = 0,
    beanieRot = 0,
    tailWag = 0,
    tailLift = 0, // 0 = resting coil, 1 = raised waving / celebrating
    leftWave = 0, // secondary side-flipper/coil lift on celebrate
    // Facial animation
    eyeMode = 'normal', // normal | blink | happy | ecstatic | sad | surprised | sleep | thinking
    pupilX = 0,
    pupilY = 0,
    mouthMode = 'smile', // smile | open | o | sad | small_doubt | sleep
    // Pose & FX
    coiledSleep = 0, // 0..1 curls down for sleep
    fx = 'none', // none | greeting | celebrate | happy | thinking | sleep | surprised | sad
    fxPhase = 0,
  } = params;

  const shadowScale = Math.max(0.55, (1 - Math.max(0, -offsetY) * 0.011) * scaleX);
  const shadowOpacity = Math.max(0.08, 0.16 - Math.max(0, -offsetY) * 0.002);

  // Compute eye markup
  const renderEyes = () => {
    const lx = 114;
    const rx = 152;
    const ey = 100;

    if (eyeMode === 'sleep') {
      return `
        <path d="M${lx - 9} ${ey + 2} Q${lx} ${ey + 11} ${lx + 9} ${ey + 2}" stroke="${C.outline}" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M${rx - 9} ${ey + 2} Q${rx} ${ey + 11} ${rx + 9} ${ey + 2}" stroke="${C.outline}" stroke-width="5" stroke-linecap="round" fill="none"/>
      `;
    }
    if (eyeMode === 'blink') {
      return `
        <path d="M${lx - 9} ${ey + 1} Q${lx} ${ey + 6} ${lx + 9} ${ey + 1}" stroke="${C.outline}" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M${rx - 9} ${ey + 1} Q${rx} ${ey + 6} ${rx + 9} ${ey + 1}" stroke="${C.outline}" stroke-width="5" stroke-linecap="round" fill="none"/>
      `;
    }
    if (eyeMode === 'happy') {
      return `
        <path d="M${lx - 10} ${ey + 3} Q${lx} ${ey - 10} ${lx + 10} ${ey + 3}" stroke="${C.outline}" stroke-width="5.2" stroke-linecap="round" fill="none"/>
        <path d="M${rx - 10} ${ey + 3} Q${rx} ${ey - 10} ${rx + 10} ${ey + 3}" stroke="${C.outline}" stroke-width="5.2" stroke-linecap="round" fill="none"/>
      `;
    }
    if (eyeMode === 'ecstatic') {
      return `
        <path d="M${lx - 9} ${ey - 7} L${lx + 6} ${ey + 1} L${lx - 9} ${ey + 9}" stroke="${C.outline}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M${rx + 9} ${ey - 7} L${rx - 6} ${ey + 1} L${rx + 9} ${ey + 9}" stroke="${C.outline}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      `;
    }

    const rX = eyeMode === 'surprised' ? 11.5 : 10.2;
    const rY = eyeMode === 'surprised' ? 14.5 : 13.2;

    const singleEye = (cx) => `
      <g transform="translate(${cx + pupilX}, ${ey + pupilY})">
        <ellipse cx="0" cy="0" rx="${rX}" ry="${rY}" fill="${C.eye}"/>
        <ellipse cx="-3.4" cy="-4.4" rx="3.8" ry="4.6" fill="#FFFFFF"/>
        <circle cx="3.2" cy="4.2" r="1.8" fill="#FFFFFF"/>
      </g>
    `;

    let brows = '';
    if (eyeMode === 'sad') {
      brows = `
        <path d="M${lx - 12} ${ey - 12} L${lx + 10} ${ey - 18}" stroke="${C.outline}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M${rx + 12} ${ey - 12} L${rx - 10} ${ey - 18}" stroke="${C.outline}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M${lx - 13} ${ey - 12} L${lx + 12} ${ey - 16} L${lx + 12} ${ey - 2} L${lx - 13} ${ey - 2} Z" fill="${C.body}" opacity="0.55"/>
        <path d="M${rx - 12} ${ey - 16} L${rx + 13} ${ey - 12} L${rx + 13} ${ey - 2} L${rx - 12} ${ey - 2} Z" fill="${C.body}" opacity="0.55"/>
      `;
    } else if (eyeMode === 'thinking') {
      brows = `
        <path d="M${lx - 10} ${ey - 18} Q${lx} ${ey - 22} ${lx + 10} ${ey - 16}" stroke="${C.outline}" stroke-width="4" stroke-linecap="round" fill="none"/>
        <path d="M${rx - 10} ${ey - 15} Q${rx} ${ey - 18} ${rx + 10} ${ey - 15}" stroke="${C.outline}" stroke-width="4" stroke-linecap="round" fill="none"/>
      `;
    }

    return `${singleEye(lx)}${singleEye(rx)}${brows}`;
  };

  const renderMouth = () => {
    const mx = 134;
    const my = 117;
    if (mouthMode === 'open') {
      return `
        <g transform="translate(${mx}, ${my})">
          <path d="M-11 -2 Q0 2 11 -2 C10 12 -10 12 -11 -2 Z" fill="${C.mouthInner}" stroke="${C.outline}" stroke-width="3.6" stroke-linejoin="round"/>
          <ellipse cx="0" cy="6.2" rx="5.6" ry="3.2" fill="${C.tongue}"/>
        </g>
      `;
    }
    if (mouthMode === 'o') {
      return `
        <g transform="translate(${mx}, ${my + 2})">
          <ellipse cx="0" cy="0" rx="5.8" ry="7.4" fill="${C.mouthInner}" stroke="${C.outline}" stroke-width="3.6"/>
          <ellipse cx="0" cy="3.2" rx="3.4" ry="2.1" fill="${C.tongue}"/>
        </g>
      `;
    }
    if (mouthMode === 'sad') {
      return `
        <path d="M${mx - 8} ${my + 6} Q${mx} ${my - 2} ${mx + 8} ${my + 6}" stroke="${C.outline}" stroke-width="4.2" stroke-linecap="round" fill="none"/>
      `;
    }
    if (mouthMode === 'small_doubt') {
      return `
        <path d="M${mx - 7} ${my + 3} Q${mx} ${my - 1} ${mx + 7} ${my + 2}" stroke="${C.outline}" stroke-width="4.2" stroke-linecap="round" fill="none"/>
      `;
    }
    if (mouthMode === 'sleep') {
      return `
        <path d="M${mx - 6} ${my + 1} Q${mx - 3} ${my + 5} ${mx} ${my + 1} Q${mx + 3} ${my + 5} ${mx + 6} ${my + 1}" stroke="${C.outline}" stroke-width="3.8" stroke-linecap="round" fill="none"/>
      `;
    }
    // Classic happy open smile from reference sheet
    return `
      <g transform="translate(${mx}, ${my})">
        <path d="M-9 -2 Q0 1 9 -2 C8 10 -8 10 -9 -2 Z" fill="${C.mouthInner}" stroke="${C.outline}" stroke-width="3.6" stroke-linejoin="round"/>
        <ellipse cx="0" cy="5.2" rx="4.5" ry="2.6" fill="${C.tongue}"/>
      </g>
    `;
  };

  // FX layer (matching the clean flat graphic accents in the reference sheet)
  const renderFx = () => {
    const p = fxPhase;
    if (fx === 'greeting') {
      const s = 0.85 + Math.sin(p * Math.PI * 2) * 0.18;
      return `
        <g transform="translate(196, 66) scale(${s})" stroke="${C.sparkleOrange}" stroke-width="5.5" stroke-linecap="round">
          <line x1="0" y1="0" x2="14" y2="-10"/>
          <line x1="6" y1="14" x2="22" y2="10"/>
        </g>
      `;
    }
    if (fx === 'happy') {
      const rise = Math.sin(p * Math.PI * 2) * 5;
      return `
        <g transform="translate(0, ${rise})">
          <path d="M196 48 L200 58 L210 62 L200 66 L196 76 L192 66 L182 62 L192 58 Z" fill="${C.sparkleYellow}"/>
          <path d="M56 64 L59 71 L66 74 L59 77 L56 84 L53 77 L46 74 L53 71 Z" fill="${C.sparkleOrange}"/>
        </g>
      `;
    }
    if (fx === 'celebrate') {
      const pulse = 0.92 + Math.sin(p * Math.PI * 4) * 0.12;
      return `
        <g transform="translate(128, 128) scale(${pulse}) translate(-128, -128)" stroke="${C.sparkleYellow}" stroke-width="6.5" stroke-linecap="round">
          <line x1="30" y1="62" x2="12" y2="48"/>
          <line x1="24" y1="112" x2="6" y2="112"/>
          <line x1="226" y1="62" x2="244" y2="48"/>
          <line x1="232" y1="112" x2="250" y2="112"/>
          <line x1="62" y1="16" x2="48" y2="0"/>
          <line x1="194" y1="16" x2="208" y2="0"/>
        </g>
      `;
    }
    if (fx === 'surprised') {
      const pop = 0.85 + Math.sin(Math.min(1, p * 2) * Math.PI) * 0.25;
      return `
        <g transform="translate(198, 56) scale(${pop})">
          <rect x="-5" y="-26" width="10" height="30" rx="5" fill="${C.sparkleOrange}"/>
          <circle cx="0" cy="14" r="5.5" fill="${C.sparkleOrange}"/>
        </g>
      `;
    }
    if (fx === 'thinking') {
      const b1 = Math.sin(p * Math.PI * 2) * 2.5;
      const b2 = Math.sin(p * Math.PI * 2 - 1.0) * 2.5;
      const b3 = Math.sin(p * Math.PI * 2 - 2.0) * 2.5;
      return `
        <g>
          <circle cx="182" cy="78" r="4.5" fill="#FFFFFF" stroke="#C8C4E0" stroke-width="2.5"/>
          <rect x="184" y="34" width="54" height="32" rx="16" fill="#FFFFFF" stroke="#C8C4E0" stroke-width="3"/>
          <circle cx="199" cy="${50 + b1}" r="3.6" fill="${C.outline}"/>
          <circle cx="211" cy="${50 + b2}" r="3.6" fill="${C.outline}"/>
          <circle cx="223" cy="${50 + b3}" r="3.6" fill="${C.outline}"/>
        </g>
      `;
    }
    if (fx === 'sleep') {
      const float1 = Math.sin(p * Math.PI * 2) * 6;
      const float2 = Math.sin(p * Math.PI * 2 - 1.2) * 7;
      return `
        <g fill="${C.sleepPurple}" font-family="sans-serif" font-weight="900">
          <text x="176" y="${84 + float1}" font-size="22">z</text>
          <text x="196" y="${58 + float2}" font-size="30">Z</text>
        </g>
      `;
    }
    if (fx === 'sad') {
      const dropY = (p * 18) % 18;
      const op = Math.max(0, 1 - dropY / 18);
      return `
        <path d="M170 ${106 + dropY} C170 ${106 + dropY} 175 ${114 + dropY} 175 ${117 + dropY} A5 5 0 1 1 165 ${117 + dropY} C165 ${114 + dropY} 170 ${106 + dropY} 170 ${106 + dropY} Z" fill="#5CC8FF" opacity="${op.toFixed(2)}"/>
      `;
    }
    return '';
  };

  // Tail geometry: either coiled behind/side or raised waving joyfully
  const tailSvg =
    tailLift > 0.05
      ? `
        <g transform="translate(174, 178) rotate(${(-24 * tailLift + tailWag).toFixed(2)}) translate(-174, -178)">
          <path d="M164 186 C188 184 208 162 212 136 C214 124 202 120 194 130 C186 142 178 158 162 162 Z"
            fill="${C.body}" stroke="${C.outline}" stroke-width="5.2" stroke-linejoin="round"/>
        </g>
      `
      : `
        <g transform="translate(88, 196) rotate(${(tailWag * 0.5).toFixed(2)}) translate(-88, -196)">
          <path d="M108 214 C72 218 48 198 54 176 C60 154 90 156 104 170 C114 180 112 204 108 214 Z"
            fill="${C.body}" stroke="${C.outline}" stroke-width="5.2" stroke-linejoin="round"/>
          <path d="M68 186 C74 176 90 176 96 184" stroke="${C.bodyShadow}" stroke-width="5" stroke-linecap="round" fill="none"/>
        </g>
      `;

  // Optional left-side celebratory lift
  const leftCelebrateCoil =
    leftWave > 0.05
      ? `
        <g transform="translate(92, 168) rotate(${(22 * leftWave - tailWag * 0.7).toFixed(2)}) translate(-92, -168)">
          <path d="M96 176 C70 174 50 154 46 130 C44 118 58 114 66 124 C74 136 82 150 98 154 Z"
            fill="${C.body}" stroke="${C.outline}" stroke-width="5.2" stroke-linejoin="round"/>
        </g>
      `
      : '';

  // Body & belly path (curls lower when sleeping)
  const sleepDip = coiledSleep * 38;
  const bodySvg =
    coiledSleep > 0.5
      ? `
        <path d="M64 188 C58 160 88 148 128 150 C168 152 196 164 190 192 C184 214 156 220 126 220 C92 220 68 212 64 188 Z"
          fill="${C.body}" stroke="${C.outline}" stroke-width="5.2" stroke-linejoin="round"/>
        <path d="M88 186 C100 178 152 178 166 188 C170 204 148 214 126 214 C102 214 84 204 88 186 Z"
          fill="${C.belly}" stroke="${C.outline}" stroke-width="4.2" stroke-linejoin="round"/>
      `
      : `
        <!-- Main S-curve turquoise body -->
        <path d="M108 128 C102 152 72 164 68 188 C64 210 92 222 128 222 C164 222 186 206 184 180 C182 156 162 146 158 126 Z"
          fill="${C.body}" stroke="${C.outline}" stroke-width="5.2" stroke-linejoin="round"/>
        <!-- Subtle inner turquoise shading on left coil -->
        <path d="M74 188 C74 204 94 214 118 215 C98 208 88 196 90 182 C92 170 104 162 114 154 C92 162 74 172 74 188 Z"
          fill="${C.bodyShadow}" opacity="0.55"/>
        <!-- Continuous cream belly curving smoothly along the S-body -->
        <path d="M132 132 C128 156 116 176 112 196 C110 208 124 216 144 214 C166 212 176 196 174 176 C172 158 158 144 154 130 Z"
          fill="${C.belly}"/>
        <path d="M132 132 C128 156 116 176 112 196 C110 208 124 216 144 214 C166 212 176 196 174 176 C172 158 158 144 154 130"
          stroke="${C.outline}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      `;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${FRAME_SIZE}" height="${FRAME_SIZE}" viewBox="-26 -38 308 308" fill="none">
  <!-- Grounded soft shadow -->
  <ellipse cx="${(128 + offsetX * 0.4).toFixed(1)}" cy="226" rx="${(62 * shadowScale).toFixed(1)}" ry="${(11 * shadowScale).toFixed(1)}" fill="${C.outline}" opacity="${shadowOpacity.toFixed(3)}"/>

  <!-- Character root with squash & stretch anchored at base (128, 222) -->
  <g transform="translate(${(128 + offsetX).toFixed(2)}, ${(222 + offsetY).toFixed(2)}) rotate(${bodyRot.toFixed(2)}) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)}) translate(-128, -222)">
    ${tailSvg}
    ${leftCelebrateCoil}
    ${bodySvg}

    <!-- Head group (independent secondary motion) -->
    <g transform="translate(${(130 + headX).toFixed(2)}, ${(102 + headY + sleepDip).toFixed(2)}) rotate(${headRot.toFixed(2)}) translate(-130, -102)">
      <!-- Rounded adorable snake head -->
      <path d="M84 96 C84 62 112 48 140 52 C168 56 184 78 182 104 C180 128 158 140 130 138 C100 136 84 122 84 96 Z"
        fill="${C.body}" stroke="${C.outline}" stroke-width="5.2" stroke-linejoin="round"/>
      <!-- Soft forehead highlight -->
      <path d="M108 66 Q134 58 158 68" stroke="${C.bodyHighlight}" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.75"/>
      <!-- Rosy cheek hints -->
      <ellipse cx="101" cy="112" rx="7.5" ry="4.5" fill="${C.tongue}" opacity="0.28"/>
      <ellipse cx="164" cy="112" rx="7.5" ry="4.5" fill="${C.tongue}" opacity="0.28"/>

      ${renderEyes()}
      ${renderMouth()}

      <!-- Iconic Purple Beanie with Orange Patch (independent follow-through!) -->
      <g transform="translate(124, ${(64 + beanieY).toFixed(2)}) rotate(${(-14 + beanieRot).toFixed(2)}) translate(-124, -64)">
        <!-- Beanie dome -->
        <path d="M74 68 C74 34 102 18 134 22 C162 26 176 46 176 68 Z"
          fill="${C.beanie}" stroke="${C.outline}" stroke-width="5.2" stroke-linejoin="round"/>
        <!-- Soft highlight stripe on dome -->
        <path d="M96 36 Q124 26 150 36" stroke="${C.beanieHighlight}" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.7"/>
        <!-- Folded beanie cuff -->
        <path d="M68 64 C96 52 152 52 180 64 C184 72 180 82 172 82 C144 72 104 72 76 82 C68 82 64 72 68 64 Z"
          fill="${C.beanieCuff}" stroke="${C.outline}" stroke-width="5.2" stroke-linejoin="round"/>
        <!-- Iconic rectangular orange patch on the cuff -->
        <rect x="132" y="59" width="18" height="12" rx="3" fill="${C.patch}" stroke="${C.outline}" stroke-width="3.6"/>
      </g>
    </g>
  </g>

  <!-- Crisp flat vector emotion FX -->
  ${renderFx()}
</svg>`;
}

/**
 * 8 professional animation timelines applying:
 * Squash & Stretch, Anticipation, Follow Through, Secondary Motion,
 * Easing, Overshoot, Facial Animation, and natural Idle variation.
 */
const ANIMATIONS = [
  {
    name: 'idle',
    frameCount: 36, // 1.5s @ 24fps
    fps: FPS,
    loop: true,
    sample(t) {
      const breathe = Math.sin(t * Math.PI * 2);
      const sway = Math.sin(t * Math.PI * 2 - 0.5);
      const isBlink = t > 0.72 && t < 0.81;
      return {
        scaleX: 1 - breathe * 0.018,
        scaleY: 1 + breathe * 0.022,
        headY: -breathe * 2.5,
        headRot: sway * 2.2,
        beanieRot: -sway * 1.4, // subtle secondary lag
        tailWag: Math.sin(t * Math.PI * 2 - 0.9) * 5,
        eyeMode: isBlink ? 'blink' : 'normal',
        mouthMode: 'smile',
      };
    },
  },
  {
    name: 'happy',
    frameCount: 24, // 1.0s @ 24fps
    fps: FPS,
    loop: true,
    sample(t) {
      // 0..0.18 anticipation crouch -> 0.18..0.62 high stretch jump -> 0.62..1.0 landing squash & overshoot recover
      let offsetY = 0;
      let scaleX = 1;
      let scaleY = 1;
      let beanieY = 0;
      let headRot = 0;
      if (t < 0.18) {
        const k = easeInOutSine(t / 0.18);
        scaleX = 1 + k * 0.11;
        scaleY = 1 - k * 0.12;
        beanieY = k * 3;
      } else if (t < 0.62) {
        const u = (t - 0.18) / 0.44;
        const arc = Math.sin(u * Math.PI);
        offsetY = -arc * 34;
        scaleX = 1 - arc * 0.09;
        scaleY = 1 + arc * 0.12;
        beanieY = -arc * 4;
        headRot = Math.sin(u * Math.PI * 2) * 5;
      } else {
        const u = (t - 0.62) / 0.38;
        const bounce = Math.sin(u * Math.PI * 2) * Math.exp(-u * 3.5);
        scaleX = 1 + bounce * 0.12;
        scaleY = 1 - bounce * 0.12;
        beanieY = bounce * 4;
      }
      return {
        offsetY,
        scaleX,
        scaleY,
        headRot,
        beanieY,
        beanieRot: -headRot * 0.7,
        tailLift: 0.75,
        tailWag: Math.sin(t * Math.PI * 4) * 12,
        eyeMode: 'happy',
        mouthMode: 'open',
        fx: 'happy',
        fxPhase: t,
      };
    },
  },
  {
    name: 'celebrate',
    frameCount: 32, // 1.33s @ 24fps
    fps: FPS,
    loop: true,
    sample(t) {
      // Anticipation -> big energetic leap + both sides waving -> joyful dance bounce
      let offsetY = 0;
      let scaleX = 1;
      let scaleY = 1;
      let bodyRot = 0;
      let beanieY = 0;
      if (t < 0.15) {
        const k = easeInOutSine(t / 0.15);
        scaleX = 1 + k * 0.14;
        scaleY = 1 - k * 0.15;
        beanieY = k * 4;
      } else if (t < 0.58) {
        const u = (t - 0.15) / 0.43;
        const arc = Math.sin(u * Math.PI);
        offsetY = -arc * 28;
        scaleX = 1 - arc * 0.09;
        scaleY = 1 + arc * 0.12;
        bodyRot = Math.sin(u * Math.PI * 2) * 7;
        beanieY = -arc * 4;
      } else {
        const u = (t - 0.58) / 0.42;
        const dance = Math.sin(u * Math.PI * 2);
        offsetY = -Math.abs(dance) * 10;
        bodyRot = dance * 7;
        scaleX = 1 - Math.abs(dance) * 0.05;
        scaleY = 1 + Math.abs(dance) * 0.06;
      }
      return {
        offsetY,
        scaleX,
        scaleY,
        bodyRot,
        headRot: bodyRot * 0.6,
        beanieY,
        beanieRot: -bodyRot * 0.9,
        tailLift: 1,
        leftWave: 1,
        tailWag: Math.sin(t * Math.PI * 6) * 16,
        eyeMode: 'ecstatic',
        mouthMode: 'open',
        fx: 'celebrate',
        fxPhase: t,
      };
    },
  },
  {
    name: 'sad',
    frameCount: 24, // 1.0s @ 24fps
    fps: FPS,
    loop: true,
    sample(t) {
      const sigh = Math.sin(t * Math.PI * 2);
      return {
        scaleX: 1.05 - sigh * 0.02,
        scaleY: 0.92 + sigh * 0.025,
        headY: 10 - sigh * 2,
        headRot: -6 + sigh * 1.5,
        beanieRot: -3,
        pupilY: 3,
        tailWag: sigh * 2,
        eyeMode: 'sad',
        mouthMode: 'sad',
        fx: 'sad',
        fxPhase: t,
      };
    },
  },
  {
    name: 'thinking',
    frameCount: 28, // 1.17s @ 24fps
    fps: FPS,
    loop: true,
    sample(t) {
      const tilt = Math.sin(t * Math.PI * 2);
      return {
        scaleY: 1 + Math.sin(t * Math.PI * 2) * 0.018,
        headX: -4 + tilt * 2,
        headY: -2,
        headRot: -9 + tilt * 3.2,
        beanieRot: 4 - tilt * 2,
        pupilX: 4.5,
        pupilY: -4.5,
        tailWag: Math.sin(t * Math.PI * 2 - 0.8) * 5,
        eyeMode: 'thinking',
        mouthMode: 'small_doubt',
        fx: 'thinking',
        fxPhase: t,
      };
    },
  },
  {
    name: 'sleep',
    frameCount: 32, // 1.33s @ 24fps
    fps: FPS,
    loop: true,
    sample(t) {
      const breath = Math.sin(t * Math.PI * 2);
      return {
        coiledSleep: 1,
        scaleX: 1.02 - breath * 0.028,
        scaleY: 0.96 + breath * 0.038,
        headY: -breath * 3,
        headRot: -8 + breath * 1.5,
        beanieRot: -4,
        eyeMode: 'sleep',
        mouthMode: 'sleep',
        fx: 'sleep',
        fxPhase: t,
      };
    },
  },
  {
    name: 'surprised',
    frameCount: 20, // 0.83s @ 24fps
    fps: FPS,
    loop: false,
    sample(t) {
      // Quick recoil jump with overshoot + beanie popping up slightly!
      let offsetY = 0;
      let scaleX = 1;
      let scaleY = 1;
      let beanieY = 0;
      let headRot = 0;
      if (t < 0.14) {
        const k = t / 0.14;
        scaleX = 1 + k * 0.08;
        scaleY = 1 - k * 0.08;
      } else if (t < 0.55) {
        const u = (t - 0.14) / 0.41;
        const pop = easeOutBack(Math.min(1, u * 1.3));
        offsetY = -Math.sin(u * Math.PI) * 24;
        scaleX = 1 - Math.sin(u * Math.PI) * 0.08;
        scaleY = 1 + Math.sin(u * Math.PI) * 0.12;
        beanieY = -Math.sin(u * Math.PI) * 11;
        headRot = -6 * pop;
      } else {
        const u = (t - 0.55) / 0.45;
        const settle = Math.sin(u * Math.PI * 2) * Math.exp(-u * 3);
        scaleX = 1 + settle * 0.05;
        scaleY = 1 - settle * 0.05;
        headRot = -4;
      }
      return {
        offsetY,
        scaleX,
        scaleY,
        headRot,
        beanieY,
        beanieRot: 5,
        eyeMode: 'surprised',
        mouthMode: 'o',
        fx: 'surprised',
        fxPhase: t,
      };
    },
  },
  {
    name: 'greeting',
    frameCount: 28, // 1.17s @ 24fps
    fps: FPS,
    loop: true,
    sample(t) {
      const wave = Math.sin(t * Math.PI * 4);
      const bob = Math.sin(t * Math.PI * 2);
      return {
        offsetY: -Math.abs(bob) * 8,
        scaleX: 1 - Math.abs(bob) * 0.03,
        scaleY: 1 + Math.abs(bob) * 0.04,
        headRot: 5 + wave * 4,
        beanieRot: -wave * 3,
        tailLift: 1,
        tailWag: wave * 18,
        eyeMode: 'normal',
        mouthMode: 'open',
        fx: 'greeting',
        fxPhase: t,
      };
    },
  },
];

async function generateAll() {
  fs.mkdirSync(FRAMES_ROOT, { recursive: true });
  fs.mkdirSync(SHEETS_ROOT, { recursive: true });

  const manifest = {
    version: 1,
    character: 'Byte',
    frameWidth: FRAME_SIZE,
    frameHeight: FRAME_SIZE,
    defaultFps: FPS,
    animations: {},
  };

  let totalFrames = 0;

  for (const anim of ANIMATIONS) {
    const animFrameDir = path.join(FRAMES_ROOT, anim.name);
    fs.mkdirSync(animFrameDir, { recursive: true });

    const frameBuffers = [];
    const framesMeta = [];

    for (let i = 0; i < anim.frameCount; i++) {
      const t = i / anim.frameCount;
      const svg = buildByteFrameSvg(anim.sample(t));
      const pngBuffer = await sharp(Buffer.from(svg))
        .resize(FRAME_SIZE, FRAME_SIZE)
        .png({ compressionLevel: 9, palette: true, quality: 92 })
        .toBuffer();

      const frameName = `${anim.name}_${String(i).padStart(2, '0')}.png`;
      fs.writeFileSync(path.join(animFrameDir, frameName), pngBuffer);
      frameBuffers.push(pngBuffer);

      framesMeta.push({
        index: i,
        file: `assets/byte/frames/${anim.name}/${frameName}`,
        x: i * FRAME_SIZE,
        y: 0,
        w: FRAME_SIZE,
        h: FRAME_SIZE,
      });
      totalFrames += 1;
    }

    // Assemble horizontal sprite sheet PNG with transparent background
    const sheetWidth = FRAME_SIZE * anim.frameCount;
    const sheetPath = path.join(SHEETS_ROOT, `${anim.name}.png`);
    await sharp({
      create: {
        width: sheetWidth,
        height: FRAME_SIZE,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite(
        frameBuffers.map((buf, idx) => ({
          input: buf,
          left: idx * FRAME_SIZE,
          top: 0,
        }))
      )
      .png({ compressionLevel: 9, palette: true, quality: 90 })
      .toFile(sheetPath);

    const sheetStats = fs.statSync(sheetPath);
    manifest.animations[anim.name] = {
      name: anim.name,
      fps: anim.fps,
      loop: anim.loop,
      frameCount: anim.frameCount,
      durationMs: Math.round((anim.frameCount / anim.fps) * 1000),
      sheet: `assets/byte/sheets/${anim.name}.png`,
      sheetWidth,
      sheetHeight: FRAME_SIZE,
      sheetBytes: sheetStats.size,
      frames: framesMeta,
    };

    console.log(
      `✓ ${anim.name.padEnd(10)} ${String(anim.frameCount).padStart(2)} frames @ ${anim.fps}fps -> sheet ${(
        sheetStats.size / 1024
      ).toFixed(1)} KB`
    );
  }

  const manifestPath = path.join(OUT_ROOT, 'sprites.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`\nGenerated ${totalFrames} PNG frames + ${ANIMATIONS.length} sprite sheets + sprites.json`);
}

generateAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
