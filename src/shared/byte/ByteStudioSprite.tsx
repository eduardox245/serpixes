import { motion } from 'framer-motion';
import type { AttentionPoint, ByteAccessory, ByteBodyPose } from './types';

export type ByteSpriteMood =
  | 'idle'
  | 'happy_jump'
  | 'ecstatic_stars'
  | 'angry_steam'
  | 'teary_sad'
  | 'love_hearts'
  | 'music_dance'
  | 'thinking'
  | 'sleep';

function mapPoseToMood(pose: ByteBodyPose): ByteSpriteMood {
  switch (pose) {
    case 'acierto_combo':
    case 'completa_unidad':
    case 'sube_nivel':
    case 'acierto_perfecto':
    case 'doble_toque':
    case 'abre_cofre':
    case 'gana_gemas':
    case 'logro_nuevo':
      return 'ecstatic_stars';
    case 'acierto':
    case 'risa':
    case 'orgullo':
    case 'idea':
    case 'sorpresa':
      return 'happy_jump';
    case 'error':
    case 'racha_rota':
    case 'empujar_bloque':
      return 'angry_steam';
    case 'pierde_corazon':
    case 'tristeza_leve':
    case 'racha_riesgo':
    case 'encogerse':
      return 'teary_sad';
    case 'tocado':
    case 'error_repetido':
    case 'reencuentro':
    case 'gana_corazon':
    case 'mantener_presionado':
    case 'inflarse':
      return 'love_hearts';
    case 'saludo':
    case 'aplaudir_cola':
    case 'meta_diaria':
      return 'music_dance';
    case 'pensando':
    case 'confusion':
    case 'leyendo_lupa':
    case 'linterna_codigo':
    case 'cartel_pista':
    case 'asomarse_pista':
    case 'senalando':
    case 'escribir_aire':
    case 'contar_cola':
    case 'recordatorio':
      return 'thinking';
    case 'dormido':
    case 'inactivo_duerme':
    case 'bostezo':
      return 'sleep';
    default:
      return 'idle';
  }
}

interface ByteStudioSpriteProps {
  pose: ByteBodyPose;
  size: number;
  accessories?: ByteAccessory[];
  attentionTarget?: AttentionPoint | null;
  reducedMotion?: boolean;
}

/**
 * Clean, studio-grade vector animated Byte sprite with soft cel-shading,
 * bold expressive poses, squash-and-stretch, and lively floating FX.
 */
export function ByteStudioSprite({
  pose,
  size,
  accessories = [],
  attentionTarget = null,
  reducedMotion = false,
}: ByteStudioSpriteProps) {
  const mood = mapPoseToMood(pose);
  const gx = (attentionTarget?.x ?? 0) * 4.5;
  const gy = (attentionTarget?.y ?? 0) * 3.5;

  // Body squash-and-stretch & jump choreography per mood
  const bodyAnim = reducedMotion
    ? {}
    : mood === 'ecstatic_stars'
    ? {
        y: [0, -18, 2, -12, 0],
        scaleX: [1, 0.91, 1.09, 0.94, 1],
        scaleY: [1, 1.11, 0.9, 1.07, 1],
        rotate: [0, -7, 7, -4, 0],
      }
    : mood === 'happy_jump'
    ? {
        y: [0, -14, 0],
        scaleX: [1, 0.94, 1.06, 1],
        scaleY: [1, 1.08, 0.94, 1],
        rotate: [0, -5, 4, 0],
      }
    : mood === 'angry_steam'
    ? {
        x: [0, -6, 6, -5, 5, -2, 0],
        y: [0, 4, 0],
        scaleX: [1, 1.08, 0.96, 1],
        scaleY: [1, 0.92, 1.04, 1],
        rotate: [0, -4, 4, -2, 0],
      }
    : mood === 'teary_sad'
    ? {
        y: [4, 7, 4],
        scaleX: [1.04, 1.07, 1.04],
        scaleY: [0.94, 0.9, 0.94],
      }
    : mood === 'love_hearts'
    ? {
        y: [2, -6, 2],
        scaleX: [1.06, 0.96, 1.06],
        scaleY: [0.92, 1.06, 0.92],
        rotate: [-4, 4, -4],
      }
    : mood === 'music_dance'
    ? {
        y: [0, -8, 0, -8, 0],
        rotate: [-6, 6, -6],
        scaleY: [1, 1.04, 0.97, 1.04, 1],
      }
    : mood === 'thinking'
    ? {
        y: [0, -3, 0],
        rotate: [-5, -2, -5],
      }
    : mood === 'sleep'
    ? {
        y: [8, 11, 8],
        scaleX: [1.04, 1.08, 1.04],
        scaleY: [0.93, 0.89, 0.93],
      }
    : {
        y: [0, -4, 0],
        scaleY: [1, 1.025, 1],
      };

  const bodyTransition =
    mood === 'ecstatic_stars'
      ? { duration: 1.15, repeat: Infinity, ease: 'easeInOut' as const }
      : mood === 'happy_jump'
      ? { duration: 0.95, repeat: Infinity, ease: 'easeInOut' as const }
      : mood === 'angry_steam'
      ? { duration: 0.55, repeat: Infinity, repeatDelay: 0.9, ease: 'easeInOut' as const }
      : mood === 'music_dance'
      ? { duration: 1.3, repeat: Infinity, ease: 'easeInOut' as const }
      : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const };

  const shadowAnim = reducedMotion
    ? {}
    : mood === 'ecstatic_stars' || mood === 'happy_jump'
    ? { scaleX: [1, 0.68, 1.05, 0.78, 1], opacity: [0.24, 0.12, 0.25, 0.15, 0.24] }
    : { scaleX: [1, 0.94, 1], opacity: [0.22, 0.18, 0.22] };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="select-none overflow-visible"
    >
      <defs>
        <linearGradient id="byte-body-grad" x1="110" y1="32" x2="110" y2="188" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#52EDA9" />
          <stop offset="55%" stopColor="#2ED48E" />
          <stop offset="100%" stopColor="#1DB374" />
        </linearGradient>
        <linearGradient id="byte-head-grad" x1="110" y1="30" x2="110" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#63F3B5" />
          <stop offset="58%" stopColor="#35DC95" />
          <stop offset="100%" stopColor="#22BA7B" />
        </linearGradient>
        <linearGradient id="byte-belly-grad" x1="110" y1="116" x2="110" y2="184" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF7E2" />
          <stop offset="100%" stopColor="#F5E2B8" />
        </linearGradient>
        <linearGradient id="byte-scarf-grad" x1="65" y1="114" x2="158" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFA23A" />
          <stop offset="100%" stopColor="#F0730C" />
        </linearGradient>
      </defs>

      {/* Soft grounded shadow */}
      <motion.ellipse
        cx="110"
        cy="196"
        rx="54"
        ry="9"
        fill="#102028"
        opacity="0.22"
        style={{ transformOrigin: '110px 196px' }}
        animate={shadowAnim}
        transition={bodyTransition}
      />

      {/* Animated Byte character root */}
      <motion.g
        style={{ transformOrigin: '110px 168px' }}
        animate={bodyAnim}
        transition={bodyTransition}
      >
        {/* Optional Cape behind body */}
        {accessories.includes('cape') && (
          <path
            d="M78 122 C44 134 38 168 50 184 C76 192 144 192 170 184 C180 168 174 134 142 122 Z"
            fill="#7C63FF"
          />
        )}

        {/* Expressive Tail wagging behind */}
        <motion.path
          d="M148 162 C174 162 188 144 182 122 C178 110 166 112 166 124 C166 136 156 144 144 146 Z"
          fill="#22BA7B"
          style={{ transformOrigin: '148px 154px' }}
          animate={
            reducedMotion
              ? undefined
              : mood === 'ecstatic_stars' || mood === 'happy_jump' || mood === 'music_dance'
              ? { rotate: [-14, 18, -14] }
              : { rotate: [-5, 7, -5] }
          }
          transition={{ duration: mood === 'ecstatic_stars' ? 0.45 : 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Plump coiled snake body (clean cel-shaded silhouette, no harsh outlines) */}
        <path
          d="M66 124 C54 142 56 176 82 184 C104 190 132 190 150 178 C166 167 166 142 152 124 C138 112 82 112 66 124 Z"
          fill="url(#byte-body-grad)"
        />
        {/* Soft inner lower-body shading */}
        <path
          d="M64 158 C68 176 88 186 114 186 C140 186 156 176 161 158 C148 171 130 176 112 176 C92 176 74 171 64 158 Z"
          fill="#179B63"
          opacity="0.45"
        />

        {/* Soft cream belly patch */}
        <path
          d="M84 128 C77 144 80 170 110 172 C140 170 143 144 136 128 Z"
          fill="url(#byte-belly-grad)"
        />
        {/* Subtle belly chevrons */}
        <path d="M95 144 Q110 150 125 144" stroke="#E5CA94" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M97 157 Q110 163 123 157" stroke="#E5CA94" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Trailing Scarf Tail */}
        <motion.path
          d="M136 124 C150 130 158 144 152 162 C147 166 138 164 136 157 C138 146 134 138 128 132 Z"
          fill="#E56B00"
          style={{ transformOrigin: '136px 128px' }}
          animate={reducedMotion ? undefined : { rotate: [-6, 10, -6] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Orange Scarf Collar */}
        <rect x="68" y="114" width="84" height="19" rx="9.5" fill="url(#byte-scarf-grad)" />
        <rect x="82" y="121" width="56" height="5" rx="2.5" fill="#FFD166" opacity="0.7" />

        {/* Violet "{ }" Code Crest on top of head */}
        <motion.g
          style={{ transformOrigin: '110px 44px' }}
          animate={reducedMotion ? undefined : { rotate: [-4, 5, -4] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M96 44 C96 33 88 30 82 30 C88 30 96 27 96 18"
            stroke="#7C63FF"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M124 44 C124 33 132 30 138 30 C132 30 124 27 124 18"
            stroke="#7C63FF"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="110" cy="30" r="6" fill="#FF8A24" />
        </motion.g>

        {/* Big Rounded Studio Head */}
        <rect x="52" y="40" width="116" height="82" rx="41" fill="url(#byte-head-grad)" />
        {/* Soft glossy forehead highlight */}
        <path
          d="M82 51 Q110 45 138 51"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Rosy Blush Cheeks */}
        <ellipse
          cx="73"
          cy="94"
          rx="10"
          ry="6"
          fill="#FF7A94"
          opacity={mood === 'love_hearts' || mood === 'ecstatic_stars' || mood === 'happy_jump' ? 0.72 : 0.4}
        />
        <ellipse
          cx="147"
          cy="94"
          rx="10"
          ry="6"
          fill="#FF7A94"
          opacity={mood === 'love_hearts' || mood === 'ecstatic_stars' || mood === 'happy_jump' ? 0.72 : 0.4}
        />

        {/* ===== EXPRESSIVE EYES BY MOOD ===== */}
        {mood === 'sleep' ? (
          <g stroke="#142933" strokeWidth="5" strokeLinecap="round">
            <path d="M74 78 Q86 87 98 78" />
            <path d="M122 78 Q134 87 146 78" />
          </g>
        ) : mood === 'ecstatic_stars' ? (
          /* Big glossy joy-sparkle eyes (like the celebration reference) */
          <g>
            {[86, 134].map((cx, i) => (
              <g key={cx} transform={`translate(${cx}, 76)`}>
                <circle r="17" fill="#FFFFFF" />
                <circle cx={gx * 0.4} cy={gy * 0.4} r="12" fill="#182B49" />
                {/* Big glowing star sparkle */}
                <path
                  d="M-3 -9 L-1 -3 L5 -1 L-1 1 L-3 7 L-5 1 L-11 -1 L-5 -3 Z"
                  fill="#FFF8C4"
                  transform={`translate(${i === 0 ? 1 : -1}, -1)`}
                />
                <circle cx="5" cy="5" r="2.6" fill="#FFFFFF" />
                {/* Happy lower tear gleam */}
                <path
                  d="M-12 9 Q0 15 12 9 Q6 17 -6 17 Z"
                  fill="#38BDF8"
                  opacity="0.72"
                />
              </g>
            ))}
          </g>
        ) : mood === 'teary_sad' ? (
          /* Giant glossy puppy-teary eyes */
          <g>
            {[86, 134].map((cx) => (
              <g key={cx} transform={`translate(${cx}, 78)`}>
                <circle r="17.5" fill="#FFFFFF" />
                <circle cx="0" cy="1" r="12" fill="#182B49" />
                <circle cx="-4" cy="-4" r="4.5" fill="#FFFFFF" />
                <circle cx="5" cy="4" r="2" fill="#FFFFFF" />
                <path d="M-14 8 Q0 16 14 8 L11 16 Q0 20 -11 16 Z" fill="#38BDF8" opacity="0.88" />
                <ellipse cx="-4" cy="11" rx="4.5" ry="1.8" fill="#E0F2FE" />
              </g>
            ))}
            {/* Worried upward-tilted brows */}
            <path d="M72 56 L94 61" stroke="#147A50" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M148 56 L126 61" stroke="#147A50" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        ) : mood === 'happy_jump' ? (
          /* Cheeky wink + big glossy left eye */
          <g>
            <g transform="translate(86, 76)">
              <circle r="16" fill="#FFFFFF" />
              <circle cx={gx * 0.5} cy={gy * 0.5} r="10.5" fill="#182B49" />
              <circle cx={gx * 0.5 - 3.5} cy={gy * 0.5 - 4} r="3.8" fill="#FFFFFF" />
              <circle cx={gx * 0.5 + 3.5} cy={gy * 0.5 + 3} r="1.6" fill="#FFFFFF" />
            </g>
            {/* Playful happy wink arch */}
            <path
              d="M120 79 Q134 65 148 79"
              stroke="#142933"
              strokeWidth="5.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        ) : mood === 'angry_steam' ? (
          /* Determined furrowed brows + intense eyes */
          <g>
            {[86, 134].map((cx) => (
              <g key={cx} transform={`translate(${cx}, 78)`}>
                <circle r="15" fill="#FFFFFF" />
                <circle cx="0" cy="2" r="9" fill="#182B49" />
                <circle cx="-3" cy="-2" r="3" fill="#FFFFFF" />
              </g>
            ))}
            <path d="M70 60 L100 71" stroke="#116944" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M150 60 L120 71" stroke="#116944" strokeWidth="5.5" strokeLinecap="round" />
          </g>
        ) : (
          /* Default big lively glossy eyes */
          <g>
            {[86, 134].map((cx) => (
              <g key={cx} transform={`translate(${cx}, 76)`}>
                <circle r="16" fill="#FFFFFF" />
                <circle
                  cx={mood === 'thinking' ? 4 : gx}
                  cy={mood === 'thinking' ? -4 : gy}
                  r="10.5"
                  fill="#182B49"
                />
                <circle
                  cx={(mood === 'thinking' ? 4 : gx) - 3.5}
                  cy={(mood === 'thinking' ? -4 : gy) - 4}
                  r="3.8"
                  fill="#FFFFFF"
                />
                <circle
                  cx={(mood === 'thinking' ? 4 : gx) + 3.5}
                  cy={(mood === 'thinking' ? -4 : gy) + 3}
                  r="1.7"
                  fill="#FFFFFF"
                />
              </g>
            ))}
          </g>
        )}

        {/* ===== EXPRESSIVE MOUTH BY MOOD ===== */}
        {mood === 'ecstatic_stars' ? (
          <g transform="translate(110, 99)">
            <path d="M-15 -2 Q0 20 15 -2 Z" fill="#142933" />
            <ellipse cx="0" cy="7" rx="7.5" ry="4.5" fill="#FF6B8B" />
          </g>
        ) : mood === 'happy_jump' ? (
          /* Big smile with cheeky pink tongue out */
          <g transform="translate(110, 98)">
            <path d="M-14 -1 Q0 14 14 -1 Z" fill="#142933" />
            <path d="M-5 4 C-6 15 6 15 5 4 Z" fill="#FF6B8B" />
          </g>
        ) : mood === 'angry_steam' ? (
          <path
            d="M99 103 Q110 95 121 103"
            stroke="#142933"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : mood === 'teary_sad' ? (
          <path
            d="M101 104 Q110 97 119 104"
            stroke="#142933"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        ) : mood === 'thinking' ? (
          <ellipse cx="114" cy="101" rx="5" ry="4" fill="#142933" />
        ) : mood === 'sleep' ? (
          <circle cx="110" cy="101" r="4" fill="#142933" />
        ) : (
          <path
            d="M97 96 Q110 109 123 96"
            stroke="#142933"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Accessories (Glasses / Headphones) — keep crest visible! */}
        {accessories.includes('glasses') && (
          <g stroke="#18214A" strokeWidth="4" fill="rgba(56,189,248,0.18)">
            <rect x="66" y="61" width="38" height="28" rx="10" />
            <rect x="116" y="61" width="38" height="28" rx="10" />
            <line x1="104" y1="75" x2="116" y2="75" />
          </g>
        )}
        {accessories.includes('headphones') && (
          <g>
            <path d="M50 76 A60 52 0 0 1 170 76" stroke="#1CB0F6" strokeWidth="7" fill="none" strokeLinecap="round" />
            <rect x="42" y="64" width="14" height="28" rx="7" fill="#FF8A24" />
            <rect x="164" y="64" width="14" height="28" rx="7" fill="#FF8A24" />
          </g>
        )}
      </motion.g>

      {/* ===== FLOATING EMOTION FX (CONFETTI / HEARTS / MUSIC / STEAM / ZZZ) ===== */}
      {!reducedMotion && mood === 'ecstatic_stars' && (
        <g>
          {[
            { x: 34, y: 44, c: '#FFC800', s: 9, d: 0 },
            { x: 184, y: 48, c: '#FF8A24', s: 8, d: 0.2 },
            { x: 46, y: 120, c: '#1CB0F6', s: 7, d: 0.4 },
            { x: 178, y: 112, c: '#FF5E8A', s: 8, d: 0.1 },
            { x: 110, y: 12, c: '#7C63FF', s: 7, d: 0.3 },
          ].map((p, idx) => (
            <motion.polygon
              key={idx}
              points={`${p.x},${p.y - p.s} ${p.x + p.s * 0.75},${p.y} ${p.x},${p.y + p.s} ${p.x - p.s * 0.75},${p.y}`}
              fill={p.c}
              animate={{ y: [0, -10, 0], scale: [0.8, 1.25, 0.8], rotate: [0, 45, 0] }}
              transition={{ duration: 1.2, delay: p.d, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: `${p.x}px ${p.y}px` }}
            />
          ))}
        </g>
      )}

      {!reducedMotion && mood === 'love_hearts' && (
        <g>
          {[
            { x: 48, y: 42, s: 1.1, d: 0 },
            { x: 168, y: 36, s: 0.95, d: 0.35 },
            { x: 146, y: 18, s: 0.7, d: 0.65 },
          ].map((h, idx) => (
            <motion.path
              key={idx}
              d="M0 6 C-11 -2 -11 -12 -5 -12 C-1 -12 0 -8 0 -6 C0 -8 1 -12 5 -12 C11 -12 11 -2 0 6 Z"
              fill="#FF5E62"
              transform={`translate(${h.x}, ${h.y}) scale(${h.s})`}
              animate={{ y: [0, -14, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.5, delay: h.d, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </g>
      )}

      {!reducedMotion && mood === 'music_dance' && (
        <g>
          <motion.g
            animate={{ y: [0, -10, 0], rotate: [-8, 8, -8] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '176px 46px' }}
          >
            <ellipse cx="170" cy="54" rx="6" ry="4.5" fill="#1CB0F6" transform="rotate(-18 170 54)" />
            <path d="M175 52 L175 30 L188 35 L188 55" stroke="#1CB0F6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="183" cy="57" rx="6" ry="4.5" fill="#1CB0F6" transform="rotate(-18 183 57)" />
          </motion.g>
        </g>
      )}

      {!reducedMotion && mood === 'angry_steam' && (
        <motion.g
          animate={{ y: [0, -12, -20], opacity: [0.9, 0.7, 0], scale: [0.85, 1.1, 1.25] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
          style={{ transformOrigin: '110px 20px' }}
        >
          <circle cx="104" cy="22" r="7" fill="#CBD5E1" />
          <circle cx="115" cy="17" r="9" fill="#E2E8F0" />
          <circle cx="122" cy="24" r="6" fill="#CBD5E1" />
        </motion.g>
      )}

      {!reducedMotion && mood === 'sleep' && (
        <motion.text
          x="156"
          y="46"
          fill="#7C63FF"
          fontSize="24"
          fontWeight="900"
          animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          zZ
        </motion.text>
      )}
    </svg>
  );
}
