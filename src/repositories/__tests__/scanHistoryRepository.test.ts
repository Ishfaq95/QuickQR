jest.mock('@/database', () => ({
  clearHistory: jest.fn(),
  deleteScan: jest.fn(),
  getScans: jest.fn(),
  saveScan: jest.fn(),
}));

import { getScans, saveScan } from '@/database';
import {
  fetchScanHistory,
  isConsecutiveDuplicate,
  persistSuccessfulScan,
} from '@/repositories/scanHistoryRepository';

const mockGetScans = getScans as jest.MockedFunction<typeof getScans>;
const mockSaveScan = saveScan as jest.MockedFunction<typeof saveScan>;

describe('isConsecutiveDuplicate', () => {
  it('detects matching consecutive values', () => {
    expect(isConsecutiveDuplicate('hello@example.com', 'hello@example.com')).toBe(true);
    expect(isConsecutiveDuplicate('hello@example.com', 'other@example.com')).toBe(false);
  });
});

describe('persistSuccessfulScan', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('skips saving duplicate consecutive scans', async () => {
    mockGetScans.mockResolvedValueOnce({
      success: true,
      data: [
        {
          id: 'scan-1',
          type: 'email',
          value: 'hello@example.com',
          created_at: '2026-06-22T10:00:00.000Z',
        },
      ],
    });

    const result = await persistSuccessfulScan({
      value: 'hello@example.com',
      format: 'qr-code',
      scannedAt: Date.parse('2026-06-22T10:05:00.000Z'),
    });

    expect(result.success).toBe(true);
    expect(result.skipped).toBe(true);
    expect(result.data?.entry).toBeNull();
    expect(mockSaveScan).not.toHaveBeenCalled();
  });

  it('saves a new scan with timestamp and detected type', async () => {
    mockGetScans.mockResolvedValueOnce({ success: true, data: [] });
    mockSaveScan.mockResolvedValueOnce({
      success: true,
      data: {
        id: 'scan-2',
        type: 'url',
        value: 'https://example.com',
        created_at: '2026-06-22T10:05:00.000Z',
      },
    });

    const result = await persistSuccessfulScan({
      value: 'https://example.com',
      format: 'qr-code',
      scannedAt: Date.parse('2026-06-22T10:05:00.000Z'),
    });

    expect(result.success).toBe(true);
    expect(result.data?.skipped).toBe(false);
    expect(result.data?.entry?.type).toBe('url');
    expect(mockSaveScan).toHaveBeenCalledWith({
      type: 'url',
      value: 'https://example.com',
      createdAt: '2026-06-22T10:05:00.000Z',
    });
  });
});

describe('fetchScanHistory', () => {
  it('maps database records into history entries', async () => {
    mockGetScans.mockResolvedValueOnce({
      success: true,
      data: [
        {
          id: 'scan-1',
          type: 'text',
          value: 'Hello',
          created_at: '2026-06-22T10:00:00.000Z',
        },
      ],
    });

    const result = await fetchScanHistory();

    expect(result.success).toBe(true);
    expect(result.data?.[0]).toEqual({
      id: 'scan-1',
      type: 'text',
      value: 'Hello',
      scannedAt: Date.parse('2026-06-22T10:00:00.000Z'),
      scanResult: {
        value: 'Hello',
        format: 'qr-code',
        scannedAt: Date.parse('2026-06-22T10:00:00.000Z'),
      },
    });
  });
});
