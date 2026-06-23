import { useEffect } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { useTheme } from '@/theme';

export interface ScanFrameProps {
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export function ScanFrame({ size = 260, style }: ScanFrameProps) {
  const { theme } = useTheme();
  const scanLine = useSharedValue(0);

  useEffect(() => {
    scanLine.value = withRepeat(
      withTiming(1, { duration: 2200, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [scanLine]);

  const lineStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: scanLine.value * (size - 4) }],
  }));

  const cornerSize = 24;

  return (
    <View style={[styles.container, { height: size, width: size }, style]}>
      <View
        style={[
          styles.frame,
          {
            borderColor: theme.colors.scanFrame,
            borderRadius: theme.layout.borderRadius,
            height: size,
            width: size,
          },
        ]}
      />
      {(['topLeft', 'topRight', 'bottomLeft', 'bottomRight'] as const).map(corner => (
        <View
          key={corner}
          style={[
            styles.corner,
            cornerStyles[corner],
            {
              borderColor: theme.colors.scanCorner,
              height: cornerSize,
              width: cornerSize,
            },
          ]}
        />
      ))}
      <Animated.View
        style={[
          lineStyle,
          {
            backgroundColor: theme.colors.primary,
            borderRadius: 2,
            height: 3,
            left: theme.spacing.sm,
            opacity: 0.9,
            position: 'absolute',
            right: theme.spacing.sm,
            top: 0,
          },
        ]}
      />
    </View>
  );
}

const cornerStyles = StyleSheet.create({
  bottomLeft: {
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    bottom: 0,
    left: 0,
  },
  bottomRight: {
    borderBottomWidth: 4,
    borderRightWidth: 4,
    bottom: 0,
    right: 0,
  },
  topLeft: {
    borderLeftWidth: 4,
    borderTopWidth: 4,
    left: 0,
    top: 0,
  },
  topRight: {
    borderRightWidth: 4,
    borderTopWidth: 4,
    right: 0,
    top: 0,
  },
});

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  corner: {
    position: 'absolute',
  },
  frame: {
    borderWidth: 1,
    opacity: 0.35,
  },
});
