import BarcodeScanning from '@react-native-ml-kit/barcode-scanning';
import { launchImageLibrary } from 'react-native-image-picker';

import { requestPhotoLibraryPermission } from '@/services/photoPermissionService';
import type { GalleryScanResult } from '@/types/galleryScan';
import { createScanResult } from '@/utils';
import {
  getGalleryScanErrorMessage,
  normalizeImagePath,
} from '@/utils/galleryScanHelpers';
import { mapMLKitBarcodeFormat } from '@/utils/mapMLKitBarcodeFormat';

function createFailure(
  reason: NonNullable<GalleryScanResult['reason']>,
): GalleryScanResult {
  return {
    success: false,
    reason,
    error: getGalleryScanErrorMessage(reason),
  };
}

async function pickGalleryImage(): Promise<GalleryScanResult | { uri: string }> {
  const permission = await requestPhotoLibraryPermission();

  if (!permission.isGranted) {
    return createFailure('permission_denied');
  }

  return new Promise(resolve => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        selectionLimit: 1,
      },
      response => {
        if (response.didCancel) {
          resolve(createFailure('cancelled'));
          return;
        }

        if (response.errorCode != null) {
          resolve(createFailure('picker_error'));
          return;
        }

        const uri = response.assets?.[0]?.uri;

        if (uri == null || uri.length === 0) {
          resolve(createFailure('picker_error'));
          return;
        }

        resolve({ uri });
      },
    );
  });
}

async function decodeBarcodesFromImage(imageUri: string): Promise<GalleryScanResult> {
  try {
    const barcodes = await BarcodeScanning.scan(normalizeImagePath(imageUri));
    const barcode = barcodes.find(item => item.value.trim().length > 0);

    if (barcode == null) {
      return createFailure('no_code_found');
    }

    const scannedAt = Date.now();

    return {
      success: true,
      data: {
        imageUri,
        scanResult: createScanResult(
          barcode.value,
          mapMLKitBarcodeFormat(barcode.format),
          barcode.value,
          scannedAt,
        ),
      },
    };
  } catch {
    return createFailure('unsupported_image');
  }
}

export async function scanBarcodeFromGallery(): Promise<GalleryScanResult> {
  const pickResult = await pickGalleryImage();

  if ('uri' in pickResult) {
    return decodeBarcodesFromImage(pickResult.uri);
  }

  return pickResult;
}
