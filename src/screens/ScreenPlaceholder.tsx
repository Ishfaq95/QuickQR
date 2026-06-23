import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';

interface ScreenPlaceholderProps {
  label: string;
}

export function ScreenPlaceholder({ label }: ScreenPlaceholderProps) {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[theme.typography.heading, { color: theme.colors.onBackground }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
});
