import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import type { CameraDevice, CameraOutput } from 'react-native-vision-camera';
import { Camera, type CameraRef } from 'react-native-vision-camera';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { EmptyState } from '@/components/EmptyState';
import { LoadingView } from '@/components/LoadingView';
import { CAMERA_PREVIEW, LOADING_MESSAGES } from '@/constants';
import { fromCameraRuntimeError, type AppError } from '@/errors';
import { useTheme } from '@/theme';
import { isBenignCameraError } from '@/utils/cameraErrors';

export interface ScannerCameraProps {
  device: CameraDevice | undefined;
  barcodeOutput: CameraOutput;
  isActive: boolean;
  isLoading?: boolean;
  loadingMessage?: string;
  error?: AppError | null;
  hasDevice?: boolean;
  torchMode?: 'on' | 'off';
  style?: StyleProp<ViewStyle>;
}

async function applyTorchMode(
  controller: NonNullable<CameraRef['controller']>,
  mode: 'on' | 'off',
): Promise<void> {
  try {
    await controller.setTorchMode(mode);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    if (!isBenignCameraError(message)) {
      throw error;
    }
  }
}

export function ScannerCamera({
  device,
  barcodeOutput,
  isActive,
  isLoading = false,
  loadingMessage = LOADING_MESSAGES.CAMERA_INIT,
  error = null,
  hasDevice = device != null,
  torchMode = 'off',
  style,
}: ScannerCameraProps) {
  const { theme } = useTheme();
  const cameraRef = useRef<CameraRef>(null);
  const torchAppliedRef = useRef(false);
  const [runtimeError, setRuntimeError] = useState<AppError | null>(null);
  const [isSessionStarted, setIsSessionStarted] = useState(false);

  useEffect(() => {
    if (isActive) {
      setRuntimeError(null);
    }
  }, [isActive]);

  useEffect(() => {
    if (!isActive) {
      setIsSessionStarted(false);
      torchAppliedRef.current = false;
    }
  }, [isActive]);

  useEffect(() => {
    setIsSessionStarted(false);
  }, [device?.id]);

  useEffect(() => {
    if (!isSessionStarted || !isActive) {
      return;
    }

    const controller = cameraRef.current?.controller;

    if (controller == null) {
      return;
    }

    if (torchMode === 'on') {
      void applyTorchMode(controller, 'on').then(() => {
        torchAppliedRef.current = true;
      });
      return;
    }

    if (torchAppliedRef.current) {
      void applyTorchMode(controller, 'off').then(() => {
        torchAppliedRef.current = false;
      });
    }
  }, [isActive, isSessionStarted, torchMode]);

  const fallbackError = runtimeError ?? error;
  const showStartupLoader =
    hasDevice && device != null && isActive && !isSessionStarted && !fallbackError;

  if (isLoading) {
    return (
      <LoadingView
        fullScreen
        message={loadingMessage}
        style={[styles.fill, { backgroundColor: theme.colors.background }, style]}
      />
    );
  }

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
    <View style={[styles.fill, style]}>
      <Camera
        ref={cameraRef}
        device={device}
        implementationMode={CAMERA_PREVIEW.implementationMode}
        isActive={isActive}
        onError={cameraError => {
          if (isBenignCameraError(cameraError.message)) {
            return;
          }

          setRuntimeError(fromCameraRuntimeError(cameraError));
        }}
        onStarted={() => setIsSessionStarted(true)}
        onStopped={() => {
          setIsSessionStarted(false);
          torchAppliedRef.current = false;
        }}
        outputs={[barcodeOutput]}
        resizeMode={CAMERA_PREVIEW.resizeMode}
        style={styles.fill}
      />
      {showStartupLoader ? (
        <LoadingView
          fullScreen
          message={LOADING_MESSAGES.CAMERA_INIT}
          style={[
            styles.startupLoader,
            { backgroundColor: theme.colors.background },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  startupLoader: {
    ...StyleSheet.absoluteFill,
  },
});
