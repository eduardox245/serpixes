import { useState } from 'react';
import {
  Activity,
  Moon,
  MousePointer2,
  Pause,
  Play,
  SkipForward,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import {
  BYTE_ACCESSORY_OPTIONS,
  BYTE_FACE_OPTIONS,
  BYTE_IDLE_OPTIONS,
  STAGE1_BYTE_STATES,
  type ByteAccessory,
  type ByteBodyPose,
  type ByteFaceExpression,
  type ByteIdleBehavior,
} from '@/shared/byte/types';
import { Byte } from '@/shared/components/Byte';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';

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
  const [idleTrigger, setIdleTrigger] = useState<{
    behavior: ByteIdleBehavior;
    nonce: number;
  } | null>(null);

  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  const toggleTheme = () => {
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  const toggleAccessory = (acc: ByteAccessory) => {
    setAccessories((prev) =>
      prev.includes(acc) ? prev.filter((item) => item !== acc) : [...prev, acc]
    );
  };

  const activeStateMeta = STAGE1_BYTE_STATES.find((s) => s.id === bodyPose);

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--text-primary)] px-4 py-6 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Bar: Title + FPS meter + Theme toggle */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-secondary)]">
              Etapa 1 · Rig Procedural (16 segmentos) · /byte-lab
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Laboratorio del Rig de Byte
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Live FPS Meter */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-[var(--radius-sm)] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] text-xs font-extrabold"
              aria-label={`Rendimiento: ${fps} cuadros por segundo`}
            >
              <Activity
                className={`w-4 h-4 ${
                  fps >= 55 ? 'text-[var(--semantic-success)]' : 'text-[var(--action-primary)]'
                }`}
                aria-hidden="true"
              />
              <span className="font-mono">{fps} FPS</span>
            </div>

            <Button variant="secondary" size="sm" onClick={toggleTheme}>
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{isDark ? 'Modo claro' : 'Modo oscuro'}</span>
            </Button>

            <Button
              variant={followCursor ? 'violet' : 'secondary'}
              size="sm"
              onClick={() => setFollowCursor((v) => !v)}
            >
              <MousePointer2 className="w-4 h-4" />
              <span>Atención: {followCursor ? 'Cursor' : 'Fija'}</span>
            </Button>

            {onBack && (
              <Button variant="primary" size="sm" onClick={onBack}>
                Volver a la app
              </Button>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Big Byte Stage + Slow-motion & Frame-by-frame controls */}
          <div className="lg:col-span-6 space-y-4">
            <Card variant="elevated" className="p-6 flex flex-col items-center gap-4">
              <div className="w-full flex items-center justify-between text-xs font-extrabold text-[var(--text-secondary)]">
                <span>
                  Estado: <strong className="text-[var(--brand-primary)]">{activeStateMeta?.label}</strong>
                </span>
                {bodyPose === 'neutral' && (
                  <span className="px-2.5 py-1 rounded-full bg-[var(--brand-secondary-soft)] text-[var(--brand-secondary)]">
                    Idle: {currentIdle}
                  </span>
                )}
              </div>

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
                  size={300}
                  onFps={setFps}
                  onIdleChange={setCurrentIdle}
                />
              </div>

              <p className="text-xs text-[var(--text-secondary)] text-center">
                {activeStateMeta?.description} · Mueve el cursor alrededor o toca a Byte para ver reacciones.
              </p>

              {/* Time-scale slider + Pause / Frame-by-frame inspection */}
              <div className="w-full p-4 rounded-[var(--radius-md)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="time-scale-slider" className="text-xs font-extrabold">
                    Velocidad de tiempo (cuadro por cuadro)
                  </label>
                  <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)]">
                    {timeScale.toFixed(2)}x
                  </span>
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

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant={paused ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setPaused((v) => !v)}
                  >
                    {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    <span>{paused ? 'Reanudar' : 'Pausar'}</span>
                  </Button>

                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={!paused}
                    onClick={() => setStepFrameToken((n) => n + 1)}
                  >
                    <SkipForward className="w-4 h-4" />
                    <span>+1 cuadro</span>
                  </Button>

                  <Button variant="ghost" size="sm" onClick={() => setTimeScale(0.25)}>
                    0.25x lento
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setTimeScale(1)}>
                    1.0x normal
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Right: 3-Layer Controls (Body Pose, Face Expression, Accessories, Idle Behaviors) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Layer 1: Body Pose (8 Stage-1 States) */}
            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
                  Capa 1 · Cuerpo (8 estados)
                </h2>
                <span className="text-[11px] font-bold text-[var(--text-muted)]">
                  Spline 16 seg + física
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {STAGE1_BYTE_STATES.map((item) => {
                  const active = bodyPose === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setBodyPose(item.id)}
                      aria-pressed={active}
                      className={[
                        'px-3 py-2.5 min-h-[44px] rounded-[var(--radius-sm)] border-2 text-xs font-extrabold cursor-pointer transition-all',
                        active
                          ? 'bg-[var(--brand-primary)] text-[var(--brand-primary-text)] border-[var(--brand-primary)] border-b-4 border-b-[var(--brand-primary-depth)]'
                          : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]',
                      ].join(' ')}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* Layer 2: Independent Face Expression */}
            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[var(--brand-secondary)]">
                  Capa 2 · Cara independiente
                </h2>
                <span className="text-[11px] font-bold text-[var(--text-muted)]">
                  Combina con cualquier pose
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {BYTE_FACE_OPTIONS.map((opt) => {
                  const active = faceExpression === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFaceExpression(opt.id)}
                      aria-pressed={active}
                      className={[
                        'px-3 py-2 min-h-[40px] rounded-[var(--radius-sm)] border-2 text-xs font-extrabold cursor-pointer transition-all',
                        active
                          ? 'bg-[var(--brand-secondary)] text-[var(--brand-secondary-text)] border-[var(--brand-secondary)] border-b-4 border-b-[var(--brand-secondary-depth)]'
                          : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]',
                      ].join(' ')}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* Layer 3: Layered Accessories */}
            <Card className="p-5 space-y-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[var(--action-primary)]">
                Capa 3 · Accesorios en capas
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {BYTE_ACCESSORY_OPTIONS.map((acc) => {
                  const active = accessories.includes(acc.id);
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => toggleAccessory(acc.id)}
                      aria-pressed={active}
                      className={[
                        'px-3 py-2.5 min-h-[44px] rounded-[var(--radius-sm)] border-2 text-xs font-extrabold cursor-pointer transition-all',
                        active
                          ? 'bg-[var(--action-primary)] text-[var(--action-primary-text)] border-[var(--action-primary)] border-b-4 border-b-[var(--action-primary-depth)]'
                          : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]',
                      ].join(' ')}
                    >
                      {acc.label}
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* Varied Organic Idle Behaviors tester */}
            <Card variant="tinted" className="p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--brand-secondary)]" aria-hidden="true" />
                <h2 className="text-sm font-extrabold">
                  Comportamientos de reposo (Idle variados)
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {BYTE_IDLE_OPTIONS.map((idle) => {
                  const active = bodyPose === 'neutral' && currentIdle === idle.id;
                  return (
                    <button
                      key={idle.id}
                      type="button"
                      onClick={() => {
                        setBodyPose('neutral');
                        setIdleTrigger({ behavior: idle.id, nonce: Date.now() });
                      }}
                      className={[
                        'px-3 py-1.5 min-h-[38px] rounded-full border text-xs font-bold cursor-pointer transition-colors',
                        active
                          ? 'bg-[var(--brand-secondary)] text-white border-[var(--brand-secondary)]'
                          : 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]',
                      ].join(' ')}
                    >
                      {idle.label}
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
