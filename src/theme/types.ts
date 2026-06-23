export type ColorScheme = 'light' | 'dark';

export type ThemePreference = ColorScheme | 'system';

export interface ThemeColors {
  primary: string;
  primaryContainer: string;
  onPrimary: string;
  onPrimaryContainer: string;

  success: string;
  successContainer: string;
  onSuccess: string;

  warning: string;
  warningContainer: string;
  onWarning: string;

  error: string;
  errorContainer: string;
  onError: string;

  background: string;
  surface: string;
  surfaceVariant: string;
  surfaceElevated: string;

  onBackground: string;
  onSurface: string;
  onSurfaceVariant: string;

  outline: string;
  outlineVariant: string;

  overlay: string;
  scrim: string;

  scanFrame: string;
  scanCorner: string;
}

export interface ThemeTypography {
  display: {
    fontSize: number;
    lineHeight: number;
    fontWeight: '700';
    letterSpacing: number;
  };
  heading: {
    fontSize: number;
    lineHeight: number;
    fontWeight: '600';
    letterSpacing: number;
  };
  body: {
    fontSize: number;
    lineHeight: number;
    fontWeight: '400';
    letterSpacing: number;
  };
  bodyMedium: {
    fontSize: number;
    lineHeight: number;
    fontWeight: '500';
    letterSpacing: number;
  };
  caption: {
    fontSize: number;
    lineHeight: number;
    fontWeight: '400';
    letterSpacing: number;
  };
  label: {
    fontSize: number;
    lineHeight: number;
    fontWeight: '600';
    letterSpacing: number;
  };
}

export interface ThemeSpacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

export interface ThemeRadii {
  sm: number;
  md: number;
  lg: number;
  full: number;
}

export interface ThemeShadows {
  none: object;
  sm: object;
  md: object;
  lg: object;
}

export interface ThemeLayout {
  minTouchTarget: number;
  borderRadius: number;
  screenPaddingHorizontal: number;
  contentMaxWidth: number;
  wideLayoutMinWidth: number;
}

export interface ThemeMetrics {
  icon: {
    sm: number;
    md: number;
    nav: number;
    lg: number;
    xl: number;
    display: number;
    featured: number;
    hero: number;
  };
  emptyState: {
    iconContainerSize: number;
    actionMinWidth: number;
  };
  header: {
    minHeight: number;
    sideWidth: number;
  };
  list: {
    badgeSize: number;
  };
  result: {
    badgeSize: number;
  };
  hero: {
    badgeSize: number;
  };
}

export interface ThemeAnimations {
  fast: number;
  normal: number;
  slow: number;
}

export interface Theme {
  scheme: ColorScheme;
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing: ThemeSpacing;
  radii: ThemeRadii;
  shadows: ThemeShadows;
  layout: ThemeLayout;
  metrics: ThemeMetrics;
  animations: ThemeAnimations;
  isDark: boolean;
}
