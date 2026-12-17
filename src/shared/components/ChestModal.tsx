import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gem, Gift } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { Button } from './Button';
import { Mascot } from './Mascot';
import { Modal } from './Modal';

interface ChestModalProps {
  open: boolean;
  gemsReward: number;
  chestLabel: string;
  onClose: () => void;
}

export function ChestModal({ open, gemsReward, chestLabel, onClose }: ChestModalProps) {
  useEffect(() => {
    if (!open) return;
    try {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        confetti({
          particleCount: 45,
          spread: 65,
          origin: { y: 0.58 },
          colors: ['#0284C7', '#38BDF8', '#F97316', '#FACC15'],
        });
      }
    } catch {
      // Ignore in headless test environments
    }
  }, [open]);

  return (
    <Modal open={open} onClose={onClose} title={chestLabel}>
      <div className="text-center space-y-5 py-2">
        <div className="relative flex items-center justify-center gap-3">
          <motion.div
            initial={{ scale: 0.7, rotate: -8 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            className="w-20 h-20 rounded-[var(--radius-lg)] bg-[var(--accent-streak-soft)] border-2 border-[var(--accent-streak)]/40 flex items-center justify-center text-[var(--accent-streak)]"
          >
            <Gift className="w-10 h-10" aria-hidden="true" />
          </motion.div>
          <Mascot mood="celebrating" size={72} />
        </div>

        <div className="space-y-1">
          <p className="text-sm font-bold text-[var(--text-secondary)]">
            ¡Has desbloqueado una recompensa!
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-gems-soft)] text-[var(--accent-gems)] text-xl font-extrabold">
            <Gem className="w-5 h-5" aria-hidden="true" />
            <span>
              +<AnimatedCounter value={gemsReward} /> gemas
            </span>
          </div>
        </div>

        <Button variant="primary" size="lg" fullWidth onClick={onClose}>
          ¡Genial!
        </Button>
      </div>
    </Modal>
  );
}
