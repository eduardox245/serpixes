import React, { useId } from 'react';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
} from 'react-native-svg';

export type AchievementRarity = 'bronce' | 'plata' | 'oro' | 'diamante' | 'mitico';

export interface TierV3Palette {
  label: string;
  c1: string;
  c2: string;
  c3: string;
  cLight: string;
  cGlow: string;
  cardTitle: string;
}

export const TIER_V3_PALETTE: Record<AchievementRarity, TierV3Palette> = {
  bronce: {
    label: 'Bronce',
    c1: '#FF8A2B',
    c2: '#9A3208',
    c3: '#3A1002',
    cLight: '#FFD9A8',
    cGlow: 'rgba(255,138,43,0.55)',
    cardTitle: '¡Nueva tarjeta de BRONCE!',
  },
  plata: {
    label: 'Plata',
    c1: '#2F8BFF',
    c2: '#123C9E',
    c3: '#050F33',
    cLight: '#CDEBFF',
    cGlow: 'rgba(96,181,255,0.55)',
    cardTitle: '¡Nueva tarjeta de PLATA!',
  },
  oro: {
    label: 'Oro',
    c1: '#FFC21A',
    c2: '#B45A06',
    c3: '#3A1A02',
    cLight: '#FFF3B0',
    cGlow: 'rgba(255,214,68,0.55)',
    cardTitle: '¡Nueva tarjeta de ORO!',
  },
  diamante: {
    label: 'Diamante',
    c1: '#19E3A0',
    c2: '#067A58',
    c3: '#032A1F',
    cLight: '#C9FFEA',
    cGlow: 'rgba(56,232,165,0.55)',
    cardTitle: '¡Nueva tarjeta de DIAMANTE!',
  },
  mitico: {
    label: 'Mítico',
    c1: '#D946EF',
    c2: '#6B1290',
    c3: '#26043A',
    cLight: '#F9C8FF',
    cGlow: 'rgba(217,70,239,0.58)',
    cardTitle: '¡Nueva tarjeta de MÍTICO!',
  },
};

export interface AchievementVisualMeta {
  rarity: AchievementRarity;
  rankLabel: string;
  shortTag: string;
  xpReward: number;
}

export const ACHIEVEMENT_META: Record<string, AchievementVisualMeta> = {
  first_lesson: { rarity: 'bronce', rankLabel: 'BRONCE I', shortTag: 'PRIMER PASO', xpReward: 50 },
  first_review: { rarity: 'bronce', rankLabel: 'BRONCE I', shortTag: 'REPASO ACTIVO', xpReward: 50 },
  streak_3: { rarity: 'bronce', rankLabel: 'BRONCE II', shortTag: 'RACHA 3 DÍAS', xpReward: 75 },
  xp_250: { rarity: 'bronce', rankLabel: 'BRONCE II', shortTag: '250 XP', xpReward: 75 },
  first_crown: { rarity: 'plata', rankLabel: 'PLATA I', shortTag: 'MAESTRÍA', xpReward: 100 },
  explorer: { rarity: 'plata', rankLabel: 'PLATA I', shortTag: 'EXPLORADOR', xpReward: 100 },
  streak_7: { rarity: 'plata', rankLabel: 'PLATA II', shortTag: 'RACHA 7 DÍAS', xpReward: 150 },
  perfect_score: { rarity: 'oro', rankLabel: 'ORO I', shortTag: 'SIN ERRORES', xpReward: 150 },
  streak_14: { rarity: 'oro', rankLabel: 'ORO II', shortTag: 'RACHA 14 DÍAS', xpReward: 250 },
  streak_30: { rarity: 'mitico', rankLabel: 'MÍTICO I', shortTag: 'RACHA 30 DÍAS', xpReward: 500 },
  course_logica: { rarity: 'plata', rankLabel: 'PLATA I', shortTag: 'LÓGICA', xpReward: 200 },
  course_python: { rarity: 'oro', rankLabel: 'ORO I', shortTag: 'MAESTRO PYTHON', xpReward: 300 },
  course_js: { rarity: 'oro', rankLabel: 'ORO I', shortTag: 'JAVASCRIPT', xpReward: 250 },
  course_html: { rarity: 'plata', rankLabel: 'PLATA I', shortTag: 'HTML Y CSS', xpReward: 200 },
  course_sql: { rarity: 'oro', rankLabel: 'ORO I', shortTag: 'MAESTRO SQL', xpReward: 250 },
  course_git: { rarity: 'plata', rankLabel: 'PLATA I', shortTag: 'TERMINAL Y GIT', xpReward: 220 },
  internet_navigator: { rarity: 'plata', rankLabel: 'PLATA I', shortTag: 'INTERNET', xpReward: 220 },
  ia_thinker: { rarity: 'plata', rankLabel: 'PLATA I', shortTag: 'IA BASE', xpReward: 220 },
  data_architect: { rarity: 'oro', rankLabel: 'ORO I', shortTag: 'MODELADO BD', xpReward: 280 },
  prompt_crafter: { rarity: 'oro', rankLabel: 'ORO I', shortTag: 'PROMPTS', xpReward: 280 },
  ia_guardian: { rarity: 'oro', rankLabel: 'ORO I', shortTag: 'ÉTICA IA', xpReward: 280 },
  ts_guardian: { rarity: 'diamante', rankLabel: 'DIAMANTE I', shortTag: 'TYPESCRIPT', xpReward: 350 },
  api_architect: { rarity: 'diamante', rankLabel: 'DIAMANTE I', shortTag: 'APIS REST', xpReward: 400 },
  nosql_builder: { rarity: 'diamante', rankLabel: 'DIAMANTE I', shortTag: 'NOSQL', xpReward: 350 },
  express_host: { rarity: 'diamante', rankLabel: 'DIAMANTE I', shortTag: 'NODE Y EXPRESS', xpReward: 350 },
  sec_guardian: { rarity: 'mitico', rankLabel: 'MÍTICO I', shortTag: 'SEGURIDAD WEB', xpReward: 500 },
};

export function getAchievementMeta(id: string): AchievementVisualMeta {
  return (
    ACHIEVEMENT_META[id] ?? {
      rarity: 'bronce',
      rankLabel: 'BRONCE I',
      shortTag: 'LOGRO',
      xpReward: 50,
    }
  );
}

function hexPts(cx: number, cy: number, r: number, rot: number): string {
  const pts: string[] = [];
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 180) * (60 * k + rot);
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function burstPts(cx: number, cy: number, ro: number, ri: number, n: number): string {
  const pts: string[] = [];
  for (let k = 0; k < n * 2; k++) {
    const a = (Math.PI / n) * k - Math.PI / 2;
    const r = k % 2 ? ri : ro;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

const HEX_POINTS = hexPts(120, 124, 82, -90);
const BURST_POINTS = burstPts(120, 124, 92, 72, 11);
const MYTHIC_POINTS = burstPts(120, 124, 94, 74, 12);
const GEM_POINTS = '120,32 190,78 178,178 120,214 62,178 50,78';

function renderShape(rarity: AchievementRarity) {
  switch (rarity) {
    case 'bronce':
      return <Circle cx="120" cy="124" r="74" />;
    case 'plata':
      return <Polygon points={HEX_POINTS} strokeLinejoin="round" />;
    case 'oro':
      return <Polygon points={BURST_POINTS} strokeLinejoin="round" />;
    case 'diamante':
      return <Polygon points={GEM_POINTS} strokeLinejoin="round" />;
    case 'mitico':
      return <Polygon points={MYTHIC_POINTS} strokeLinejoin="round" />;
  }
}

function renderCurvedOrnament(cLight: string) {
  const curl = 'M112,50 C84,26 42,34 34,70 C28,98 52,112 70,102';
  const shine = 'M118,50 C90,26 48,36 40,76';
  return (
    <G fill="none" strokeLinecap="round" strokeLinejoin="round">
      <G stroke="#150F20" strokeWidth="22">
        <Path d={curl} />
        <Path d={curl} transform="translate(240, 0) scale(-1, 1)" />
      </G>
      <G stroke={cLight} strokeWidth="12">
        <Path d={curl} />
        <Path d={curl} transform="translate(240, 0) scale(-1, 1)" />
      </G>
      <G stroke="rgba(255,255,255,0.7)" strokeWidth="3">
        <Path d={shine} />
        <Path d={shine} transform="translate(240, 0) scale(-1, 1)" />
      </G>
    </G>
  );
}

function renderBehindAccent(rarity: AchievementRarity, cLight: string) {
  if (rarity === 'bronce') {
    return renderCurvedOrnament(cLight);
  }
  if (rarity === 'plata') {
    return (
      <G>
        <G fill="#150F20" stroke="#150F20" strokeWidth="8" strokeLinejoin="round">
          <Path d="M70,70 L22,40 L40,86 L30,120 L74,108 Z" />
          <Path d="M170,70 L218,40 L200,86 L210,120 L166,108 Z" />
        </G>
        <G fill={cLight}>
          <Path d="M70,70 L22,40 L40,86 L30,120 L74,108 Z" />
          <Path d="M170,70 L218,40 L200,86 L210,120 L166,108 Z" />
        </G>
      </G>
    );
  }
  if (rarity === 'oro') {
    return (
      <G>
        <Polygon
          points="86,44 96,12 108,36 120,6 132,36 144,12 154,44"
          fill="#150F20"
          stroke="#150F20"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <Polygon
          points="86,44 96,12 108,36 120,6 132,36 144,12 154,44"
          fill={cLight}
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </G>
    );
  }
  if (rarity === 'diamante') {
    return (
      <G>
        {renderCurvedOrnament(cLight)}
        <G fill="#150F20" stroke="#150F20" strokeWidth="8" strokeLinejoin="round">
          <Polygon points="120,2 132,22 120,40 108,22" />
          <Polygon points="82,12 92,30 82,46 72,30" />
          <Polygon points="158,12 168,30 158,46 148,30" />
        </G>
        <G fill={cLight}>
          <Polygon points="120,2 132,22 120,40 108,22" />
          <Polygon points="82,12 92,30 82,46 72,30" />
          <Polygon points="158,12 168,30 158,46 148,30" />
        </G>
      </G>
    );
  }
  return (
    <G>
      {renderCurvedOrnament(cLight)}
      <Polygon
        points="86,44 96,12 108,36 120,6 132,36 144,12 154,44"
        fill="#150F20"
        stroke="#150F20"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <Polygon
        points="86,44 96,12 108,36 120,6 132,36 144,12 154,44"
        fill={cLight}
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </G>
  );
}

function renderCenterIcon(artwork: string, c1: string, c2: string) {
  switch (artwork) {
    case 'first_lesson':
      return <Polygon points="104,90 152,124 104,158" />;
    case 'first_review':
      return (
        <G>
          <Path fill="none" d="M148 106 A30 30 0 1 0 150 140" />
          <Polygon points="146,88 166,112 136,116" />
        </G>
      );
    case 'streak_3':
    case 'streak_7':
    case 'streak_14':
    case 'streak_30':
      return (
        <G>
          <Path d="M120,74 C128,96 152,102 152,130 C152,152 138,166 120,166 C102,166 88,152 88,130 C88,114 98,106 106,92 C108,102 114,106 119,102 C124,94 119,84 120,74 Z" />
          <Path
            fill={c1}
            stroke="none"
            d="M120,112 C124,124 134,128 134,140 C134,150 128,156 120,156 C112,156 106,150 106,140 C106,132 114,128 120,112 Z"
          />
        </G>
      );
    case 'xp_250':
      return <Polygon points="130,78 96,128 118,128 110,168 148,116 124,116" />;
    case 'first_crown':
      return <Path d="M88,150 L94,102 L110,120 L120,92 L130,120 L146,102 L152,150 Z" />;
    case 'explorer':
      return (
        <G>
          <Circle cx="120" cy="124" r="32" fill="none" />
          <Polygon points="138,106 126,130 102,142 114,118" />
        </G>
      );
    case 'perfect_score':
      return (
        <G>
          <Circle cx="120" cy="124" r="34" fill="none" />
          <Circle cx="120" cy="124" r="16" fill="none" />
          <Circle cx="120" cy="124" r="5" stroke="none" />
        </G>
      );
    case 'course_logica':
      return (
        <G>
          <Circle cx="120" cy="124" r="22" fill="none" />
          <Path
            fill="none"
            d="M120,86 V98 M120,150 V162 M82,124 H94 M146,124 H158 M93,97 L102,106 M138,142 L147,151 M147,97 L138,106 M102,142 L93,151"
          />
        </G>
      );
    case 'course_python':
      return <Path fill="none" d="M92,102 L122,128 L92,154 M132,156 H156" />;
    case 'course_js':
      return (
        <Path
          fill="none"
          d="M106,96 C96,96 96,112 88,124 C96,136 96,152 106,152 M134,96 C144,96 144,112 152,124 C144,136 144,152 134,152"
        />
      );
    case 'course_html':
      return (
        <Path
          fill="none"
          d="M102,102 L82,124 L102,146 M138,102 L158,124 L138,146 M126,96 L114,152"
        />
      );
    case 'course_sql':
    case 'nosql_builder':
    case 'data_architect':
      return (
        <G>
          <Path d="M90,100 C90,88 150,88 150,100 V152 C150,164 90,164 90,152 Z" />
          <Path
            fill="none"
            stroke={c2}
            strokeWidth="5"
            d="M90,100 C90,112 150,112 150,100 M90,126 C90,138 150,138 150,126"
          />
        </G>
      );
    case 'course_git':
      return (
        <G>
          <Path fill="none" d="M104,96 V152 M104,138 C104,118 138,122 138,102" />
          <Circle cx="104" cy="96" r="8" />
          <Circle cx="104" cy="152" r="8" />
          <Circle cx="138" cy="102" r="8" />
        </G>
      );
    case 'internet_navigator':
      return (
        <G>
          <Circle cx="120" cy="124" r="32" fill="none" />
          <Ellipse cx="120" cy="124" rx="15" ry="32" fill="none" />
          <Line x1="88" y1="124" x2="152" y2="124" />
        </G>
      );
    case 'ia_thinker':
      return <Path d="M120,86 L130,114 L158,124 L130,134 L120,162 L110,134 L82,124 L110,114 Z" />;
    case 'prompt_crafter':
      return (
        <Path d="M88,98 H152 A8,8 0 0 1 160,106 V134 A8,8 0 0 1 152,142 H118 L102,156 V142 H88 A8,8 0 0 1 80,134 V106 A8,8 0 0 1 88,98 Z" />
      );
    case 'ia_guardian':
      return (
        <G>
          <Path fill="none" d="M120,90 V156 M90,104 H150" />
          <Path d="M90,104 L80,130 H100 Z M150,104 L140,130 H160 Z" />
        </G>
      );
    case 'ts_guardian':
      return (
        <G>
          <Rect x="88" y="96" width="64" height="56" rx="10" fill="none" />
          <Path fill="none" d="M104,124 L116,136 L138,112" />
        </G>
      );
    case 'api_architect':
      return (
        <Path
          fill="none"
          d="M90,108 H150 M138,94 L152,108 L138,122 M150,142 H90 M102,128 L88,142 L102,156"
        />
      );
    case 'express_host':
      return (
        <G>
          <Rect x="88" y="94" width="64" height="22" rx="6" />
          <Rect x="88" y="130" width="64" height="22" rx="6" />
        </G>
      );
    case 'sec_guardian':
    default:
      return (
        <G>
          <Path fill="none" d="M104,120 V104 A16,16 0 0 1 136,104 V120" />
          <Rect x="94" y="120" width="52" height="38" rx="9" />
        </G>
      );
  }
}

interface AchievementBadgeProps {
  artwork: string;
  unlocked: boolean;
  size?: number;
}

export function AchievementBadge({ artwork, unlocked, size = 64 }: AchievementBadgeProps) {
  const uid = useId().replace(/:/g, '');
  const meta = getAchievementMeta(artwork);
  const palette = TIER_V3_PALETTE[meta.rarity];

  const c1 = unlocked ? palette.c1 : '#8C849A';
  const c2 = unlocked ? palette.c2 : '#4B4557';
  const cLight = unlocked ? palette.cLight : '#C6C0D2';

  const gradId = `bf-${uid}`;
  const clipId = `cp-${uid}`;
  const shapeEl = renderShape(meta.rarity);

  return (
    <Svg width={size} height={size} viewBox="0 0 240 240" fill="none" opacity={unlocked ? 1 : 0.62}>
      <Defs>
        <LinearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor={cLight} />
          <Stop offset="25%" stopColor={c1} />
          <Stop offset="100%" stopColor={c2} />
        </LinearGradient>
        <ClipPath id={clipId}>
          <G transform="translate(120, 124) scale(0.8) translate(-120, -124)">{shapeEl}</G>
        </ClipPath>
      </Defs>

      {renderBehindAccent(meta.rarity, cLight)}

      <G fill="#150F20" stroke="#150F20" strokeWidth="22">
        {shapeEl}
      </G>
      <G fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="12">
        {shapeEl}
      </G>
      <G
        fill="#1A1320"
        stroke="#1A1320"
        strokeWidth="3"
        transform="translate(120, 124) scale(0.86) translate(-120, -124)"
      >
        {shapeEl}
      </G>
      <G
        fill={`url(#${gradId})`}
        stroke="none"
        transform="translate(120, 124) scale(0.8) translate(-120, -124)"
      >
        {shapeEl}
      </G>
      <G clipPath={`url(#${clipId})`}>
        <Ellipse
          cx="96"
          cy="84"
          rx="56"
          ry="24"
          fill="#FFFFFF"
          opacity="0.34"
          transform="rotate(-24 96 84)"
        />
        <Ellipse cx="120" cy="204" rx="80" ry="30" fill="#000000" opacity="0.16" />
      </G>

      {unlocked ? (
        <G>
          <G
            fill="#FFFFFF"
            stroke="#150F20"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {renderCenterIcon(artwork, c1, c2)}
          </G>
          <G
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {renderCenterIcon(artwork, c1, c2)}
          </G>
        </G>
      ) : (
        <G
          fill="#CFC8DE"
          stroke="#150F20"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Path fill="none" d="M104,120 V106 A16,16 0 0 1 136,106 V120" />
          <Rect x="94" y="120" width="52" height="38" rx="9" />
        </G>
      )}
    </Svg>
  );
}
