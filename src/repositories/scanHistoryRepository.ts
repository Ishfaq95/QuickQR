import {
  clearHistory,
  deleteScan,
  getScans,
  saveScan,
} from '@/database';
import type { ScanHistoryRecord } from '@/types/database';
import type {
  PersistScanResult,
  RepositoryResult,
  ScanHistoryEntry,
} from '@/types/scanHistory';
import type { ScanResult } from '@/types';
import { detectQRType } from '@/utils/detectQRType';

export function isConsecutiveDuplicate(
  value: string,
  latestValue: string | null | undefined,
): boolean {
  const normalizedValue = value.trim();

  return (
    normalizedValue.length > 0 &&
    latestValue != null &&
    latestValue.trim() === normalizedValue
  );
}

export function mapHistoryRecordToEntry(record: ScanHistoryRecord): ScanHistoryEntry {
  const scannedAt = Date.parse(record.created_at);

  const scanResult: ScanResult = {
    value: record.value,
    format: 'qr-code',
    scannedAt: Number.isNaN(scannedAt) ? Date.now() : scannedAt,
  };

  return {
    id: record.id,
    type: record.type,
    value: record.value,
    scannedAt: scanResult.scannedAt,
    scanResult,
  };
}

function mapRecordsToEntries(records: ScanHistoryRecord[]): ScanHistoryEntry[] {
  return records.map(mapHistoryRecordToEntry);
}

export async function persistSuccessfulScan(
  scanResult: ScanResult,
): Promise<RepositoryResult<PersistScanResult>> {
  const normalizedValue = scanResult.value.trim();

  if (normalizedValue.length === 0) {
    return {
      success: false,
      error: 'Scan value cannot be empty.',
    };
  }

  const latestResult = await getScans(1);
  const latestValue = latestResult.data?.[0]?.value;

  if (isConsecutiveDuplicate(normalizedValue, latestValue)) {
    return {
      success: true,
      skipped: true,
      data: {
        entry: null,
        skipped: true,
      },
    };
  }

  const content = detectQRType(normalizedValue);
  const saveResult = await saveScan({
    type: content.type,
    value: normalizedValue,
    createdAt: new Date(scanResult.scannedAt).toISOString(),
  });

  if (!saveResult.success || !saveResult.data) {
    return {
      success: false,
      error: saveResult.error ?? 'Failed to save scan history.',
    };
  }

  const entry = mapHistoryRecordToEntry(saveResult.data);

  return {
    success: true,
    data: {
      entry,
      skipped: false,
    },
  };
}

export async function fetchScanHistory(
  limit?: number,
): Promise<RepositoryResult<ScanHistoryEntry[]>> {
  const result = await getScans(limit);

  if (!result.success) {
    return {
      success: false,
      error: result.error ?? 'Failed to load scan history.',
      data: [],
    };
  }

  return {
    success: true,
    data: mapRecordsToEntries(result.data ?? []),
  };
}

export async function fetchRecentScanHistory(
  limit: number,
): Promise<RepositoryResult<ScanHistoryEntry[]>> {
  return fetchScanHistory(limit);
}

export async function removeScanHistoryItem(
  id: string,
): Promise<RepositoryResult<void>> {
  const result = await deleteScan(id);

  if (!result.success) {
    return {
      success: false,
      error: result.error ?? 'Failed to delete scan history item.',
    };
  }

  return { success: true };
}

export async function clearScanHistory(): Promise<RepositoryResult<void>> {
  const result = await clearHistory();

  if (!result.success) {
    return {
      success: false,
      error: result.error ?? 'Failed to clear scan history.',
    };
  }

  return { success: true };
}
