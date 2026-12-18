import { useState } from 'react';
import { Check, Gamepad2, Gem, ShoppingBag, Sparkles, Trophy } from 'lucide-react';
import {
  BYTE_SHOP_ITEMS,
  getByteEvolution,
  useByteStore,
} from '@/core/store/useByteStore';
import { useProgressStore } from '@/core/store/useProgressStore';
import { byteAudio } from '@/shared/byte/byteAudio';
import { getContextualByteMessage } from '@/shared/byte/byteMessages';
import { ByteSpeechBubble } from '@/shared/byte/ByteSpeechBubble';
import type { AttentionPoint, ByteBodyPose } from '@/shared/byte/types';
import { Byte } from '@/shared/components/Byte';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { useToastStore } from '@/shared/components/useToastStore';

interface CoinTarget {
  id: number;
  xPct: number;
  yPct: number;
}

export function ByteCompanionView() {
  const xp = useProgressStore((s) => s.xp);
  const gems = useProgressStore((s) => s.gems);
  const streakDays = useProgressStore((s) => s.streakDays);
  const completedCount = Object.keys(useProgressStore((s) => s.completedLessons)).length;

  const ownedAccessories = useByteStore((s) => s.ownedAccessories);
  const equippedAccessories = useByteStore((s) => s.equippedAccessories);
  const miniGameBestScore = useByteStore((s) => s.miniGameBestScore);
  const buyAccessory = useByteStore((s) => s.buyAccessory);
  const toggleEquipAccessory = useByteStore((s) => s.toggleEquipAccessory);
  const recordMiniGameScore = useByteStore((s) => s.recordMiniGameScore);
  const pushToast = useToastStore((s) => s.push);

  const [pose, setPose] = useState<ByteBodyPose>('saludo');
  const [bubble, setBubble] = useState(() =>
    getContextualByteMessage({ streakDays })
  );
  const [playingGame, setPlayingGame] = useState(false);
  const [score, setScore] = useState(0);
  const [coin, setCoin] = useState<CoinTarget>({ id: 1, xPct: 75, yPct: 30 });
  const [attention, setAttention] = useState<AttentionPoint | null>(null);

  const evo = getByteEvolution(xp, streakDays, completedCount);

  const spawnCoin = () => {
    const xPct = 15 + Math.round(Math.random() * 70);
    const yPct = 15 + Math.round(Math.random() * 55);
    setCoin({ id: Date.now(), xPct, yPct });
    setAttention({ x: (xPct - 50) / 40, y: (yPct - 50) / 40 });
  };

  const handleStartGame = () => {
    setPlayingGame(true);
    setScore(0);
    setPose('gana_gemas');
    setBubble('¡Toca las monedas doradas para lanzármelas!');
    byteAudio.playForPose('saludo');
    spawnCoin();
  };

  const handleCatchCoin = () => {
    const nextScore = score + 1;
    setScore(nextScore);
    recordMiniGameScore(nextScore);
    const nextPose: ByteBodyPose = nextScore % 5 === 0 ? 'acierto_combo' : 'gana_gemas';
    setPose(nextPose);
    byteAudio.playForPose(nextPose);
    setBubble(
      nextScore % 5 === 0
        ? `¡${nextScore} monedas atrapadas! ¡Qué puntería!`
        : `¡Atrapada! Llevas ${nextScore}.`
    );
    spawnCoin();
  };

  const handleBuyOrEquip = (id: (typeof BYTE_SHOP_ITEMS)[number]['id']) => {
    if (ownedAccessories.includes(id)) {
      toggleEquipAccessory(id);
      setPose('orgullo');
      byteAudio.playForPose('tocado');
      setBubble('¡Mira cómo me queda!');
      return;
    }
    const res = buyAccessory(id);
    if (res.ok) {
      setPose('logro_nuevo');
      byteAudio.playForPose('logro_nuevo');
      setBubble('¡Nuevo accesorio equipado! Gracias.');
      pushToast('Accesorio desbloqueado y equipado en Byte.', 'success');
    } else if (res.reason) {
      setPose('tristeza_leve');
      pushToast(res.reason, 'info');
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Byte Companion Card + Mini-game */}
      <Card variant="elevated" className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-1 rounded-full bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Etapa {evo.stage} · {evo.title}</span>
            </span>
            <p className="text-xs text-[var(--text-secondary)] mt-1">{evo.nextMilestone}</p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--accent-gems-soft)] text-[var(--accent-gems)] text-sm font-extrabold">
            <Gem className="w-4 h-4" aria-hidden="true" />
            <span>{gems} gemas</span>
          </div>
        </div>

        <ProgressBar
          value={evo.progressPct}
          label="Progreso de evolución de Byte"
          colorVar="var(--brand-secondary)"
        />

        <ByteSpeechBubble text={bubble} className="text-center" />

        {/* Interactive Stage / Coin Toss Mini-Game Arena */}
        <div className="relative w-full min-h-[240px] rounded-[var(--radius-lg)] bg-[var(--bg-canvas)] border-2 border-[var(--border-subtle)] flex items-center justify-center overflow-hidden">
          <Byte
            bodyPose={pose}
            attentionTarget={playingGame ? attention : null}
            followCursor={!playingGame}
            size={185 + evo.stage * 8}
            onInteraction={(kind) => {
              setBubble(
                kind === 'doble_toque'
                  ? '¡Mira mi truco especial!'
                  : kind === 'arrastrar'
                  ? '¡Wiii, qué estirón!'
                  : '¡Jaja, eso da cosquillas!'
              );
            }}
          />

          {playingGame && (
            <button
              key={coin.id}
              type="button"
              onClick={handleCatchCoin}
              aria-label="Lanzar moneda a Byte"
              style={{ left: `${coin.xPct}%`, top: `${coin.yPct}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[var(--accent-streak)] text-[var(--accent-streak-text)] border-2 border-[var(--accent-streak-depth)] border-b-4 shadow-[var(--shadow-md)] flex items-center justify-center font-extrabold text-sm cursor-pointer active:scale-90 transition-transform"
            >
              S/
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--text-secondary)]">
            <Trophy className="w-4 h-4 text-[var(--accent-streak)]" aria-hidden="true" />
            <span>
              {playingGame
                ? `Puntos: ${score} · Récord: ${miniGameBestScore}`
                : `Récord en juego: ${miniGameBestScore} monedas`}
            </span>
          </div>

          {playingGame ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setPlayingGame(false);
                setAttention(null);
                setPose('neutral');
                setBubble('¡Qué divertido! Cuando quieras jugamos otra vez.');
              }}
            >
              Terminar juego
            </Button>
          ) : (
            <Button variant="primary" size="sm" onClick={handleStartGame}>
              <Gamepad2 className="w-4 h-4" aria-hidden="true" />
              <span>Jugar con Byte</span>
            </Button>
          )}
        </div>
      </Card>

      {/* Cosmetic Gem Shop */}
      <section aria-labelledby="byte-shop-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[var(--action-primary)]" aria-hidden="true" />
            <h2 id="byte-shop-heading" className="text-base font-extrabold">
              Tienda de accesorios (solo cosméticos)
            </h2>
          </div>
          <span className="text-xs font-bold text-[var(--text-muted)]">
            Se ven en toda la app
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {BYTE_SHOP_ITEMS.map((item) => {
            const owned = ownedAccessories.includes(item.id);
            const equipped = equippedAccessories.includes(item.id);
            return (
              <Card
                key={item.id}
                variant={equipped ? 'featured' : 'default'}
                className="p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-extrabold truncate">{item.name}</p>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {item.description}
                  </p>
                </div>

                <Button
                  variant={equipped ? 'violet' : owned ? 'secondary' : 'primary'}
                  size="sm"
                  onClick={() => handleBuyOrEquip(item.id)}
                  className="shrink-0"
                >
                  {equipped ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Puesto</span>
                    </>
                  ) : owned ? (
                    <span>Equipar</span>
                  ) : (
                    <>
                      <Gem className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{item.costGems}</span>
                    </>
                  )}
                </Button>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
