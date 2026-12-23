import { useId } from 'react';
import {
  getAchievementById,
  type AchievementRarity,
  type BadgeArtworkId,
} from './achievementsCatalog';

export type { BadgeArtworkId };

interface AchievementBadgeProps {
  artwork: BadgeArtworkId;
  unlocked: boolean;
  size?: number;
}

function renderCoreIcon(artwork: BadgeArtworkId) {
  switch (artwork) {
    case 'first_lesson':
      return (
        <polygon
          points="116,88 160,118 116,148"
          fill="#FFF7D6"
          stroke="#120E1C"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      );
    case 'first_review':
      return (
        <g>
          <path
            d="M156 102 A30 30 0 1 0 158 134"
            fill="none"
            stroke="#FFF7D6"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <polygon points="154,84 174,108 144,112" fill="#FFF7D6" />
        </g>
      );
    case 'streak_3':
      return (
        <g>
          <path
            d="M134 76 C134 76 164 102 164 130 C164 148 150 162 130 162 C110 162 96 148 96 130 C96 114 105 102 115 95 C114 108 121 114 127 115 C124 100 127 86 134 76 Z"
            fill="#FFF7D6"
            stroke="#120E1C"
            strokeWidth="5"
          />
          <path
            d="M131 114 C131 114 146 126 146 139 C146 148 139 154 130 154 C121 154 114 148 114 139 C114 130 120 122 131 114 Z"
            fill="#FF6B2B"
          />
        </g>
      );
    case 'xp_250':
      return (
        <polygon
          points="140,74 104,124 128,124 118,164 158,112 134,112"
          fill="#FEF08A"
          stroke="#120E1C"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      );
    case 'first_crown':
      return (
        <path
          d="M96 142 L102 96 L120 114 L130 88 L140 114 L158 96 L164 142 Z"
          fill="#FDE047"
          stroke="#120E1C"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      );
    case 'explorer':
      return (
        <g>
          <circle cx="130" cy="118" r="34" fill="none" stroke="#CFFAFE" strokeWidth="7" />
          <polygon
            points="148,100 136,126 112,136 124,110"
            fill="#38BDF8"
            stroke="#120E1C"
            strokeWidth="4"
          />
        </g>
      );
    case 'streak_7':
      return (
        <g>
          <path
            d="M130 74 C130 74 166 102 166 132 C166 152 150 166 130 166 C110 166 94 152 94 132 C94 112 110 92 130 74 Z"
            fill="#FDBA74"
            stroke="#120E1C"
            strokeWidth="5"
          />
          <text x="130" y="142" textAnchor="middle" fill="#120E1C" fontSize="34" fontWeight="900">
            7
          </text>
        </g>
      );
    case 'perfect_score':
      return (
        <g>
          <circle cx="130" cy="120" r="34" fill="none" stroke="#FEF08A" strokeWidth="7" />
          <circle cx="130" cy="120" r="18" fill="none" stroke="#FF6B57" strokeWidth="7" />
          <circle cx="130" cy="120" r="7" fill="#FFFDF6" />
        </g>
      );
    case 'streak_14':
      return (
        <g>
          <path
            d="M130 78 C130 78 164 104 164 132 C164 150 148 164 130 164 C112 164 96 150 96 132 C96 112 112 94 130 78 Z"
            fill="#FDE047"
            stroke="#120E1C"
            strokeWidth="5"
          />
          <text x="130" y="143" textAnchor="middle" fill="#120E1C" fontSize="28" fontWeight="900">
            14
          </text>
        </g>
      );
    case 'streak_30':
      return (
        <g>
          <path
            d="M130 80 C130 80 166 108 166 136 C166 156 150 170 130 170 C110 170 94 156 94 136 C94 114 110 96 130 80 Z"
            fill="#F0ABFC"
            stroke="#120E1C"
            strokeWidth="5"
          />
          <text x="130" y="148" textAnchor="middle" fill="#120E1C" fontSize="28" fontWeight="900">
            30
          </text>
        </g>
      );
    case 'course_logica':
      return (
        <g>
          <circle cx="130" cy="118" r="24" fill="none" stroke="#A5B4FC" strokeWidth="9" />
          <circle cx="130" cy="118" r="9" fill="#FFFDF6" />
          <path
            d="M130 80v12M130 144v12M92 118h12M156 118h12M103 91l9 9M148 136l9 9M157 91l-9 9M112 136l-9 9"
            stroke="#E0E7FF"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      );
    case 'course_python':
      return (
        <g>
          <path
            d="M98 100 L126 120 L98 140"
            fill="none"
            stroke="#FFD644"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="134"
            y1="140"
            x2="162"
            y2="140"
            stroke="#38E8A5"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>
      );
    case 'course_js':
      return (
        <text
          x="130"
          y="136"
          textAnchor="middle"
          fill="#FACC15"
          fontFamily="Consolas, monospace"
          fontSize="56"
          fontWeight="900"
        >
          {'{ }'}
        </text>
      );
    case 'course_html':
      return (
        <path
          d="M108 98 L88 118 L108 138 M152 98 L172 118 L152 138 M136 92 L124 144"
          fill="none"
          stroke="#FFFDF6"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case 'course_sql':
      return (
        <g>
          <rect x="96" y="90" width="68" height="58" rx="8" fill="none" stroke="#93C5FD" strokeWidth="7" />
          <line x1="96" y1="110" x2="164" y2="110" stroke="#93C5FD" strokeWidth="6" />
          <line x1="96" y1="128" x2="164" y2="128" stroke="#60A5FA" strokeWidth="5" />
          <line x1="126" y1="110" x2="126" y2="148" stroke="#60A5FA" strokeWidth="5" />
        </g>
      );
    case 'course_git':
      return (
        <g>
          <line x1="112" y1="88" x2="112" y2="148" stroke="#FCA5A5" strokeWidth="8" strokeLinecap="round" />
          <path d="M112 134 C112 112 148 116 148 96" fill="none" stroke="#FFFDF6" strokeWidth="8" strokeLinecap="round" />
          <circle cx="112" cy="92" r="9" fill="#FFFDF6" />
          <circle cx="112" cy="146" r="9" fill="#FFFDF6" />
          <circle cx="148" cy="96" r="9" fill="#FF8A75" />
        </g>
      );
    case 'internet_navigator':
      return (
        <g>
          <circle cx="130" cy="118" r="32" fill="none" stroke="#7DD3FC" strokeWidth="7" />
          <ellipse cx="130" cy="118" rx="15" ry="32" fill="none" stroke="#E0F2FE" strokeWidth="5" />
          <line x1="98" y1="118" x2="162" y2="118" stroke="#E0F2FE" strokeWidth="5" />
        </g>
      );
    case 'ia_thinker':
      return (
        <path
          d="M130 82 L140 108 L166 118 L140 128 L130 154 L120 128 L94 118 L120 108 Z"
          fill="#DDD6FE"
          stroke="#120E1C"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      );
    case 'data_architect':
      return (
        <g>
          <rect x="92" y="92" width="30" height="24" rx="5" fill="#86EFAC" />
          <rect x="138" y="124" width="30" height="24" rx="5" fill="#4ADE80" />
          <path d="M122 104 H153 V124" fill="none" stroke="#FFFDF6" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case 'prompt_crafter':
      return (
        <g>
          <path
            d="M94 94 h72 a10 10 0 0 1 10 10 v28 a10 10 0 0 1 -10 10 h-42 l-16 14 v-14 h-14 a10 10 0 0 1 -10 -10 v-28 a10 10 0 0 1 10 -10 z"
            fill="#F9A8D4"
            stroke="#120E1C"
            strokeWidth="4"
          />
          <path d="M130 104 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" fill="#120E1C" />
        </g>
      );
    case 'ia_guardian':
      return (
        <g>
          <line x1="130" y1="86" x2="130" y2="152" stroke="#99F6E4" strokeWidth="7" strokeLinecap="round" />
          <line x1="98" y1="100" x2="162" y2="100" stroke="#99F6E4" strokeWidth="7" strokeLinecap="round" />
          <path d="M98 100 L88 126 H108 Z M162 100 L152 126 H172 Z" fill="#2DD4BF" />
        </g>
      );
    case 'ts_guardian':
      // Generic interlocking type-check shield + check (zero official brand logos)
      return (
        <g>
          <rect x="92" y="94" width="34" height="34" rx="8" fill="#60A5FA" stroke="#E0F2FE" strokeWidth="4" />
          <rect x="134" y="110" width="34" height="34" rx="8" fill="#BAE6FD" stroke="#120E1C" strokeWidth="4" />
          <path d="M104 112 L112 120 L126 102" fill="none" stroke="#120E1C" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'api_architect':
      return (
        <g>
          <path
            d="M112 94 L92 118 L112 142 M148 94 L168 118 L148 142"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="135,88 118,120 131,120 125,148 144,114 131,114" fill="#38BDF8" />
        </g>
      );
    case 'nosql_builder':
      return (
        <g>
          <ellipse cx="130" cy="96" rx="30" ry="10" fill="#34D399" stroke="#E0FFF4" strokeWidth="4" />
          <path
            d="M100 96 v22 c0 5.5 13.4 10 30 10 s30-4.5 30-10 v-22 M100 118 v22 c0 5.5 13.4 10 30 10 s30-4.5 30-10 v-22"
            fill="none"
            stroke="#A7F3D0"
            strokeWidth="5"
          />
        </g>
      );
    case 'express_host':
      return (
        <g>
          <rect x="94" y="88" width="72" height="24" rx="6" fill="#A3E635" stroke="#120E1C" strokeWidth="4" />
          <rect x="94" y="122" width="72" height="24" rx="6" fill="#65A30D" stroke="#120E1C" strokeWidth="4" />
          <circle cx="110" cy="100" r="4" fill="#120E1C" />
          <circle cx="110" cy="134" r="4" fill="#ECFCCB" />
        </g>
      );
    case 'sec_guardian':
      return (
        <g>
          <path d="M112 114 V98 a18 18 0 0 1 36 0 v16" fill="none" stroke="#FFF7C2" strokeWidth="9" strokeLinecap="round" />
          <rect x="100" y="112" width="60" height="44" rx="10" fill="#FB7185" stroke="#FFF7C2" strokeWidth="4" />
          <circle cx="130" cy="134" r="6" fill="#120E1C" />
        </g>
      );
  }
}

function renderRarityFrame(
  rarity: AchievementRarity,
  wGrad: string,
  mGrad: string,
  c1: string,
  cHi: string,
  coreBg: string
) {
  if (rarity === 'bronce') {
    return (
      <>
        <path
          d="M130 34 C95 16 56 26 24 62 C44 68 48 86 20 112 C48 118 62 138 42 168 C78 176 106 168 130 198 C154 168 182 176 218 168 C198 138 212 118 240 112 C212 86 216 68 236 62 C204 26 165 16 130 34 Z"
          fill={`url(#${wGrad})`}
          stroke="#120E1C"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M130 38 L192 66 L182 152 L130 196 L78 152 L68 66 Z"
          fill={`url(#${mGrad})`}
          stroke="#120E1C"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M130 52 L178 75 L170 144 L130 180 L90 144 L82 75 Z"
          fill={coreBg}
          stroke={cHi}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </>
    );
  }
  if (rarity === 'plata') {
    return (
      <>
        <path
          d="M130 30 L82 14 L52 46 L16 38 L38 88 L12 114 L54 140 L40 178 L98 168 L130 206 L162 168 L220 178 L206 140 L248 114 L222 88 L244 38 L208 46 L178 14 Z"
          fill={`url(#${wGrad})`}
          stroke="#120E1C"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M130 36 L194 68 L184 156 L130 200 L76 156 L66 68 Z"
          fill={`url(#${mGrad})`}
          stroke="#120E1C"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M130 52 L178 76 L170 146 L130 180 L90 146 L82 76 Z"
          fill={coreBg}
          stroke={cHi}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </>
    );
  }
  if (rarity === 'oro') {
    return (
      <>
        <path
          d="M130 10 L156 44 L212 24 L204 72 L248 94 L212 132 L232 174 L178 176 L130 220 L82 176 L28 174 L48 132 L12 94 L56 72 L48 24 L104 44 Z"
          fill={`url(#${wGrad})`}
          stroke="#120E1C"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <polygon points="130,12 148,52 112,52" fill={cHi} stroke="#120E1C" strokeWidth="7" strokeLinejoin="round" />
        <polygon points="80,26 106,56 76,66" fill={c1} stroke="#120E1C" strokeWidth="7" strokeLinejoin="round" />
        <polygon points="180,26 184,66 154,56" fill={c1} stroke="#120E1C" strokeWidth="7" strokeLinejoin="round" />
        <polygon
          points="130,44 196,80 196,156 130,196 64,156 64,80"
          fill={`url(#${mGrad})`}
          stroke="#120E1C"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <polygon
          points="130,60 180,88 180,148 130,178 80,148 80,88"
          fill={coreBg}
          stroke={cHi}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </>
    );
  }
  if (rarity === 'diamante') {
    return (
      <>
        <path
          d="M130 22 L92 10 L76 48 L24 22 L42 78 L10 98 L54 134 L34 176 L92 174 L130 222 L168 174 L226 176 L206 134 L250 98 L218 78 L236 22 L184 48 L168 10 Z"
          fill={`url(#${wGrad})`}
          stroke="#120E1C"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <polygon
          points="130,28 200,74 182,166 130,204 78,166 60,74"
          fill={`url(#${mGrad})`}
          stroke="#120E1C"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <polygon
          points="130,48 182,82 168,154 130,184 92,154 78,82"
          fill={coreBg}
          stroke={cHi}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </>
    );
  }
  return (
    <>
      <path
        d="M130 4 L152 38 L206 10 L196 58 L252 64 L216 112 L248 156 L192 164 L182 208 L130 190 L78 208 L68 164 L12 156 L44 112 L8 64 L64 58 L54 10 L108 38 Z"
        fill={`url(#${wGrad})`}
        stroke="#120E1C"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <polygon points="130,8 148,46 112,46" fill="#FFF7C2" stroke="#120E1C" strokeWidth="7" strokeLinejoin="round" />
      <polygon
        points="130,34 202,82 178,176 130,214 82,176 58,82"
        fill={`url(#${mGrad})`}
        stroke="#120E1C"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <polygon
        points="130,52 184,88 166,162 130,192 94,162 76,88"
        fill={coreBg}
        stroke={cHi}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
    </>
  );
}

export function AchievementBadge({
  artwork,
  unlocked,
  size = 76,
}: AchievementBadgeProps) {
  const uid = useId().replace(/:/g, '');
  const def = getAchievementById(artwork);
  const rarity: AchievementRarity = def?.rarity ?? 'bronce';
  const c1 = unlocked ? (def?.colors.c1 ?? '#EA580C') : '#8C849A';
  const c2 = unlocked ? (def?.colors.c2 ?? '#7C2D12') : '#4B4557';
  const cHi = unlocked ? (def?.colors.cHi ?? '#FED7AA') : '#B8B1C4';
  const coreBg = unlocked ? (def?.colors.coreBg ?? '#27140C') : '#242030';

  const wGrad = `w-${uid}`;
  const mGrad = `m-${uid}`;

  return (
    <svg
      width={size}
      height={Math.round(size * (240 / 260))}
      viewBox="0 0 260 240"
      fill="none"
      aria-hidden="true"
      className={unlocked ? 'shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]' : 'shrink-0 opacity-50 grayscale'}
    >
      <defs>
        <linearGradient id={wGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cHi} />
          <stop offset="50%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
        <linearGradient id={mGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={cHi} />
          <stop offset="48%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      {renderRarityFrame(rarity, wGrad, mGrad, c1, cHi, coreBg)}
      {unlocked ? (
        renderCoreIcon(artwork)
      ) : (
        <g>
          <path d="M114 114 V100 a16 16 0 0 1 32 0 v14" fill="none" stroke="#CFC8DE" strokeWidth="8" strokeLinecap="round" />
          <rect x="104" y="114" width="52" height="38" rx="9" fill="#9A92A8" stroke="#120E1C" strokeWidth="4" />
          <circle cx="130" cy="133" r="5" fill="#120E1C" />
        </g>
      )}
    </svg>
  );
}
