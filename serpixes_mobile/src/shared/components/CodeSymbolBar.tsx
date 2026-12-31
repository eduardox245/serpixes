import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSelvaTheme } from '../theme/ThemeProvider';
import { SpringPressable } from './MotionPrimitives';

interface CodeSymbolBarProps {
  onInsert: (token: string) => void;
  language?: string;
}

const DEFAULT_TOKENS = ['  ', '()', '{}', '[]', '""', '=', '=>', ';', ':', '<>', '.', '_'];
const PYTHON_TOKENS = ['  ', '()', ':', '""', '=', '==', '[]', '{}', '_', '#', '.'];
const SQL_TOKENS = ['SELECT ', 'FROM ', 'WHERE ', '*', '=', "''", ';', '()', ', '];
const HTML_TOKENS = ['<>', '</>', '<div>', 'class=""', '=', '""', '/', 'p'];

/**
 * Barra táctil 3D rápida de símbolos de programación para escribir código
 * cómodo en iPhone y Android sin cambiar de teclado.
 */
export const CodeSymbolBar = React.memo(function CodeSymbolBar({
  onInsert,
  language = '',
}: CodeSymbolBarProps) {
  const { palette } = useSelvaTheme();
  const lang = language.toLowerCase();
  const tokens =
    lang === 'python'
      ? PYTHON_TOKENS
      : lang === 'sql'
      ? SQL_TOKENS
      : lang === 'html'
      ? HTML_TOKENS
      : DEFAULT_TOKENS;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="always"
      style={styles.scroll}
      contentContainerStyle={styles.row}
    >
      {tokens.map((tok, idx) => (
        <SpringPressable
          key={`${tok}-${idx}`}
          haptic={false}
          onPress={() => {
            Haptics.selectionAsync().catch(() => {});
            onInsert(tok);
          }}
          pressScale={0.9}
          style={[
            styles.key,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
              borderBottomColor: palette.borderStrong,
            },
          ]}
        >
          <Text style={[styles.keyText, { color: palette.text }]}>
            {tok === '  ' ? 'Tab' : tok.trim()}
          </Text>
        </SpringPressable>
      ))}
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    flexShrink: 0,
  },
  row: {
    flexDirection: 'row',
    gap: 6,
    paddingVertical: 4,
  },
  key: {
    minWidth: 40,
    height: 37,
    paddingHorizontal: 11,
    borderRadius: 11,
    borderWidth: 1.5,
    borderBottomWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyText: {
    fontFamily: 'monospace',
    fontSize: 13.5,
    fontWeight: '800',
  },
});
