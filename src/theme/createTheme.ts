import { animations } from './animations';
import { getColors } from './colors';
import { layout } from './layout';
import { createThemeMetrics } from './metrics';
import { radii } from './radii';
import { createShadows } from './shadows';
import { spacing } from './spacing';
import { typography } from './typography';
import type { ColorScheme, Theme } from './types';

export function createTheme(scheme: ColorScheme): Theme {
  const colors = getColors(scheme);

  return {
    scheme,
    isDark: scheme === 'dark',
    colors,
    typography,
    spacing,
    radii,
    shadows: createShadows(scheme, colors),
    layout,
    metrics: createThemeMetrics(typography, spacing, layout),
    animations,
  };
}
