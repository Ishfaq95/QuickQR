export function shouldAcceptScan(
  value: string,
  lastValue: string | null,
  lastTimestamp: number | null,
  now: number,
  thresholdMs: number,
): boolean {
  if (value.length === 0) {
    return false;
  }

  if (
    lastValue === value &&
    lastTimestamp != null &&
    now - lastTimestamp < thresholdMs
  ) {
    return false;
  }

  return true;
}

export function createScanResult(
  value: string,
  format: import('react-native-vision-camera-barcode-scanner').BarcodeFormat,
  displayValue: string | undefined,
  scannedAt: number,
): import('@/types').ScanResult {
  return {
    value,
    format,
    displayValue,
    scannedAt,
  };
}
