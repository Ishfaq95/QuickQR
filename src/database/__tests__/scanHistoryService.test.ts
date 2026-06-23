jest.mock('@/database/connection', () => ({
  requireDatabaseConnection: jest.fn(),
}));

import { requireDatabaseConnection } from '@/database/connection';
import {
  clearHistory,
  deleteScan,
  getScans,
  initializeDatabase,
  saveScan,
} from '@/database/scanHistoryService';

const mockRequireDatabaseConnection =
  requireDatabaseConnection as jest.MockedFunction<typeof requireDatabaseConnection>;

describe('scanHistoryService', () => {
  const executeSql = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockRequireDatabaseConnection.mockResolvedValue({
      success: true,
      data: {
        executeSql,
        close: jest.fn(),
      },
    });
  });

  it('rejects saving empty scan values', async () => {
    const result = await saveScan({ type: 'text', value: '   ' });

    expect(result.success).toBe(false);
    expect(result.error).toBe(
      'This scan could not be saved to history. Your result is still available.',
    );
    expect(executeSql).not.toHaveBeenCalled();
  });

  it('rejects saving scans with an empty type', async () => {
    const result = await saveScan({ type: '   ', value: 'Hello' });

    expect(result.success).toBe(false);
    expect(result.error).toBe(
      'This scan could not be saved to history. Your result is still available.',
    );
    expect(executeSql).not.toHaveBeenCalled();
  });

  it('initializes the database through the connection layer', async () => {
    const result = await initializeDatabase();

    expect(result.success).toBe(true);
    expect(mockRequireDatabaseConnection).toHaveBeenCalled();
  });

  it('saves a scan record', async () => {
    executeSql.mockResolvedValueOnce([{ rows: { length: 0, item: jest.fn() }, rowsAffected: 1 }]);

    const result = await saveScan({ type: 'url', value: 'https://example.com' });

    expect(result.success).toBe(true);
    expect(result.data?.type).toBe('url');
    expect(result.data?.value).toBe('https://example.com');
    expect(executeSql).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO scan_history'),
      expect.arrayContaining(['url', 'https://example.com']),
    );
  });

  it('returns scans ordered from the database', async () => {
    executeSql.mockResolvedValueOnce([
      {
        rows: {
          length: 1,
          item: () => ({
            id: 'scan-1',
            type: 'text',
            value: 'Hello',
            created_at: '2026-06-22T10:00:00.000Z',
          }),
        },
        rowsAffected: 0,
      },
    ]);

    const result = await getScans(5);

    expect(result.success).toBe(true);
    expect(result.data).toEqual([
      {
        id: 'scan-1',
        type: 'text',
        value: 'Hello',
        created_at: '2026-06-22T10:00:00.000Z',
      },
    ]);
  });

  it('handles delete failures when a record is missing', async () => {
    executeSql.mockResolvedValueOnce([{ rows: { length: 0, item: jest.fn() }, rowsAffected: 0 }]);

    const result = await deleteScan('missing-id');

    expect(result.success).toBe(false);
    expect(result.error).toBe('Your scan history could not be updated. Please try again.');
  });

  it('deletes an existing scan record', async () => {
    executeSql.mockResolvedValueOnce([
      { rows: { length: 0, item: jest.fn() }, rowsAffected: 1 },
    ]);

    const result = await deleteScan('scan-1');

    expect(result.success).toBe(true);
    expect(executeSql).toHaveBeenCalledWith(
      expect.stringContaining('DELETE FROM scan_history'),
      ['scan-1'],
    );
  });

  it('returns a save error when SQL execution fails', async () => {
    executeSql.mockRejectedValueOnce(new Error('SQLITE_BUSY'));

    const result = await saveScan({ type: 'text', value: 'Hello' });

    expect(result.success).toBe(false);
    expect(result.error).toBe(
      'This scan could not be saved to history. Your result is still available.',
    );
  });

  it('clears scan history', async () => {
    executeSql.mockResolvedValueOnce([{ rows: { length: 0, item: jest.fn() }, rowsAffected: 2 }]);

    const result = await clearHistory();

    expect(result.success).toBe(true);
    expect(executeSql).toHaveBeenCalledWith('DELETE FROM scan_history');
  });

  it('returns a graceful error when the database is unavailable', async () => {
    mockRequireDatabaseConnection.mockResolvedValueOnce({
      success: false,
      error: 'Database is not available.',
    });

    const result = await getScans();

    expect(result.success).toBe(false);
    expect(result.error).toBe('Database is not available.');
    expect(result.data).toEqual([]);
  });
});
