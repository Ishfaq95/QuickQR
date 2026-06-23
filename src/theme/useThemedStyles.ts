import { useTheme } from '@/theme';

export function useThemedStyles<T>(factory: (theme: ReturnType<typeof useTheme>['theme']) => T): T {
  const { theme } = useTheme();
  return factory(theme);
}
