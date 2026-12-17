import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '@/config/brand';
import { Mascot } from './Mascot';

interface SplashScreenProps {
  onDone: () => void;
  durationMs?: number;
}

export function SplashScreen({ onDone, durationMs = 750 }: SplashScreenProps) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const timer = window.setTimeout(onDone, prefersReduced ? 120 : durationMs);
    return () => window.clearTimeout(timer);
  }, [onDone, durationMs]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#2563EB] text-white px-6 text-center"
      role="status"
      aria-label={`Iniciando ${BRAND.appName}`}
    >
      <motion.div
        initial={{ scale: 0.82, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        className="space-y-4"
      >
        <div className="w-28 h-28 mx-auto rounded-[28px] bg-white/15 flex items-center justify-center shadow-[0_16px_40px_rgba(15,23,42,0.25)]">
          <Mascot mood="greeting" size={88} />
        </div>
        <div className="space-y-1">
          <p className="text-2xl font-extrabold tracking-tight">{BRAND.appName}</p>
          <p className="text-xs font-bold opacity-85">{BRAND.tagline}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
