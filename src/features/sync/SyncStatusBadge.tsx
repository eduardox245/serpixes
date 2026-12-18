import { Cloud, CloudOff, Loader2, RefreshCw } from 'lucide-react';
import { useAuthStore } from '@/core/store/useAuthStore';
import { useSyncStore } from '@/core/store/useSyncStore';

interface SyncStatusBadgeProps {
  interactive?: boolean;
}

/**
 * Discreet cloud sync indicator (Sincronizado / Sincronizando / Sin conexión).
 * Never shows alarming banners; stays silent when user chooses local-only mode.
 */
export function SyncStatusBadge({ interactive = false }: SyncStatusBadgeProps) {
  const user = useAuthStore((s) => s.user);
  const status = useSyncStore((s) => s.status);
  const syncWithCloud = useSyncStore((s) => s.syncWithCloud);

  if (!user) return null;

  const config =
    status === 'syncing'
      ? {
          icon: Loader2,
          label: 'Sincronizando...',
          cls: 'text-[var(--brand-primary)] bg-[var(--brand-primary-soft)]/70',
          spin: true,
        }
      : status === 'offline'
      ? {
          icon: CloudOff,
          label: 'Sin conexión (guardado local)',
          cls: 'text-[var(--text-secondary)] bg-[var(--bg-surface-muted)]',
          spin: false,
        }
      : status === 'synced'
      ? {
          icon: Cloud,
          label: 'Sincronizado',
          cls: 'text-[var(--semantic-success)] bg-[var(--semantic-success-soft)]/80',
          spin: false,
        }
      : {
          icon: RefreshCw,
          label: 'En espera de sincronizar',
          cls: 'text-[var(--text-secondary)] bg-[var(--bg-surface-muted)]',
          spin: false,
        };

  const Icon = config.icon;

  if (!interactive) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${config.cls}`}
        aria-live="polite"
      >
        <Icon
          className={`w-3.5 h-3.5 shrink-0 ${config.spin ? 'animate-spin' : ''}`}
          aria-hidden="true"
        />
        <span>{config.label}</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={() => void syncWithCloud('merge')}
      disabled={status === 'syncing'}
      title="Sincronizar progreso ahora"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-opacity hover:opacity-85 disabled:opacity-60 min-h-[28px] ${config.cls}`}
      aria-live="polite"
    >
      <Icon
        className={`w-3.5 h-3.5 shrink-0 ${config.spin ? 'animate-spin' : ''}`}
        aria-hidden="true"
      />
      <span>{config.label}</span>
    </button>
  );
}
