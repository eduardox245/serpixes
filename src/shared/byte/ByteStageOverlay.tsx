import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  useByteStageStore,
  type ByteStageEvent,
  type ByteStageEventType,
} from '@/core/store/useByteStageStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { Byte, type ByteState } from '@/shared/components/Byte';

const EVENT_DURATIONS_MS: Record<ByteStageEventType, number> = {
  correct_pop: 1550,
  combo_flyby: 1950,
  wrong_recoil: 1900,
  hint_peek: 2600,
  lesson_complete: 2550,
  chest_celebrate: 2100,
};

function getPoseForEvent(event: ByteStageEvent): ByteState {
  switch (event.type) {
    case 'correct_pop':
      return 'acierto';
    case 'combo_flyby':
      return 'acierto_combo';
    case 'wrong_recoil':
      return event.lostHeart ? 'pierde_corazon' : 'error';
    case 'hint_peek':
      return 'asomarse_pista';
    case 'lesson_complete':
      return 'completa_unidad';
    case 'chest_celebrate':
      return 'abre_cofre';
  }
}

function getDefaultLabel(event: ByteStageEvent): string {
  if (event.label) return event.label;
  switch (event.type) {
    case 'correct_pop':
      return '¡Genial!';
    case 'combo_flyby':
      return event.comboCount && event.comboCount >= 2
        ? `¡Racha x${event.comboCount}!`
        : '¡Imparable!';
    case 'wrong_recoil':
      return event.lostHeart ? '¡Ánimo, tú puedes!' : '¡Casi! Intenta otra vez';
    case 'hint_peek':
      return '¿Te doy una pista?';
    case 'lesson_complete':
      return '¡Lo lograste!';
    case 'chest_celebrate':
      return '¡Tesoro abierto!';
  }
}

function getBubbleTone(type: ByteStageEventType): string {
  switch (type) {
    case 'correct_pop':
      return 'bg-[#22C58B] text-white border-[#17996B]';
    case 'combo_flyby':
      return 'bg-[#FF8A24] text-white border-[#D66800]';
    case 'wrong_recoil':
      return 'bg-[#FF4B4B] text-white border-[#D93232]';
    case 'hint_peek':
      return 'bg-[#7C63FF] text-white border-[#5A3FD6]';
    case 'lesson_complete':
    case 'chest_celebrate':
      return 'bg-[#FFC800] text-[#2A1B00] border-[#CC9E00]';
  }
}

/**
 * Global screen-wide choreography layer so Byte physically leaps, dashes, peeks
 * from edges, and celebrates across the viewport on key learning moments.
 * Always pointer-events-none so it never blocks user clicks or taps.
 */
export function ByteStageOverlay() {
  const activeEvent = useByteStageStore((s) => s.activeEvent);
  const clear = useByteStageStore((s) => s.clear);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const bytePresence = useSettingsStore((s) => s.bytePresence);

  useEffect(() => {
    if (!activeEvent) return;
    const duration = EVENT_DURATIONS_MS[activeEvent.type] ?? 1800;
    const timer = window.setTimeout(() => {
      clear(activeEvent.id);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [activeEvent, clear]);

  if (reducedMotion || bytePresence === 'summary_only') {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden select-none"
    >
      <AnimatePresence>
        {activeEvent && <ByteChoreographyActor key={activeEvent.id} event={activeEvent} />}
      </AnimatePresence>
    </div>
  );
}

function ByteChoreographyActor({ event }: { event: ByteStageEvent }) {
  const pose = getPoseForEvent(event);
  const label = getDefaultLabel(event);
  const bubbleTone = getBubbleTone(event.type);

  // 1. COMBO FLYBY: Diagonal speedlines banner + Byte zooming across the entire viewport!
  if (event.type === 'combo_flyby') {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scaleY: 0.4 }}
          animate={{ opacity: [0, 0.92, 0.92, 0], scaleY: [0.4, 1, 1, 0.4] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.85, times: [0, 0.14, 0.82, 1] }}
          className="absolute inset-x-[-10vw] h-32 -skew-y-3 bg-gradient-to-r from-[#22C58B] via-[#5BF0B2] to-[#22C58B] shadow-xl overflow-hidden"
        >
          <motion.div
            animate={{ x: ['-20%', '20%'] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent 0px, transparent 14px, #FFFFFF 14px, #FFFFFF 22px)',
            }}
          />
        </motion.div>

        <motion.div
          initial={{ x: '-36vw', y: 40, rotate: -14, scale: 0.8, opacity: 0 }}
          animate={{
            x: ['-36vw', '-4vw', '4vw', '46vw'],
            y: [40, -18, -10, -28],
            rotate: [-14, 8, -5, 16],
            scale: [0.8, 1.18, 1.12, 0.9],
            opacity: [0, 1, 1, 0],
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.85, times: [0, 0.25, 0.72, 1], ease: 'easeInOut' }}
          className="relative z-10 flex flex-col items-center"
        >
          <span
            className={`mb-1 px-5 py-1.5 rounded-full border-b-[4px] text-base font-black uppercase tracking-wide shadow-xl whitespace-nowrap ${bubbleTone}`}
          >
            {label}
          </span>
          <Byte state={pose} size={172} interactive={false} />
        </motion.div>
      </div>
    );
  }

  // 2. LESSON COMPLETE: Grand parabolic leap across the stage
  if (event.type === 'lesson_complete') {
    return (
      <motion.div
        initial={{ x: '-20vw', y: '78vh', rotate: -18, scale: 0.75, opacity: 0 }}
        animate={{
          x: ['-20vw', '28vw', '46vw', '62vw', '116vw'],
          y: ['78vh', '20vh', '16vh', '26vh', '12vh'],
          rotate: [-18, 10, -6, 14, 24],
          scale: [0.75, 1.18, 1.22, 1.12, 0.85],
          opacity: [0, 1, 1, 1, 0],
        }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 flex flex-col items-center"
      >
        <span
          className={`mb-1 px-4 py-1.5 rounded-full border-b-[4px] text-sm font-black uppercase tracking-wide shadow-xl whitespace-nowrap ${bubbleTone}`}
        >
          {label}
        </span>
        <Byte state={pose} size={168} interactive={false} />
      </motion.div>
    );
  }

  // 3. HINT PEEK: Byte leans out playfully from the right edge of the viewport
  if (event.type === 'hint_peek') {
    return (
      <motion.div
        initial={{ x: 180, rotate: 18, opacity: 0 }}
        animate={{
          x: [180, 12, 0, 8, 180],
          rotate: [18, -14, -10, -14, 18],
          opacity: [0, 1, 1, 1, 0],
        }}
        exit={{ x: 180, opacity: 0 }}
        transition={{ duration: 2.5, times: [0, 0.2, 0.55, 0.82, 1], ease: 'easeInOut' }}
        className="absolute right-0 top-[28%] flex flex-col items-end pr-2"
      >
        <span
          className={`mb-1 mr-3 px-3.5 py-1.5 rounded-2xl border-b-[3px] text-xs font-extrabold shadow-lg whitespace-nowrap ${bubbleTone}`}
        >
          {label}
        </span>
        <Byte state={pose} size={136} interactive={false} />
      </motion.div>
    );
  }

  // 4. WRONG RECOIL: Byte slides in from bottom-left with dramatic recoil + encouraging bounce
  if (event.type === 'wrong_recoil') {
    return (
      <motion.div
        initial={{ x: -170, y: 30, rotate: -14, opacity: 0 }}
        animate={{
          x: [-170, 20, 10, 26, 22, -170],
          y: [30, -8, 4, -6, 0, 36],
          rotate: [-14, 8, -10, 6, 3, -16],
          opacity: [0, 1, 1, 1, 1, 0],
        }}
        exit={{ x: -170, opacity: 0 }}
        transition={{ duration: 1.82, times: [0, 0.18, 0.34, 0.52, 0.82, 1], ease: 'easeInOut' }}
        className="absolute left-3 sm:left-8 bottom-24 sm:bottom-28 flex flex-col items-start"
      >
        <span
          className={`mb-1 ml-2 px-3.5 py-1.5 rounded-2xl border-b-[3px] text-xs font-extrabold shadow-lg whitespace-nowrap ${bubbleTone}`}
        >
          {label}
        </span>
        <Byte state={pose} size={134} interactive={false} />
      </motion.div>
    );
  }

  // 5. CHEST CELEBRATE: Byte leaps up from bottom-center cheering
  if (event.type === 'chest_celebrate') {
    return (
      <motion.div
        initial={{ y: 200, scale: 0.7, opacity: 0 }}
        animate={{
          y: [200, -34, -12, -22, 210],
          scale: [0.7, 1.16, 1.04, 1.1, 0.75],
          rotate: [0, -8, 8, -4, 0],
          opacity: [0, 1, 1, 1, 0],
        }}
        exit={{ y: 200, opacity: 0 }}
        transition={{ duration: 2.0, times: [0, 0.22, 0.45, 0.78, 1], ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span
          className={`mb-1 px-4 py-1.5 rounded-full border-b-[3px] text-xs font-black uppercase tracking-wide shadow-lg whitespace-nowrap ${bubbleTone}`}
        >
          {label}
        </span>
        <Byte state={pose} size={150} interactive={false} />
      </motion.div>
    );
  }

  // 6. CORRECT POP (default): Byte springs up from bottom-right right above the feedback bar
  return (
    <motion.div
      initial={{ y: 170, x: 24, rotate: 14, scale: 0.75, opacity: 0 }}
      animate={{
        y: [170, -26, -6, -12, 170],
        x: [24, -10, 0, -4, 24],
        rotate: [14, -10, 6, -4, 14],
        scale: [0.75, 1.14, 1.0, 1.06, 0.8],
        opacity: [0, 1, 1, 1, 0],
      }}
      exit={{ y: 170, opacity: 0 }}
      transition={{ duration: 1.48, times: [0, 0.22, 0.45, 0.76, 1], ease: 'easeInOut' }}
      className="absolute right-4 sm:right-10 bottom-24 sm:bottom-28 flex flex-col items-end"
    >
      <span
        className={`mb-1 mr-2 px-3.5 py-1 rounded-full border-b-[3px] text-xs font-black uppercase tracking-wide shadow-lg whitespace-nowrap ${bubbleTone}`}
      >
        {label}
      </span>
      <Byte state={pose} size={136} interactive={false} />
    </motion.div>
  );
}
