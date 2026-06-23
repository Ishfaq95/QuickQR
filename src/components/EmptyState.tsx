import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useTheme } from '@/theme';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  style,
}: EmptyStateProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.lg,
        },
        style,
      ]}>
      {icon ? (
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: theme.colors.surfaceVariant,
              borderRadius: theme.radii.full,
              height: theme.metrics.emptyState.iconContainerSize,
              marginBottom: theme.spacing.lg,
              width: theme.metrics.emptyState.iconContainerSize,
            },
          ]}>
          {icon}
        </View>
      ) : null}
      <Text
        style={[
          theme.typography.heading,
          { color: theme.colors.onSurface, textAlign: 'center' },
        ]}>
        {title}
      </Text>
      {description ? (
        <Text
          style={[
            theme.typography.body,
            {
              color: theme.colors.onSurfaceVariant,
              marginTop: theme.spacing.sm,
              textAlign: 'center',
            },
          ]}>
          {description}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <PrimaryButton
          label={actionLabel}
          onPress={onAction}
          style={{
            marginTop: theme.spacing.lg,
            minWidth: theme.metrics.emptyState.actionMinWidth,
          }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
