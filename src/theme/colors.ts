import type { ColorScheme, ThemeColors } from './types';

const brand = {
  primary: '#2563EB',
  success: '#16A34A',
  warning: '#F59E0B',
  error: '#DC2626',
} as const;

const lightColors: ThemeColors = {
  primary: brand.primary,
  primaryContainer: '#DBEAFE',
  onPrimary: '#FFFFFF',
  onPrimaryContainer: '#1E3A8A',

  success: brand.success,
  successContainer: '#DCFCE7',
  onSuccess: '#FFFFFF',

  warning: brand.warning,
  warningContainer: '#FEF3C7',
  onWarning: '#FFFFFF',

  error: brand.error,
  errorContainer: '#FEE2E2',
  onError: '#FFFFFF',

  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceVariant: '#F1F5F9',
  surfaceElevated: '#FFFFFF',

  onBackground: '#0F172A',
  onSurface: '#1E293B',
  onSurfaceVariant: '#64748B',

  outline: '#CBD5E1',
  outlineVariant: '#E2E8F0',

  overlay: 'rgba(15, 23, 42, 0.45)',
  scrim: 'rgba(15, 23, 42, 0.6)',

  scanFrame: '#FFFFFF',
  scanCorner: brand.primary,
};

const darkColors: ThemeColors = {
  primary: '#3B82F6',
  primaryContainer: '#1E3A8A',
  onPrimary: '#FFFFFF',
  onPrimaryContainer: '#DBEAFE',

  success: '#22C55E',
  successContainer: '#14532D',
  onSuccess: '#FFFFFF',

  warning: '#FBBF24',
  warningContainer: '#78350F',
  onWarning: '#0F172A',

  error: '#EF4444',
  errorContainer: '#7F1D1D',
  onError: '#FFFFFF',

  background: '#0F172A',
  surface: '#1E293B',
  surfaceVariant: '#334155',
  surfaceElevated: '#273449',

  onBackground: '#F8FAFC',
  onSurface: '#F1F5F9',
  onSurfaceVariant: '#94A3B8',

  outline: '#475569',
  outlineVariant: '#334155',

  overlay: 'rgba(0, 0, 0, 0.55)',
  scrim: 'rgba(0, 0, 0, 0.7)',

  scanFrame: '#FFFFFF',
  scanCorner: '#3B82F6',
};

export function getColors(scheme: ColorScheme): ThemeColors {
  return scheme === 'dark' ? darkColors : lightColors;
}

export { brand };
