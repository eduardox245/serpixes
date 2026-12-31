import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Terminal } from 'lucide-react-native';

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
  plain: '#E9EDFF',
  keyword: '#C084FC',
  builtin: '#38BDF8',
  string: '#34D399',
  number: '#FBBF24',
  comment: '#7880A8',
  tag: '#F472B6',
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
            <View style={[styles.dot, { backgroundColor: '#FF5F56' }]} />
            <View style={[styles.dot, { backgroundColor: '#FFBD2E' }]} />
            <View style={[styles.dot, { backgroundColor: '#27C93F' }]} />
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
    passed === true ? '#19E3A0' : passed === false ? '#FF5E7E' : '#3E4270';

  return (
    <View style={[styles.terminalFrame, { borderColor }]}>
      <View style={styles.terminalHeader}>
        <View style={styles.terminalTitleRow}>
          <Terminal size={13} color="#38BDF8" />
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
                { color: passed ? '#19E3A0' : '#FF5E7E' },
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
    backgroundColor: '#191B34',
    borderWidth: 1.5,
    borderColor: '#3B3F6E',
    overflow: 'hidden',
  },
  ideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#13152A',
    borderBottomWidth: 1,
    borderBottomColor: '#2B2E54',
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
    color: '#9A9FC4',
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
    color: '#5B608A',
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
    backgroundColor: '#13152A',
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  terminalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#1B1E3A',
    borderBottomWidth: 1,
    borderBottomColor: '#2B2E54',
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
    color: '#A5B4FC',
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
    color: '#E9EDFF',
  },
});
