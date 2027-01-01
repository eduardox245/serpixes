import React from 'react';
import Svg, { Path, Polygon, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { UI_COLORS } from '../theme/tokens';

export function StreakFlameSprite({ size = 26, active = true }: { size?: number; active?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {/* Llama exterior */}
      <Path
        d="M16.5 2.5C16.5 2.5 23.2 8.2 24.4 14.5C25.3 13.6 25.8 12.2 25.8 11.2C27.5 13.5 28.2 16.4 27.6 19.6C26.5 25.4 21.8 29.5 16 29.5C10.1 29.5 5.4 25.2 4.7 19.3C4.1 14.2 7.2 9.9 10.6 7.4C10.3 9.3 10.9 11.1 12.1 12.1C11.9 8.1 14.1 4.5 16.5 2.5Z"
        fill={active ? UI_COLORS.amber : UI_COLORS.macYellow}
      />
      {/* Capa media vibrante */}
      <Path
        d="M16.3 9.2C16.3 9.2 21.5 13.8 21.8 19.1C22.1 23.5 19.5 26.8 16 26.8C12.5 26.8 9.9 23.8 10.2 19.5C10.4 15.8 13.4 12.3 16.3 9.2Z"
        fill={active ? UI_COLORS.googleYellow : UI_COLORS.yellow}
      />
      {/* Núcleo cálido brillante */}
      <Path
        d="M16 17.2C16 17.2 18.8 19.6 18.8 22.3C18.8 24.1 17.5 25.5 16 25.5C14.5 25.5 13.2 24.1 13.2 22.3C13.2 19.6 16 17.2 16 17.2Z"
        fill={UI_COLORS.amberBg}
      />
      {/* Destello sutil superior */}
      <Circle cx="12.2" cy="18.2" r="1.4" fill={UI_COLORS.white} opacity={0.55} />
    </Svg>
  );
}

export function GemCrystalSprite({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {/* Silueta base hexagonal */}
      <Polygon points="16,2.5 27,10 24,25.5 16,29.5 8,25.5 5,10" fill={UI_COLORS.skyBright} />
      {/* Faceta izquierda clara */}
      <Polygon points="16,2.5 5,10 11,13.5 16,9.5" fill={UI_COLORS.tealLight} />
      {/* Faceta derecha media */}
      <Polygon points="16,2.5 27,10 21,13.5 16,9.5" fill={UI_COLORS.sky} />
      {/* Faceta inferior izquierda */}
      <Polygon points="5,10 11,13.5 8,25.5" fill={UI_COLORS.skyBright} />
      {/* Faceta inferior derecha profunda */}
      <Polygon points="27,10 21,13.5 24,25.5" fill={UI_COLORS.skyShadow} />
      {/* Base profunda */}
      <Polygon points="11,13.5 21,13.5 16,29.5" fill={UI_COLORS.skyDeep} opacity={0.45} />
      {/* Faceta central luminosa */}
      <Polygon points="16,9.5 21,13.5 16,23.5 11,13.5" fill={UI_COLORS.skyLight} opacity={0.75} />
      {/* Brillo especular */}
      <Polygon points="16,4.5 10.5,9.5 13,11 16,8.2" fill={UI_COLORS.white} opacity={0.85} />
    </Svg>
  );
}

export function XpBoltSprite({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Defs>
        <LinearGradient id="xpGold" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={UI_COLORS.yellow} />
          <Stop offset="1" stopColor={UI_COLORS.amber} />
        </LinearGradient>
      </Defs>
      {/* Sombra cálida */}
      <Path
        d="M18.6 2.8L7.5 17.2C6.8 18.1 7.4 19.5 8.6 19.5H14.5L12.6 28.8C12.3 30.1 14 30.9 14.9 29.8L25.5 15.2C26.2 14.3 25.5 13 24.4 13H18.4L20.8 3.9C21.1 2.6 19.4 1.7 18.6 2.8Z"
        fill={UI_COLORS.amberShadow}
        transform="translate(0, 1.2)"
      />
      {/* Rayo principal */}
      <Path
        d="M18.6 2.8L7.5 17.2C6.8 18.1 7.4 19.5 8.6 19.5H14.5L12.6 28.8C12.3 30.1 14 30.9 14.9 29.8L25.5 15.2C26.2 14.3 25.5 13 24.4 13H18.4L20.8 3.9C21.1 2.6 19.4 1.7 18.6 2.8Z"
        fill="url(#xpGold)"
      />
      {/* Brillo superior */}
      <Path
        d="M17.8 5.8L10.5 15.5H14.8L17.8 5.8Z"
        fill={UI_COLORS.amberBg}
        opacity={0.78}
      />
    </Svg>
  );
}

export function IdeaBulbSprite({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {/* Rayos de luz */}
      <Path
        d="M16 2.5V5M6.5 6.5L8.3 8.3M25.5 6.5L23.7 8.3M3.5 15H6M26 15H28.5"
        stroke={UI_COLORS.gold}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Bulbo dorado */}
      <Path
        d="M16 7.5C11.6 7.5 8.5 10.7 8.5 14.8C8.5 17.5 10 19.6 11.7 21.1C12.3 21.6 12.6 22.3 12.7 23H19.3C19.4 22.3 19.7 21.6 20.3 21.1C22 19.6 23.5 17.5 23.5 14.8C23.5 10.7 20.4 7.5 16 7.5Z"
        fill={UI_COLORS.gold}
      />
      {/* Brillo interno */}
      <Path
        d="M13 11.2C11.6 12 11 13.5 11.2 15.2"
        stroke={UI_COLORS.amberBg}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Casquillo metálico */}
      <Path d="M12.5 23.5H19.5V26C19.5 27.1 18.6 28 17.5 28H14.5C13.4 28 12.5 27.1 12.5 26V23.5Z" fill={UI_COLORS.inkSubtle} />
      <Path d="M13.5 28H18.5C18.5 29 17.4 29.8 16 29.8C14.6 29.8 13.5 29 13.5 28Z" fill={UI_COLORS.inkMuted} />
    </Svg>
  );
}

export function WarningSparkSprite({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      {/* Triángulo redondeado cálido */}
      <Path
        d="M14.2 5.2C15 3.8 17 3.8 17.8 5.2L28.2 23.6C29 25 28 26.8 26.4 26.8H5.6C4 26.8 3 25 3.8 23.6L14.2 5.2Z"
        fill={UI_COLORS.amber}
      />
      {/* Cara interior luminosa */}
      <Path
        d="M14.7 7.6C15.3 6.6 16.7 6.6 17.3 7.6L25.4 22.1C26 23.1 25.3 24.4 24.1 24.4H7.9C6.7 24.4 6 23.1 6.6 22.1L14.7 7.6Z"
        fill={UI_COLORS.gold}
      />
      {/* Signo de exclamación */}
      <Path d="M16 11.8V17.8" stroke={UI_COLORS.amberDeep} strokeWidth="2.8" strokeLinecap="round" />
      <Circle cx="16" cy="21.5" r="1.6" fill={UI_COLORS.amberDeep} />
    </Svg>
  );
}
