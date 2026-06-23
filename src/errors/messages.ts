import type {
  CameraPermissionResult,
  PhotoPermissionResult,
} from '@/types/permissions';
import type { GalleryScanFailureReason } from '@/types/galleryScan';

import type { AppError, AppErrorCode } from './types';
import { isAppError } from './types';

type DatabaseErrorContext = 'init' | 'load' | 'save' | 'delete';

const ERROR_COPY: Record<
  AppErrorCode,
  Pick<AppError, 'title' | 'message' | 'recoverable'>
> = {
  unknown: {
    title: 'Something went wrong',
    message: 'An unexpected problem occurred. Please try again.',
    recoverable: true,
  },
  camera_unavailable: {
    title: 'Camera unavailable',
    message: 'This device does not have a camera available for scanning.',
    recoverable: false,
  },
  camera_runtime: {
    title: 'Camera unavailable',
    message: 'The camera could not start. Close other apps using the camera and try again.',
    recoverable: true,
  },
  camera_permission_denied: {
    title: 'Camera access needed',
    message: 'Allow camera access so QuickQR can scan QR codes and barcodes.',
    recoverable: true,
  },
  camera_permission_blocked: {
    title: 'Camera access blocked',
    message: 'Enable camera access in Settings to continue scanning.',
    recoverable: true,
  },
  photo_permission_denied: {
    title: 'Photo access needed',
    message: 'Allow photo access so QuickQR can scan images from your gallery.',
    recoverable: true,
  },
  photo_permission_blocked: {
    title: 'Photo access blocked',
    message: 'Enable photo access in Settings to scan images from your gallery.',
    recoverable: true,
  },
  database_unavailable: {
    title: 'Storage unavailable',
    message: 'Scan history is temporarily unavailable. You can still scan codes.',
    recoverable: true,
  },
  database_load: {
    title: 'Unable to load history',
    message: 'Your scan history could not be loaded. Pull down to try again.',
    recoverable: true,
  },
  database_save: {
    title: 'Unable to save scan',
    message: 'This scan could not be saved to history. Your result is still available.',
    recoverable: true,
  },
  database_delete: {
    title: 'Unable to update history',
    message: 'Your scan history could not be updated. Please try again.',
    recoverable: true,
  },
  gallery_scan: {
    title: 'Unable to scan image',
    message: 'This image could not be scanned. Try another photo with a clear code.',
    recoverable: true,
  },
  barcode_scanner: {
    title: 'Scanner error',
    message: 'The scanner encountered a problem. Try scanning again.',
    recoverable: true,
  },
  render_crash: {
    title: 'Something went wrong',
    message: 'The app ran into an unexpected problem. Please try again.',
    recoverable: true,
  },
  action_failed: {
    title: 'Unable to complete action',
    message: 'This action could not be completed. Please try again later.',
    recoverable: true,
  },
};

const GALLERY_SCAN_MESSAGES: Record<
  Exclude<GalleryScanFailureReason, 'cancelled'>,
  string
> = {
  permission_denied: ERROR_COPY.photo_permission_denied.message,
  no_code_found:
    'No QR code or barcode was found in this image. Try a clearer photo with the code fully visible.',
  unsupported_image:
    'This image could not be read. Please choose a supported photo format such as JPEG or PNG.',
  picker_error: 'Could not open your photo library. Please try again.',
};

export function createAppError(
  code: AppErrorCode,
  overrides: Partial<Pick<AppError, 'title' | 'message' | 'recoverable'>> = {},
  cause?: unknown,
): AppError {
  const defaults = ERROR_COPY[code];

  return {
    code,
    title: overrides.title ?? defaults.title,
    message: overrides.message ?? defaults.message,
    recoverable: overrides.recoverable ?? defaults.recoverable,
    cause,
  };
}

export function toAppError(error: unknown, fallbackCode: AppErrorCode = 'unknown'): AppError {
  if (isAppError(error)) {
    return error;
  }

  return createAppError(fallbackCode, {}, error);
}

export function fromCameraUnavailableError(cause?: unknown): AppError {
  return createAppError('camera_unavailable', {}, cause);
}

export function fromCameraRuntimeError(cause?: unknown): AppError {
  return createAppError('camera_runtime', {}, cause);
}

export function fromCameraPermissionResult(
  result: CameraPermissionResult,
): AppError | null {
  if (result.isGranted) {
    return null;
  }

  if (result.status === 'blocked') {
    return createAppError('camera_permission_blocked', {}, result.status);
  }

  if (result.status === 'unavailable') {
    return createAppError('camera_unavailable', {}, result.status);
  }

  return createAppError('camera_permission_denied', {}, result.status);
}

export function fromPhotoPermissionResult(
  result: PhotoPermissionResult,
): AppError | null {
  if (result.isGranted) {
    return null;
  }

  if (result.status === 'blocked') {
    return createAppError('photo_permission_blocked', {}, result.status);
  }

  if (result.status === 'unavailable') {
    return createAppError('action_failed', {
      title: 'Photo access unavailable',
      message: 'Photo library access is not available on this device.',
    }, result.status);
  }

  return createAppError('photo_permission_denied', {}, result.status);
}

export function fromPermissionStatus(
  permission: 'camera' | 'photo',
  status: CameraPermissionResult['status'],
): AppError | null {
  const result = {
    status,
    isGranted: status === 'granted' || status === 'limited',
    canAskAgain: status === 'denied',
  };

  return permission === 'camera'
    ? fromCameraPermissionResult(result)
    : fromPhotoPermissionResult(result);
}

export function fromDatabaseError(
  context: DatabaseErrorContext,
  cause?: unknown,
): AppError {
  switch (context) {
    case 'init':
      return createAppError('database_unavailable', {}, cause);
    case 'load':
      return createAppError('database_load', {}, cause);
    case 'save':
      return createAppError('database_save', {}, cause);
    case 'delete':
      return createAppError('database_delete', {}, cause);
    default:
      return createAppError('unknown', {}, cause);
  }
}

export function fromGalleryScanReason(
  reason: GalleryScanFailureReason,
): AppError | null {
  if (reason === 'cancelled') {
    return null;
  }

  return createAppError(
    reason === 'permission_denied' ? 'photo_permission_denied' : 'gallery_scan',
    {
      message: GALLERY_SCAN_MESSAGES[reason],
    },
    reason,
  );
}

export function fromBarcodeScannerError(cause?: unknown): AppError {
  return createAppError('barcode_scanner', {}, cause);
}

export function fromRenderCrash(cause?: unknown): AppError {
  return createAppError('render_crash', {}, cause);
}

export function fromActionFailure(cause?: unknown): AppError {
  return createAppError('action_failed', {}, cause);
}

export function requiresSettingsAction(error: AppError): boolean {
  return (
    error.code === 'camera_permission_blocked' ||
    error.code === 'photo_permission_blocked'
  );
}

export function getAppErrorMessage(error: AppError): string {
  return error.message;
}
