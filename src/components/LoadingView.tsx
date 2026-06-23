import { ActivityIndicator, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

export interface LoadingViewProps {
  message?: string;
  fullScreen?: boolean;
  overlay?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function LoadingView({
  message = 'Loading…',
  fullScreen = false,
  overlay = false,
  style,
}: LoadingViewProps) {
  const { theme } = useTheme();

  return (
    <View
      pointerEvents={overlay ? 'auto' : 'box-none'}
      style={[
        styles.container,
        fullScreen && styles.expand,
        fullScreen && { backgroundColor: theme.colors.background },
        overlay && [styles.overlay, { backgroundColor: theme.colors.scrim }],
        style,
      ]}>
      <ActivityIndicator color={theme.colors.primary} size="large" />
      {message ? (
        <Text
          style={[
            theme.typography.body,
            {
              color: theme.colors.onSurfaceVariant,
              marginTop: theme.spacing.md,
            },
          ]}>
          {message}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  expand: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 10,
  },
});
