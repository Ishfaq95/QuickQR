export interface ScanHistoryRecord {
  id: string;
  type: string;
  value: string;
  created_at: string;
}

export interface SaveScanInput {
  type: string;
  value: string;
  createdAt?: string;
}

export interface DatabaseResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}
