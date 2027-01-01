import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  Polygon,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { UI_COLORS } from '../theme/tokens';

export function AccessorySprite({ id, size = 56 }: { id: string; size?: number }) {
  switch (id) {
    case 'acc_shades':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Defs>
            <RadialGradient id="shadesGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={UI_COLORS.sky} stopOpacity="0.45" />
              <Stop offset="100%" stopColor={UI_COLORS.sky} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="32" cy="32" r="28" fill="url(#shadesGlow)" />
          {/* Montura principal */}
          <Path
            d="M7 24H57L54 39C53 42 50 44 45 44H38C35 44 33 41 32 37C31 41 29 44 26 44H19C14 44 11 42 10 39L7 24Z"
            fill={UI_COLORS.bgSlateDeep}
          />
          {/* Borde superior brillante */}
          <Rect x="8" y="23" width="48" height="3.5" rx="1.75" fill={UI_COLORS.borderSlate} />
          {/* Lentes con reflejo neón */}
          <Path d="M12 28H29L27 39C26.5 40.5 25 41 23 41H17C14.5 41 13.5 40 13 38.5L12 28Z" fill={UI_COLORS.surfaceSlate} />
          <Path d="M35 28H52L51 38.5C50.5 40 49.5 41 47 41H41C39 41 37.5 40.5 37 39L35 28Z" fill={UI_COLORS.surfaceSlate} />
          <Path d="M15 29L21 39" stroke={UI_COLORS.sky} strokeWidth="3.2" strokeLinecap="round" />
          <Path d="M21 29L24 34" stroke={UI_COLORS.skyLight} strokeWidth="1.8" strokeLinecap="round" />
          <Path d="M38 29L44 39" stroke={UI_COLORS.sky} strokeWidth="3.2" strokeLinecap="round" />
          <Path d="M44 29L47 34" stroke={UI_COLORS.skyLight} strokeWidth="1.8" strokeLinecap="round" />
        </Svg>
      );

    case 'acc_scarf':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Defs>
            <RadialGradient id="scarfGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={UI_COLORS.mint} stopOpacity="0.4" />
              <Stop offset="100%" stopColor={UI_COLORS.mint} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="32" cy="32" r="28" fill="url(#scarfGlow)" />
          {/* Cola colgante */}
          <Path d="M37 31L49 33L46 53L34 51Z" fill={UI_COLORS.violetDeep} />
          <Path d="M36 42L47.5 43.5" stroke={UI_COLORS.mint} strokeWidth="4" />
          {/* Flecos */}
          <Path d="M36 51L35 56M40 52L39.5 57M44 52.5L44 57" stroke={UI_COLORS.violetSoft} strokeWidth="2.2" strokeLinecap="round" />
          {/* Cuello de bufanda */}
          <Rect x="10" y="20" width="44" height="16" rx="8" fill={UI_COLORS.violetRoyal} />
          <Rect x="18" y="20" width="7" height="16" fill={UI_COLORS.mint} />
          <Rect x="34" y="20" width="7" height="16" fill={UI_COLORS.mint} />
          {/* Brillo superior */}
          <Rect x="14" y="22.5" width="36" height="3" rx="1.5" fill={UI_COLORS.white} opacity={0.28} />
        </Svg>
      );

    case 'acc_headphones':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Defs>
            <RadialGradient id="hpGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={UI_COLORS.violetSoft} stopOpacity="0.45" />
              <Stop offset="100%" stopColor={UI_COLORS.violetSoft} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="32" cy="32" r="28" fill="url(#hpGlow)" />
          {/* Diadema */}
          <Path
            d="M14 35C14 19 21 12 32 12C43 12 50 19 50 35"
            stroke={UI_COLORS.sky}
            strokeWidth="6.5"
            strokeLinecap="round"
            fill="none"
          />
          <Path
            d="M17 34C17 21 23 15 32 15C41 15 47 21 47 34"
            stroke={UI_COLORS.violetRoyal}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          {/* Orejera izquierda */}
          <Rect x="8" y="30" width="12" height="21" rx="6" fill={UI_COLORS.bgIndigoDeep} />
          <Rect x="10.5" y="33" width="5.5" height="15" rx="2.75" fill={UI_COLORS.sky} />
          <Rect x="17" y="32" width="4" height="17" rx="2" fill={UI_COLORS.violetSoft} />
          {/* Orejera derecha */}
          <Rect x="44" y="30" width="12" height="21" rx="6" fill={UI_COLORS.bgIndigoDeep} />
          <Rect x="48" y="33" width="5.5" height="15" rx="2.75" fill={UI_COLORS.sky} />
          <Rect x="43" y="32" width="4" height="17" rx="2" fill={UI_COLORS.violetSoft} />
        </Svg>
      );

    case 'acc_monocle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Defs>
            <RadialGradient id="monoGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={UI_COLORS.gold} stopOpacity="0.45" />
              <Stop offset="100%" stopColor={UI_COLORS.gold} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="32" cy="32" r="28" fill="url(#monoGlow)" />
          {/* Cadenita dorada */}
          <Path
            d="M44 35C48 44 45 53 38 56"
            stroke={UI_COLORS.gold}
            strokeWidth="2.6"
            strokeDasharray="3.5 3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Cristal */}
          <Circle cx="29" cy="28" r="15" fill="rgba(56, 189, 248, 0.3)" />
          {/* Aro dorado */}
          <Circle cx="29" cy="28" r="15" stroke={UI_COLORS.gold} strokeWidth="4.5" />
          <Circle cx="29" cy="28" r="12.5" stroke={UI_COLORS.yellowSoft} strokeWidth="1.2" opacity={0.8} />
          {/* Destello en el vidrio */}
          <Path d="M21 21C23 18 27 17 31 18" stroke={UI_COLORS.white} strokeWidth="2.8" strokeLinecap="round" opacity={0.9} />
          <Circle cx="44" cy="32" r="3" fill={UI_COLORS.amberShadow} />
        </Svg>
      );

    case 'acc_crown':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Defs>
            <RadialGradient id="crownGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={UI_COLORS.gold} stopOpacity="0.52" />
              <Stop offset="100%" stopColor={UI_COLORS.gold} stopOpacity="0" />
            </RadialGradient>
            <LinearGradient id="crownGold" x1="12" y1="14" x2="52" y2="50" gradientUnits="userSpaceOnUse">
              <Stop offset="0%" stopColor={UI_COLORS.yellowSoft} />
              <Stop offset="50%" stopColor={UI_COLORS.gold} />
              <Stop offset="100%" stopColor={UI_COLORS.amberShadow} />
            </LinearGradient>
          </Defs>
          <Circle cx="32" cy="32" r="28" fill="url(#crownGlow)" />
          {/* Cuerpo de la corona */}
          <Path
            d="M11 43L15 20L25 30L32 14L39 30L49 20L53 43Z"
            fill="url(#crownGold)"
          />
          {/* Base de la corona */}
          <Rect x="11" y="40" width="42" height="8" rx="4" fill={UI_COLORS.amberBrown} />
          <Rect x="12" y="40.5" width="40" height="4.5" rx="2.25" fill={UI_COLORS.amber} />
          {/* Joyas */}
          <Circle cx="32" cy="34" r="4" fill={UI_COLORS.macRed} />
          <Circle cx="31" cy="32.5" r="1.3" fill={UI_COLORS.white} opacity={0.85} />
          <Circle cx="20" cy="36" r="2.7" fill={UI_COLORS.sky} />
          <Circle cx="44" cy="36" r="2.7" fill={UI_COLORS.sky} />
          {/* Bolitas en las puntas */}
          <Circle cx="15" cy="19" r="2.6" fill={UI_COLORS.yellowSoft} />
          <Circle cx="32" cy="13" r="3" fill={UI_COLORS.yellowSoft} />
          <Circle cx="49" cy="19" r="2.6" fill={UI_COLORS.yellowSoft} />
        </Svg>
      );

    default:
      // Gorrito clásico de Byte
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Defs>
            <RadialGradient id="beanieGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={UI_COLORS.violetBright} stopOpacity="0.48" />
              <Stop offset="100%" stopColor={UI_COLORS.violetBright} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="32" cy="32" r="28" fill="url(#beanieGlow)" />
          <Path d="M13 40C14 21 22 14 32 14C42 14 50 21 51 40Z" fill={UI_COLORS.violetBright} />
          <Path d="M23 19C21 25 20 31 20 36" stroke={UI_COLORS.violetLight} strokeWidth="2.4" strokeLinecap="round" opacity={0.6} />
          <Path d="M32 16V36" stroke={UI_COLORS.violetLight} strokeWidth="2.4" strokeLinecap="round" opacity={0.5} />
          <Path d="M41 19C43 25 44 31 44 36" stroke={UI_COLORS.violetLight} strokeWidth="2.4" strokeLinecap="round" opacity={0.6} />
          <Rect x="10" y="34" width="44" height="12" rx="6" fill={UI_COLORS.violetShadow} />
          <Rect x="11" y="34.5" width="42" height="5" rx="2.5" fill={UI_COLORS.violetRoyal} />
          <Polygon points="32,36 36,40 32,44 28,40" fill={UI_COLORS.gold} />
        </Svg>
      );
  }
}

export function ShopItemSprite({
  id,
  category,
  size = 52,
}: {
  id: string;
  category: string;
  size?: number;
}) {
  if (id === 'boost_streak_freeze') {
    return (
      <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <Defs>
          <LinearGradient id="iceShield" x1="14" y1="10" x2="50" y2="56" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor={UI_COLORS.skyLight} />
            <Stop offset="50%" stopColor={UI_COLORS.sky} />
            <Stop offset="100%" stopColor={UI_COLORS.skyShadow} />
          </LinearGradient>
        </Defs>
        <Path
          d="M32 7L52 15V31C52 44 43 52 32 57C21 52 12 44 12 31V15L32 7Z"
          fill="url(#iceShield)"
        />
        <Path
          d="M32 12L47 18V31C47 41 40 47.5 32 51.5V12Z"
          fill={UI_COLORS.skyDeep}
          opacity={0.28}
        />
        {/* Copo / cristal interior */}
        <Path d="M32 20V42M22 31H42M25 24L39 38M39 24L25 38" stroke={UI_COLORS.white} strokeWidth="2.8" strokeLinecap="round" />
        <Circle cx="32" cy="31" r="4" fill={UI_COLORS.skyBg} />
      </Svg>
    );
  }

  if (id === 'boost_double_xp') {
    return (
      <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <Defs>
          <LinearGradient id="xpLiquid" x1="18" y1="26" x2="46" y2="54" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor={UI_COLORS.yellowSoft} />
            <Stop offset="55%" stopColor={UI_COLORS.gold} />
            <Stop offset="100%" stopColor={UI_COLORS.orangeDeep} />
          </LinearGradient>
        </Defs>
        {/* Corcho y cuello */}
        <Rect x="26" y="8" width="12" height="7" rx="2.5" fill={UI_COLORS.amberBrown} />
        <Rect x="23" y="14" width="18" height="5" rx="2.5" fill={UI_COLORS.borderLight} />
        {/* Frasco */}
        <Path
          d="M25 19H39V26L50 42C52 46 49 54 43 54H21C15 54 12 46 14 42L25 26V19Z"
          fill={UI_COLORS.borderSlate}
        />
        {/* Poción dorada */}
        <Path
          d="M21 33H43L48 42C49.5 45.5 47 51 42 51H22C17 51 14.5 45.5 16 42L21 33Z"
          fill="url(#xpLiquid)"
        />
        {/* Rayo blanco brillante */}
        <Polygon points="34,31 25,43 32,43 30,50 39,38 32,38" fill={UI_COLORS.white} />
        <Circle cx="24" cy="45" r="2" fill={UI_COLORS.yellowSoft} opacity={0.85} />
      </Svg>
    );
  }

  if (id === 'boost_refill_hearts') {
    return (
      <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <Defs>
          <LinearGradient id="heartGrad" x1="14" y1="14" x2="50" y2="54" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor={UI_COLORS.pinkSoft} />
            <Stop offset="50%" stopColor={UI_COLORS.dangerBright} />
            <Stop offset="100%" stopColor={UI_COLORS.dangerShadow} />
          </LinearGradient>
        </Defs>
        <Path
          d="M32 54C32 54 10 41 10 24C10 16.5 15.8 11 22.5 11C26.8 11 30.2 13.3 32 16.5C33.8 13.3 37.2 11 41.5 11C48.2 11 54 16.5 54 24C54 41 32 54 32 54Z"
          fill="url(#heartGrad)"
        />
        <Ellipse cx="21" cy="21" rx="5" ry="3" transform="rotate(-30 21 21)" fill={UI_COLORS.white} opacity={0.55} />
        {/* Destello */}
        <Polygon points="48,10 50,15 55,17 50,19 48,24 46,19 41,17 46,15" fill={UI_COLORS.yellowSoft} />
      </Svg>
    );
  }

  if (category === 'titulos') {
    return (
      <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <Path d="M21 36L16 55L26 50L31 56L33 38Z" fill={UI_COLORS.violetRoyal} />
        <Path d="M43 36L48 55L38 50L33 56L31 38Z" fill={UI_COLORS.pink} />
        <Circle cx="32" cy="26" r="16" fill={UI_COLORS.gold} />
        <Circle cx="32" cy="26" r="12" fill={UI_COLORS.amber} />
        <Polygon points="32,16 35,23 42,23.5 36.5,28 38,35 32,31.2 26,35 27.5,28 22,23.5 29,23" fill={UI_COLORS.yellowSoft} />
      </Svg>
    );
  }

  if (category === 'sonidos') {
    return (
      <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <Circle cx="32" cy="32" r="24" fill={UI_COLORS.surfaceVioletAlt} />
        <Path d="M18 26H26L36 17V47L26 38H18V26Z" fill={UI_COLORS.sky} />
        <Path d="M41 24C44.5 27.5 44.5 36.5 41 40" stroke={UI_COLORS.violetSoft} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <Path d="M46 19C52 25 52 39 46 45" stroke={UI_COLORS.mint} strokeWidth="3.2" strokeLinecap="round" fill="none" />
      </Svg>
    );
  }

  // Escenarios
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <Rect x="10" y="12" width="44" height="40" rx="10" fill={UI_COLORS.bgIndigoDeep} stroke={UI_COLORS.violetSoft} strokeWidth="2.5" />
      <Circle cx="23" cy="24" r="5" fill={UI_COLORS.yellowSoft} />
      <Path d="M12 42L25 30L36 40L44 33L52 42V44C52 47.5 49.5 50 46 50H18C14.5 50 12 47.5 12 44V42Z" fill={UI_COLORS.violetRoyal} />
      <Circle cx="42" cy="21" r="1.8" fill={UI_COLORS.white} />
      <Circle cx="36" cy="26" r="1.4" fill={UI_COLORS.sky} />
    </Svg>
  );
}
