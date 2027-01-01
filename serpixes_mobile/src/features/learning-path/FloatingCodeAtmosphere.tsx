import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

const COURSE_CODE_TOKENS: Record<string, string[]> = {
  python: ['def()', 'print()', 'for x in', '[1, 2]', 'import'],
  javascript: ['const', '=> { }', 'async', '===', 'JSON'],
  typescript: ['interface', ': string', 'type T', '<T>', 'readonly'],
  html: ['<div>', '<h1>', '<button>', '</>', 'class=""'],
  css: ['display:', 'flex', 'gap: 12', ':hover', 'grid'],
  react: ['useState()', '<App />', 'props', 'JSX', 'useEffect'],
  sql: ['SELECT *', 'FROM', 'WHERE', 'JOIN', 'COUNT()'],
  nosql: ['{ _id }', 'find()', '$match', 'doc', 'index'],
  git: ['git init', 'commit', 'branch', 'merge', 'push'],
  terminal: ['$_', 'ls -la', 'cd ..', 'mkdir', 'grep'],
  java: ['class', 'public', 'void', 'new ()', 'List<>'],
  csharp: ['namespace', 'async', 'var x', 'LINQ', '=>'],
  cpp: ['#include', 'std::', 'int*', 'vector', 'return 0'],
  go: ['func()', 'go fn', 'chan', 'struct', ':= '],
  rust: ['fn main()', 'let mut', 'Result', 'match', '&str'],
  kotlin: ['fun ()', 'val x', 'data class', '?.', 'when'],
  swift: ['func', 'let', 'struct', 'View', '@State'],
  node: ['req, res', 'export', 'npm run', 'http', 'fs'],
  api: ['GET /', '200 OK', 'JSON', 'POST', 'Bearer'],
  security: ['HTTPS', 'hash()', 'JWT', 'OAuth', 'TLS'],
  algorithms: ['O(n)', 'sort()', 'tree', 'BFS', 'stack'],
  datastructures: ['Map<>', 'Queue', 'Node*', 'Graph', 'Set'],
};

const SPOTS = [
  { top: 118, right: 16, rotate: '6deg' },
  { top: 270, left: 14, rotate: '-6deg' },
  { top: 430, right: 18, rotate: '-4deg' },
  { top: 590, left: 18, rotate: '5deg' },
  { top: 740, right: 20, rotate: '-5deg' },
];

export interface FloatingCodeAtmosphereProps {
  courseId: string;
  accent: string;
  isDark: boolean;
}

export function FloatingCodeAtmosphere({
  courseId,
  accent,
  isDark,
}: FloatingCodeAtmosphereProps) {
  const tokens = COURSE_CODE_TOKENS[courseId] ?? ['</>', '{ }', 'fn()', 'true', '01'];
  const floatY = useSharedValue(0);

  useEffect(() => {
    floatY.value = withRepeat(
      withSequence(
        withTiming(-7, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2400, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [floatY]);

  const driftStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, driftStyle]}>
      {tokens.slice(0, 5).map((tok, idx) => {
        const s = SPOTS[idx];
        return (
          <View
            key={`${courseId}-${tok}`}
            style={{
              position: 'absolute',
              top: s.top,
              left: s.left,
              right: s.right,
              transform: [{ rotate: s.rotate }],
              backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : `${accent}14`,
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : `${accent}26`,
              borderWidth: 1,
              borderRadius: 10,
              paddingHorizontal: 9,
              paddingVertical: 4,
            }}
          >
            <Text
              style={{
                fontFamily: 'monospace',
                fontSize: 11,
                fontWeight: '700',
                color: isDark ? 'rgba(248,250,255,0.22)' : `${accent}70`,
              }}
            >
              {tok}
            </Text>
          </View>
        );
      })}
    </Animated.View>
  );
}
