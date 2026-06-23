import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton } from '@/components/IconButton';
import { useTheme } from '@/theme';

export interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  transparent?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function ScreenHeader({
  title,
  subtitle,
  onBack,
  rightAction,
  transparent = false,
  style,
}: ScreenHeaderProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: transparent ? 'transparent' : theme.colors.background,
          paddingBottom: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
          paddingTop: insets.top + theme.spacing.sm,
        },
        style,
      ]}>
      <View
        style={[
          styles.row,
          {
            minHeight: theme.metrics.header.minHeight,
          },
        ]}>
        <View style={[styles.side, { minWidth: theme.metrics.header.sideWidth }]}>
          {onBack ? (
            <IconButton
              accessibilityLabel="Go back"
              icon={
                <Text style={[theme.typography.heading, { color: theme.colors.onSurface }]}>
                  ←
                </Text>
              }
              onPress={onBack}
              variant="ghost"
            />
          ) : null}
        </View>
        <View style={styles.center}>
          <Text
            numberOfLines={1}
            style={[theme.typography.heading, { color: theme.colors.onBackground, textAlign: 'center' }]}>
            {title}
          </Text>
          {subtitle ? (
            <Text
              numberOfLines={1}
              style={[
                theme.typography.caption,
                {
                  color: theme.colors.onSurfaceVariant,
                  marginTop: theme.spacing.xs,
                  textAlign: 'center',
                },
              ]}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <View style={[styles.side, styles.right, { minWidth: theme.metrics.header.sideWidth }]}>
          {rightAction}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
  },
  container: {
    width: '100%',
  },
  right: {
    alignItems: 'flex-end',
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  side: {},
});
