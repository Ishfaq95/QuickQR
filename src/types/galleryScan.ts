import type { ScanResult } from '@/types';

export type GalleryScanFailureReason =
  | 'permission_denied'
  | 'cancelled'
  | 'no_code_found'
  | 'unsupported_image'
  | 'picker_error';

export interface GalleryScanSuccess {
  scanResult: ScanResult;
  imageUri: string;
}

export interface GalleryScanResult {
  success: boolean;
  data?: GalleryScanSuccess;
  error?: string;
  reason?: GalleryScanFailureReason;
}
