import { Platform } from 'react-native';

import type { ColorScheme, ThemeColors, ThemeShadows } from './types';

function createShadows(scheme: ColorScheme, colors: ThemeColors): ThemeShadows {
  const shadowColor = scheme === 'dark' ? colors.background : colors.onBackground;

  return {
    none: {},
    sm: Platform.select({
      ios: {
        shadowColor,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: scheme === 'dark' ? 0.3 : 0.08,
        shadowRadius: 3,
      },
      android: { elevation: 2 },
      default: {},
    }) ?? {},
    md: Platform.select({
      ios: {
        shadowColor,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: scheme === 'dark' ? 0.35 : 0.12,
        shadowRadius: 8,
      },
      android: { elevation: 4 },
      default: {},
    }) ?? {},
    lg: Platform.select({
      ios: {
        shadowColor,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: scheme === 'dark' ? 0.4 : 0.16,
        shadowRadius: 16,
      },
      android: { elevation: 8 },
      default: {},
    }) ?? {},
  };
}

export { createShadows };
