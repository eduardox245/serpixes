import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useToastStore, type ToastVariant } from './useToastStore';

const stylesByVariant: Record<ToastVariant, { icon: typeof Info; cls: string }> = {
  info: {
    icon: Info,
    cls: 'bg-[var(--bg-surface)] border-[var(--brand-primary)]/40 text-[var(--text-primary)]',
  },
  success: {
    icon: CheckCircle2,
    cls: 'bg-[var(--semantic-success-soft)] border-[var(--semantic-success)]/40 text-[var(--semantic-success)]',
  },
  warning: {
    icon: AlertTriangle,
    cls: 'bg-[var(--semantic-warning-soft)] border-[var(--semantic-warning)]/40 text-[var(--semantic-warning)]',
  },
  error: {
    icon: AlertCircle,
    cls: 'bg-[var(--semantic-danger-soft)] border-[var(--semantic-danger)]/40 text-[var(--semantic-danger)]',
  },
};

export function ToastViewport() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed top-4 right-4 left-4 sm:left-auto sm:w-96 z-50 flex flex-col gap-2 pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const { icon: Icon, cls } = stylesByVariant[toast.variant];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              role="status"
              className={[
                'pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-[var(--radius-md)] border shadow-[var(--shadow-md)] text-sm font-bold',
                cls,
              ].join(' ')}
            >
              <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="flex-1">{toast.message}</span>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Cerrar notificación"
                className="p-1.5 min-h-[32px] rounded-full hover:bg-black/5 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
