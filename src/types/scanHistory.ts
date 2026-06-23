import type { ScanResult } from '@/types';

export interface ScanHistoryEntry {
  id: string;
  type: string;
  value: string;
  scannedAt: number;
  scanResult: ScanResult;
}

export interface RepositoryResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
  skipped?: boolean;
}

export interface PersistScanResult {
  entry: ScanHistoryEntry | null;
  skipped: boolean;
}
