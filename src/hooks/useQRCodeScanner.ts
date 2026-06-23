import { useCallback, useRef, useState } from 'react';
import type { Barcode } from 'react-native-vision-camera-barcode-scanner';
import { useBarcodeScannerOutput } from 'react-native-vision-camera-barcode-scanner';

import {
  DUPLICATE_SCAN_THRESHOLD_MS,
  SCANNER_BARCODE_FORMATS,
} from '@/constants';
import type { ScanResult, UseQRCodeScannerOptions, UseQRCodeScannerResult } from '@/types';
import { createScanResult, shouldAcceptScan } from '@/utils';

export function useQRCodeScanner(
  options: UseQRCodeScannerOptions = {},
): UseQRCodeScannerResult {
  const { onScanSuccess, onScanError } = options;

  const [isPaused, setIsPaused] = useState(false);
  const [lastResult, setLastResult] = useState<ScanResult | null>(null);

  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  const lastScanRef = useRef<{ value: string; timestamp: number } | null>(null);
  const onScanSuccessRef = useRef(onScanSuccess);
  onScanSuccessRef.current = onScanSuccess;

  const processBarcodes = useCallback((barcodes: Barcode[]) => {
    if (isPausedRef.current) {
      return;
    }

    const barcode = barcodes.find(item => item.rawValue != null && item.rawValue.length > 0);
    if (barcode?.rawValue == null) {
      return;
    }

    const now = Date.now();
    const lastScan = lastScanRef.current;

    if (
      !shouldAcceptScan(
        barcode.rawValue,
        lastScan?.value ?? null,
        lastScan?.timestamp ?? null,
        now,
        DUPLICATE_SCAN_THRESHOLD_MS,
      )
    ) {
      return;
    }

    lastScanRef.current = { value: barcode.rawValue, timestamp: now };

    const result = createScanResult(
      barcode.rawValue,
      barcode.format,
      barcode.displayValue,
      now,
    );

    setIsPaused(true);
    setLastResult(result);
    onScanSuccessRef.current?.(result);
  }, []);

  const barcodeOutput = useBarcodeScannerOutput({
    barcodeFormats: SCANNER_BARCODE_FORMATS,
    onBarcodeScanned: processBarcodes,
    onError: error => {
      onScanError?.(error);
    },
  });

  const pause = useCallback(() => {
    setIsPaused(true);
  }, []);

  const resume = useCallback(() => {
    setIsPaused(false);
  }, []);

  return {
    barcodeOutput,
    isScanning: !isPaused,
    isPaused,
    lastResult,
    pause,
    resume,
  };
}
