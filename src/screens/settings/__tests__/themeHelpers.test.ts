import {
  getThemePreferenceLabel,
  THEME_PREFERENCE_OPTIONS,
} from '@/screens/settings/themeHelpers';

describe('themeHelpers', () => {
  it('returns labels for each theme preference', () => {
    expect(getThemePreferenceLabel('system')).toBe('System default');
    expect(getThemePreferenceLabel('light')).toBe('Light');
    expect(getThemePreferenceLabel('dark')).toBe('Dark');
  });

  it('defines all supported theme preference options', () => {
    expect(THEME_PREFERENCE_OPTIONS.map(option => option.value)).toEqual([
      'system',
      'light',
      'dark',
    ]);
  });
});
