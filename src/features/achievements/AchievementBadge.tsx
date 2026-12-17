export type BadgeArtworkId =
  | 'first_lesson'
  | 'perfect_score'
  | 'first_crown'
  | 'streak_3'
  | 'streak_7'
  | 'xp_250'
  | 'first_review'
  | 'explorer';

interface AchievementBadgeProps {
  artwork: BadgeArtworkId;
  unlocked: boolean;
  size?: number;
}

const PALETTE: Record<BadgeArtworkId, { outer: string; inner: string; accent: string }> = {
  first_lesson: { outer: '#2563EB', inner: '#DBEAFE', accent: '#1D4ED8' },
  perfect_score: { outer: '#0D9488', inner: '#CCFBF1', accent: '#0F766E' },
  first_crown: { outer: '#D97706', inner: '#FEF3C7', accent: '#92400E' },
  streak_3: { outer: '#EA580C', inner: '#FFEDD5', accent: '#C2410C' },
  streak_7: { outer: '#E11D48', inner: '#FFE4E6', accent: '#9F1239' },
  xp_250: { outer: '#0284C7', inner: '#E0F2FE', accent: '#0369A1' },
  first_review: { outer: '#0D9488', inner: '#CCFBF1', accent: '#115E59' },
  explorer: { outer: '#2563EB', inner: '#DBEAFE', accent: '#1E40AF' },
};

export function AchievementBadge({
  artwork,
  unlocked,
  size = 56,
}: AchievementBadgeProps) {
  const colors = unlocked
    ? PALETTE[artwork]
    : { outer: '#94A3B8', inner: '#E2E8F0', accent: '#64748B' };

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
    </svg>
  );
}
