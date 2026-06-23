import {
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '@/theme';

export interface IconButtonProps extends Omit<PressableProps, 'style'> {
  icon: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'filled' | 'tonal' | 'ghost';
  style?: StyleProp<ViewStyle>;
}

export function IconButton({
  icon,
  size = 'md',
  variant = 'tonal',
  disabled,
  style,
  ...props
}: IconButtonProps) {
  const { theme } = useTheme();

  const dimension =
    size === 'sm'
      ? theme.layout.minTouchTarget - theme.spacing.sm
      : size === 'lg'
        ? theme.layout.minTouchTarget + theme.spacing.sm
        : theme.layout.minTouchTarget;

  const backgroundColor =
    variant === 'filled'
      ? theme.colors.primary
      : variant === 'tonal'
        ? theme.colors.primaryContainer
        : 'transparent';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor,
          borderRadius: theme.radii.full,
          height: dimension,
          opacity: disabled ? 0.4 : pressed ? 0.85 : 1,
          width: dimension,
        },
        variant === 'filled' ? theme.shadows.sm : null,
        style,
      ]}
      {...props}>
      <View style={styles.iconWrap}>{icon}</View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
