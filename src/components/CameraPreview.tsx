import { useState } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Camera } from 'react-native-vision-camera';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { EmptyState } from '@/components/EmptyState';
import { LoadingView } from '@/components/LoadingView';
import { CAMERA_PREVIEW, LOADING_MESSAGES } from '@/constants';
import { fromCameraRuntimeError, type AppError } from '@/errors';
import { useCameraDevice } from '@/hooks';
import { useTheme } from '@/theme';
import { isBenignCameraError } from '@/utils/cameraErrors';

export interface CameraPreviewProps {
  isActive?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function CameraPreview({ isActive = true, style }: CameraPreviewProps) {
  const { theme } = useTheme();
  const { device, isLoading, error, hasDevice } = useCameraDevice();
  const [runtimeError, setRuntimeError] = useState<AppError | null>(null);

  if (isLoading) {
    return (
      <LoadingView
        fullScreen
        message={LOADING_MESSAGES.CAMERA_INIT}
        style={[styles.fill, { backgroundColor: theme.colors.background }, style]}
      />
    );
  }

  const fallbackError = runtimeError ?? error;

  if (!hasDevice || !device || fallbackError) {
    return (
      <EmptyState
        description={fallbackError?.message}
        icon={
          <MaterialCommunityIcons
            color={theme.colors.onSurfaceVariant}
            name="camera-off-outline"
            size={theme.metrics.icon.featured}
          />
        }
        style={[styles.fill, { backgroundColor: theme.colors.background }, style]}
        title={fallbackError?.title ?? 'Camera unavailable'}
      />
    );
  }

  return (
    <Camera
      device={device}
      implementationMode={CAMERA_PREVIEW.implementationMode}
      isActive={isActive}
      onError={cameraError => {
        if (isBenignCameraError(cameraError.message)) {
          return;
        }

        setRuntimeError(fromCameraRuntimeError(cameraError));
      }}
      resizeMode={CAMERA_PREVIEW.resizeMode}
      style={[styles.fill, style]}
    />
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
