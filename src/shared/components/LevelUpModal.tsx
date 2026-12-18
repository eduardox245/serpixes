import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { Button } from './Button';
import { Mascot } from './Mascot';
import { Modal } from './Modal';
import { soundEngine } from '@/shared/audio/soundEngine';

interface LevelUpModalProps {
  open: boolean;
  level: number;
  onClose: () => void;
}

export function LevelUpModal({ open, level, onClose }: LevelUpModalProps) {
  useEffect(() => {
    if (!open) return;
    soundEngine.levelUp();
    try {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        confetti({
          particleCount: 80,
          spread: 85,
          origin: { y: 0.55 },
          colors: ['#3D8BFF', '#7C63FF', '#FF8A24', '#FFC93C', '#34D399'],
        });
      }
    } catch {
      // Ignore in headless tests
    }
  }, [open]);

  return (
    <Modal open={open} onClose={onClose} title="¡Subiste de nivel!">
      <div className="text-center space-y-5 py-2">
        <Mascot mood="sube_nivel" size={96} className="mx-auto" />

        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[var(--brand-primary-soft)] border-2 border-[var(--brand-primary)] text-[var(--brand-primary)] text-xl font-extrabold"
        >
          <Sparkles className="w-5 h-5" aria-hidden="true" />
          <span>Nivel {level}</span>
        </motion.div>

        <p className="text-sm text-[var(--text-secondary)]">
          Tu constancia se nota. Sigue avanzando a tu ritmo para dominar nuevas habilidades.
        </p>

        <Button variant="success" size="lg" fullWidth onClick={onClose}>
          Continuar
        </Button>
      </div>
    </Modal>
  );
}
