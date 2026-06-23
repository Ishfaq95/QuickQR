import { SCAN_HISTORY_TABLE } from '@/database/constants';
import { requireDatabaseConnection, type SQLiteResultSet } from '@/database/connection';
import { toDatabaseErrorMessage } from '@/database/errors';
import type {
  DatabaseResult,
  SaveScanInput,
  ScanHistoryRecord,
} from '@/types/database';

function createScanId(): string {
  const cryptoObject = globalThis as typeof globalThis & {
    crypto?: { randomUUID?: () => string };
  };

  if (typeof cryptoObject.crypto?.randomUUID === 'function') {
    return cryptoObject.crypto.randomUUID();
  }

  return `scan_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function mapRowsToScanHistory(resultSet: SQLiteResultSet): ScanHistoryRecord[] {
  const records: ScanHistoryRecord[] = [];

  for (let index = 0; index < resultSet.rows.length; index += 1) {
    const row = resultSet.rows.item(index);

    records.push({
      id: row.id,
      type: row.type,
      value: row.value,
      created_at: row.created_at,
    });
  }

  return records;
}

export async function initializeDatabase(): Promise<DatabaseResult<void>> {
  const connectionResult = await requireDatabaseConnection();

  if (!connectionResult.success) {
    return {
      success: false,
      error: connectionResult.error ?? toDatabaseErrorMessage(undefined, 'init'),
    };
  }

  return { success: true };
}

export async function saveScan(
  input: SaveScanInput,
): Promise<DatabaseResult<ScanHistoryRecord>> {
  if (input.value.trim().length === 0) {
    return {
      success: false,
      error: toDatabaseErrorMessage(undefined, 'save'),
    };
  }

  if (input.type.trim().length === 0) {
    return {
      success: false,
      error: toDatabaseErrorMessage(undefined, 'save'),
    };
  }

  const connectionResult = await requireDatabaseConnection();

  if (!connectionResult.success || !connectionResult.data) {
    return {
      success: false,
      error: connectionResult.error ?? toDatabaseErrorMessage(undefined, 'save'),
    };
  }

  const createdAt = input.createdAt ?? new Date().toISOString();

  const record: ScanHistoryRecord = {
    id: createScanId(),
    type: input.type.trim(),
    value: input.value.trim(),
    created_at: createdAt,
  };

  try {
    await connectionResult.data.executeSql(
      `INSERT INTO ${SCAN_HISTORY_TABLE} (id, type, value, created_at) VALUES (?, ?, ?, ?)`,
      [record.id, record.type, record.value, record.created_at],
    );

    return {
      success: true,
      data: record,
    };
  } catch (error) {
    return {
      success: false,
      error: toDatabaseErrorMessage(error, 'save'),
    };
  }
}

export async function getScans(
  limit?: number,
): Promise<DatabaseResult<ScanHistoryRecord[]>> {
  const connectionResult = await requireDatabaseConnection();

  if (!connectionResult.success || !connectionResult.data) {
    return {
      success: false,
      error: connectionResult.error ?? toDatabaseErrorMessage(undefined, 'load'),
      data: [],
    };
  }

  try {
    const hasLimit = typeof limit === 'number' && limit > 0;
    const [resultSet] = await connectionResult.data.executeSql(
      hasLimit
        ? `SELECT id, type, value, created_at FROM ${SCAN_HISTORY_TABLE} ORDER BY datetime(created_at) DESC LIMIT ?`
        : `SELECT id, type, value, created_at FROM ${SCAN_HISTORY_TABLE} ORDER BY datetime(created_at) DESC`,
      hasLimit ? [limit] : [],
    );

    return {
      success: true,
      data: mapRowsToScanHistory(resultSet),
    };
  } catch (error) {
    return {
      success: false,
      error: toDatabaseErrorMessage(error, 'load'),
      data: [],
    };
  }
}

export async function deleteScan(id: string): Promise<DatabaseResult<void>> {
  if (id.trim().length === 0) {
    return {
      success: false,
      error: toDatabaseErrorMessage(undefined, 'delete'),
    };
  }

  const connectionResult = await requireDatabaseConnection();

  if (!connectionResult.success || !connectionResult.data) {
    return {
      success: false,
      error: connectionResult.error ?? toDatabaseErrorMessage(undefined, 'delete'),
    };
  }

  try {
    const [resultSet] = await connectionResult.data.executeSql(
      `DELETE FROM ${SCAN_HISTORY_TABLE} WHERE id = ?`,
      [id],
    );

    if (resultSet.rowsAffected === 0) {
      return {
        success: false,
        error: toDatabaseErrorMessage(undefined, 'delete'),
      };
    }

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: toDatabaseErrorMessage(error, 'delete'),
    };
  }
}

export async function clearHistory(): Promise<DatabaseResult<void>> {
  const connectionResult = await requireDatabaseConnection();

  if (!connectionResult.success || !connectionResult.data) {
    return {
      success: false,
      error: connectionResult.error ?? toDatabaseErrorMessage(undefined, 'delete'),
    };
  }

  try {
    await connectionResult.data.executeSql(`DELETE FROM ${SCAN_HISTORY_TABLE}`);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: toDatabaseErrorMessage(error, 'delete'),
    };
  }
}
