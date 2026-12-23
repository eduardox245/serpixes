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
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF8EE] dark:bg-[#171522] text-[#1D1A26] dark:text-[#FFF8EE] px-6 text-center"
      role="status"
      aria-label={`Iniciando ${BRAND.appName}`}
    >
      <motion.div
        initial={{ scale: 0.86, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 340, damping: 24 }}
        className="flex flex-col items-center gap-5"
      >
        {/* Sello Cerámica Crema y Coral (Concepto 3) alrededor de Byte intacto */}
        <div className="relative w-32 h-32 rounded-[30px] bg-[#FFFDF8] dark:bg-[#242034] border-[4px] border-[#FF6B57] shadow-[0_14px_34px_rgba(255,107,87,0.22),0_5px_0_#1D1A26] dark:shadow-[0_14px_36px_rgba(255,107,87,0.28),0_5px_0_#0A0810] flex items-center justify-center">
          <div className="absolute inset-2 rounded-[22px] border-2 border-dashed border-[#1D1A26]/15 dark:border-[#FFF8EE]/15 pointer-events-none" />
          <Mascot mood="greeting" size={96} />
        </div>

        <div className="space-y-1">
          <p className="text-3xl font-black tracking-tight">{BRAND.appName}</p>
          <p className="text-xs font-bold text-[#5A5268] dark:text-[#B9B2CA]">{BRAND.tagline}</p>
        </div>

        {/* Indicador de carga discreto */}
        <div className="w-40 h-2 rounded-full bg-[#E9DEC9] dark:bg-[#2B263D] overflow-hidden border border-[#1D1A26]/20 dark:border-[#FFF8EE]/15">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: durationMs / 1000, ease: 'easeOut' }}
            className="h-full w-full rounded-full bg-[#FF6B57]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
