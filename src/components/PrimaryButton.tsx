import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '@/theme';

export interface PrimaryButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

export function PrimaryButton({
  label,
  loading = false,
  disabled,
  icon,
  style,
  labelStyle,
  ...props
}: PrimaryButtonProps) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: theme.colors.primary,
          borderRadius: theme.layout.borderRadius,
          minHeight: theme.layout.minTouchTarget,
          opacity: isDisabled ? 0.5 : pressed ? 0.88 : 1,
          paddingHorizontal: theme.spacing.lg,
        },
        theme.shadows.sm,
        style,
      ]}
      {...props}>
      {loading ? (
        <ActivityIndicator color={theme.colors.onPrimary} />
      ) : (
        <>
          {icon}
          <Text
            style={[
              theme.typography.label,
              { color: theme.colors.onPrimary, marginLeft: icon ? theme.spacing.sm : 0 },
              labelStyle,
            ]}>
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
});
