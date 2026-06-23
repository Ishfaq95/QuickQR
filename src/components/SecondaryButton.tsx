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

export interface SecondaryButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

export function SecondaryButton({
  label,
  loading = false,
  disabled,
  icon,
  style,
  labelStyle,
  ...props
}: SecondaryButtonProps) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.outline,
          borderRadius: theme.layout.borderRadius,
          borderWidth: 1,
          minHeight: theme.layout.minTouchTarget,
          opacity: isDisabled ? 0.5 : pressed ? 0.92 : 1,
          paddingHorizontal: theme.spacing.lg,
        },
        style,
      ]}
      {...props}>
      {loading ? (
        <ActivityIndicator color={theme.colors.primary} />
      ) : (
        <>
          {icon}
          <Text
            style={[
              theme.typography.label,
              { color: theme.colors.primary, marginLeft: icon ? theme.spacing.sm : 0 },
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
