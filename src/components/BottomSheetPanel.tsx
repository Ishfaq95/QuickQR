import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';

export interface BottomSheetPanelProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function BottomSheetPanel({ children, style }: BottomSheetPanelProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderTopLeftRadius: theme.radii.lg,
          borderTopRightRadius: theme.radii.lg,
          paddingBottom: insets.bottom + theme.spacing.md,
          paddingHorizontal: theme.spacing.md,
          paddingTop: theme.spacing.sm,
        },
        theme.shadows.lg,
        style,
      ]}>
      <View
        style={[
          styles.handle,
          {
            backgroundColor: theme.colors.outline,
            borderRadius: theme.radii.full,
            marginBottom: theme.spacing.md,
          },
        ]}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  handle: {
    alignSelf: 'center',
    height: 4,
    width: 40,
  },
});
