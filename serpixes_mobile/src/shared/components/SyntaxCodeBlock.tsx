import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Terminal } from 'lucide-react-native';
import { UI_COLORS } from '../theme/tokens';

interface Token {
  text: string;
  type: 'plain' | 'keyword' | 'builtin' | 'string' | 'number' | 'comment' | 'tag';
}

const KEYWORDS = new Set([
  'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or',
  'import', 'from', 'as', 'class', 'pass', 'break', 'continue', 'try', 'except',
  'True', 'False', 'None', 'const', 'let', 'var', 'function', 'async', 'await',
  'new', 'export', 'default', 'true', 'false', 'null', 'undefined', 'typeof',
  'SELECT', 'FROM', 'WHERE', 'ORDER', 'BY', 'DESC', 'ASC', 'INSERT', 'INTO',
  'VALUES', 'UPDATE', 'SET', 'DELETE', 'JOIN', 'ON', 'GROUP', 'LIMIT', 'CREATE',
  'TABLE', 'AND', 'OR', 'NOT', 'AS', 'GET', 'POST', 'PUT', 'PATCH', 'DELETE',
]);

const BUILTINS = new Set([
  'print', 'len', 'range', 'input', 'int', 'str', 'float', 'list', 'dict',
  'console', 'log', 'Math', 'JSON', 'parse', 'stringify', 'Array', 'Object',
  'app', 'req', 'res', 'status', 'json', 'send', 'db', 'find', 'findOne',
  'insertOne', 'updateOne', 'deleteOne', 'countDocuments', 'COUNT', 'SUM', 'AVG',
]);

const TOKEN_COLORS: Record<Token['type'], string> = {
  plain: UI_COLORS.violetBg,
  keyword: UI_COLORS.violetSoft,
  builtin: UI_COLORS.sky,
  string: UI_COLORS.mintSoft,
  number: UI_COLORS.gold,
  comment: UI_COLORS.inkSubtle,
  tag: UI_COLORS.pinkSoft,
};

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  const regex =
    /(#.*$|\/\/.*$|--.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[a-zA-Z][a-zA-Z0-9-]*|\/?>|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), type: 'plain' });
    }
    const word = match[0];
    let type: Token['type'] = 'plain';
    if (word.startsWith('#') || word.startsWith('//') || word.startsWith('--')) {
      type = 'comment';
    } else if (word.startsWith('"') || word.startsWith("'") || word.startsWith('`')) {
      type = 'string';
    } else if (word.startsWith('<') || word === '>' || word === '/>') {
      type = 'tag';
    } else if (/^\d/.test(word)) {
      type = 'number';
    } else if (KEYWORDS.has(word)) {
      type = 'keyword';
    } else if (BUILTINS.has(word)) {
      type = 'builtin';
    }
    tokens.push({ text: word, type });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), type: 'plain' });
  }
  return tokens;
}

export function SyntaxHighlightedLine({ code }: { code: string }) {
  const tokens = useMemo(() => tokenizeLine(code), [code]);
  return (
    <Text style={styles.codeLineText}>
      {tokens.map((tok, i) => (
        <Text key={i} style={{ color: TOKEN_COLORS[tok.type] }}>
          {tok.text}
        </Text>
      ))}
    </Text>
  );
}

interface SyntaxCodeBlockProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
  showHeader?: boolean;
}

export function SyntaxCodeBlock({
  code,
  language,
  showLineNumbers = true,
  showHeader = true,
}: SyntaxCodeBlockProps) {
  const lines = useMemo(() => code.replace(/\r\n/g, '\n').split('\n'), [code]);

  return (
    <View style={styles.ideFrame}>
      {showHeader && (
        <View style={styles.ideHeader}>
          <View style={styles.dotsRow}>
            <View style={[styles.dot, { backgroundColor: UI_COLORS.macRed }]} />
            <View style={[styles.dot, { backgroundColor: UI_COLORS.macYellow }]} />
            <View style={[styles.dot, { backgroundColor: UI_COLORS.macGreen }]} />
          </View>
          <Text style={styles.langLabel}>{(language || 'código').toUpperCase()}</Text>
        </View>
      )}
      <View style={styles.codeBody}>
        {lines.map((line, idx) => (
          <View key={idx} style={styles.codeRow}>
            {showLineNumbers && (
              <Text style={styles.lineNum}>{idx + 1}</Text>
            )}
            <View style={styles.lineContent}>
              <SyntaxHighlightedLine code={line || ' '} />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

interface TerminalConsoleBoxProps {
  output: string;
  passed?: boolean | null;
  title?: string;
}

export function TerminalConsoleBox({
  output,
  passed = null,
  title = 'salida >',
}: TerminalConsoleBoxProps) {
  const borderColor =
    passed === true ? UI_COLORS.mint : passed === false ? UI_COLORS.macRed : UI_COLORS.surfaceVioletAlt;

  return (
    <View style={[styles.terminalFrame, { borderColor }]}>
      <View style={styles.terminalHeader}>
        <View style={styles.terminalTitleRow}>
          <Terminal size={13} color={UI_COLORS.sky} />
          <Text style={styles.terminalTitle}>{title}</Text>
        </View>
        {passed !== null && (
          <View
            style={[
              styles.statusPill,
              {
                backgroundColor: passed
                  ? 'rgba(25, 227, 160, 0.16)'
                  : 'rgba(255, 94, 126, 0.16)',
              },
            ]}
          >
            <Text
              style={[
                styles.statusPillText,
                { color: passed ? UI_COLORS.mint : UI_COLORS.macRed },
              ]}
            >
              {passed ? 'CORRECTO' : 'REVISAR'}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.terminalBody}>
        <Text style={styles.terminalText}>{output}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ideFrame: {
    borderRadius: 16,
    backgroundColor: UI_COLORS.bgNavyDeep,
    borderWidth: 1.5,
    borderColor: UI_COLORS.surfaceVioletAlt,
    overflow: 'hidden',
  },
  ideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: UI_COLORS.bgSlateDeep,
    borderBottomWidth: 1,
    borderBottomColor: UI_COLORS.surfaceViolet,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  langLabel: {
    color: UI_COLORS.inkLavenderMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  codeBody: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    gap: 3,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  lineNum: {
    width: 24,
    fontFamily: 'monospace',
    fontSize: 12.5,
    lineHeight: 20,
    color: UI_COLORS.borderVioletSoft,
    textAlign: 'right',
    marginRight: 10,
  },
  lineContent: {
    flex: 1,
  },
  codeLineText: {
    fontFamily: 'monospace',
    fontSize: 13.5,
    lineHeight: 20,
    fontWeight: '600',
  },
  terminalFrame: {
    borderRadius: 16,
    backgroundColor: UI_COLORS.bgSlateDeep,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  terminalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: UI_COLORS.inkDark,
    borderBottomWidth: 1,
    borderBottomColor: UI_COLORS.surfaceViolet,
  },
  terminalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  terminalTitle: {
    fontFamily: 'monospace',
    fontSize: 11.5,
    fontWeight: '800',
    color: UI_COLORS.indigoSoft,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 99,
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  terminalBody: {
    padding: 12,
  },
  terminalText: {
    fontFamily: 'monospace',
    fontSize: 13,
    lineHeight: 19,
    color: UI_COLORS.violetBg,
  },
});
