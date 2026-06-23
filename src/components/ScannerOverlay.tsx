import { StyleSheet, useWindowDimensions, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton } from '@/components/IconButton';
import { ScanFrame } from '@/components/ScanFrame';
import { useTheme } from '@/theme';

export interface ScannerOverlayProps {
  frameSize: number;
  flashEnabled: boolean;
  flashAvailable: boolean;
  onBack: () => void;
  onToggleFlash: () => void;
  onGalleryPress: () => void;
}

export function ScannerOverlay({
  frameSize,
  flashEnabled,
  flashAvailable,
  onBack,
  onToggleFlash,
  onGalleryPress,
}: ScannerOverlayProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const topBarHeight = insets.top + theme.layout.minTouchTarget + theme.spacing.sm;
  const bottomBarHeight =
    insets.bottom + theme.layout.minTouchTarget + theme.spacing.lg;
  const availableHeight = height - topBarHeight - bottomBarHeight;
  const frameTop = topBarHeight + Math.max(0, (availableHeight - frameSize) / 2);
  const frameLeft = (width - frameSize) / 2;
  const sideWidth = frameLeft;

  return (
    <View pointerEvents="box-none" style={styles.root}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <View
          style={[
            styles.scrim,
            {
              backgroundColor: theme.colors.scrim,
              height: frameTop,
            },
          ]}
        />
        <View style={[styles.row, { height: frameSize }]}>
          <View
            style={[
              styles.scrim,
              {
                backgroundColor: theme.colors.scrim,
                width: sideWidth,
              },
            ]}
          />
          <View style={{ height: frameSize, width: frameSize }} />
          <View
            style={[
              styles.scrim,
              {
                backgroundColor: theme.colors.scrim,
                flex: 1,
              },
            ]}
          />
        </View>
        <View
          style={[
            styles.scrim,
            {
              backgroundColor: theme.colors.scrim,
              flex: 1,
            },
          ]}
        />
      </View>

      <View
        pointerEvents="box-none"
        style={[
          styles.framePosition,
          {
            height: frameSize,
            left: frameLeft,
            top: frameTop,
            width: frameSize,
          },
        ]}>
        <ScanFrame size={frameSize} />
      </View>

      <View
        pointerEvents="box-none"
        style={[
          styles.topBar,
          {
            paddingHorizontal: theme.layout.screenPaddingHorizontal,
            paddingTop: insets.top + theme.spacing.sm,
          },
        ]}>
        <IconButton
          accessibilityLabel="Go back"
          icon={
            <MaterialCommunityIcons
              color={theme.colors.scanFrame}
              name="arrow-left"
              size={theme.metrics.icon.lg}
            />
          }
          onPress={onBack}
          variant="ghost"
        />
      </View>

      <View
        pointerEvents="box-none"
        style={[
          styles.bottomBar,
          {
            paddingBottom: insets.bottom + theme.spacing.lg,
            paddingHorizontal: theme.layout.screenPaddingHorizontal,
          },
        ]}>
        <IconButton
          accessibilityLabel={flashEnabled ? 'Turn flash off' : 'Turn flash on'}
          disabled={!flashAvailable}
          icon={
            <MaterialCommunityIcons
              color={theme.colors.scanFrame}
              name={flashEnabled ? 'flash' : 'flash-off'}
              size={theme.metrics.icon.lg}
            />
          }
          onPress={onToggleFlash}
          variant="ghost"
        />
        <IconButton
          accessibilityLabel="Import from gallery"
          icon={
            <MaterialCommunityIcons
              color={theme.colors.scanFrame}
              name="image-outline"
              size={theme.metrics.icon.lg}
            />
          }
          onPress={onGalleryPress}
          variant="ghost"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomBar: {
    alignItems: 'center',
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    left: 0,
    position: 'absolute',
    right: 0,
  },
  framePosition: {
    position: 'absolute',
  },
  root: {
    ...StyleSheet.absoluteFill,
  },
  row: {
    flexDirection: 'row',
  },
  scrim: {
    width: '100%',
  },
  topBar: {
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
});
