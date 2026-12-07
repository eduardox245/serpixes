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
} from 'lucide-react';
import { ExecutionResult, LevelNode, WorldDef } from '../types/game';
import { CHARACTERS } from '../data/characters';
import { CodeEditor } from '../components/CodeEditor';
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
            background: 'rgba(56, 189, 248, 0.12)',
            color: '#bae6fd',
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

  useEffect(() => {
    setHintOpen(false);
    setRevealedHints(1);
    setConsoleTab(level.language === 'html' ? 'preview' : 'console');
  }, [level.id, level.language]);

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

  return (
    <div className="lesson-shell">
      {/* Minimal Lesson Sub-Header */}
      <div className="lesson-subbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button className="btn btn-ghost" onClick={onBackToMap} style={{ padding: '6px 10px' }}>
            <ArrowLeft size={16} /> Volver al mapa
          </button>
          <span style={{ color: 'rgba(148,163,184,0.3)' }}>|</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="pixel-label" style={{ fontSize: 11, color: course.accentColor }}>
              {String(level.order).padStart(2, '0')}
            </span>
            <span style={{ fontSize: 15.5, fontWeight: 700, color: '#f8fafc' }}>{level.title}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {isCompleted && (
            <span style={{ fontSize: 13.5, fontWeight: 600, color: '#34d399', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={16} /> Completada
            </span>
          )}
        </div>
      </div>

      {/* ONLY Two Spacious Main Areas */}
      <div className="lesson-split">
        {/* LEFT AREA: Theory, Example, Objectives & Success Card */}
        <article className="lesson-reading-pane">
          <div style={{ maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 26 }}>
            {/* Context / Story */}
            <div>
              <div className="pixel-label" style={{ fontSize: 10, color: course.accentColor, marginBottom: 10 }}>
                {course.name.toUpperCase()} • LECCIÓN {level.order}
              </div>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: '#f8fafc', lineHeight: 1.25, marginBottom: 14 }}>
                {level.title}
              </h1>
              <p className="lesson-prose">{renderRichText(level.story)}</p>
            </div>

            {/* Theory & Example */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9' }}>Concepto clave</h2>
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
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-soft)',
                borderRadius: 14,
                padding: '20px 22px',
              }}
            >
              <h2 style={{ fontSize: 17, fontWeight: 700, color: '#f8fafc', marginBottom: 12 }}>
                Qué debes hacer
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

            {/* Clear Success Card when Passed */}
            {result?.allPassed && (
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(52, 211, 153, 0.4)',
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
                  Tu solución superó todas las pruebas. Ganaste +{level.xpReward} XP.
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

        {/* RIGHT AREA: Wide Code Editor + Clean Console/Preview Below */}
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

          {/* Clean Console / Live Preview */}
          <div className="console-pane">
            <div
              style={{
                height: 40,
                padding: '0 16px',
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

            <div style={{ flex: 1, overflowY: 'auto', padding: '14px 18px' }}>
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
                    background: '#0b0f19',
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
                        background: '#090d16',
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

      {/* Dismissible Hint Modal (ONLY visible when user clicks "Pista") */}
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
                  src={CHARACTERS.kael.portrait}
                  alt="Kael"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    objectFit: 'cover',
                    imageRendering: 'pixelated',
                    border: '1px solid var(--border-strong)',
                  }}
                />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Lightbulb size={16} color="#fbbf24" /> Pista de Kael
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
