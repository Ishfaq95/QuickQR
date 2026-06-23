export const DATABASE_NAME = 'QuickQR.db';
export const SCAN_HISTORY_TABLE = 'scan_history';

export const CREATE_SCAN_HISTORY_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS ${SCAN_HISTORY_TABLE} (
    id TEXT PRIMARY KEY NOT NULL,
    type TEXT NOT NULL,
    value TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`;
