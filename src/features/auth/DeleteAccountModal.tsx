import { useState } from 'react';
import { AlertTriangle, CheckSquare, Square, Trash2 } from 'lucide-react';
import { wipeAllLocalData } from '@/core/storage/backupService';
import { useAuthStore } from '@/core/store/useAuthStore';
import { Button } from '@/shared/components/Button';
import { Modal } from '@/shared/components/Modal';
import { useToastStore } from '@/shared/components/useToastStore';

interface DeleteAccountModalProps {
  open: boolean;
  onClose: () => void;
}

export function DeleteAccountModal({ open, onClose }: DeleteAccountModalProps) {
  const user = useAuthStore((s) => s.user);
  const status = useAuthStore((s) => s.status);
  const deleteAccountAndCloudData = useAuthStore((s) => s.deleteAccountAndCloudData);
  const signInWithGoogle = useAuthStore((s) => s.signInWithGoogle);
  const pushToast = useToastStore((s) => s.push);

  const [alsoWipeLocal, setAlsoWipeLocal] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [needsReauth, setNeedsReauth] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const isConfirmed = confirmText.trim().toUpperCase() === 'ELIMINAR';
  const busy = status === 'loading';

  const handleClose = () => {
    if (busy) return;
    setConfirmText('');
    setNeedsReauth(false);
    setLocalError(null);
    onClose();
  };

  const executeDeletion = async () => {
    setLocalError(null);
    const res = await deleteAccountAndCloudData();
    if (res.ok) {
      if (alsoWipeLocal) {
        await wipeAllLocalData();
        pushToast('Cuenta en la nube y progreso local eliminados.', 'info');
      } else {
        pushToast(
          'Cuenta y datos en la nube eliminados. Tu progreso local se conservó en este dispositivo.',
          'info'
        );
      }
      handleClose();
      return;
    }

    if (res.requiresRecentLogin) {
      setNeedsReauth(true);
    }
    setLocalError(res.error ?? 'No se pudo completar la eliminación.');
  };

  const handleReauthAndDelete = async () => {
    setLocalError(null);
    const reauthed = await signInWithGoogle();
    if (reauthed) {
      setNeedsReauth(false);
      await executeDeletion();
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Eliminar mi cuenta y mis datos"
    >
      <div className="space-y-4">
        <div className="p-3.5 rounded-[14px] bg-[var(--semantic-danger-soft)] border border-[var(--semantic-danger)]/40 flex items-start gap-3">
          <AlertTriangle
            className="w-5 h-5 text-[var(--semantic-danger)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="text-xs space-y-1.5 text-[var(--text-primary)]">
            <p className="font-extrabold text-[var(--semantic-danger)]">
              Esta acción no se puede deshacer
            </p>
            <p>
              <strong>Qué se elimina de inmediato:</strong> tu cuenta de inicio de sesión ({user?.email || 'Google'}), tu perfil en la nube, tu progreso y ajustes sincronizados en Firestore, y el plan asociado a esta cuenta.
            </p>
            <p>
              <strong>Qué NO se cancela automáticamente:</strong> si tienes una suscripción activa en Google Play, debes cancelarla desde <em>Google Play → Pagos y suscripciones</em>. Google puede conservar comprobantes de compra por obligación legal.
            </p>
          </div>
        </div>

        {/* Elección de progreso local */}
        <button
          type="button"
          onClick={() => setAlsoWipeLocal((v) => !v)}
          className="w-full p-3.5 rounded-[14px] border-2 border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-start gap-3 text-left cursor-pointer hover:border-[var(--border-strong)]"
        >
          {alsoWipeLocal ? (
            <CheckSquare className="w-5 h-5 text-[var(--semantic-danger)] shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <Square className="w-5 h-5 text-[var(--text-muted)] shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <p className="text-sm font-extrabold text-[var(--text-primary)]">
              También borrar el progreso local de este dispositivo
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Si lo dejas desmarcado, podrás seguir estudiando sin cuenta con tu avance actual en este dispositivo.
            </p>
          </div>
        </button>

        {/* Confirmación explícita */}
        <div className="space-y-1.5">
          <label
            htmlFor="delete-account-confirm"
            className="block text-xs font-extrabold text-[var(--text-secondary)]"
          >
            Escribe <span className="text-[var(--semantic-danger)]">ELIMINAR</span> para confirmar:
          </label>
          <input
            id="delete-account-confirm"
            type="text"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder="ELIMINAR"
            autoComplete="off"
            className="w-full px-3.5 py-2.5 rounded-[12px] border-2 border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-sm font-bold text-[var(--text-primary)] focus:border-[var(--semantic-danger)] focus:outline-none"
          />
        </div>

        {localError && (
          <p role="alert" className="text-xs font-bold text-[var(--semantic-danger)]">
            {localError}
          </p>
        )}

        <div className="flex items-center justify-end gap-2 pt-1 flex-wrap">
          <Button variant="secondary" size="sm" onClick={handleClose} disabled={busy}>
            Cancelar
          </Button>
          {needsReauth ? (
            <Button
              variant="danger"
              size="sm"
              onClick={() => void handleReauthAndDelete()}
              disabled={busy || !isConfirmed}
            >
              Reautenticar con Google y eliminar
            </Button>
          ) : (
            <Button
              variant="danger"
              size="sm"
              onClick={() => void executeDeletion()}
              disabled={busy || !isConfirmed}
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>{busy ? 'Eliminando...' : 'Eliminar cuenta'}</span>
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}
