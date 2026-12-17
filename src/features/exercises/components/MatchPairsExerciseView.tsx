import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { MatchPairsExercise } from '../schema';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

interface MatchPairsExerciseViewProps {
  exercise: MatchPairsExercise;
  matchedPairs: Record<string, string>;
  onChangeMatched: (next: Record<string, string>) => void;
  disabled: boolean;
}

export function MatchPairsExerciseView({
  exercise,
  matchedPairs,
  onChangeMatched,
  disabled,
}: MatchPairsExerciseViewProps) {
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [wrongFlashRight, setWrongFlashRight] = useState<string | null>(null);

  // Deterministic shuffled order of right column so it isn't trivially 1-to-1
  const rightItems = useMemo(() => {
    const items = exercise.pairs.map((p) => p.right);
    return [...items].reverse();
  }, [exercise.pairs]);

  const matchedRights = new Set(Object.values(matchedPairs));

  const handleSelectLeft = (pairId: string) => {
    if (disabled || matchedPairs[pairId]) return;
    soundEngine.tap();
    setSelectedLeftId((prev) => (prev === pairId ? null : pairId));
  };

  const handleSelectRight = (rightText: string) => {
    if (disabled || !selectedLeftId || matchedRights.has(rightText)) return;

    const targetPair = exercise.pairs.find((p) => p.id === selectedLeftId);
    if (targetPair && targetPair.right === rightText) {
      soundEngine.correct();
      haptics.success();
      onChangeMatched({ ...matchedPairs, [selectedLeftId]: rightText });
      setSelectedLeftId(null);
    } else {
      soundEngine.wrong();
      haptics.error();
      setWrongFlashRight(rightText);
      setTimeout(() => setWrongFlashRight(null), 450);
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-xs font-bold text-[var(--text-muted)]">
        Toca un concepto de la izquierda y luego su pareja correspondiente a la derecha.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2.5">
          {exercise.pairs.map((pair) => {
            const isMatched = Boolean(matchedPairs[pair.id]);
            const isSelected = selectedLeftId === pair.id;
            return (
              <motion.button
                key={pair.id}
                type="button"
                disabled={disabled || isMatched}
                whileTap={!isMatched ? { scale: 0.96 } : undefined}
                onClick={() => handleSelectLeft(pair.id)}
                className={[
                  'w-full min-h-[56px] p-3 rounded-[var(--radius-md)] border-2 border-b-4 text-left text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center justify-between gap-2',
                  isMatched
                    ? 'bg-[var(--semantic-success-soft)] border-[var(--semantic-success)]/40 text-[var(--semantic-success)] opacity-80 cursor-default'
                    : isSelected
                    ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] text-[var(--brand-primary)]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] border-b-[var(--border-strong)]',
                ].join(' ')}
              >
                <span className="font-mono">{pair.left}</span>
                {isMatched && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
              </motion.button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {rightItems.map((rightText) => {
            const isMatched = matchedRights.has(rightText);
            const isWrong = wrongFlashRight === rightText;
            return (
              <motion.button
                key={rightText}
                type="button"
                disabled={disabled || isMatched || !selectedLeftId}
                animate={isWrong ? { x: [0, -6, 6, -4, 4, 0] } : undefined}
                transition={{ duration: 0.3 }}
                onClick={() => handleSelectRight(rightText)}
                className={[
                  'w-full min-h-[56px] p-3 rounded-[var(--radius-md)] border-2 border-b-4 text-left text-xs sm:text-sm font-bold transition-all cursor-pointer disabled:cursor-default',
                  isMatched
                    ? 'bg-[var(--semantic-success-soft)] border-[var(--semantic-success)]/40 text-[var(--semantic-success)] opacity-80'
                    : isWrong
                    ? 'bg-[var(--semantic-danger-soft)] border-[var(--semantic-danger)] text-[var(--semantic-danger)]'
                    : selectedLeftId
                    ? 'bg-[var(--bg-surface)] border-[var(--brand-primary)]/40 border-b-[var(--brand-primary)]/60 hover:bg-[var(--brand-primary-soft)]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] border-b-[var(--border-strong)] opacity-85',
                ].join(' ')}
              >
                {rightText}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
