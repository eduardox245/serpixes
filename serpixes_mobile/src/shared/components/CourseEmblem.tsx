import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { Lock } from 'lucide-react-native';
import { useSelvaTheme } from '../theme/ThemeProvider';
import { UI_COLORS } from '../theme/tokens';

export interface CourseVisualTheme {
  bg: string;
  shadow: string;
  accent: string;
  tag: string;
}

const COURSE_THEMES: Record<string, CourseVisualTheme> = {
  fundamentos: { bg: UI_COLORS.blue, shadow: UI_COLORS.indigoDeep, accent: UI_COLORS.indigoSoft, tag: 'Base · Lógica' },
  'terminal-git': { bg: UI_COLORS.borderSlate, shadow: UI_COLORS.bgSlateDeep, accent: UI_COLORS.sky, tag: 'Consola · Git' },
  'como-funciona-internet': { bg: UI_COLORS.skyShadow, shadow: UI_COLORS.skyDeep, accent: UI_COLORS.skyLight, tag: 'Redes · Web' },
  'html-css': { bg: UI_COLORS.orangeDeep, shadow: UI_COLORS.amberBrown, accent: UI_COLORS.dangerBg, tag: 'Frontend · Visual' },
  javascript: { bg: UI_COLORS.amberShadow, shadow: UI_COLORS.amberBrown, accent: UI_COLORS.yellowSoft, tag: 'Frontend · JS' },
  typescript: { bg: UI_COLORS.blue, shadow: UI_COLORS.indigoDeep, accent: UI_COLORS.indigoLight, tag: 'Tipado · TS' },
  react: { bg: UI_COLORS.skyBright, shadow: UI_COLORS.skyDeep, accent: UI_COLORS.skyLight, tag: 'Frontend · React' },
  python: { bg: UI_COLORS.indigoDeep, shadow: UI_COLORS.indigoDeep, accent: UI_COLORS.yellow, tag: 'Backend · Python' },
  'node-express': { bg: UI_COLORS.successDeep, shadow: UI_COLORS.tealDeep, accent: UI_COLORS.tealLight, tag: 'Backend · Server' },
  'apis-rest': { bg: UI_COLORS.skyDeep, shadow: UI_COLORS.skyDeep, accent: UI_COLORS.tealLight, tag: 'Backend · HTTP' },
  'auth-seguridad': { bg: UI_COLORS.dangerShadow, shadow: UI_COLORS.dangerDeep, accent: UI_COLORS.dangerBg, tag: 'Seguridad · Auth' },
  sql: { bg: UI_COLORS.teal, shadow: UI_COLORS.tealDeep, accent: UI_COLORS.tealLight, tag: 'Datos · SQL' },
  'modelado-bd': { bg: UI_COLORS.indigo, shadow: UI_COLORS.indigoShadow, accent: UI_COLORS.indigoLight, tag: 'Datos · Tablas' },
  nosql: { bg: UI_COLORS.successDeep, shadow: UI_COLORS.mintDeep, accent: UI_COLORS.mintGlow, tag: 'Datos · JSON' },
  'ia-principiantes': { bg: UI_COLORS.violetShadow, shadow: UI_COLORS.violetDeep, accent: UI_COLORS.yellowSoft, tag: 'IA · Desde cero' },
  'prompts-efectivos': { bg: UI_COLORS.violetRoyal, shadow: UI_COLORS.violetDeep, accent: UI_COLORS.dangerBg, tag: 'IA · Prompts' },
  'consumir-apis-ia': { bg: UI_COLORS.fuchsiaDeep, shadow: UI_COLORS.fuchsiaDeep, accent: UI_COLORS.dangerBg, tag: 'IA · APIs' },
  'etica-ia': { bg: UI_COLORS.amberBrown, shadow: UI_COLORS.amberBrown, accent: UI_COLORS.yellowSoft, tag: 'IA · Criterio' },
  java: { bg: UI_COLORS.dangerShadow, shadow: UI_COLORS.dangerDeep, accent: UI_COLORS.dangerBg, tag: 'Lenguaje · Java' },
  csharp: { bg: UI_COLORS.violetRoyal, shadow: UI_COLORS.violetDeep, accent: UI_COLORS.indigoLight, tag: 'Lenguaje · C#' },
  cpp: { bg: UI_COLORS.indigoDeep, shadow: UI_COLORS.inkDark, accent: UI_COLORS.indigoSoft, tag: 'Lenguaje · C++' },
  php: { bg: UI_COLORS.violetShadow, shadow: UI_COLORS.surfaceVioletAlt, accent: UI_COLORS.indigoLight, tag: 'Web · PHP' },
  go: { bg: UI_COLORS.skyShadow, shadow: UI_COLORS.tealDeep, accent: UI_COLORS.tealLight, tag: 'Lenguaje · Go' },
  kotlin: { bg: UI_COLORS.fuchsiaDeep, shadow: UI_COLORS.violetDeep, accent: UI_COLORS.violetLight, tag: 'Android · Kotlin' },
};

const FALLBACK_THEME: CourseVisualTheme = {
  bg: UI_COLORS.blue,
  shadow: UI_COLORS.indigoDeep,
  accent: UI_COLORS.indigoSoft,
  tag: 'Programación',
};

export function getCourseVisualTheme(courseId: string): CourseVisualTheme {
  return COURSE_THEMES[courseId] ?? FALLBACK_THEME;
}

/**
 * 24 símbolos vectoriales 100 % únicos (uno por curso, ninguno repetido ni similar).
 */
export function CourseIcon({
  courseId,
  size = 24,
  color = UI_COLORS.white,
  locked = false,
}: {
  courseId: string;
  size?: number;
  color?: string;
  locked?: boolean;
}) {
  if (locked) {
    return <Lock size={Math.round(size * 0.85)} color={color} strokeWidth={2.4} />;
  }

  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {courseId === 'fundamentos' && (
        <G>
          <Rect x="4" y="4" width="9" height="8" rx="2.5" stroke={color} strokeWidth="2.4" />
          <Polygon points="23,4 28,9 23,14 18,9" stroke={color} strokeWidth="2.2" />
          <Path d="M13 8H18M23 14V20H15" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <Circle cx="11" cy="23" r="4.5" stroke={color} strokeWidth="2.4" />
        </G>
      )}
      {courseId === 'terminal-git' && (
        <G>
          <Path d="M5 10L11 15L5 20" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="12" y1="21" x2="18" y2="21" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
          <Circle cx="24" cy="9" r="2.8" stroke={color} strokeWidth="2.2" />
          <Circle cx="24" cy="23" r="2.8" stroke={color} strokeWidth="2.2" />
          <Line x1="24" y1="12" x2="24" y2="20" stroke={color} strokeWidth="2.2" />
        </G>
      )}
      {courseId === 'como-funciona-internet' && (
        <G>
          <Circle cx="16" cy="16" r="11" stroke={color} strokeWidth="2.2" />
          <Ellipse cx="16" cy="16" rx="5.2" ry="11" stroke={color} strokeWidth="2" />
          <Line x1="5" y1="16" x2="27" y2="16" stroke={color} strokeWidth="2" />
          <Circle cx="26" cy="7" r="2.5" fill={color} />
        </G>
      )}
      {courseId === 'html-css' && (
        <G>
          <Path d="M11 9L4 16L11 23" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M21 9L28 16L21 23" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="18" y1="7" x2="14" y2="25" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </G>
      )}
      {courseId === 'javascript' && (
        <SvgText x="16" y="22" fill={color} fontSize="16" fontWeight="900" textAnchor="middle">
          JS
        </SvgText>
      )}
      {courseId === 'typescript' && (
        <G>
          <Rect x="3" y="4" width="26" height="24" rx="5" stroke={color} strokeWidth="2.2" />
          <SvgText x="16" y="21.5" fill={color} fontSize="13.5" fontWeight="900" textAnchor="middle">
            TS
          </SvgText>
        </G>
      )}
      {courseId === 'react' && (
        <G>
          <Ellipse cx="16" cy="16" rx="12" ry="4.8" stroke={color} strokeWidth="2" />
          <Ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" stroke={color} strokeWidth="2" />
          <Ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" stroke={color} strokeWidth="2" />
          <Circle cx="16" cy="16" r="2.6" fill={color} />
        </G>
      )}
      {courseId === 'python' && (
        <G>
          <Path d="M16 5C10.5 5 10.5 9.5 10.5 9.5V12.5H16.5V14H8.5C5.5 14 5 17 5 19.5C5 22 6 24.5 9 24.5H11V21.5C11 19 13 17.5 15.5 17.5H20.5C22.5 17.5 23.5 16 23.5 14V9.5C23.5 6.5 21 5 16 5Z" stroke={color} strokeWidth="2.1" />
          <Circle cx="13.5" cy="9" r="1.4" fill={color} />
          <Circle cx="18.5" cy="23" r="1.4" fill={color} />
          <Path d="M21 15H24C26.5 15 27 17.5 27 20C27 22.5 25.5 27 17 27C13 27 11.5 25.5 11.5 23" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
        </G>
      )}
      {courseId === 'node-express' && (
        <G>
          <Polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" stroke={color} strokeWidth="2.2" />
          <Line x1="10" y1="13" x2="22" y2="13" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <Line x1="10" y1="19" x2="18" y2="19" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <Circle cx="21.5" cy="19" r="1.6" fill={color} />
        </G>
      )}
      {courseId === 'apis-rest' && (
        <G>
          <Path d="M6 12H25L20 7" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M26 20H7L12 25" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </G>
      )}
      {courseId === 'auth-seguridad' && (
        <G>
          <Path d="M16 4L26 8V16C26 22 21.5 26 16 28C10.5 26 6 22 6 16V8L16 4Z" stroke={color} strokeWidth="2.2" />
          <Circle cx="16" cy="14.5" r="2.6" fill={color} />
          <Line x1="16" y1="17" x2="16" y2="21.5" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </G>
      )}
      {courseId === 'sql' && (
        <G>
          <Ellipse cx="16" cy="8.5" rx="9.5" ry="3.8" stroke={color} strokeWidth="2.2" />
          <Path d="M6.5 8.5V23.5C6.5 25.6 10.8 27.3 16 27.3C21.2 27.3 25.5 25.6 25.5 23.5V8.5" stroke={color} strokeWidth="2.2" />
          <Path d="M6.5 16C6.5 18.1 10.8 19.8 16 19.8C21.2 19.8 25.5 18.1 25.5 16" stroke={color} strokeWidth="2" />
        </G>
      )}
      {courseId === 'modelado-bd' && (
        <G>
          <Rect x="3" y="5" width="11" height="9" rx="2" stroke={color} strokeWidth="2.1" />
          <Line x1="3" y1="9" x2="14" y2="9" stroke={color} strokeWidth="1.8" />
          <Rect x="18" y="18" width="11" height="9" rx="2" stroke={color} strokeWidth="2.1" />
          <Line x1="18" y1="22" x2="29" y2="22" stroke={color} strokeWidth="1.8" />
          <Path d="M14 10H23V18" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </G>
      )}
      {courseId === 'nosql' && (
        <G>
          <Path d="M11 6C8.5 6 8 7.5 8 10V13C8 14.5 6.5 16 5 16C6.5 16 8 17.5 8 19V22C8 24.5 8.5 26 11 26" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
          <Path d="M21 6C23.5 6 24 7.5 24 10V13C24 14.5 25.5 16 27 16C25.5 16 24 17.5 24 19V22C24 24.5 23.5 26 21 26" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
          <Path d="M16 11C19 13 19 19 16 21C13 19 13 13 16 11Z" fill={color} />
        </G>
      )}
      {courseId === 'ia-principiantes' && (
        <G>
          <Polygon points="16,4 19,13 28,16 19,19 16,28 13,19 4,16 13,13" stroke={color} strokeWidth="2.1" fill={color} fillOpacity={0.25} />
          <Circle cx="25" cy="7" r="2" fill={color} />
          <Circle cx="7" cy="25" r="1.8" fill={color} />
        </G>
      )}
      {courseId === 'prompts-efectivos' && (
        <G>
          <Path d="M5 7C5 5.3 6.3 4 8 4H24C25.7 4 27 5.3 27 7V19C27 20.7 25.7 22 24 22H13L7 27V22H8C6.3 22 5 20.7 5 19V7Z" stroke={color} strokeWidth="2.2" />
          <Line x1="10" y1="11" x2="22" y2="11" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <Line x1="10" y1="16" x2="17" y2="16" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </G>
      )}
      {courseId === 'consumir-apis-ia' && (
        <G>
          <Path d="M9 23H23C26 23 28 21 28 18.2C28 15.8 26.2 13.8 23.8 13.5C23 9.5 19.6 7 15.8 7C11.6 7 8.4 10 8 14C5.7 14.5 4 16.5 4 18.8C4 21.2 6.2 23 9 23Z" stroke={color} strokeWidth="2.2" />
          <Polygon points="17,11 13,17 16.5,17 15,21.5 20,15.5 16.5,15.5" fill={color} />
        </G>
      )}
      {courseId === 'etica-ia' && (
        <G>
          <Line x1="16" y1="5" x2="16" y2="26" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <Line x1="7" y1="10" x2="25" y2="10" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <Path d="M7 10L4.5 17H9.5L7 10Z" stroke={color} strokeWidth="1.8" />
          <Path d="M25 10L22.5 17H27.5L25 10Z" stroke={color} strokeWidth="1.8" />
          <Line x1="11" y1="26" x2="21" y2="26" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </G>
      )}
      {courseId === 'java' && (
        <G>
          <Path d="M7 14H22V21C22 24.3 19.3 27 16 27H13C9.7 27 7 24.3 7 21V14Z" stroke={color} strokeWidth="2.2" />
          <Path d="M22 15.5H24.5C26.2 15.5 27.5 16.8 27.5 18.5C27.5 20.2 26.2 21.5 24.5 21.5H22" stroke={color} strokeWidth="2.2" />
          <Path d="M12 10C12 8 13.5 7 13.5 5M17 10C17 8 18.5 7 18.5 5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </G>
      )}
      {courseId === 'csharp' && (
        <SvgText x="16" y="22" fill={color} fontSize="15.5" fontWeight="900" textAnchor="middle">
          C#
        </SvgText>
      )}
      {courseId === 'cpp' && (
        <SvgText x="16" y="21.5" fill={color} fontSize="13.5" fontWeight="900" textAnchor="middle">
          C++
        </SvgText>
      )}
      {courseId === 'php' && (
        <G>
          <Ellipse cx="16" cy="16" rx="13" ry="8.5" stroke={color} strokeWidth="2.1" />
          <SvgText x="16" y="19.5" fill={color} fontSize="10.5" fontWeight="900" textAnchor="middle">
            php
          </SvgText>
        </G>
      )}
      {courseId === 'go' && (
        <G>
          <Line x1="3" y1="12" x2="8" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <Line x1="4" y1="18" x2="7.5" y2="18" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <SvgText x="19" y="21.5" fill={color} fontSize="14.5" fontWeight="900" textAnchor="middle">
            GO
          </SvgText>
        </G>
      )}
      {courseId === 'kotlin' && (
        <Polygon points="6,6 26,6 16,16 26,26 6,26" stroke={color} strokeWidth="2.2" fill={color} fillOpacity={0.22} />
      )}
    </Svg>
  );
}

/**
 * Fondo animado personalizado por curso (corre 100 % en hilo UI con Reanimated).
 * Cada uno de los 24 cursos tiene su propio patrón geométrico temático.
 */
export const CourseAnimatedBackdrop = React.memo(function CourseAnimatedBackdrop({
  courseId,
  accent,
  sharedPhase,
}: {
  courseId: string;
  accent: string;
  sharedPhase?: SharedValue<number>;
}) {
  const { reducedMotion } = useSelvaTheme();
  const localPhase = useSharedValue(0);
  const phase = sharedPhase ?? localPhase;

  useEffect(() => {
    if (sharedPhase || reducedMotion) {
      localPhase.value = 0;
      return;
    }
    localPhase.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2800, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2800, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [sharedPhase, localPhase, reducedMotion]);

  const driftStyle = useAnimatedStyle(() => {
    const mode = courseId.charCodeAt(0) % 3;
    if (mode === 0) {
      return { transform: [{ translateX: (phase.value - 0.5) * 14 }] };
    }
    if (mode === 1) {
      return { transform: [{ translateY: (phase.value - 0.5) * 10 }, { scale: 1 + phase.value * 0.06 }] };
    }
    return { transform: [{ rotate: `${(phase.value - 0.5) * 8}deg` }, { scale: 1 + phase.value * 0.05 }] };
  });

  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, driftStyle]}>
      <Svg width="100%" height="100%" viewBox="0 0 180 90" fill="none">
        {courseId === 'fundamentos' && (
          <G opacity={0.24}>
            <Rect x="10" y="12" width="28" height="18" rx="5" stroke={UI_COLORS.white} strokeWidth="2" />
            <Path d="M38 21H72L86 58H135" stroke={accent} strokeWidth="2.5" strokeDasharray="5 4" />
            <Polygon points="145,42 162,58 145,74 128,58" fill={UI_COLORS.white} opacity={0.45} />
          </G>
        )}
        {courseId === 'terminal-git' && (
          <G opacity={0.25}>
            <Line x1="12" y1="20" x2="54" y2="20" stroke={accent} strokeWidth="3" strokeLinecap="round" />
            <Line x1="12" y1="34" x2="38" y2="34" stroke={UI_COLORS.white} strokeWidth="3" strokeLinecap="round" />
            <Path d="M136 12V74M136 32C152 32 158 44 158 58" stroke={accent} strokeWidth="2.5" />
            <Circle cx="136" cy="22" r="5" fill={UI_COLORS.white} />
            <Circle cx="158" cy="58" r="5" fill={accent} />
          </G>
        )}
        {courseId === 'como-funciona-internet' && (
          <G opacity={0.24}>
            <Circle cx="150" cy="45" r="36" stroke={UI_COLORS.white} strokeWidth="1.8" strokeDasharray="6 4" />
            <Circle cx="150" cy="45" r="22" stroke={accent} strokeWidth="2" />
            <Circle cx="24" cy="22" r="6" fill={accent} />
            <Path d="M30 24Q88 12 132 36" stroke={UI_COLORS.white} strokeWidth="1.8" />
          </G>
        )}
        {courseId === 'html-css' && (
          <G opacity={0.24}>
            <Path d="M-10 75L42 10H64L12 75Z" fill={UI_COLORS.white} />
            <Path d="M126 85L168 16H188L146 85Z" fill={accent} />
            <Rect x="14" y="14" width="18" height="18" rx="4" stroke={UI_COLORS.white} strokeWidth="2" />
          </G>
        )}
        {courseId === 'javascript' && (
          <G opacity={0.26}>
            <Polygon points="28,8 14,44 28,44 22,76 48,36 32,36" fill={accent} />
            <Circle cx="152" cy="64" r="24" fill={UI_COLORS.white} opacity={0.4} />
            <Circle cx="132" cy="18" r="8" stroke={UI_COLORS.white} strokeWidth="2" />
          </G>
        )}
        {courseId === 'typescript' && (
          <G opacity={0.24}>
            <Rect x="8" y="8" width="22" height="22" rx="4" stroke={accent} strokeWidth="2" />
            <Rect x="36" y="8" width="22" height="22" rx="4" stroke={UI_COLORS.white} strokeWidth="1.5" />
            <Rect x="132" y="48" width="34" height="34" rx="6" fill={accent} opacity={0.45} />
          </G>
        )}
        {courseId === 'react' && (
          <G opacity={0.26}>
            <Ellipse cx="145" cy="45" rx="34" ry="13" stroke={accent} strokeWidth="2" />
            <Ellipse cx="145" cy="45" rx="34" ry="13" transform="rotate(60 145 45)" stroke={UI_COLORS.white} strokeWidth="1.8" />
            <Ellipse cx="145" cy="45" rx="34" ry="13" transform="rotate(120 145 45)" stroke={accent} strokeWidth="1.8" />
            <Circle cx="24" cy="64" r="14" stroke={UI_COLORS.white} strokeWidth="1.6" />
          </G>
        )}
        {courseId === 'python' && (
          <G opacity={0.25}>
            <Path d="M-8 62Q32 22 72 52T152 44T196 58" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <Path d="M-8 34Q38 6 84 26T186 20" stroke={UI_COLORS.white} strokeWidth="2.5" strokeDasharray="8 6" />
          </G>
        )}
        {courseId === 'node-express' && (
          <G opacity={0.25}>
            <Polygon points="24,10 42,20 42,40 24,50 6,40 6,20" stroke={accent} strokeWidth="2.2" />
            <Polygon points="154,32 174,44 174,68 154,80 134,68 134,44" fill={accent} opacity={0.45} />
          </G>
        )}
        {courseId === 'apis-rest' && (
          <G opacity={0.26}>
            <Path d="M10 24H64M116 64H170" stroke={accent} strokeWidth="3" strokeDasharray="8 5" />
            <Circle cx="64" cy="24" r="5" fill={UI_COLORS.white} />
            <Circle cx="116" cy="64" r="5" fill={accent} />
            <Rect x="136" y="14" width="28" height="14" rx="7" stroke={UI_COLORS.white} strokeWidth="2" />
          </G>
        )}
        {courseId === 'auth-seguridad' && (
          <G opacity={0.24}>
            <Path d="M150 10L174 20V44C174 62 162 72 150 78C138 72 126 62 126 44V20L150 10Z" fill={accent} opacity={0.45} />
            <Circle cx="26" cy="54" r="20" stroke={UI_COLORS.white} strokeWidth="2" strokeDasharray="5 5" />
          </G>
        )}
        {courseId === 'sql' && (
          <G opacity={0.26}>
            <Ellipse cx="148" cy="24" rx="24" ry="8" stroke={UI_COLORS.white} strokeWidth="2" />
            <Ellipse cx="148" cy="44" rx="24" ry="8" stroke={accent} strokeWidth="2" />
            <Ellipse cx="148" cy="64" rx="24" ry="8" stroke={UI_COLORS.white} strokeWidth="2" />
            <Rect x="14" y="54" width="32" height="18" rx="4" fill={accent} opacity={0.4} />
          </G>
        )}
        {courseId === 'modelado-bd' && (
          <G opacity={0.25}>
            <Rect x="10" y="12" width="36" height="24" rx="4" stroke={UI_COLORS.white} strokeWidth="2" />
            <Rect x="130" y="50" width="38" height="26" rx="4" stroke={accent} strokeWidth="2.2" />
            <Path d="M46 24H98V62H130" stroke={accent} strokeWidth="2" />
          </G>
        )}
        {courseId === 'nosql' && (
          <G opacity={0.26}>
            <SvgText x="22" y="42" fill={accent} fontSize="34" fontWeight="900">{'{'}</SvgText>
            <SvgText x="144" y="72" fill={UI_COLORS.white} fontSize="34" fontWeight="900">{'}'}</SvgText>
            <Circle cx="152" cy="22" r="10" fill={accent} opacity={0.5} />
          </G>
        )}
        {courseId === 'ia-principiantes' && (
          <G opacity={0.28}>
            <Polygon points="28,12 32,24 44,28 32,32 28,44 24,32 12,28 24,24" fill={accent} />
            <Polygon points="152,44 156,54 166,58 156,62 152,72 148,62 138,58 148,54" fill={UI_COLORS.white} />
            <Circle cx="136" cy="20" r="4" fill={accent} />
          </G>
        )}
        {courseId === 'prompts-efectivos' && (
          <G opacity={0.25}>
            <Rect x="10" y="14" width="46" height="22" rx="11" fill={accent} opacity={0.45} />
            <Rect x="122" y="50" width="48" height="24" rx="12" stroke={UI_COLORS.white} strokeWidth="2" />
            <Circle cx="150" cy="20" r="5" fill={UI_COLORS.white} />
          </G>
        )}
        {courseId === 'consumir-apis-ia' && (
          <G opacity={0.26}>
            <Circle cx="144" cy="36" r="18" fill={accent} opacity={0.45} />
            <Circle cx="162" cy="44" r="14" fill={UI_COLORS.white} opacity={0.4} />
            <Path d="M16 66L36 42L52 54L74 26" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          </G>
        )}
        {courseId === 'etica-ia' && (
          <G opacity={0.25}>
            <Path d="M12 68A38 38 0 0 1 88 68" stroke={UI_COLORS.white} strokeWidth="2" />
            <Path d="M118 22A32 32 0 0 0 176 22" stroke={accent} strokeWidth="2.5" />
            <Circle cx="148" cy="58" r="12" stroke={UI_COLORS.white} strokeWidth="2" />
          </G>
        )}
        {courseId === 'java' && (
          <G opacity={0.26}>
            <Path d="M22 68Q14 48 26 32Q36 18 24 8" stroke={accent} strokeWidth="3.2" strokeLinecap="round" />
            <Path d="M40 72Q32 52 44 36Q54 22 42 12" stroke={UI_COLORS.white} strokeWidth="2.4" strokeLinecap="round" />
            <Circle cx="150" cy="58" r="24" fill={accent} opacity={0.45} />
          </G>
        )}
        {courseId === 'csharp' && (
          <G opacity={0.25}>
            <Line x1="12" y1="24" x2="54" y2="24" stroke={accent} strokeWidth="3" />
            <Line x1="12" y1="42" x2="54" y2="42" stroke={accent} strokeWidth="3" />
            <Line x1="24" y1="10" x2="20" y2="56" stroke={UI_COLORS.white} strokeWidth="3" />
            <Line x1="42" y1="10" x2="38" y2="56" stroke={UI_COLORS.white} strokeWidth="3" />
            <Polygon points="154,18 172,48 154,78 136,48" fill={accent} opacity={0.4} />
          </G>
        )}
        {courseId === 'cpp' && (
          <G opacity={0.26}>
            <Path d="M12 20L28 38L12 56" stroke={accent} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M28 20L44 38L28 56" stroke={UI_COLORS.white} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M138 30L154 48L138 66" stroke={accent} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        )}
        {courseId === 'php' && (
          <G opacity={0.25}>
            <Ellipse cx="34" cy="36" rx="28" ry="16" stroke={accent} strokeWidth="2.4" />
            <Ellipse cx="152" cy="58" rx="34" ry="18" fill={accent} opacity={0.4} />
          </G>
        )}
        {courseId === 'go' && (
          <G opacity={0.28}>
            <Line x1="6" y1="22" x2="62" y2="22" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="18" y1="36" x2="52" y2="36" stroke={UI_COLORS.white} strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="118" y1="62" x2="174" y2="62" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
            <Circle cx="154" cy="28" r="14" stroke={UI_COLORS.white} strokeWidth="2" />
          </G>
        )}
        {courseId === 'kotlin' && (
          <G opacity={0.26}>
            <Polygon points="0,0 56,0 0,56" fill={accent} opacity={0.5} />
            <Polygon points="180,90 124,90 180,34" fill={UI_COLORS.white} opacity={0.45} />
            <Polygon points="124,14 156,14 140,34" fill={accent} opacity={0.6} />
          </G>
        )}
      </Svg>
    </Animated.View>
  );
});
