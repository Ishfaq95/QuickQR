import {
  useCameraDevice as useVisionCameraDevice,
  useCameraDevices,
} from 'react-native-vision-camera';

import { CAMERA_POSITION } from '@/constants';
import { fromCameraUnavailableError } from '@/errors';
import type { UseCameraDeviceResult } from '@/types';

export function useCameraDevice(): UseCameraDeviceResult {
  const devices = useCameraDevices();
  const device = useVisionCameraDevice(CAMERA_POSITION);

  const isDiscoveringDevices = device == null && devices.length === 0;
  const isLoading = isDiscoveringDevices;

  const error =
    !isLoading && device == null ? fromCameraUnavailableError() : null;

  return {
    device,
    isLoading,
    error,
    hasDevice: device != null,
  };
}
