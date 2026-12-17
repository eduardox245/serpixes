import { useEffect, useRef } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView, keymap, lineNumbers, placeholder as cmPlaceholder } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { defaultHighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { python } from '@codemirror/lang-python';
import { javascript } from '@codemirror/lang-javascript';
import { html } from '@codemirror/lang-html';
import { sql } from '@codemirror/lang-sql';
import type { SupportedLanguage } from '../schema';

interface CodeMirrorEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: SupportedLanguage;
  readOnly?: boolean;
  placeholder?: string;
  minHeight?: string;
}

function getLanguageExtension(language: SupportedLanguage) {
  switch (language) {
    case 'python':
      return python();
    case 'javascript':
      return javascript();
    case 'typescript':
      return javascript({ typescript: true });
    case 'html':
      return html();
    case 'sql':
      return sql();
    default:
      return [];
  }
}

const editorTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#0f172a',
      color: '#e2e8f0',
      fontSize: '0.92rem',
      fontFamily: 'var(--font-mono)',
      borderRadius: '0.875rem',
    },
    '.cm-content': {
      padding: '14px 12px',
      caretColor: '#38bdf8',
    },
    '.cm-gutters': {
      backgroundColor: '#0b1120',
      color: '#64748b',
      borderRight: '1px solid #1e293b',
      borderTopLeftRadius: '0.875rem',
      borderBottomLeftRadius: '0.875rem',
    },
    '.cm-activeLine': {
      backgroundColor: 'rgba(59, 130, 246, 0.08)',
    },
    '.cm-focused': {
      outline: 'none',
    },
  },
  { dark: true }
);

export function CodeMirrorEditor({
  value,
  onChange,
  language,
  readOnly = false,
  placeholder = 'Escribe tu código aquí...',
  minHeight = '140px',
}: CodeMirrorEditorProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        history(),
        keymap.of([...defaultKeymap, ...historyKeymap]),
        syntaxHighlighting(defaultHighlightStyle),
        getLanguageExtension(language),
        editorTheme,
        cmPlaceholder(placeholder),
        EditorState.readOnly.of(readOnly),
        EditorView.lineWrapping,
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({ state, parent: host });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [language, readOnly, placeholder]);

  // Sync external resets (e.g., switching exercise or pressing Try Again)
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== value) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value },
      });
    }
  }, [value]);

  return (
    <div
      className="rounded-[var(--radius-md)] overflow-hidden border-2 border-[var(--border-subtle)] focus-within:border-[var(--brand-primary)] transition-colors"
      style={{ minHeight }}
    >
      <div ref={hostRef} aria-label="Editor de código" />
    </div>
  );
}
