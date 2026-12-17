import React, { useState } from 'react';
import { Plus, Save, Trash2, Terminal, Eye } from 'lucide-react';
import { ExecutionResult, LanguageId, SandboxProject } from '../types/game';
import { CodeEditor } from '../components/CodeEditor';
import { executeCode } from '../engine/localRunner';
import { sfx } from '../audio/sfx';

interface SandboxViewProps {
  projects: SandboxProject[];
  theme: string;
  onSaveProjects: (projects: SandboxProject[]) => void;
}

const TEMPLATES: Record<LanguageId, string> = {
  python: `# Práctica libre en Python 3\nfor i in range(1, 5):\n    print(f"Hola desde NEONBYTE #{i}")\n`,
  javascript: `// Práctica libre en JavaScript\nconst lenguajes = ["Python", "HTML", "CSS", "JavaScript"];\nconsole.log("Aprendiendo:", lenguajes.join(", "));\n`,
  logic: `// Práctica de lógica\nconst sumar = (a, b) => a + b;\nconsole.log("Resultado:", sumar(12, 30));\n`,
  html: `<style>\n  body { background: #0d111c; color: #f1f5f9; font-family: sans-serif; padding: 28px; }\n  .card { background: #141a29; border: 1px solid rgba(148,163,184,0.2); border-radius: 12px; padding: 20px; max-width: 360px; }\n</style>\n<div class="card">\n  <h2>Mi práctica libre</h2>\n  <p>Edita este HTML y CSS y mira el resultado en vivo.</p>\n</div>\n`,
  sql: `-- Práctica libre en SQLite\nCREATE TABLE cursos (nombre TEXT, lecciones INTEGER);\nINSERT INTO cursos VALUES ('Python', 6), ('HTML & CSS', 5);\nSELECT * FROM cursos;\n`,
};

export const SandboxView: React.FC<SandboxViewProps> = ({
  projects,
  theme,
  onSaveProjects,
}) => {
  const [activeId, setActiveId] = useState<string>(projects[0]?.id || 'default');
  const active = projects.find((p) => p.id === activeId) || projects[0];
  const [name, setName] = useState<string>(active?.name || 'Mi experimento');
  const [language, setLanguage] = useState<LanguageId>(active?.language || 'python');
  const [code, setCode] = useState<string>(active?.code || TEMPLATES.python);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [tab, setTab] = useState<'console' | 'preview'>('console');
  const [savedNotice, setSavedNotice] = useState(false);

  const selectProject = (proj: SandboxProject) => {
    setActiveId(proj.id);
    setName(proj.name);
    setLanguage(proj.language);
    setCode(proj.code);
    setResult(null);
    setTab(proj.language === 'html' ? 'preview' : 'console');
  };

  const createNew = (lang: LanguageId) => {
    const newProj: SandboxProject = {
      id: `sb_${Date.now()}`,
      name: `Proyecto ${lang.toUpperCase()}`,
      language: lang,
      code: TEMPLATES[lang],
      updatedAt: new Date().toLocaleDateString(),
    };
    const next = [newProj, ...projects];
    onSaveProjects(next);
    selectProject(newProj);
  };

  const saveCurrent = () => {
    const exists = projects.some((p) => p.id === activeId);
    const updated: SandboxProject = {
      id: exists ? activeId : `sb_${Date.now()}`,
      name: name.trim() || 'Sin título',
      language,
      code,
      updatedAt: new Date().toLocaleTimeString(),
    };
    const next = exists ? projects.map((p) => (p.id === activeId ? updated : p)) : [updated, ...projects];
    onSaveProjects(next);
    setActiveId(updated.id);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const deleteProj = (id: string) => {
    const next = projects.filter((p) => p.id !== id);
    onSaveProjects(next);
    if (next[0]) selectProject(next[0]);
  };

  const runSandbox = async () => {
    setRunning(true);
    sfx.playRun();
    try {
      const res = await executeCode({ language, code, tests: [] });
      setResult(res);
      if (res.ok) sfx.playSuccess();
      else sfx.playError();
    } finally {
      setRunning(false);
    }
  };

  return (
    <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '290px 1fr', minHeight: 0, overflow: 'hidden' }}>
      {/* Arcane Cyber-Dungeon Projects Sidebar */}
      <aside
        style={{
          background: '#110f1d',
          borderRight: '2px solid var(--border-soft)',
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          minHeight: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="pixel-label" style={{ fontSize: 11, color: '#00F0FF' }}>PROYECTOS</h2>
          <button className="btn btn-primary" style={{ padding: '6px 11px', fontSize: 12.5 }} onClick={() => createNew(language)}>
            <Plus size={14} /> Nuevo
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(['python', 'javascript', 'html', 'sql'] as LanguageId[]).map((lang) => (
            <button
              key={lang}
              className={`nav-link ${language === lang ? 'active' : ''}`}
              style={{ fontSize: 12.5, padding: '5px 10px' }}
              onClick={() => {
                setLanguage(lang);
                setCode(TEMPLATES[lang]);
                setResult(null);
                setTab(lang === 'html' ? 'preview' : 'console');
              }}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre del proyecto..."
            style={{
              flex: 1,
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-soft)',
              borderRadius: 8,
              padding: '8px 10px',
              color: '#f8fafc',
              fontSize: 14,
            }}
          />
          <button className="btn btn-outline" onClick={saveCurrent} title="Guardar proyecto" style={{ padding: '8px 10px' }}>
            <Save size={15} color={savedNotice ? '#34d399' : '#cbd5e1'} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {projects.map((p) => (
            <div
              key={p.id}
              onClick={() => selectProject(p)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '11px 12px',
                borderRadius: 10,
                background: p.id === activeId ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                border: p.id === activeId ? '1px solid var(--border-strong)' : '1px solid var(--border-soft)',
                cursor: 'pointer',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#f8fafc', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {p.name}
                </div>
                <div style={{ fontSize: 12, color: '#94a3b8' }}>
                  {p.language.toUpperCase()} • {p.updatedAt}
                </div>
              </div>
              {projects.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteProj(p.id);
                  }}
                  className="window-btn close"
                  title="Eliminar proyecto"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* Spacious Editor + Console */}
      <div className="lesson-workspace-pane" style={{ gridTemplateRows: '1fr 235px' }}>
        <CodeEditor
          code={code}
          language={language}
          theme={theme}
          running={running}
          fileLabel={`practica.${language === 'python' ? 'py' : language === 'html' ? 'html' : language === 'sql' ? 'sql' : 'js'}`}
          onChange={setCode}
          onRun={runSandbox}
          onReset={() => setCode(TEMPLATES[language])}
        />

        <div className="console-pane">
          <div
            style={{
              height: 40,
              padding: '0 16px',
              borderBottom: '1px solid var(--border-soft)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <button
              className={`nav-link ${tab === 'console' ? 'active' : ''}`}
              style={{ fontSize: 13, padding: '4px 10px' }}
              onClick={() => setTab('console')}
            >
              <Terminal size={14} /> Consola
            </button>
            {language === 'html' && (
              <button
                className={`nav-link ${tab === 'preview' ? 'active' : ''}`}
                style={{ fontSize: 13, padding: '4px 10px' }}
                onClick={() => setTab('preview')}
              >
                <Eye size={14} /> Vista previa
              </button>
            )}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '14px 18px' }}>
            {tab === 'preview' && language === 'html' ? (
              <iframe
                title="Vista previa"
                sandbox="allow-scripts"
                srcDoc={code}
                style={{ width: '100%', height: '100%', minHeight: 165, border: '1px solid var(--border-soft)', borderRadius: 10 }}
              />
            ) : !result ? (
              <div style={{ fontSize: 14.5, color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                Pulsa "Ejecutar" (o Ctrl + Enter) para correr tu código.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {result.stdout && (
                  <pre style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: '#e2e8f0', whiteSpace: 'pre-wrap' }}>
                    {result.stdout}
                  </pre>
                )}
                {result.stderr && (
                  <pre style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: '#fda4af', whiteSpace: 'pre-wrap' }}>
                    {result.stderr}
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
