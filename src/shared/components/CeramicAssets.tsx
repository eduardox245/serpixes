/**
 * Cohesive SVG asset kit for Serpixes — "Cerámica Botánica"
 * Style rules: matte 2-tone ceramic shading, uniform 2px rounded strokes,
 * organic botanical leaf sprigs, zero neon glow, zero puffy 3D.
 */

export function MudaDePielRing({
  state = 'ready',
  size = 68,
}: {
  state?: 'locked' | 'ready' | 'claimed';
  size?: number;
}) {
  const isLocked = state === 'locked';
  const isClaimed = state === 'claimed';

  const outerFill = isLocked
    ? 'var(--trail-empty)'
    : isClaimed
    ? 'var(--trail-progress)'
    : 'var(--accent-warm)';
  const depthStroke = isLocked
    ? 'var(--trail-empty-depth)'
    : isClaimed
    ? 'var(--trail-progress-depth)'
    : 'var(--accent-warm-depth)';
  const inlayFill = isLocked
    ? 'var(--trail-locked)'
    : isClaimed
    ? 'var(--trail-progress-inlay)'
    : '#F9D67A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Tactile ceramic bottom shadow ring */}
      <circle cx="36" cy="39" r="27" fill={depthStroke} />
      {/* Main ceramic ring body */}
      <circle
        cx="36"
        cy="36"
        r="27"
        fill={outerFill}
        stroke={depthStroke}
        strokeWidth="2"
      />
      {/* Carved diamond inlays around the ring */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 36 36)`}>
          <path
            d="M36 12.5 L39.5 16.5 L36 20.5 L32.5 16.5 Z"
            fill={inlayFill}
            opacity={isLocked ? 0.65 : 0.9}
          />
        </g>
      ))}
      {/* Inner hollow cutout matching canvas */}
      <circle
        cx="36"
        cy="36"
        r="14.5"
        fill="var(--bg-canvas)"
        stroke={depthStroke}
        strokeWidth="2"
      />
      {/* Subtle center checkmark when claimed */}
      {isClaimed && (
        <path
          d="M30.5 36.2 L34.2 39.8 L41.8 32.2"
          stroke="var(--trail-progress)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export function CeramicChestSeal({
  state = 'ready',
  size = 64,
}: {
  state?: 'locked' | 'ready' | 'claimed';
  size?: number;
}) {
  const isLocked = state === 'locked';
  const isClaimed = state === 'claimed';

  const sealFill = isLocked
    ? 'var(--trail-empty)'
    : isClaimed
    ? 'var(--brand-primary-soft)'
    : '#F8DF9A';
  const sealDepth = isLocked
    ? 'var(--trail-empty-depth)'
    : isClaimed
    ? 'var(--trail-progress)'
    : 'var(--accent-warm-depth)';
  const woodMain = isLocked ? '#B8AE9D' : '#C97B3A';
  const woodDark = isLocked ? '#8E8575' : '#8A4E1D';
  const goldTrim = isLocked ? '#CFC7B8' : '#F2BE49';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 68 68"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Tactile base */}
      <circle cx="34" cy="36.5" r="28" fill={sealDepth} />
      <circle
        cx="34"
        cy="34"
        r="28"
        fill={sealFill}
        stroke={sealDepth}
        strokeWidth="2"
      />
      {/* Chest body */}
      <rect
        x="19"
        y="30"
        width="30"
        height="17"
        rx="4"
        fill={woodMain}
        stroke={woodDark}
        strokeWidth="2"
      />
      {/* Chest lid */}
      <path
        d="M18 30 C18 23.5 22 21 34 21 C46 21 50 23.5 50 30 Z"
        fill={isClaimed ? '#DF924F' : woodMain}
        stroke={woodDark}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Gold straps */}
      <rect x="24" y="21.5" width="3.5" height="25" fill={goldTrim} />
      <rect x="40.5" y="21.5" width="3.5" height="25" fill={goldTrim} />
      {/* Center lock clasp */}
      <rect
        x="30.5"
        y="28"
        width="7"
        height="8"
        rx="2"
        fill={goldTrim}
        stroke={woodDark}
        strokeWidth="1.6"
      />
      <circle cx="34" cy="32" r="1.2" fill={woodDark} />
    </svg>
  );
}

export function CourseGoalTrophy({
  completed = false,
  size = 72,
}: {
  completed?: boolean;
  size?: number;
}) {
  const fill = completed ? 'var(--accent-warm)' : 'var(--trail-empty)';
  const depth = completed ? 'var(--accent-warm-depth)' : 'var(--trail-empty-depth)';
  const cup = completed ? '#FFFDF8' : 'var(--text-muted)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 76 76"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="38" cy="41" r="30" fill={depth} />
      <circle cx="38" cy="38" r="30" fill={fill} stroke={depth} strokeWidth="2" />
      {/* Minimal ceramic trophy */}
      <path
        d="M27 25 H49 V35 C49 41.5 44.2 46 38 46 C31.8 46 27 41.5 27 35 Z"
        fill={cup}
        stroke={depth}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M27 28 H22 C22 33 24 36.5 27.5 37 M49 28 H54 C54 33 52 36.5 48.5 37"
        stroke={cup}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M38 46 V52 M31 52 H45" stroke={cup} strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function BotanicalSprig({
  side = 'left',
  bloomed = true,
  className = '',
}: {
  side?: 'left' | 'right';
  bloomed?: boolean;
  className?: string;
}) {
  const leafColor = bloomed ? 'var(--botanical-leaf)' : 'var(--trail-locked)';
  const berryColor = bloomed ? 'var(--botanical-gold)' : 'var(--trail-empty-depth)';

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: side === 'right' ? 'scaleX(-1)' : undefined }}
    >
      {/* Graceful curved stem */}
      <path
        d="M38 36 C28 32 19 23 12 10"
        stroke={leafColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity={bloomed ? 0.85 : 0.45}
      />
      {/* Leaves */}
      <path
        d="M27 28 C21 28 16 25 14 20 C20 20 25 23 27 28 Z"
        fill={leafColor}
        opacity={bloomed ? 0.85 : 0.35}
      />
      <path
        d="M21 20 C21 14 24 10 29 9 C28 15 25 18 21 20 Z"
        fill={leafColor}
        opacity={bloomed ? 0.72 : 0.3}
      />
      <path
        d="M15 14 C10 13 7 9 7 5 C12 6 15 9 15 14 Z"
        fill={leafColor}
        opacity={bloomed ? 0.9 : 0.35}
      />
      {/* Tiny honey-gold botanical sparkle & berry */}
      {bloomed && (
        <>
          <circle cx="9" cy="24" r="2.2" fill={berryColor} />
          <path
            d="M31 14 L32.2 16.8 L35 18 L32.2 19.2 L31 22 L29.8 19.2 L27 18 L29.8 16.8 Z"
            fill={berryColor}
          />
        </>
      )}
    </svg>
  );
}

export function UnitBannerLeaves() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full"
      viewBox="0 0 600 112"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {/* Left botanical gouache leaves */}
      <g opacity="0.18" fill="#FFFFFF">
        <path d="M-8 16 C14 8 34 14 48 28 C28 30 10 28 -8 16 Z" />
        <path d="M12 -4 C24 12 24 28 16 44 C6 28 4 12 12 -4 Z" />
        <path d="M-6 96 C16 84 36 86 52 100 C30 106 10 106 -6 96 Z" />
        <circle cx="64" cy="24" r="3" />
        <circle cx="78" cy="18" r="2" />
      </g>
      {/* Right Bauhaus ceramic arcs + subtle leaf */}
      <g opacity="0.15" fill="#FFFFFF">
        <circle cx="574" cy="14" r="38" />
        <circle cx="596" cy="102" r="30" />
        <path d="M518 98 C532 84 552 80 572 86 C556 98 538 104 518 98 Z" />
      </g>
    </svg>
  );
}
