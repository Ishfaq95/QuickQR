import { BarcodeFormat as MLKitBarcodeFormat } from '@react-native-ml-kit/barcode-scanning';
import type { BarcodeFormat } from 'react-native-vision-camera-barcode-scanner';

const ML_KIT_TO_SCANNER_FORMAT: Record<MLKitBarcodeFormat, BarcodeFormat> = {
  [MLKitBarcodeFormat.UNKNOWN]: 'unknown',
  [MLKitBarcodeFormat.ALL_FORMATS]: 'unknown',
  [MLKitBarcodeFormat.CODE_128]: 'code-128',
  [MLKitBarcodeFormat.CODE_39]: 'code-39',
  [MLKitBarcodeFormat.CODE_93]: 'code-93',
  [MLKitBarcodeFormat.CODABAR]: 'codabar',
  [MLKitBarcodeFormat.DATA_MATRIX]: 'data-matrix',
  [MLKitBarcodeFormat.EAN_13]: 'ean-13',
  [MLKitBarcodeFormat.EAN_8]: 'ean-8',
  [MLKitBarcodeFormat.ITF]: 'itf',
  [MLKitBarcodeFormat.QR_CODE]: 'qr-code',
  [MLKitBarcodeFormat.UPC_A]: 'upc-a',
  [MLKitBarcodeFormat.UPC_E]: 'upc-e',
  [MLKitBarcodeFormat.PDF417]: 'pdf-417',
  [MLKitBarcodeFormat.AZTEC]: 'aztec',
};

export function mapMLKitBarcodeFormat(format: MLKitBarcodeFormat): BarcodeFormat {
  return ML_KIT_TO_SCANNER_FORMAT[format] ?? 'unknown';
}
