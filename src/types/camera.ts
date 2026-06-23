import type { CameraDevice } from 'react-native-vision-camera';

import type { AppError } from '@/errors';

export interface UseCameraDeviceResult {
  device: CameraDevice | undefined;
  isLoading: boolean;
  error: AppError | null;
  hasDevice: boolean;
}
