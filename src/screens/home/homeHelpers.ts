import { fetchRecentScanHistory } from '@/repositories';
import type { ScanResult } from '@/types';

export const HOME_RECENT_SCANS_LIMIT = 5;

export async function loadRecentScans(limit: number): Promise<ScanResult[]> {
  const result = await fetchRecentScanHistory(limit);

  if (!result.success || !result.data) {
    return [];
  }

  return result.data.map(entry => entry.scanResult);
}

export function formatScanTimestamp(scannedAt: number, now = Date.now()): string {
  const elapsedMs = now - scannedAt;

  if (elapsedMs < 60_000) {
    return 'Just now';
  }

  if (elapsedMs < 3_600_000) {
    const minutes = Math.floor(elapsedMs / 60_000);
    return `${minutes}m ago`;
  }

  if (elapsedMs < 86_400_000) {
    const hours = Math.floor(elapsedMs / 3_600_000);
    return `${hours}h ago`;
  }

  return new Date(scannedAt).toLocaleString(undefined, {
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    month: 'short',
  });
}

export function getScanPreviewValue(scan: ScanResult): string {
  return scan.displayValue ?? scan.value;
}

export function getContentMaxWidth(
  windowWidth: number,
  horizontalPadding: number,
  contentMaxWidth: number,
): number {
  return Math.min(windowWidth - horizontalPadding * 2, contentMaxWidth);
}
