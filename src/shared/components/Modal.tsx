import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidthClass?: string;
}

/**
 * Responsive dialog: slides up as a BottomSheet on mobile (<640px)
 * and centers as a Modal on tablet/desktop.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  maxWidthClass = 'max-w-md',
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title ?? 'Ventana emergente'}
        >
          <motion.div
            className="fixed inset-0 bg-[var(--bg-overlay)] backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 32, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className={[
              'relative z-10 w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-lg)]',
              'rounded-t-[var(--radius-xl)] sm:rounded-[var(--radius-xl)] p-5 sm:p-6 max-h-[88dvh] overflow-y-auto',
              maxWidthClass,
            ].join(' ')}
          >
            {/* Mobile grab handle */}
            <div className="sm:hidden w-10 h-1.5 rounded-full bg-[var(--border-strong)] mx-auto mb-4" aria-hidden="true" />

            {title && (
              <div className="flex items-center justify-between gap-3 mb-4">
                <h2 className="text-lg font-extrabold tracking-tight">{title}</h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar"
                  className="p-2 rounded-full text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}

            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
