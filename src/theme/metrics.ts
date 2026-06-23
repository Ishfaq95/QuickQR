import type { ThemeMetrics, ThemeSpacing, ThemeLayout, ThemeTypography } from './types';

function createIconMetrics(typography: ThemeTypography, spacing: ThemeSpacing) {
  return {
    sm: typography.caption.lineHeight,
    md: typography.label.lineHeight,
    nav: typography.heading.fontSize,
    lg: typography.body.lineHeight,
    xl: typography.heading.lineHeight,
    display: typography.display.fontSize,
    featured: spacing.xl + spacing.xs,
    hero: typography.display.lineHeight,
  };
}

export function createThemeMetrics(
  typography: ThemeTypography,
  spacing: ThemeSpacing,
  layout: ThemeLayout,
): ThemeMetrics {
  return {
    icon: createIconMetrics(typography, spacing),
    emptyState: {
      iconContainerSize: layout.minTouchTarget + spacing.lg,
      actionMinWidth: spacing.xl * 5,
    },
    header: {
      minHeight: layout.minTouchTarget,
      sideWidth: layout.minTouchTarget,
    },
    list: {
      badgeSize: layout.minTouchTarget - spacing.sm,
    },
    result: {
      badgeSize: layout.minTouchTarget + spacing.sm,
    },
    hero: {
      badgeSize: layout.minTouchTarget + spacing.xl,
    },
  };
}
