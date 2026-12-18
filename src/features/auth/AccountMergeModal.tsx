import { AlertTriangle, Cloud, Flame, Layers, Smartphone, Sparkles, Zap } from 'lucide-react';
import { useAuthStore } from '@/core/store/useAuthStore';
import { Button } from '@/shared/components/Button';
import { Mascot } from '@/shared/components/Mascot';
import { Modal } from '@/shared/components/Modal';
import { useToastStore } from '@/shared/components/useToastStore';

export function AccountMergeModal() {
  const pendingMerge = useAuthStore((s) => s.pendingMerge);
  const resolvePendingMerge = useAuthStore((s) => s.resolvePendingMerge);
  const dismissPendingMerge = useAuthStore((s) => s.dismissPendingMerge);
  const pushToast = useToastStore((s) => s.push);

  if (!pendingMerge) return null;

  const { localSummary, cloudSummary, user, multiProfileWarning, differentAccountEmail } =
    pendingMerge;
  const hasCloud = cloudSummary !== null;

  const handleChoice = (choice: 'keep_local' | 'use_cloud' | 'merge') => {
    resolvePendingMerge(choice);
    const label =
      choice === 'merge'
        ? 'Combinaremos tu progreso local y el de la nube.'
        : choice === 'keep_local'
        ? 'Tu progreso de este dispositivo quedó vinculado a tu cuenta.'
        : 'Usaremos el progreso guardado en tu cuenta.';
    pushToast(label, 'success');
  };

  return (
    <Modal
      open={Boolean(pendingMerge)}
      onClose={dismissPendingMerge}
      title={
        hasCloud
          ? 'Encontramos progreso en ambos lados'
          : '¿Conservar tu progreso en esta cuenta?'
      }
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-3 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <Mascot mood="encouraging" size={64} />
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-[var(--text-primary)] truncate">
              {user.displayName || user.email || 'Tu cuenta de Google'}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              {hasCloud
                ? 'Elige cómo unir el avance de este dispositivo con tu cuenta en la nube.'
                : 'Ya tienes progreso en este dispositivo, ¿quieres conservarlo en tu cuenta?'}
            </p>
          </div>
        </div>

        {(multiProfileWarning || differentAccountEmail) && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3 rounded-[14px] bg-[#2A2112] border border-[#F3B93B]/50 text-xs text-[#F7E5B8]"
          >
            <AlertTriangle className="w-4 h-4 text-[#F3B93B] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              {differentAccountEmail && (
                <p className="font-bold">
                  El perfil activo estaba vinculado a otra cuenta ({differentAccountEmail}). No se sobrescribirá automáticamente.
                </p>
              )}
              {multiProfileWarning && (
                <p>
                  Tienes varios perfiles locales en este dispositivo. El progreso actual es compartido localmente; confirma cómo deseas sincronizarlo con esta cuenta Google.
                </p>
              )}
            </div>
          </div>
        )}

        <div className={`grid gap-3 ${hasCloud ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
          {/* Resumen local */}
          <div className="p-3.5 rounded-[16px] bg-[var(--brand-primary-soft)]/50 border-2 border-[var(--brand-primary)]/40 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--brand-primary)]">
              <Smartphone className="w-4 h-4" aria-hidden="true" />
              <span>Este dispositivo</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-[10px] bg-[var(--bg-surface-elevated)]">
                <Zap className="w-3.5 h-3.5 mx-auto text-[var(--accent-xp)]" aria-hidden="true" />
                <p className="text-sm font-extrabold">{localSummary.xp}</p>
                <p className="text-[10px] text-[var(--text-muted)]">XP</p>
              </div>
              <div className="p-2 rounded-[10px] bg-[var(--bg-surface-elevated)]">
                <Flame className="w-3.5 h-3.5 mx-auto text-[var(--action-primary)]" aria-hidden="true" />
                <p className="text-sm font-extrabold">{localSummary.streakDays}</p>
                <p className="text-[10px] text-[var(--text-muted)]">Racha</p>
              </div>
              <div className="p-2 rounded-[10px] bg-[var(--bg-surface-elevated)]">
                <Layers className="w-3.5 h-3.5 mx-auto text-[var(--brand-secondary)]" aria-hidden="true" />
                <p className="text-sm font-extrabold">{localSummary.completedLessonsCount}</p>
                <p className="text-[10px] text-[var(--text-muted)]">Lecciones</p>
              </div>
            </div>
          </div>

          {/* Resumen nube (si ya tenía progreso) */}
          {cloudSummary && (
            <div className="p-3.5 rounded-[16px] bg-[var(--brand-secondary-soft)]/50 border-2 border-[var(--brand-secondary)]/40 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--brand-secondary)]">
                <Cloud className="w-4 h-4" aria-hidden="true" />
                <span>Tu cuenta en la nube</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-[10px] bg-[var(--bg-surface-elevated)]">
                  <Zap className="w-3.5 h-3.5 mx-auto text-[var(--accent-xp)]" aria-hidden="true" />
                  <p className="text-sm font-extrabold">{cloudSummary.xp}</p>
                  <p className="text-[10px] text-[var(--text-muted)]">XP</p>
                </div>
                <div className="p-2 rounded-[10px] bg-[var(--bg-surface-elevated)]">
                  <Flame className="w-3.5 h-3.5 mx-auto text-[var(--action-primary)]" aria-hidden="true" />
                  <p className="text-sm font-extrabold">{cloudSummary.streakDays}</p>
                  <p className="text-[10px] text-[var(--text-muted)]">Racha</p>
                </div>
                <div className="p-2 rounded-[10px] bg-[var(--bg-surface-elevated)]">
                  <Layers className="w-3.5 h-3.5 mx-auto text-[var(--brand-secondary)]" aria-hidden="true" />
                  <p className="text-sm font-extrabold">{cloudSummary.completedLessonsCount}</p>
                  <p className="text-[10px] text-[var(--text-muted)]">Lecciones</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-2 pt-1">
          {hasCloud ? (
            <>
              <Button variant="primary" fullWidth onClick={() => handleChoice('merge')}>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Combinar ambos (Recomendado)</span>
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="secondary" fullWidth onClick={() => handleChoice('keep_local')}>
                  Usar local
                </Button>
                <Button variant="secondary" fullWidth onClick={() => handleChoice('use_cloud')}>
                  Usar nube
                </Button>
              </div>
            </>
          ) : (
            <>
              <Button variant="primary" fullWidth onClick={() => handleChoice('keep_local')}>
                Sí, conservarlo en mi cuenta
              </Button>
              <Button variant="ghost" fullWidth onClick={dismissPendingMerge}>
                Decidir más tarde
              </Button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
