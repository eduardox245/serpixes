import { useState } from 'react';
import {
  Activity,
  MessageSquare,
  Moon,
  MousePointer2,
  Pause,
  Play,
  SkipForward,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { byteAudio } from '@/shared/byte/byteAudio';
import { getByteMessageForPose, getContextualByteMessage } from '@/shared/byte/byteMessages';
import { ByteSpeechBubble } from '@/shared/byte/ByteSpeechBubble';
import {
  BYTE_ACCESSORY_OPTIONS,
  BYTE_ANIMATION_CATALOG,
  BYTE_CATEGORY_LABELS,
  BYTE_FACE_OPTIONS,
  BYTE_IDLE_OPTIONS,
  type ByteAccessory,
  type ByteAnimationCategory,
  type ByteBodyPose,
  type ByteFaceExpression,
  type ByteIdleBehavior,
} from '@/shared/byte/types';
import { Byte } from '@/shared/components/Byte';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';

const CATEGORIES: ByteAnimationCategory[] = [
  'emociones',
  'pedagogicas',
  'eventos',
  'interaccion',
];

export function ByteLabView({ onBack }: { onBack?: () => void }) {
  const [bodyPose, setBodyPose] = useState<ByteBodyPose>('neutral');
  const [faceExpression, setFaceExpression] = useState<ByteFaceExpression>('auto');
  const [accessories, setAccessories] = useState<ByteAccessory[]>([]);
  const [followCursor, setFollowCursor] = useState(true);
  const [timeScale, setTimeScale] = useState(1);
  const [paused, setPaused] = useState(false);
  const [stepFrameToken, setStepFrameToken] = useState(0);
  const [fps, setFps] = useState(60);
  const [currentIdle, setCurrentIdle] = useState<ByteIdleBehavior>('breathe');
  const [bubbleText, setBubbleText] = useState(() => getContextualByteMessage());
  const [idleTrigger, setIdleTrigger] = useState<{
    behavior: ByteIdleBehavior;
    nonce: number;
  } | null>(null);

  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);
  const setSoundEnabled = useSettingsStore((s) => s.setSoundEnabled);

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  const toggleTheme = () => {
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    setBodyPose('cambio_tema');
    setBubbleText(getByteMessageForPose('cambio_tema'));
    byteAudio.playForPose('cambio_tema');
  };

  const selectPose = (pose: ByteBodyPose) => {
    setBodyPose(pose);
    setBubbleText(getByteMessageForPose(pose));
    byteAudio.playForPose(pose);
  };

  const toggleAccessory = (acc: ByteAccessory) => {
    setAccessories((prev) =>
      prev.includes(acc) ? prev.filter((item) => item !== acc) : [...prev, acc]
    );
  };

  const activeMeta = BYTE_ANIMATION_CATALOG.find((s) => s.id === bodyPose);

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--text-primary)] px-4 py-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-secondary)]">
              Etapa 2 · Catálogo de 45 animaciones + sonido + contexto · /byte-lab
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Laboratorio de Byte ({BYTE_ANIMATION_CATALOG.length} animaciones)
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex items-center gap-2 px-3 py-2 min-h-[44px] rounded-[var(--radius-sm)] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] text-xs font-extrabold"
              aria-label={`Rendimiento: ${fps} FPS`}
            >
              <Activity
                className={`w-4 h-4 ${
                  fps >= 55 ? 'text-[var(--semantic-success)]' : 'text-[var(--action-primary)]'
                }`}
                aria-hidden="true"
              />
              <span className="font-mono">{fps} FPS</span>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => setSoundEnabled(!soundEnabled)}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundEnabled ? 'Voz Byte: Sí' : 'Silenciada'}</span>
            </Button>

            <Button variant="secondary" size="sm" onClick={toggleTheme}>
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{isDark ? 'Claro' : 'Oscuro'}</span>
            </Button>

            <Button
              variant={followCursor ? 'violet' : 'secondary'}
              size="sm"
              onClick={() => setFollowCursor((v) => !v)}
            >
              <MousePointer2 className="w-4 h-4" />
              <span>Atención</span>
            </Button>

            {onBack && (
              <Button variant="primary" size="sm" onClick={onBack}>
                Volver
              </Button>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Sticky Stage: Byte + Speech Bubble + Slow-motion & Layer controls */}
          <div className="lg:col-span-5 lg:sticky lg:top-4 space-y-4">
            <Card variant="elevated" className="p-5 flex flex-col items-center gap-3.5">
              <div className="w-full flex items-center justify-between text-xs font-extrabold text-[var(--text-secondary)]">
                <span>
                  {activeMeta ? `#${activeMeta.number} ${activeMeta.label}` : 'Neutral (Idle)'}
                </span>
                {bodyPose === 'neutral' && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)]">
                    Idle: {currentIdle}
                  </span>
                )}
              </div>

              <ByteSpeechBubble text={bubbleText} className="w-full text-center" />

              <div className="w-full flex items-center justify-center py-2 rounded-[var(--radius-md)] bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                <Byte
                  bodyPose={bodyPose}
                  faceExpression={faceExpression}
                  accessories={accessories}
                  followCursor={followCursor}
                  timeScale={timeScale}
                  paused={paused}
                  stepFrameToken={stepFrameToken}
                  idleTrigger={idleTrigger}
                  size={270}
                  onFps={setFps}
                  onIdleChange={setCurrentIdle}
                  onInteraction={(kind) => setBubbleText(getByteMessageForPose(kind))}
                />
              </div>

              <p className="text-xs text-[var(--text-secondary)] text-center">
                {activeMeta?.description ??
                  'Prueba tocar, doble toque, mantener pulsado o arrastrar a Byte.'}
              </p>

              {/* Time-scale & frame stepper */}
              <div className="w-full p-3.5 rounded-[var(--radius-md)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] space-y-2.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="time-scale-slider" className="text-xs font-extrabold">
                    Velocidad / Cuadro por cuadro
                  </label>
                  <span className="font-mono text-xs font-extrabold">{timeScale.toFixed(2)}x</span>
                </div>
                <input
                  id="time-scale-slider"
                  type="range"
                  min={0.1}
                  max={1.5}
                  step={0.05}
                  value={timeScale}
                  onChange={(e) => setTimeScale(Number(e.target.value))}
                  className="w-full accent-[var(--brand-secondary)] cursor-pointer"
                />
                <div className="flex flex-wrap gap-1.5">
                  <Button
                    variant={paused ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setPaused((v) => !v)}
                  >
                    {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    <span>{paused ? 'Reanudar' : 'Pausar'}</span>
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={!paused}
                    onClick={() => setStepFrameToken((n) => n + 1)}
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    <span>+1 cuadro</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setBubbleText(getContextualByteMessage({ daysAway: 4 }))}
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Saludo</span>
                  </Button>
                </div>
              </div>

              {/* Quick Layer 2 (Face) & Layer 3 (Accessories) */}
              <div className="w-full space-y-2 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {BYTE_ACCESSORY_OPTIONS.map((acc) => {
                    const active = accessories.includes(acc.id);
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => toggleAccessory(acc.id)}
                        aria-pressed={active}
                        className={[
                          'px-2.5 py-1.5 min-h-[36px] rounded-[var(--radius-sm)] border text-xs font-extrabold cursor-pointer',
                          active
                            ? 'bg-[var(--action-primary)] text-[var(--action-primary-text)] border-[var(--action-primary)]'
                            : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
                        ].join(' ')}
                      >
                        {acc.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-1">
                  {BYTE_FACE_OPTIONS.map((opt) => {
                    const active = faceExpression === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFaceExpression(opt.id)}
                        className={[
                          'px-2 py-1 min-h-[32px] rounded-lg text-[11px] font-bold cursor-pointer',
                          active
                            ? 'bg-[var(--brand-secondary)] text-white'
                            : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)]',
                        ].join(' ')}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Card>
          </div>

          {/* Right: All 45+ animations grouped by category + Idle behaviors */}
          <div className="lg:col-span-7 space-y-4">
            {CATEGORIES.map((cat) => {
              const items = BYTE_ANIMATION_CATALOG.filter((a) => a.category === cat);
              return (
                <Card key={cat} className="p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
                      {BYTE_CATEGORY_LABELS[cat]}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setBodyPose('neutral')}
                      className="text-[11px] font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer min-h-[32px] px-2"
                    >
                      Volver a neutral
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {items.map((item) => {
                      const active = bodyPose === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectPose(item.id)}
                          aria-pressed={active}
                          className={[
                            'px-2.5 py-2 min-h-[44px] rounded-[var(--radius-sm)] border-2 text-xs font-extrabold cursor-pointer transition-all text-left leading-tight',
                            active
                              ? 'bg-[var(--brand-primary)] text-[var(--brand-primary-text)] border-[var(--brand-primary)] border-b-4 border-b-[var(--brand-primary-depth)]'
                              : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]',
                          ].join(' ')}
                        >
                          <span className="opacity-65 mr-1">{item.number}.</span>
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </Card>
              );
            })}

            <Card variant="tinted" className="p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--brand-secondary)]" aria-hidden="true" />
                <h2 className="text-sm font-extrabold">Comportamientos de reposo (Idle)</h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {BYTE_IDLE_OPTIONS.map((idle) => (
                  <button
                    key={idle.id}
                    type="button"
                    onClick={() => {
                      setBodyPose('neutral');
                      setIdleTrigger({ behavior: idle.id, nonce: Date.now() });
                    }}
                    className="px-3 py-1.5 min-h-[36px] rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {idle.label}
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
