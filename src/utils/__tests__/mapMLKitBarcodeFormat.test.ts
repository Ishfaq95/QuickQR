jest.mock('@react-native-ml-kit/barcode-scanning', () => ({
  BarcodeFormat: {
    UNKNOWN: -1,
    ALL_FORMATS: 0,
    CODE_128: 1,
    CODE_39: 2,
    CODE_93: 4,
    CODABAR: 8,
    DATA_MATRIX: 16,
    EAN_13: 32,
    EAN_8: 64,
    ITF: 128,
    QR_CODE: 256,
    UPC_A: 512,
    UPC_E: 1024,
    PDF417: 2048,
    AZTEC: 4096,
  },
}));

import { BarcodeFormat as MLKitBarcodeFormat } from '@react-native-ml-kit/barcode-scanning';

import { mapMLKitBarcodeFormat } from '@/utils/mapMLKitBarcodeFormat';

describe('mapMLKitBarcodeFormat', () => {
  it('maps supported ML Kit formats to scanner formats', () => {
    expect(mapMLKitBarcodeFormat(MLKitBarcodeFormat.QR_CODE)).toBe('qr-code');
    expect(mapMLKitBarcodeFormat(MLKitBarcodeFormat.EAN_13)).toBe('ean-13');
    expect(mapMLKitBarcodeFormat(MLKitBarcodeFormat.CODE_128)).toBe('code-128');
  });

  it('falls back to unknown for unsupported formats', () => {
    expect(mapMLKitBarcodeFormat(MLKitBarcodeFormat.UNKNOWN)).toBe('unknown');
  });
});
