import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Check, Zap } from 'lucide-react';
import { useProfileStore } from '@/core/store/useProfileStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Mascot } from '@/shared/components/Mascot';
import { AchievementBadge } from './AchievementBadge';
import {
  playAchievementFanfare,
  playAchievementVoice,
  playAchievementWhoosh,
  playCardShimmer,
  playXpCoinTick,
  preloadAchievementVoice,
  unlockAchievementAudio,
} from './achievementAudio';
import {
  getAchievementById,
  RARITY_META,
  type BadgeArtworkId,
} from './achievementsCatalog';

interface AchievementUnlockModalProps {
  achievementId: BadgeArtworkId | null;
  onClose: () => void;
}

type Phase = 'blackout' | 'vortex' | 'impact' | 'card';

export function AchievementUnlockModal({
  achievementId,
  onClose,
}: AchievementUnlockModalProps) {
  const def = achievementId ? getAchievementById(achievementId) : undefined;
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const equipProfileCard = useProgressStore((s) => s.equipProfileCard);
  const equippedCardId = useProgressStore((s) => s.equippedCardId);
  const activeProfile = useProfileStore((s) =>
    s.profiles.find((p) => p.id === s.activeProfileId)
  );
  const studentName = activeProfile?.name || 'Estudiante';

  const [phase, setPhase] = useState<Phase>('blackout');
  const [xpCount, setXpCount] = useState(0);
  const [flashOn, setFlashOn] = useState(false);
  const [shakeOn, setShakeOn] = useState(false);
  const [justEquipped, setJustEquipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const timersRef = useRef<number[]>([]);

  const tokens = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 18;
        const dist = 105 + (i % 3) * 32;
        return {
          id: i,
          bx: Math.round(Math.cos(angle) * dist),
          by: Math.round(Math.sin(angle) * dist),
          delay: 0.02 * i,
        };
      }),
    []
  );

  useEffect(() => {
    if (!def) return;

    const clearTimers = () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
    clearTimers();
    setJustEquipped(false);
    setTilt({ x: 0, y: 0 });

    const prefersReduced =
      reducedMotion ||
      (typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

    if (prefersReduced) {
      setPhase('card');
      setXpCount(def.xpReward);
      playAchievementFanfare(def.rarity);
      void playAchievementVoice(def.id);
      return clearTimers;
    }

    setPhase('blackout');
    setXpCount(0);
    setFlashOn(false);
    setShakeOn(false);
    unlockAchievementAudio();
    void preloadAchievementVoice(def.id);

    // Beat 1: Fast Vortex swirl + rising air whoosh
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('vortex');
        playAchievementWhoosh();
      }, 120)
    );

    // Beat 2: White flash + hard impact slam + brass fanfare + booming arena announcer voice
    timersRef.current.push(
      window.setTimeout(() => {
        setFlashOn(true);
        setShakeOn(true);
        setPhase('impact');
        playAchievementFanfare(def.rarity);
        timersRef.current.push(
          window.setTimeout(() => void playAchievementVoice(def.id), 140)
        );
        timersRef.current.push(window.setTimeout(() => setFlashOn(false), 340));
        timersRef.current.push(window.setTimeout(() => setShakeOn(false), 420));
      }, 620)
    );

    // Beat 3: XP counter ticks up with pentatonic chimes
    const steps = 10;
    for (let s = 1; s <= steps; s++) {
      timersRef.current.push(
        window.setTimeout(() => {
          setXpCount(Math.round((s / steps) * def.xpReward));
          if (s % 2 === 0) playXpCoinTick(s);
        }, 1220 + s * 95)
      );
    }

    // Beat 4: Reveal Exclusive Byte Profile Card
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('card');
        playCardShimmer();
      }, 2850)
    );

    return clearTimers;
  }, [def, reducedMotion]);

  useEffect(() => {
    if (!def) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [def, onClose]);

  if (!def) return null;

  const rarityMeta = RARITY_META[def.rarity];
  const isEquipped = equippedCardId === def.id || justEquipped;

  const handleEquip = () => {
    equipProfileCard(def.id);
    setJustEquipped(true);
    playCardShimmer();
  };

  return (
    <AnimatePresence>
      <motion.div
        key={def.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label={`Logro desbloqueado: ${def.title}`}
        className={`fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-hidden select-none ${
          shakeOn ? 'animate-[bounce_0.18s_ease-in-out_2]' : ''
        }`}
        style={{
          background:
            phase === 'blackout'
              ? '#050408'
              : phase === 'card'
              ? 'radial-gradient(circle at 50% 45%, #371B70 0%, #1B0F3D 65%, #0D0720 100%)'
              : `radial-gradient(circle at 50% 48%, ${def.colors.c1} 0%, ${def.colors.c2} 54%, #07060C 100%)`,
          transition: 'background 0.4s ease-out',
        }}
      >
        {/* Rotating Sunburst Rays */}
        {(phase === 'impact' || phase === 'card') && (
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 900 900"
            className="pointer-events-none absolute w-[920px] h-[920px] opacity-20"
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          >
            {Array.from({ length: 14 }, (_, i) => (
              <polygon
                key={i}
                points="450,450 422,0 478,0"
                fill={def.colors.cHi}
                transform={`rotate(${(i * 360) / 14} 450 450)`}
              />
            ))}
          </motion.svg>
        )}

        {/* Energy Vortex Swirl */}
        {phase === 'vortex' && !reducedMotion && (
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="pointer-events-none absolute w-[680px] h-[680px]"
            initial={{ scale: 1.65, rotate: -140, opacity: 0.95 }}
            animate={{ scale: 0.25, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.56, ease: 'easeInOut' }}
          >
            <path d="M200 20 C310 20 380 110 340 200 C370 120 290 60 200 68 Z" fill={def.colors.cHi} />
            <path d="M380 200 C380 310 290 380 200 340 C280 370 340 290 332 200 Z" fill={def.colors.c1} />
            <path d="M200 380 C90 380 20 290 60 200 C30 280 110 340 200 332 Z" fill={def.colors.cHi} />
            <path d="M20 200 C20 90 110 20 200 60 C120 30 60 110 68 200 Z" fill={def.colors.c1} />
          </motion.svg>
        )}

        {/* White Impact Flash */}
        {flashOn && (
          <motion.div
            initial={{ opacity: 0.92 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            className="pointer-events-none absolute inset-0 bg-white z-30"
          />
        )}

        {/* PHASE 1: EMBLEM IMPACT + FLYING XP TOKENS */}
        {phase === 'impact' && (
          <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
            <motion.div
              initial={{ scale: 2.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 16 }}
              className="relative"
            >
              <AchievementBadge artwork={def.id} unlocked size={220} />

              {/* Flying XP tokens */}
              {!reducedMotion &&
                tokens.map((tok) => (
                  <motion.div
                    key={tok.id}
                    initial={{ x: 0, y: 0, scale: 0.3, opacity: 0 }}
                    animate={{
                      x: [0, tok.bx, 220],
                      y: [0, tok.by, 220],
                      scale: [0.3, 1, 0.35],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1.15,
                      delay: 0.4 + tok.delay,
                      times: [0, 0.42, 1],
                      ease: 'easeInOut',
                    }}
                    className="pointer-events-none absolute left-1/2 top-1/2 -ml-3.5 -mt-3.5 w-7 h-7 rounded-lg bg-[#FFFDF6] border-2 border-[#120E1C] flex items-center justify-center text-[10px] font-black text-[#120E1C] shadow-md"
                  >
                    XP
                  </motion.div>
                ))}
            </motion.div>

            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotate: -6 }}
              animate={{ scale: 1, opacity: 1, rotate: -2 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.1 }}
              className="space-y-1"
            >
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest border-2 border-[#120E1C]"
                style={{ backgroundColor: rarityMeta.badgeBg, color: rarityMeta.badgeText }}
              >
                {rarityMeta.label}
              </span>
              <h2
                className="text-3xl sm:text-4xl font-black uppercase tracking-tight"
                style={{
                  color: def.colors.cHi,
                  textShadow: '0 4px 0 #120E1C, 0 10px 24px rgba(0,0,0,0.6)',
                }}
              >
                {def.title}
              </h2>
            </motion.div>
          </div>
        )}

        {/* PHASE 2: EXCLUSIVE BYTE PROFILE CARD REVEAL */}
        {phase === 'card' && (
          <motion.div
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            className="relative z-10 flex flex-col items-center gap-5 px-5 text-center max-w-md w-full"
          >
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-widest border-2 border-[#120E1C] bg-[#FFFDF6] text-[#120E1C]">
                <Sparkles className="w-3.5 h-3.5 text-[#FF6B57]" />
                ¡Nueva Tarjeta de Perfil {rarityMeta.label}!
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#FFFDF6] drop-shadow-[0_3px_0_#120E1C]">
                {def.title}
              </h2>
            </div>

            {/* Exclusive Byte Profile Card (3D tiltable, Byte 100% untouched) */}
            <div
              onMouseMove={(e) => {
                if (reducedMotion) return;
                const r = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - r.left - r.width / 2) / r.width) * 20;
                const y = -((e.clientY - r.top - r.height / 2) / r.height) * 20;
                setTilt({ x, y });
              }}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              style={{
                borderColor: def.colors.cHi,
                background: `radial-gradient(circle at 50% 38%, ${def.colors.c1} 0%, ${def.colors.c2} 92%)`,
                boxShadow: `0 22px 50px rgba(0,0,0,0.6), 0 0 36px ${def.colors.glow}`,
                transform: reducedMotion
                  ? 'none'
                  : `perspective(650px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) rotate(-1.5deg)`,
                transition: 'transform 0.12s ease-out',
              }}
              className="relative w-64 h-[278px] rounded-[22px] border-4 overflow-hidden flex flex-col items-center justify-between pt-3 cursor-pointer"
            >
              {/* Emblem perched on top */}
              <div className="relative z-10 -mb-2">
                <AchievementBadge artwork={def.id} unlocked size={58} />
              </div>

              {/* Byte celebrating inside the exclusive card (untouched Mascot component) */}
              <div className="relative z-10 flex items-center justify-center">
                <Mascot mood="celebrating" size={136} />
              </div>

              {/* Skewed Nameplate */}
              <div
                className="w-[112%] bg-[#120E1C] text-[#FFFDF6] px-5 py-2.5 -skew-y-2 -mb-1.5 border-t-[3px] flex items-center justify-between relative z-10"
                style={{ borderColor: def.colors.cHi }}
              >
                <span className="text-sm font-black truncate max-w-[110px]">{studentName}</span>
                <span
                  className="text-[10px] font-black font-mono uppercase tracking-wider"
                  style={{ color: def.colors.cHi }}
                >
                  {def.shortTag}
                </span>
              </div>

              {/* Foil shine sweep */}
              {!reducedMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: '-140%' }}
                  animate={{ x: '150%' }}
                  transition={{ duration: 1.05, delay: 0.25, repeat: 1, repeatDelay: 0.6 }}
                  className="pointer-events-none absolute -inset-8 z-20"
                  style={{
                    background:
                      'linear-gradient(115deg, transparent 34%, rgba(255,255,255,0.52) 50%, transparent 66%)',
                  }}
                />
              )}
            </div>

            <p className="text-xs font-semibold text-[#DDD6F0] max-w-xs">{def.description}</p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 w-full">
              <button
                type="button"
                onClick={handleEquip}
                className="min-h-[48px] px-5 py-2.5 rounded-xl border-[2.5px] border-[#120E1C] bg-[#FFD644] text-[#120E1C] font-black text-sm uppercase tracking-wide shadow-[0_4px_0_#120E1C] active:translate-y-0.5 inline-flex items-center gap-2 cursor-pointer"
              >
                {isEquipped ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                {isEquipped ? 'Equipada en Perfil' : 'Equipar en Perfil'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[48px] px-6 py-2.5 rounded-xl border-[2.5px] border-[#120E1C] bg-[#22C55E] text-[#052E16] font-black text-sm uppercase tracking-wide shadow-[0_4px_0_#120E1C] active:translate-y-0.5 cursor-pointer"
              >
                Continuar
              </button>
            </div>
          </motion.div>
        )}

        {/* Bottom-right XP Counter */}
        {(phase === 'impact' || phase === 'card') && (
          <div
            className="absolute right-0 bottom-0 z-20 bg-[#0D0A16] border-t-2 border-l-2 border-[#2D2642] pl-8 pr-6 py-3 flex items-center gap-2"
            style={{ clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0 100%)' }}
          >
            <Zap className="w-5 h-5 text-[#FFD644] fill-[#FFD644]" />
            <span className="font-mono text-2xl font-black text-[#FFFDF6] tabular-nums">
              +{xpCount}
            </span>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
