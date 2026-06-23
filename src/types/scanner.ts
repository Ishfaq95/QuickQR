import type { BarcodeFormat } from 'react-native-vision-camera-barcode-scanner';

export interface ScanResult {
  value: string;
  format: BarcodeFormat;
  displayValue?: string;
  scannedAt: number;
}

export interface UseQRCodeScannerResult {
  barcodeOutput: import('react-native-vision-camera').CameraOutput;
  isScanning: boolean;
  isPaused: boolean;
  lastResult: ScanResult | null;
  pause: () => void;
  resume: () => void;
}

export interface UseQRCodeScannerOptions {
  onScanSuccess?: (result: ScanResult) => void;
  onScanError?: (error: Error) => void;
}
