import AsyncStorage from '@react-native-async-storage/async-storage';

import { THEME_PREFERENCE_STORAGE_KEY } from '@/constants/appPreferences';
import type { ThemePreference } from '@/theme/types';

function isThemePreference(value: string): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

export async function loadThemePreference(): Promise<ThemePreference | null> {
  try {
    const storedValue = await AsyncStorage.getItem(THEME_PREFERENCE_STORAGE_KEY);

    if (storedValue == null || !isThemePreference(storedValue)) {
      return null;
    }

    return storedValue;
  } catch {
    return null;
  }
}

export async function saveThemePreference(preference: ThemePreference): Promise<void> {
  try {
    await AsyncStorage.setItem(THEME_PREFERENCE_STORAGE_KEY, preference);
  } catch {
    // Preference changes still apply for the current session.
  }
}
