import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import { UI_COLORS } from '../theme/tokens';

export type SerpixesIconName =
  | 'terminal'
  | 'laboratorio'
  | 'rayos-x'
  | 'duelo'
  | 'bug'
  | 'repaso'
  | 'guia'
  | 'glosario'
  | 'racha'
  | 'gema'
  | 'cofre'
  | 'medalla';

export interface SerpixesIconProps {
  name: SerpixesIconName;
  size?: number;
  color?: string;
  accentColor?: string;
  strokeWidth?: number;
}

/**
 * Set de 12 iconos propios de Serpixes (viewBox 24x24, trazo orgánico de 2 px
 * con terminaciones redondeadas y un acento opcional coherente con Byte).
 * Los SVG fuente viven en `assets/icons/<name>.svg`.
 */
export const SerpixesIcon = React.memo(function SerpixesIcon({
  name,
  size = 24,
  color = UI_COLORS.inkOnDark,
  accentColor = UI_COLORS.mint,
  strokeWidth = 2,
}: SerpixesIconProps) {
  const strokeProps = {
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  const accentStrokeProps = {
    stroke: accentColor,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {name === 'terminal' && (
        <>
          <Path
            d="M3.5 6.2c0-1.4 1.1-2.4 2.5-2.5l12.2-.2c1.4 0 2.3 1.1 2.3 2.5l-.2 11.8c0 1.4-1.1 2.5-2.5 2.5l-11.8.2c-1.4 0-2.5-1.1-2.5-2.5V6.2Z"
            {...strokeProps}
          />
          <Path d="M7.5 10.2l3.2 2.4-3.1 2.6" {...strokeProps} />
          <Path d="M12.8 15.2h4" {...accentStrokeProps} />
          <Circle cx={17.5} cy={7.2} r={0.9} fill={accentColor} />
        </>
      )}

      {name === 'laboratorio' && (
        <>
          <Path d="M9.2 3.5h5.8" {...strokeProps} />
          <Path
            d="M10.2 3.5v5.2l-5.3 8.8c-.8 1.3.1 3 1.6 3h11.1c1.5 0 2.4-1.7 1.6-3l-5.2-8.8V3.5"
            {...strokeProps}
          />
          <Path d="M7.5 15.2c2.2-.9 4.1.9 6.3 0 1-.4 1.9-.5 2.8-.2" {...accentStrokeProps} />
          <Circle cx={11.2} cy={17.6} r={0.9} fill={accentColor} />
          <Circle cx={14.2} cy={12.2} r={0.8} fill={accentColor} />
        </>
      )}

      {name === 'rayos-x' && (
        <>
          <Path
            d="M4.2 5.4c0-1.1.9-1.9 2-1.9h11.4c1.2 0 2.1.9 2.1 2.1l-.2 12.6c0 1.2-.9 2.1-2.1 2.1H6.1c-1.1 0-2-.9-2-2l.1-12.9Z"
            {...strokeProps}
          />
          <Path d="M7.8 8.5h4.4" {...accentStrokeProps} />
          <Path d="M7.8 12.1h8.4" {...accentStrokeProps} />
          <Path d="M7.8 15.6h5.8" {...strokeProps} />
          <Path d="M16.2 7.4l.8 1.6" {...accentStrokeProps} />
        </>
      )}

      {name === 'duelo' && (
        <>
          <Path d="M5.2 5.5l13.2 13" {...strokeProps} />
          <Path d="M18.8 5.5L5.6 18.5" {...strokeProps} />
          <Path d="M4.5 15.6l3.9 3.8" {...strokeProps} />
          <Path d="M19.5 15.6l-3.9 3.8" {...strokeProps} />
          <Path d="M12 4.2v2.4" {...accentStrokeProps} />
          <Circle cx={12} cy={12} r={1.4} fill={accentColor} />
        </>
      )}

      {name === 'bug' && (
        <>
          <Path d="M8.4 8.2c0-2.1 1.6-3.6 3.6-3.6s3.6 1.5 3.6 3.6" {...strokeProps} />
          <Path
            d="M7.2 10.2c0-1.1.9-2 2-2h5.6c1.1 0 2 .9 2 2l-.3 4.8c-.2 2.9-2 5-4.5 5s-4.3-2.1-4.5-5l-.3-4.8Z"
            {...strokeProps}
          />
          <Path d="M12 8.4v11.4" {...accentStrokeProps} />
          <Path d="M4.2 11.4l2.9.6M4.4 15.6l3-.8M19.8 11.2l-2.9.8M19.6 15.8l-3-1" {...strokeProps} />
          <Path d="M9.6 4.8L8.1 3.1M14.4 4.8l1.6-1.6" {...accentStrokeProps} />
        </>
      )}

      {name === 'repaso' && (
        <>
          <Path d="M19.4 11.4a7.5 7.5 0 1 1-2.5-5.6" {...strokeProps} />
          <Path d="M17.2 3.4l.4 3.4-3.4-.3" {...strokeProps} />
          <Path d="M9.8 12.2c.8-1.4 2.1-1.9 3.2-1.1 1 .8 1.2 2.3.2 3.3" {...accentStrokeProps} />
          <Circle cx={11.4} cy={14.5} r={0.9} fill={accentColor} />
        </>
      )}

      {name === 'guia' && (
        <>
          <Path
            d="M4.2 5.4c2.4-.7 5.2-.4 7.8 1.1 2.6-1.5 5.4-1.8 7.8-1.1v12.8c-2.4-.6-5.2-.2-7.8 1.2-2.6-1.4-5.4-1.8-7.8-1.2V5.4Z"
            {...strokeProps}
          />
          <Path d="M12 6.5v12.9" {...strokeProps} />
          <Path d="M15.4 5.4v5.1l1.5-1.1 1.5 1.1V5.2" {...accentStrokeProps} />
        </>
      )}

      {name === 'glosario' && (
        <>
          <Path
            d="M5.4 6.6l10.8-2.2c1-.2 2 .5 2.2 1.5l1.4 9.5c.2 1-.5 2-1.5 2.2"
            {...strokeProps}
          />
          <Path
            d="M4.2 8.4c0-1.1.9-2 2-2h9.4c1.1 0 2 .9 2 2v9.4c0 1.1-.9 2-2 2H6.2c-1.1 0-2-.9-2-2V8.4Z"
            {...strokeProps}
          />
          <Path d="M7.6 11.4h6.2" {...accentStrokeProps} />
          <Path d="M7.6 14.8h4.2" {...strokeProps} />
        </>
      )}

      {name === 'racha' && (
        <>
          <Path
            d="M12.6 3.4c.5 3.1-1.9 4.5-2.1 6.7-.1 1.1.7 1.8 1.5 1.8 1.2 0 1.8-1.1 2.2-2.2 2.4 1.6 4.1 4.1 3.9 7-.2 3-2.8 5-6.1 5-3.4 0-6.1-2.3-6.1-5.8 0-3.7 2.8-6.4 4.4-8.8.8-1.2 1.5-2.3 2.3-3.7Z"
            {...strokeProps}
          />
          <Path
            d="M12 18.2c-1.2 0-2.1-.9-2.1-2.1 0-1.1.9-1.9 1.9-2.7.9.9 2.1 1.7 2.1 2.8 0 1.1-.8 2-1.9 2Z"
            {...accentStrokeProps}
          />
        </>
      )}

      {name === 'gema' && (
        <>
          <Path d="M7.4 4.4h9.4l3.7 5.2-8.4 10.6-8.6-10.5 3.9-5.3Z" {...strokeProps} />
          <Path d="M3.7 9.7h16.6" {...strokeProps} />
          <Path d="M9.5 4.4l-1.2 5.3 3.8 10.5 3.7-10.5-1.1-5.3" {...accentStrokeProps} />
        </>
      )}

      {name === 'cofre' && (
        <>
          <Path
            d="M4.2 10.4c0-3.1 2.5-5.4 5.8-5.6h4c3.3.2 5.8 2.5 5.8 5.6v7.4c0 1.1-.9 2-2 2H6.2c-1.1 0-2-.9-2-2v-7.4Z"
            {...strokeProps}
          />
          <Path d="M4.4 11.4h15.2" {...strokeProps} />
          <Path d="M12 9.2l2.1 2.2-2.1 2.3-2.1-2.3L12 9.2Z" {...accentStrokeProps} />
          <Path d="M8.5 5.1v6.2M15.5 5.1v6.2" {...strokeProps} />
        </>
      )}

      {name === 'medalla' && (
        <>
          <Path d="M12 3.4l5.8 3.2v6.6L12 16.5l-5.8-3.3V6.6L12 3.4Z" {...strokeProps} />
          <Path d="M8.6 15.2l-1.2 5.4 4.6-2.2 4.6 2.2-1.2-5.4" {...strokeProps} />
          <Path d="M9.7 9.9l1.6 1.5 3.1-3.1" {...accentStrokeProps} />
        </>
      )}
    </Svg>
  );
});
