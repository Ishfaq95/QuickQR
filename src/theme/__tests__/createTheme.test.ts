import { createTheme } from '@/theme/createTheme';
import { layout } from '@/theme/layout';

describe('createTheme', () => {
  it('creates light and dark themes from the shared token set', () => {
    const lightTheme = createTheme('light');
    const darkTheme = createTheme('dark');

    expect(lightTheme.isDark).toBe(false);
    expect(darkTheme.isDark).toBe(true);
    expect(lightTheme.colors.background).not.toBe(darkTheme.colors.background);
    expect(lightTheme.shadows.sm).not.toEqual(darkTheme.shadows.sm);
  });

  it('derives metrics from typography, spacing, and layout tokens', () => {
    const theme = createTheme('light');

    expect(theme.metrics.icon.sm).toBe(theme.typography.caption.lineHeight);
    expect(theme.metrics.emptyState.iconContainerSize).toBe(
      layout.minTouchTarget + theme.spacing.lg,
    );
    expect(theme.layout.contentMaxWidth).toBe(720);
    expect(theme.layout.wideLayoutMinWidth).toBe(768);
  });
});
