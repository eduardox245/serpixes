export type BadgeArtworkId =
  | 'first_lesson'
  | 'perfect_score'
  | 'first_crown'
  | 'streak_3'
  | 'streak_7'
  | 'xp_250'
  | 'first_review'
  | 'explorer'
  | 'internet_navigator'
  | 'ia_thinker'
  | 'data_architect'
  | 'prompt_crafter'
  | 'ia_guardian'
  | 'ts_guardian'
  | 'api_architect'
  | 'nosql_builder'
  | 'express_host'
  | 'sec_guardian';

interface AchievementBadgeProps {
  artwork: BadgeArtworkId;
  unlocked: boolean;
  size?: number;
}

const PALETTE: Record<BadgeArtworkId, { outer: string; inner: string; accent: string }> = {
  first_lesson: { outer: '#2FC88A', inner: '#E5F8EF', accent: '#1E9E69' },
  perfect_score: { outer: '#2FC88A', inner: '#E5F8EF', accent: '#1E9E69' },
  first_crown: { outer: '#F2B544', inner: '#FDF3DC', accent: '#C48A1E' },
  streak_3: { outer: '#FF8A24', inner: '#FFF0DF', accent: '#CC6A12' },
  streak_7: { outer: '#FF6B57', inner: '#FFE9E5', accent: '#D44735' },
  xp_250: { outer: '#F2B544', inner: '#FDF3DC', accent: '#C48A1E' },
  first_review: { outer: '#3D8BFF', inner: '#E5F0FF', accent: '#2563EB' },
  explorer: { outer: '#3D8BFF', inner: '#E5F0FF', accent: '#2563EB' },
  internet_navigator: { outer: '#0E8BB0', inner: '#E1F6FC', accent: '#08607A' },
  ia_thinker: { outer: '#7C4DFF', inner: '#F1EBFF', accent: '#5529CC' },
  data_architect: { outer: '#3B5BDB', inner: '#E8EEFF', accent: '#253D9E' },
  prompt_crafter: { outer: '#A842C4', inner: '#F9EBFF', accent: '#7B2594' },
  ia_guardian: { outer: '#6B3FA0', inner: '#F1E8FF', accent: '#4A2675' },
  ts_guardian: { outer: '#1E64B7', inner: '#E5F2FF', accent: '#134480' },
  api_architect: { outer: '#2C6BED', inner: '#E8F0FF', accent: '#1C49A8' },
  nosql_builder: { outer: '#0E8A5F', inner: '#E3FAF1', accent: '#085C3F' },
  express_host: { outer: '#15803D', inner: '#E5F9EC', accent: '#0F592A' },
  sec_guardian: { outer: '#C83333', inner: '#FDECEC', accent: '#8F1F1F' },
};

export function AchievementBadge({
  artwork,
  unlocked,
  size = 56,
}: AchievementBadgeProps) {
  const colors = unlocked
    ? PALETTE[artwork]
    : { outer: '#B8AD99', inner: '#EADFCB', accent: '#8A7F72' };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={unlocked ? 'shrink-0' : 'shrink-0 opacity-60 grayscale'}
    >
      {/* Shield / Hexagon medal frame */}
      <path
        d="M32 4L56 16V34C56 47 45.5 56.5 32 60C18.5 56.5 8 47 8 34V16L32 4Z"
        fill={colors.outer}
      />
      <path
        d="M32 9L51 18.5V33.5C51 43.8 42.5 51.6 32 54.6C21.5 51.6 13 43.8 13 33.5V18.5L32 9Z"
        fill={colors.inner}
      />

      {/* Custom vector emblem per achievement */}
      {artwork === 'first_lesson' && (
        <path
          d="M27 22L43 32L27 42V22Z"
          fill={colors.outer}
          stroke={colors.accent}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {artwork === 'perfect_score' && (
        <>
          <circle cx="32" cy="32" r="11" stroke={colors.outer} strokeWidth="3.5" />
          <circle cx="32" cy="32" r="4.5" fill={colors.accent} />
        </>
      )}

      {artwork === 'first_crown' && (
        <path
          d="M20 40L23 24L32 31L41 24L44 40H20Z"
          fill={colors.outer}
          stroke={colors.accent}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {(artwork === 'streak_3' || artwork === 'streak_7') && (
        <path
          d="M33 19C33 19 42 26.5 42 34.5C42 40 37.5 44 32 44C26.5 44 22 40 22 34.5C22 30.5 24.5 27.5 26.5 25.5C26.5 28.5 28.5 30 30 30C29.5 25.5 31 22 33 19Z"
          fill={colors.outer}
        />
      )}

      {artwork === 'xp_250' && (
        <path
          d="M34 18L22 34H31L29 46L42 30H33L34 18Z"
          fill={colors.outer}
          stroke={colors.accent}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}

      {artwork === 'first_review' && (
        <path
          d="M22 32C22 26.5 26.5 22 32 22C36 22 39.4 24.3 41 27.7M42 32C42 37.5 37.5 42 32 42C28 42 24.6 39.7 23 36.3"
          stroke={colors.outer}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}

      {artwork === 'explorer' && (
        <>
          <circle cx="32" cy="32" r="11" stroke={colors.outer} strokeWidth="2.8" />
          <path d="M36.5 27.5L33.5 35.5L27.5 36.5L30.5 28.5L36.5 27.5Z" fill={colors.outer} />
        </>
      )}

      {artwork === 'internet_navigator' && (
        <>
          <circle cx="32" cy="32" r="11" stroke={colors.outer} strokeWidth="2.5" />
          <ellipse cx="32" cy="32" rx="5.5" ry="11" stroke={colors.accent} strokeWidth="2" />
          <line x1="21" y1="32" x2="43" y2="32" stroke={colors.accent} strokeWidth="2" />
        </>
      )}

      {artwork === 'ia_thinker' && (
        <>
          <polygon
            points="32,19 44,32 32,45 20,32"
            fill={colors.outer}
            fillOpacity="0.22"
            stroke={colors.outer}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="4.2" fill={colors.accent} />
        </>
      )}

      {artwork === 'data_architect' && (
        <>
          <rect x="20" y="21" width="11" height="10" rx="2" stroke={colors.outer} strokeWidth="2.2" />
          <rect x="33" y="33" width="11" height="10" rx="2" stroke={colors.outer} strokeWidth="2.2" />
          <path d="M31 26 H38 V33" stroke={colors.accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {artwork === 'prompt_crafter' && (
        <>
          <rect x="20" y="22" width="24" height="18" rx="4" stroke={colors.outer} strokeWidth="2.4" />
          <line x1="25" y1="28" x2="39" y2="28" stroke={colors.accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="34" x2="34" y2="34" stroke={colors.outer} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {artwork === 'ia_guardian' && (
        <>
          <line x1="32" y1="21" x2="32" y2="43" stroke={colors.outer} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="22" y1="26" x2="42" y2="26" stroke={colors.accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="26" y1="43" x2="38" y2="43" stroke={colors.outer} strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {artwork === 'ts_guardian' && (
        <>
          <path d="M24 27 L20 32 L24 37" stroke={colors.accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 27 L44 32 L40 37" stroke={colors.accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27.5 32.5 L31 36 L37.5 28" stroke={colors.outer} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {artwork === 'api_architect' && (
        <>
          <path d="M20 28 H42 M37 24 L42 28 L37 32" stroke={colors.outer} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 37 H22 M27 33 L22 37 L27 41" stroke={colors.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {artwork === 'nosql_builder' && (
        <>
          <rect x="20" y="23" width="24" height="18" rx="3.5" stroke={colors.outer} strokeWidth="2.4" />
          <line x1="25" y1="29" x2="39" y2="29" stroke={colors.accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="35" x2="35" y2="35" stroke={colors.outer} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {artwork === 'express_host' && (
        <>
          <rect x="20" y="21" width="24" height="9" rx="2.5" stroke={colors.outer} strokeWidth="2.2" />
          <rect x="20" y="34" width="24" height="9" rx="2.5" stroke={colors.accent} strokeWidth="2.2" />
          <circle cx="25" cy="25.5" r="1.8" fill={colors.accent} />
          <circle cx="25" cy="38.5" r="1.8" fill={colors.outer} />
        </>
      )}

      {artwork === 'sec_guardian' && (
        <>
          <path
            d="M27 30 V26 C27 23.2 29.2 21 32 21 C34.8 21 37 23.2 37 26 V30"
            stroke={colors.accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="23" y="30" width="18" height="13" rx="3" stroke={colors.outer} strokeWidth="2.4" />
          <circle cx="32" cy="36.5" r="2" fill={colors.accent} />
        </>
      )}
    </svg>
  );
}
