import type { PermissionStatus } from 'react-native-permissions';
import { RESULTS } from 'react-native-permissions';

export type CameraPermissionStatus = PermissionStatus;

export interface CameraPermissionResult {
  status: CameraPermissionStatus;
  isGranted: boolean;
  canAskAgain: boolean;
}

export type PhotoPermissionStatus = PermissionStatus;

export interface PhotoPermissionResult {
  status: PhotoPermissionStatus;
  isGranted: boolean;
  canAskAgain: boolean;
}

export function isCameraPermissionGranted(
  status: CameraPermissionStatus,
): boolean {
  return status === RESULTS.GRANTED || status === RESULTS.LIMITED;
}

export function canRequestCameraPermission(
  status: CameraPermissionStatus,
): boolean {
  return status === RESULTS.DENIED;
}

export function isCameraPermissionBlocked(
  status: CameraPermissionStatus,
): boolean {
  return status === RESULTS.BLOCKED;
}

export function isCameraPermissionDenied(
  status: CameraPermissionStatus,
): boolean {
  return status === RESULTS.DENIED || status === RESULTS.BLOCKED;
}
