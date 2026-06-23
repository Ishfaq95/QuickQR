jest.mock('react-native-sqlite-storage', () => ({
  enablePromise: jest.fn(),
  openDatabase: jest.fn(),
}));

import SQLite from 'react-native-sqlite-storage';

import { DATABASE_NAME } from '@/database/constants';

const mockOpenDatabase = SQLite.openDatabase as jest.MockedFunction<
  typeof SQLite.openDatabase
>;

function loadConnectionModule() {
  let connectionModule!: typeof import('@/database/connection');

  jest.isolateModules(() => {
    connectionModule = require('@/database/connection');
  });

  return connectionModule;
}

describe('database connection', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('opens the database and creates the scan history table', async () => {
    const executeSql = jest
      .fn()
      .mockResolvedValue([{ rows: { length: 0, item: jest.fn() }, rowsAffected: 0 }]);

    mockOpenDatabase.mockResolvedValueOnce({
      executeSql,
      close: jest.fn(),
    } as never);

    const { openDatabaseConnection } = loadConnectionModule();
    const result = await openDatabaseConnection();

    expect(result.success).toBe(true);
    expect(mockOpenDatabase).toHaveBeenCalledWith({
      location: 'default',
      name: DATABASE_NAME,
    });
    expect(executeSql).toHaveBeenCalledWith(
      expect.stringContaining('CREATE TABLE IF NOT EXISTS scan_history'),
    );
  });

  it('returns a friendly error when opening the database fails', async () => {
    mockOpenDatabase.mockRejectedValueOnce(new Error('SQLITE_CORRUPT'));

    const { openDatabaseConnection } = loadConnectionModule();
    const result = await openDatabaseConnection();

    expect(result.success).toBe(false);
    expect(result.error).toBe(
      'Scan history is temporarily unavailable. You can still scan codes.',
    );
  });

  it('reuses an existing connection', async () => {
    const executeSql = jest
      .fn()
      .mockResolvedValue([{ rows: { length: 0, item: jest.fn() }, rowsAffected: 0 }]);

    mockOpenDatabase.mockResolvedValueOnce({
      executeSql,
      close: jest.fn(),
    } as never);

    const connectionModule = loadConnectionModule();

    await connectionModule.openDatabaseConnection();
    await connectionModule.openDatabaseConnection();

    expect(mockOpenDatabase).toHaveBeenCalledTimes(1);
    expect(connectionModule.getDatabaseInstance()).not.toBeNull();
  });
});
