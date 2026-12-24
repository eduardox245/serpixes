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
  c2: string,
  cHi: string,
  coreBg: string
) {
  if (rarity === 'bronce') {
    return (
      <>
        <path
          d="M130 22 C96 8 54 18 22 52 C42 64 36 84 8 108 C36 122 40 146 20 176 C58 188 92 182 130 222 C168 182 202 188 240 176 C220 146 224 122 252 108 C224 84 218 64 238 52 C206 18 164 8 130 22 Z"
          fill={`url(#${wGrad})`}
          stroke="#120E1C"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        <path
          d="M130 40 C104 30 72 38 48 64 C62 76 58 92 38 110 C60 120 64 138 50 160 C78 168 104 164 130 196 C156 164 182 168 210 160 C196 138 200 120 222 110 C202 92 198 76 212 64 C188 38 156 30 130 40 Z"
          fill={cHi}
          opacity="0.52"
        />
        <path
          d="M130 34 L198 66 L188 158 L130 206 L72 158 L62 66 Z"
          fill={`url(#${mGrad})`}
          stroke="#120E1C"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        <path d="M130 34 L198 66 L188 158 L130 206 Z" fill={c2} opacity="0.32" />
        <path
          d="M130 50 L182 76 L174 148 L130 186 L86 148 L78 76 Z"
          fill={coreBg}
          stroke={cHi}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path d="M82 78 Q130 52 178 78 L174 104 Q130 88 86 104 Z" fill="#FFFFFF" opacity="0.18" />
      </>
    );
  }
  if (rarity === 'plata') {
    return (
      <>
        <path
          d="M130 26 L80 6 L48 42 L8 30 L34 86 L4 114 L52 142 L34 186 L96 172 L130 218 L164 172 L226 186 L208 142 L256 114 L226 86 L252 30 L212 42 L180 6 Z"
          fill={`url(#${wGrad})`}
          stroke="#120E1C"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        <path
          d="M130 44 L88 28 L64 56 L34 52 L54 92 L32 114 L68 134 L58 162 L102 154 L130 192 L158 154 L202 162 L192 134 L228 114 L206 92 L226 52 L196 56 L172 28 Z"
          fill={cHi}
          opacity="0.52"
        />
        <path
          d="M130 32 L198 68 L188 160 L130 208 L72 160 L62 68 Z"
          fill={`url(#${mGrad})`}
          stroke="#120E1C"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        <path d="M130 32 L198 68 L188 160 L130 208 Z" fill={c2} opacity="0.28" />
        <path
          d="M130 48 L182 76 L174 150 L130 186 L86 150 L78 76 Z"
          fill={coreBg}
          stroke={cHi}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path d="M82 78 L130 52 L178 78 L174 106 L86 106 Z" fill={cHi} opacity="0.2" />
      </>
    );
  }
  if (rarity === 'oro') {
    return (
      <>
        <path
          d="M130 6 L158 44 L218 18 L206 72 L254 96 L214 136 L236 180 L178 180 L130 230 L82 180 L24 180 L46 136 L6 96 L54 72 L42 18 L102 44 Z"
          fill={`url(#${wGrad})`}
          stroke="#120E1C"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        <polygon points="130,8 150,54 110,54" fill={cHi} stroke="#120E1C" strokeWidth="8" strokeLinejoin="round" />
        <polygon points="76,22 104,58 70,70" fill={c1} stroke="#120E1C" strokeWidth="8" strokeLinejoin="round" />
        <polygon points="184,22 190,70 156,58" fill={c1} stroke="#120E1C" strokeWidth="8" strokeLinejoin="round" />
        <polygon
          points="130,42 L200,80 L200,160 L130,202 L60,160 L60,80"
          fill={`url(#${mGrad})`}
          stroke="#120E1C"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        <polygon points="130,42 200,80 200,160 130,202" fill={c2} opacity="0.28" />
        <polygon
          points="130,58 184,88 184,150 130,182 76,150 76,88"
          fill={coreBg}
          stroke={cHi}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <polygon points="130,58 184,88 184,112 76,112 76,88" fill={c1} opacity="0.22" />
      </>
    );
  }
  if (rarity === 'diamante') {
    return (
      <>
        <path
          d="M130 18 L88 6 L72 48 L16 18 L38 78 L4 100 L52 138 L30 184 L92 178 L130 228 L168 178 L230 184 L208 138 L256 100 L222 78 L244 18 L188 48 L172 6 Z"
          fill={`url(#${wGrad})`}
          stroke="#120E1C"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        <polygon
          points="130,24 204,74 186,170 130,210 74,170 56,74"
          fill={`url(#${mGrad})`}
          stroke="#120E1C"
          strokeWidth="11"
          strokeLinejoin="round"
        />
        <polygon points="130,24 204,74 130,98 56,74" fill={cHi} opacity="0.55" />
        <polygon points="130,98 204,74 186,170 130,210" fill={c2} opacity="0.34" />
        <polygon
          points="130,46 184,82 170,156 130,186 90,156 76,82"
          fill={coreBg}
          stroke={cHi}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </>
    );
  }
  return (
    <>
      <path
        d="M130 4 L154 38 L210 8 L198 58 L256 64 L218 112 L252 158 L194 166 L184 212 L130 192 L76 212 L66 166 L8 158 L42 112 L4 64 L62 58 L50 8 L106 38 Z"
        fill={`url(#${wGrad})`}
        stroke="#120E1C"
        strokeWidth="11"
        strokeLinejoin="round"
      />
      <polygon points="130,6 150,48 110,48" fill="#FFF7C2" stroke="#120E1C" strokeWidth="8" strokeLinejoin="round" />
      <polygon
        points="130,32 204,80 180,178 130,216 80,178 56,80"
        fill={`url(#${mGrad})`}
        stroke="#120E1C"
        strokeWidth="11"
        strokeLinejoin="round"
      />
      <polygon points="130,32 204,80 180,178 130,216" fill={c2} opacity="0.32" />
      <polygon
        points="130,50 186,88 168,162 130,192 92,162 74,88"
        fill={coreBg}
        stroke={cHi}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <polygon points="130,50 186,88 180,114 80,114 74,88" fill="#FFFFFF" opacity="0.18" />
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
      {renderRarityFrame(rarity, wGrad, mGrad, c1, c2, cHi, coreBg)}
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
