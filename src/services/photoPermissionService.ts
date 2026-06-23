import { Platform } from 'react-native';
import {
  check,
  PERMISSIONS,
  request,
  RESULTS,
  type Permission,
  type PermissionStatus,
} from 'react-native-permissions';

import type { PhotoPermissionResult } from '@/types';

function getPhotoLibraryPermission(): Permission {
  if (Platform.OS === 'android') {
    if (typeof Platform.Version === 'number' && Platform.Version >= 33) {
      return PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
    }

    return PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
  }

  return PERMISSIONS.IOS.PHOTO_LIBRARY;
}

function toPhotoPermissionResult(status: PermissionStatus): PhotoPermissionResult {
  return {
    status,
    isGranted: status === RESULTS.GRANTED || status === RESULTS.LIMITED,
    canAskAgain: status === RESULTS.DENIED,
  };
}

function isIosPhotoPickerPermissionless(): boolean {
  return Platform.OS === 'ios';
}

export async function checkPhotoLibraryPermission(): Promise<PhotoPermissionResult> {
  if (isIosPhotoPickerPermissionless()) {
    return {
      status: RESULTS.GRANTED,
      isGranted: true,
      canAskAgain: false,
    };
  }

  const permission = getPhotoLibraryPermission();
  const status = await check(permission);

  return toPhotoPermissionResult(status);
}

export async function requestPhotoLibraryPermission(): Promise<PhotoPermissionResult> {
  if (isIosPhotoPickerPermissionless()) {
    return {
      status: RESULTS.GRANTED,
      isGranted: true,
      canAskAgain: false,
    };
  }

  const permission = getPhotoLibraryPermission();
  const currentStatus = await check(permission);

  if (
    currentStatus === RESULTS.GRANTED ||
    currentStatus === RESULTS.LIMITED ||
    currentStatus === RESULTS.BLOCKED ||
    currentStatus === RESULTS.UNAVAILABLE
  ) {
    return toPhotoPermissionResult(currentStatus);
  }

  const status = await request(permission);

  return toPhotoPermissionResult(status);
}
