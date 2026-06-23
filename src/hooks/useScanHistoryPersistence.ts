import { useCallback } from 'react';

import { useAppError } from '@/components/AppErrorProvider';
import { fromDatabaseError } from '@/errors';
import { persistSuccessfulScan } from '@/repositories';
import { analytics } from '@/services/analytics';
import type { ScanResult } from '@/types';
import type { ScanSource } from '@/types/analytics';
import { detectQRType } from '@/utils/detectQRType';

export function useScanHistoryPersistence() {
  const { showError } = useAppError();

  const persistScan = useCallback(
    async (scanResult: ScanResult, source: ScanSource = 'camera') => {
      const content = detectQRType(scanResult.value);

      analytics.trackScan({
        contentType: content.type,
        format: scanResult.format,
        source,
      });

      const result = await persistSuccessfulScan(scanResult);

      if (!result.success && !result.skipped) {
        showError(fromDatabaseError('save', result.error));
      }
    },
    [showError],
  );

  return { persistScan };
}
