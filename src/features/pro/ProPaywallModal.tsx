import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProPageView, type PaywallContext } from './ProPageView';

export type { PaywallContext };

interface ProPaywallModalProps {
  open: boolean;
  onClose: () => void;
  context?: PaywallContext;
}

/**
 * Full-screen overlay wrapper around ProPageView when triggered from contextual
 * entry points (e.g. Profile, out-of-hearts, or locked Pro items).
 */
export function ProPaywallModal({
  open,
  onClose,
  context = 'profile',
}: ProPaywallModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Serpixes Pro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] overflow-y-auto bg-[#090E1A] text-[#EEF4FF]"
        >
          <div className="max-w-[1060px] mx-auto px-4 sm:px-8 pt-[calc(1.25rem+env(safe-area-inset-top,0px))] pb-[calc(3rem+env(safe-area-inset-bottom,0px))]">
            <div className="hidden lg:flex justify-end mb-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-[#111A2E] hover:bg-[#192642] border border-[#283B5E] text-xs font-extrabold text-[#94A6C9] hover:text-white cursor-pointer"
              >
                ← Volver
              </button>
            </div>
            <ProPageView onBack={onClose} context={context} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
