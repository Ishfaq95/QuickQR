import type { EdgeInsets } from 'react-native-safe-area-context';

import type { ThemeLayout, ThemeSpacing } from '@/theme/types';

export function getScanFrameSize(
  windowWidth: number,
  windowHeight: number,
  insets: EdgeInsets,
  layout: ThemeLayout,
  spacing: ThemeSpacing,
): number {
  const horizontalMargin = layout.screenPaddingHorizontal * 2;
  const topBarHeight = insets.top + layout.minTouchTarget + spacing.sm;
  const bottomBarHeight = insets.bottom + layout.minTouchTarget + spacing.lg;
  const availableHeight = windowHeight - topBarHeight - bottomBarHeight;
  const maxWidth = windowWidth - horizontalMargin;
  const maxHeight = availableHeight - spacing.md;

  return Math.floor(Math.min(maxWidth, maxHeight));
}
