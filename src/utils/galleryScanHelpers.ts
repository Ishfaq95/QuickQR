import { fromGalleryScanReason } from '@/errors';
import type { GalleryScanFailureReason } from '@/types/galleryScan';

export function normalizeImagePath(uri: string): string {
  const trimmedUri = uri.trim();

  if (trimmedUri.length === 0) {
    return trimmedUri;
  }

  if (
    trimmedUri.startsWith('file://') ||
    trimmedUri.startsWith('content://') ||
    trimmedUri.startsWith('http://') ||
    trimmedUri.startsWith('https://')
  ) {
    return trimmedUri;
  }

  return `file://${trimmedUri}`;
}

export function getGalleryScanErrorMessage(reason: GalleryScanFailureReason): string {
  return fromGalleryScanReason(reason)?.message ?? '';
}
