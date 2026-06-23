import type { ThemePreference } from '@/theme/types';

export const THEME_PREFERENCE_OPTIONS: ReadonlyArray<{
  value: ThemePreference;
  label: string;
}> = [
  { value: 'system', label: 'System default' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function getThemePreferenceLabel(preference: ThemePreference): string {
  return (
    THEME_PREFERENCE_OPTIONS.find(option => option.value === preference)?.label ??
    'System default'
  );
}
