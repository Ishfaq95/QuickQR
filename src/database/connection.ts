import SQLite from 'react-native-sqlite-storage';

import { CREATE_SCAN_HISTORY_TABLE_SQL, DATABASE_NAME } from '@/database/constants';
import { toDatabaseErrorMessage } from '@/database/errors';
import type { DatabaseResult } from '@/types/database';

SQLite.enablePromise(true);

export interface SQLiteResultSet {
  rows: {
    length: number;
    item: (index: number) => Record<string, string>;
  };
  rowsAffected: number;
}

export interface SQLiteDatabase {
  executeSql: (
    sql: string,
    params?: (string | number | null)[],
  ) => Promise<[SQLiteResultSet]>;
  close: () => Promise<void>;
}

let database: SQLiteDatabase | null = null;
let initializationPromise: Promise<DatabaseResult<void>> | null = null;

export function getDatabaseInstance(): SQLiteDatabase | null {
  return database;
}

export async function openDatabaseConnection(): Promise<DatabaseResult<SQLiteDatabase>> {
  if (database) {
    return { success: true, data: database };
  }

  if (initializationPromise) {
    const result = await initializationPromise;

    if (!result.success || !database) {
      return { success: false, error: result.error ?? toDatabaseErrorMessage(undefined, 'init') };
    }

    return { success: true, data: database };
  }

  initializationPromise = (async (): Promise<DatabaseResult<void>> => {
    try {
      const connection = (await SQLite.openDatabase({
        location: 'default',
        name: DATABASE_NAME,
      })) as SQLiteDatabase;

      await connection.executeSql(CREATE_SCAN_HISTORY_TABLE_SQL);
      database = connection;

      return { success: true };
    } catch (error) {
      database = null;
      initializationPromise = null;

      return {
        success: false,
        error: toDatabaseErrorMessage(error, 'init'),
      };
    }
  })();

  const result = await initializationPromise;

  if (!result.success || !database) {
    return { success: false, error: result.error ?? 'Database is not available.' };
  }

  return { success: true, data: database };
}

export async function requireDatabaseConnection(): Promise<
  DatabaseResult<SQLiteDatabase>
> {
  return openDatabaseConnection();
}
