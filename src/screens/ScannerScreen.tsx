import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppError } from '@/components/AppErrorProvider';
import { LoadingView } from '@/components/LoadingView';
import { ScannerCamera } from '@/components/ScannerCamera';
import { ScannerOverlay } from '@/components/ScannerOverlay';
import { LOADING_MESSAGES } from '@/constants';
import {
  useCameraDevice,
  useCameraPermission,
  useGalleryImport,
  useQRCodeScanner,
  useScanHistoryPersistence,
} from '@/hooks';
import { ROUTES } from '@/navigation';
import type { RootStackParamList } from '@/navigation/types';
import { fromBarcodeScannerError } from '@/errors';
import { useTheme } from '@/theme';
import { getScanFrameSize } from '@/utils';

export function ScannerScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [flashEnabled, setFlashEnabled] = useState(false);
  const { showError } = useAppError();

  const { device, isLoading: isDeviceLoading, error: deviceError, hasDevice } =
    useCameraDevice();
  const {
    ensureCameraPermission,
    isLoading: isPermissionLoading,
    permissionError,
  } = useCameraPermission();
  const { persistScan } = useScanHistoryPersistence();
  const { barcodeOutput, isScanning, pause, resume } = useQRCodeScanner({
    onScanError: error => {
      showError(fromBarcodeScannerError(error));
    },
    onScanSuccess: scanResult => {
      void persistScan(scanResult);
      navigation.navigate(ROUTES.Result, { scanResult });
    },
  });
  const { importFromGallery, isImporting } = useGalleryImport({
    onComplete: resume,
    onStart: pause,
  });

  const cameraError = useMemo(
    () => (isPermissionLoading ? null : permissionError ?? deviceError),
    [deviceError, isPermissionLoading, permissionError],
  );

  const isCameraLoading = isPermissionLoading || isDeviceLoading;
  const loadingMessage = isPermissionLoading
    ? LOADING_MESSAGES.PERMISSION
    : LOADING_MESSAGES.CAMERA_INIT;

  const frameSize = getScanFrameSize(
    width,
    height,
    insets,
    theme.layout,
    theme.spacing,
  );
  const flashAvailable = device?.hasTorch ?? false;
  const cameraIsActive =
    isScanning && hasDevice && permissionError == null && !isPermissionLoading;
  const showOverlay =
    hasDevice &&
    !isCameraLoading &&
    cameraError == null &&
    cameraIsActive &&
    !isImporting;

  useEffect(() => {
    if (!isScanning && flashEnabled) {
      setFlashEnabled(false);
    }
  }, [flashEnabled, isScanning]);

  useFocusEffect(
    useCallback(() => {
      void ensureCameraPermission();
      resume();
      return () => {
        setFlashEnabled(false);
        pause();
      };
    }, [ensureCameraPermission, pause, resume]),
  );

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleToggleFlash = useCallback(() => {
    setFlashEnabled(current => !current);
  }, []);

  const handleGalleryPress = useCallback(() => {
    void importFromGallery();
  }, [importFromGallery]);

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <ScannerCamera
        barcodeOutput={barcodeOutput}
        device={device}
        error={cameraError}
        hasDevice={hasDevice}
        isActive={cameraIsActive}
        isLoading={isCameraLoading}
        loadingMessage={loadingMessage}
        style={styles.fill}
        torchMode={flashEnabled ? 'on' : 'off'}
      />
      {showOverlay ? (
        <ScannerOverlay
          flashAvailable={flashAvailable}
          flashEnabled={flashEnabled}
          frameSize={frameSize}
          onBack={handleBack}
          onGalleryPress={handleGalleryPress}
          onToggleFlash={handleToggleFlash}
        />
      ) : null}
      {isImporting ? (
        <LoadingView
          message={LOADING_MESSAGES.GALLERY_IMPORT}
          overlay
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    ...StyleSheet.absoluteFill,
  },
  root: {
    flex: 1,
  },
});
