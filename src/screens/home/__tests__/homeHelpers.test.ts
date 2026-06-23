jest.mock('@/repositories', () => ({
  fetchRecentScanHistory: jest.fn(),
}));

import { fetchRecentScanHistory } from '@/repositories';
import {
  formatScanTimestamp,
  getContentMaxWidth,
  getScanPreviewValue,
  HOME_RECENT_SCANS_LIMIT,
  loadRecentScans,
} from '@/screens/home/homeHelpers';

const mockFetchRecentScanHistory =
  fetchRecentScanHistory as jest.MockedFunction<typeof fetchRecentScanHistory>;

describe('formatScanTimestamp', () => {
  it('returns a relative label for recent scans', () => {
    const now = 1_700_000_000_000;

    expect(formatScanTimestamp(now - 30_000, now)).toBe('Just now');
    expect(formatScanTimestamp(now - 120_000, now)).toBe('2m ago');
    expect(formatScanTimestamp(now - 7_200_000, now)).toBe('2h ago');
  });
});

describe('getScanPreviewValue', () => {
  it('prefers displayValue when available', () => {
    expect(
      getScanPreviewValue({
        value: 'raw',
        displayValue: 'Formatted value',
        format: 'qr-code',
        scannedAt: 1,
      }),
    ).toBe('Formatted value');
  });
});

describe('getContentMaxWidth', () => {
  it('caps content width for larger screens', () => {
    expect(getContentMaxWidth(1200, 16, 720)).toBe(720);
    expect(getContentMaxWidth(360, 16, 720)).toBe(328);
  });
});

describe('loadRecentScans', () => {
  it('returns mapped scan results from the repository', async () => {
    mockFetchRecentScanHistory.mockResolvedValueOnce({
      success: true,
      data: [
        {
          id: 'scan-1',
          type: 'url',
          value: 'https://example.com',
          scannedAt: Date.parse('2026-06-22T10:00:00.000Z'),
          scanResult: {
            value: 'https://example.com',
            format: 'qr-code',
            scannedAt: Date.parse('2026-06-22T10:00:00.000Z'),
          },
        },
      ],
    });

    await expect(loadRecentScans(HOME_RECENT_SCANS_LIMIT)).resolves.toEqual([
      {
        value: 'https://example.com',
        format: 'qr-code',
        scannedAt: Date.parse('2026-06-22T10:00:00.000Z'),
      },
    ]);
  });

  it('returns an empty list when the repository request fails', async () => {
    mockFetchRecentScanHistory.mockResolvedValueOnce({
      success: false,
      error: 'Failed to load scan history.',
      data: [],
    });

    await expect(loadRecentScans(HOME_RECENT_SCANS_LIMIT)).resolves.toEqual([]);
  });
});
