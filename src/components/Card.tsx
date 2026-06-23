import { StyleSheet, View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

export interface CardProps extends ViewProps {
  elevated?: boolean;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Card({
  children,
  elevated = false,
  padded = true,
  style,
  ...props
}: CardProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: elevated
            ? theme.colors.surfaceElevated
            : theme.colors.surface,
          borderColor: theme.colors.outlineVariant,
          borderRadius: theme.layout.borderRadius,
          borderWidth: elevated ? 0 : 1,
          padding: padded ? theme.spacing.md : 0,
        },
        elevated ? theme.shadows.md : null,
        style,
      ]}
      {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
