jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

import AsyncStorage from '@react-native-async-storage/async-storage';

import { THEME_PREFERENCE_STORAGE_KEY } from '@/constants/appPreferences';
import {
  loadThemePreference,
  saveThemePreference,
} from '@/services/themePreferenceService';

const mockGetItem = AsyncStorage.getItem as jest.MockedFunction<
  typeof AsyncStorage.getItem
>;
const mockSetItem = AsyncStorage.setItem as jest.MockedFunction<
  typeof AsyncStorage.setItem
>;

describe('themePreferenceService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('loads a stored theme preference', async () => {
    mockGetItem.mockResolvedValueOnce('dark');

    await expect(loadThemePreference()).resolves.toBe('dark');
    expect(mockGetItem).toHaveBeenCalledWith(THEME_PREFERENCE_STORAGE_KEY);
  });

  it('returns null for invalid stored values', async () => {
    mockGetItem.mockResolvedValueOnce('sepia');

    await expect(loadThemePreference()).resolves.toBeNull();
  });

  it('persists theme preference changes', async () => {
    await saveThemePreference('light');

    expect(mockSetItem).toHaveBeenCalledWith(THEME_PREFERENCE_STORAGE_KEY, 'light');
  });
});
