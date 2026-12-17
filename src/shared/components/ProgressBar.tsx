interface ProgressBarProps {
  value: number; // 0..100
  label?: string;
  colorVar?: string;
  heightClass?: string;
}

export function ProgressBar({
  value,
  label = 'Progreso',
  colorVar = 'var(--brand-primary)',
  heightClass = 'h-3',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-[var(--bg-surface-muted)] ${heightClass}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full transition-all duration-300 ease-out"
        style={{
          width: `${clamped}%`,
          backgroundColor: colorVar,
        }}
      />
    </div>
  );
}
