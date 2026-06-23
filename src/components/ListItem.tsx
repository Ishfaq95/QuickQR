import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '@/theme';

export interface ListItemProps extends Omit<PressableProps, 'style'> {
  title: string;
  subtitle?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  showDivider?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function ListItem({
  title,
  subtitle,
  leading,
  trailing,
  showDivider = true,
  disabled,
  style,
  ...props
}: ListItemProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || !props.onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: pressed ? theme.colors.surfaceVariant : 'transparent',
          minHeight: theme.layout.minTouchTarget,
          paddingHorizontal: theme.spacing.md,
        },
        style,
      ]}
      {...props}>
      {leading ? <View style={[styles.leading, { marginRight: theme.spacing.md }]}>{leading}</View> : null}
      <View style={styles.content}>
        <Text
          numberOfLines={1}
          style={[theme.typography.bodyMedium, { color: theme.colors.onSurface }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text
            numberOfLines={2}
            style={[
              theme.typography.caption,
              { color: theme.colors.onSurfaceVariant, marginTop: theme.spacing.xs },
            ]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {trailing ? <View style={[styles.trailing, { marginLeft: theme.spacing.sm }]}>{trailing}</View> : null}
      {showDivider ? (
        <View
          style={[
            styles.divider,
            {
              backgroundColor: theme.colors.outlineVariant,
              bottom: 0,
              left: leading ? theme.spacing.md + 40 : theme.spacing.md,
              right: theme.spacing.md,
            },
          ]}
        />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    position: 'relative',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    position: 'absolute',
  },
  leading: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  trailing: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
