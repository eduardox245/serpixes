import { Fragment } from 'react';

const TOKEN_REGEX =
  /(#[^\n]*|\/\/[^\n]*|f?"[^"\n]*"|f?'[^'\n]*'|\b(?:print|if|else|elif|for|in|while|def|return|True|False|None|const|let|var|function|SELECT|FROM|WHERE|ORDER|BY|AND|OR|LIMIT|INSERT|INTO|VALUES|CREATE|TABLE)\b|\b\d+(?:\.\d+)?\b|==|!=|<=|>=|[=+\-*/<>])/g;

const KEYWORDS = new Set([
  'print',
  'if',
  'else',
  'elif',
  'for',
  'in',
  'while',
  'def',
  'return',
  'True',
  'False',
  'None',
  'const',
  'let',
  'var',
  'function',
  'SELECT',
  'FROM',
  'WHERE',
  'ORDER',
  'BY',
  'AND',
  'OR',
  'LIMIT',
  'INSERT',
  'INTO',
  'VALUES',
  'CREATE',
  'TABLE',
]);

/**
 * Lightweight syntax highlighter for dark code blocks in interactive exercises.
 */
export function SyntaxCode({ code }: { code: string }) {
  const parts = code.split(TOKEN_REGEX);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith('#') || part.startsWith('//')) {
          return (
            <span key={idx} className="text-slate-500 italic">
              {part}
            </span>
          );
        }
        if (
          part.startsWith('"') ||
          part.startsWith("'") ||
          part.startsWith('f"') ||
          part.startsWith("f'")
        ) {
          return (
            <span key={idx} className="text-emerald-300">
              {part}
            </span>
          );
        }
        if (KEYWORDS.has(part)) {
          return (
            <span key={idx} className="text-sky-300 font-extrabold">
              {part}
            </span>
          );
        }
        if (/^\d+(?:\.\d+)?$/.test(part)) {
          return (
            <span key={idx} className="text-amber-300">
              {part}
            </span>
          );
        }
        if (/^(?:==|!=|<=|>=|[=+\-*/<>])$/.test(part)) {
          return (
            <span key={idx} className="text-orange-300 font-bold">
              {part}
            </span>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
