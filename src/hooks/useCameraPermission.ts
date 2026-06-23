import { useCallback, useState } from 'react';

import { fromCameraPermissionResult, type AppError } from '@/errors';
import { requestCameraPermission } from '@/services';

export function useCameraPermission() {
  const [permissionError, setPermissionError] = useState<AppError | null>(null);
  const [isGranted, setIsGranted] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  const ensureCameraPermission = useCallback(async () => {
    setIsLoading(true);
    setPermissionError(null);

    try {
      const result = await requestCameraPermission();
      const error = fromCameraPermissionResult(result);

      setIsGranted(result.isGranted);
      setPermissionError(error);

      return result.isGranted;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearPermissionError = useCallback(() => {
    setPermissionError(null);
  }, []);

  return {
    clearPermissionError,
    ensureCameraPermission,
    isGranted,
    isLoading,
    permissionError,
  };
}
