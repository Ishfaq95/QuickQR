import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

import {
  loadThemePreference,
  saveThemePreference,
} from '@/services/themePreferenceService';

import { createTheme } from './createTheme';
import type { ColorScheme, Theme, ThemePreference } from './types';

interface ThemeContextValue {
  theme: Theme;
  colorScheme: ColorScheme;
  themePreference: ThemePreference;
  setColorScheme: (scheme: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  children: ReactNode;
  initialScheme?: ThemePreference;
}

export function ThemeProvider({
  children,
  initialScheme = 'system',
}: ThemeProviderProps) {
  const systemScheme = useSystemColorScheme();
  const [themePreference, setThemePreference] =
    useState<ThemePreference>(initialScheme);

  useEffect(() => {
    void loadThemePreference().then(storedPreference => {
      if (storedPreference != null) {
        setThemePreference(storedPreference);
      }
    });
  }, []);

  const colorScheme: ColorScheme =
    themePreference === 'system'
      ? systemScheme === 'dark'
        ? 'dark'
        : 'light'
      : themePreference;

  const theme = useMemo(() => createTheme(colorScheme), [colorScheme]);

  const setColorScheme = useCallback((scheme: ThemePreference) => {
    setThemePreference(scheme);
    void saveThemePreference(scheme);
  }, []);

  const value = useMemo(
    () => ({ theme, colorScheme, themePreference, setColorScheme }),
    [theme, colorScheme, themePreference, setColorScheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
