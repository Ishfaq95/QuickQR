import { Platform } from 'react-native';
import {
  check,
  PERMISSIONS,
  request,
  RESULTS,
  type Permission,
  type PermissionStatus,
} from 'react-native-permissions';

import type { CameraPermissionResult } from '@/types';

function getCameraPermission(): Permission {
  if (Platform.OS === 'ios') {
    return PERMISSIONS.IOS.CAMERA;
  }

  if (Platform.OS === 'android') {
    return PERMISSIONS.ANDROID.CAMERA;
  }

  throw new Error(`Camera permission is not supported on ${Platform.OS}`);
}

function toCameraPermissionResult(status: PermissionStatus): CameraPermissionResult {
  return {
    status,
    isGranted: status === RESULTS.GRANTED || status === RESULTS.LIMITED,
    canAskAgain: status === RESULTS.DENIED,
  };
}

export async function checkCameraPermission(): Promise<CameraPermissionResult> {
  const permission = getCameraPermission();
  const status = await check(permission);

  return toCameraPermissionResult(status);
}

export async function requestCameraPermission(): Promise<CameraPermissionResult> {
  const permission = getCameraPermission();
  const currentStatus = await check(permission);

  if (
    currentStatus === RESULTS.GRANTED ||
    currentStatus === RESULTS.LIMITED ||
    currentStatus === RESULTS.BLOCKED ||
    currentStatus === RESULTS.UNAVAILABLE
  ) {
    return toCameraPermissionResult(currentStatus);
  }

  const status = await request(permission);

  return toCameraPermissionResult(status);
}
