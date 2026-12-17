interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-[var(--radius-md)] bg-[var(--bg-surface-muted)] ${className}`}
    />
  );
}

export function EditorSkeleton() {
  return (
    <div
      role="status"
      aria-label="Cargando editor"
      className="h-[280px] rounded-[var(--radius-md)] bg-[var(--bg-code)] border-2 border-[var(--border-subtle)] p-4 space-y-3"
    >
      <Skeleton className="h-4 w-2/5 bg-slate-800" />
      <Skeleton className="h-4 w-3/4 bg-slate-800" />
      <Skeleton className="h-4 w-1/2 bg-slate-800" />
      <Skeleton className="h-4 w-2/3 bg-slate-800" />
      <Skeleton className="h-4 w-1/3 bg-slate-800" />
    </div>
  );
}
