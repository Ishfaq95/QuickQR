import type { TargetBarcodeFormat } from 'react-native-vision-camera-barcode-scanner';

export const DUPLICATE_SCAN_THRESHOLD_MS = 2000;

export const SCANNER_BARCODE_FORMATS: TargetBarcodeFormat[] = [
  'qr-code',
  'ean-13',
  'ean-8',
  'upc-a',
  'upc-e',
  'code-128',
  'code-39',
  'code-93',
  'itf',
  'codabar',
  'pdf-417',
  'aztec',
  'data-matrix',
];
