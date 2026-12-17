import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Lightbulb,
  X,
  Terminal,
  Eye,
  Sparkles,
} from 'lucide-react';
import { CharacterMood, ExecutionResult, HeroId, LevelNode, WorldDef } from '../types/game';
import { CHARACTERS } from '../data/characters';
import { getHeroById } from '../data/heroes';
import { CodeEditor } from '../components/CodeEditor';
import { BattleScene, BattleState } from '../components/BattleScene';
import { sfx } from '../audio/sfx';

function renderRichText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} style={{ color: '#f8fafc', fontWeight: 700 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9em',
            background: 'rgba(34, 211, 238, 0.12)',
            color: '#67e8f9',
            padding: '2px 6px',
            borderRadius: 6,
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

interface LessonViewProps {
  course: WorldDef;
  level: LevelNode;
  selectedHeroId?: HeroId;
  playerXp: number;
  courseProgressPct: number;
  hasNextLevel: boolean;
  isCompleted: boolean;
  code: string;
  theme: string;
  running: boolean;
  result: ExecutionResult | null;
  onBackToMap: () => void;
  onNextLevel: () => void;
  onCodeChange: (code: string) => void;
  onRun: () => void;
  onReset: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  course,
  level,
  selectedHeroId,
  playerXp,
  courseProgressPct,
  hasNextLevel,
  isCompleted,
  code,
  theme,
  running,
  result,
  onBackToMap,
  onNextLevel,
  onCodeChange,
  onRun,
  onReset,
}) => {
  const [hintOpen, setHintOpen] = useState(false);
  const [revealedHints, setRevealedHints] = useState(1);
  const [consoleTab, setConsoleTab] = useState<'console' | 'preview'>(
    level.language === 'html' ? 'preview' : 'console'
  );
  const [sparkState, setSparkState] = useState<'idle' | 'happy' | 'error'>('idle');

  useEffect(() => {
    setHintOpen(false);
    setRevealedHints(1);
    setSparkState('idle');
    setConsoleTab(level.language === 'html' ? 'preview' : 'console');
  }, [level.id, level.language]);

  // Trigger SparkBit reaction for ~1.2s whenever a new execution result arrives, then return to Idle
  useEffect(() => {
    if (!result) return;
    setSparkState(result.allPassed ? 'happy' : 'error');
    const timer = window.setTimeout(() => {
      setSparkState('idle');
    }, 1250);
    return () => window.clearTimeout(timer);
  }, [result]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && hintOpen) setHintOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hintOpen]);

  const fileExtension =
    level.language === 'python'
      ? 'py'
      : level.language === 'html'
      ? 'html'
      : level.language === 'sql'
      ? 'sql'
      : 'js';

  const openHintModal = () => {
    sfx.playHint();
    setHintOpen(true);
  };

  // Mentor / Rival expression state with smooth fade transitions
  const speaker = CHARACTERS[level.speaker] || CHARACTERS.kael;
  const mentorMood: CharacterMood = hintOpen
    ? 'thinking'
    : result?.allPassed
    ? 'happy'
    : 'normal';
  const moodBadge = speaker.moodBadges[mentorMood];

  const sparkSpriteSrc =
    sparkState === 'happy'
      ? './sprites/sparkbit_happy.svg'
      : sparkState === 'error'
      ? './sprites/sparkbit_error.svg'
      : './sprites/sparkbit_idle.svg';

  const battleState: BattleState = running
    ? 'charging'
    : result
    ? result.allPassed
      ? 'victory'
      : 'miss'
    : 'idle';

  return (
    <div className="lesson-shell">
      {/* Clean Lesson HUD: Logo/Back, Course & Lesson, Isometric Progress Bar, XP only (ZERO coins/gems) */}
      <div className="lesson-subbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
          <button className="btn btn-ghost" onClick={onBackToMap} style={{ padding: '6px 10px' }}>
            <ArrowLeft size={16} /> Mapa
          </button>
          <span style={{ color: 'rgba(148,163,184,0.28)' }}>|</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <span className="pixel-label" style={{ fontSize: 10, color: course.accentColor, flexShrink: 0 }}>
              {course.name.toUpperCase()}
            </span>
            <span style={{ color: '#64748b' }}>•</span>
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: '#f8fafc',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {level.order}. {level.title}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexShrink: 0 }}>
          {/* Animated Isometric Progress Bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="iso-progress-track" title={`Progreso del curso: ${courseProgressPct}%`}>
              <div className="iso-progress-fill" style={{ width: `${courseProgressPct}%` }} />
            </div>
            <span style={{ fontSize: 12.5, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>
              {courseProgressPct}%
            </span>
          </div>

          {/* Discreet Chosen Hero + Clean XP Counter */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '3px 11px 3px 6px',
              borderRadius: 9,
              background: 'rgba(34, 211, 238, 0.1)',
              border: '1px solid rgba(34, 211, 238, 0.3)',
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              fontWeight: 700,
              color: '#67e8f9',
            }}
          >
            <img
              src={getHeroById(selectedHeroId).sprite}
              alt={getHeroById(selectedHeroId).name}
              style={{ width: 24, height: 24, imageRendering: 'pixelated' }}
            />
            <Sparkles size={13} color="#22d3ee" />
            {playerXp} XP
          </div>
        </div>
      </div>

      {/* ONLY Two Spacious Main Areas */}
      <div className="lesson-split">
        {/* LEFT AREA: Theory with Corner Mentor Portrait (Mood Fade) + Objectives */}
        <article className="lesson-reading-pane">
          <div style={{ maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Theory Box with Mentor Portrait in Corner */}
            <div
              style={{
                background: 'linear-gradient(180deg, #12182c 0%, #0d1222 100%)',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                borderRadius: 16,
                padding: '24px 26px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  <div className="pixel-label" style={{ fontSize: 10, color: course.accentColor, marginBottom: 8 }}>
                    LECCIÓN {String(level.order).padStart(2, '0')}
                  </div>
                  <h1 style={{ fontSize: 24, fontWeight: 800, color: '#f8fafc', lineHeight: 1.25 }}>
                    {level.title}
                  </h1>
                </div>

                {/* Mentor Portrait with Mood Fade Transition */}
                <div
                  key={mentorMood}
                  className="mentor-portrait-corner"
                  style={{ borderColor: mentorMood === 'thinking' ? '#fbbf24' : speaker.accent }}
                  title={`${speaker.name} — ${moodBadge.label}`}
                >
                  <img
                    src={speaker.portrait}
                    alt={speaker.name}
                    style={{ filter: moodBadge.filter }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 2,
                      right: 2,
                      fontSize: 11,
                      background: 'rgba(7, 10, 20, 0.88)',
                      borderRadius: 5,
                      padding: '1px 4px',
                    }}
                  >
                    {moodBadge.emoji}
                  </span>
                </div>
              </div>

              <p className="lesson-prose">{renderRichText(level.story)}</p>
              <p className="lesson-prose">{renderRichText(level.theory.summary)}</p>

              <div style={{ marginTop: 4 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>
                  {level.theory.exampleTitle}
                </div>
                <pre className="lesson-code-example">{level.theory.exampleCode}</pre>
              </div>

              <ul
                style={{
                  paddingLeft: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  fontSize: 15.5,
                  color: '#94a3b8',
                  lineHeight: 1.65,
                }}
              >
                {level.theory.keyTakeaways.map((tip, i) => (
                  <li key={i}>{renderRichText(tip)}</li>
                ))}
              </ul>
            </div>

            {/* Objectives */}
            <div
              className="rpg-panel"
              style={{
                padding: '20px 22px',
                borderColor: 'var(--border-strong)',
              }}
            >
              <h2 className="pixel-label" style={{ fontSize: 11.5, color: '#FFB800', marginBottom: 14 }}>
                MISIÓN: QUÉ DEBES HACER
              </h2>
              <ol
                style={{
                  paddingLeft: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  fontSize: 16,
                  color: '#e2e8f0',
                  lineHeight: 1.65,
                }}
              >
                {level.objectives.map((obj, idx) => (
                  <li key={idx}>{renderRichText(obj)}</li>
                ))}
              </ol>
            </div>

            {/* 16-bit Full-Body Dungeon Combat Arena (236px tall, zero clipping!) */}
            <BattleScene
              courseId={course.id}
              level={level}
              heroId={getHeroById(selectedHeroId).id}
              accentColor={course.accentColor}
              state={battleState}
              isCompleted={isCompleted}
            />

            {/* Clear Success Card when Passed */}
            {result?.allPassed && (
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(52, 211, 153, 0.45)',
                  borderRadius: 14,
                  padding: '22px 24px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <CheckCircle2 size={22} color="#34d399" />
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: '#ecfdf5' }}>
                    ¡Reto completado!
                  </h3>
                </div>
                <p style={{ fontSize: 15.5, color: '#a7f3d0', marginBottom: 18, lineHeight: 1.55 }}>
                  Tu código superó todas las pruebas. Ganaste +{level.xpReward} XP.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {hasNextLevel && (
                    <button className="btn btn-success" onClick={onNextLevel}>
                      Siguiente lección <ArrowRight size={16} />
                    </button>
                  )}
                  <button className="btn btn-outline" onClick={onBackToMap}>
                    <ArrowLeft size={15} /> Volver al mapa
                  </button>
                </div>
              </div>
            )}
          </div>
        </article>

        {/* RIGHT AREA: Full-Height Neon Monaco Editor + Console with SparkBit */}
        <section className="lesson-workspace-pane">
          <CodeEditor
            code={code}
            language={level.language}
            theme={theme}
            running={running}
            fileLabel={`leccion_${level.order}.${fileExtension}`}
            onChange={onCodeChange}
            onRun={onRun}
            onReset={onReset}
            onHint={openHintModal}
          />

          {/* Clean Console / Live Preview with Floating SparkBit in Top-Right Corner */}
          <div className="console-pane" style={{ position: 'relative' }}>
            {/* Floating Animated SparkBit Companion Sprite */}
            <img
              src={sparkSpriteSrc}
              alt={`SparkBit (${sparkState})`}
              className={`sparkbit-floating ${sparkState}`}
            />

            <div
              style={{
                height: 40,
                padding: '0 90px 0 16px',
                borderBottom: '1px solid var(--border-soft)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  className={`nav-link ${consoleTab === 'console' ? 'active' : ''}`}
                  style={{ fontSize: 13, padding: '4px 10px' }}
                  onClick={() => setConsoleTab('console')}
                >
                  <Terminal size={14} /> Resultado
                </button>
                {level.language === 'html' && (
                  <button
                    className={`nav-link ${consoleTab === 'preview' ? 'active' : ''}`}
                    style={{ fontSize: 13, padding: '4px 10px' }}
                    onClick={() => setConsoleTab('preview')}
                  >
                    <Eye size={14} /> Vista previa
                  </button>
                )}
              </div>

              {result && (
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: result.allPassed ? '#34d399' : '#fb7185',
                  }}
                >
                  {result.allPassed
                    ? 'Todas las pruebas pasaron'
                    : `${result.testResults.filter((t) => t.passed).length} de ${result.testResults.length} pruebas pasaron`}
                </span>
              )}
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '14px 86px 14px 18px' }}>
              {consoleTab === 'preview' && level.language === 'html' ? (
                <iframe
                  title="Vista previa HTML/CSS"
                  sandbox="allow-scripts"
                  srcDoc={code}
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: 165,
                    border: '1px solid var(--border-soft)',
                    borderRadius: 10,
                    background: '#080b16',
                  }}
                />
              ) : !result ? (
                <div style={{ fontSize: 14.5, color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                  Pulsa "Ejecutar" (o Ctrl + Enter) para ver la salida de tu código aquí.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {result.stdout && (
                    <pre
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 14,
                        color: '#e2e8f0',
                        background: '#070a14',
                        border: '1px solid var(--border-soft)',
                        borderRadius: 10,
                        padding: '10px 14px',
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {result.stdout}
                    </pre>
                  )}

                  {result.stderr && (
                    <pre
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 14,
                        color: '#fecdd3',
                        background: 'rgba(225, 29, 72, 0.12)',
                        border: '1px solid rgba(251, 113, 133, 0.35)',
                        borderRadius: 10,
                        padding: '10px 14px',
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {result.stderr}
                    </pre>
                  )}

                  {result.testResults.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {result.testResults.map((t) => (
                        <div
                          key={t.id}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 10,
                            padding: '9px 12px',
                            borderRadius: 10,
                            background: t.passed
                              ? 'rgba(16, 185, 129, 0.08)'
                              : 'rgba(244, 63, 94, 0.08)',
                            border: `1px solid ${
                              t.passed ? 'rgba(52, 211, 153, 0.28)' : 'rgba(251, 113, 133, 0.28)'
                            }`,
                          }}
                        >
                          {t.passed ? (
                            <CheckCircle2 size={17} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                          ) : (
                            <XCircle size={17} color="#fb7185" style={{ flexShrink: 0, marginTop: 2 }} />
                          )}
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 600, color: '#f1f5f9' }}>{t.name}</div>
                            {!t.passed && (
                              <div style={{ fontSize: 13.5, color: '#fda4af', marginTop: 2 }}>
                                {t.feedback}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Dismissible Hint Modal */}
      {hintOpen && (
        <div className="clean-modal-backdrop" onClick={() => setHintOpen(false)}>
          <div className="clean-modal" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                padding: '18px 22px',
                borderBottom: '1px solid var(--border-soft)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img
                  src={speaker.portrait}
                  alt={speaker.name}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    objectFit: 'cover',
                    imageRendering: 'pixelated',
                    border: '2px solid #fbbf24',
                    filter: speaker.moodBadges.thinking.filter,
                  }}
                />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Lightbulb size={16} color="#fbbf24" /> Pista de {speaker.name.split(' ')[0]}
                  </div>
                  <div style={{ fontSize: 13, color: '#94a3b8' }}>
                    {revealedHints} de {level.hints.length} {level.hints.length === 1 ? 'pista' : 'pistas'}
                  </div>
                </div>
              </div>
              <button className="window-btn" onClick={() => setHintOpen(false)} aria-label="Cerrar pista">
                <X size={18} />
              </button>
            </div>

            <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: 14, overflowY: 'auto' }}>
              {level.hints.slice(0, revealedHints).map((hint, i) => (
                <div
                  key={i}
                  style={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-soft)',
                    borderRadius: 12,
                    padding: '16px 18px',
                    fontSize: 16,
                    color: '#e2e8f0',
                    lineHeight: 1.65,
                  }}
                >
                  {renderRichText(hint)}
                </div>
              ))}
            </div>

            <div
              style={{
                padding: '14px 22px',
                borderTop: '1px solid var(--border-soft)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              {revealedHints < level.hints.length ? (
                <button
                  className="btn btn-outline"
                  onClick={() => setRevealedHints((n) => Math.min(level.hints.length, n + 1))}
                >
                  Ver siguiente pista
                </button>
              ) : (
                <span style={{ fontSize: 13.5, color: '#94a3b8' }}>Has visto todas las pistas de esta lección.</span>
              )}
              <button className="btn btn-primary" onClick={() => setHintOpen(false)}>
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
