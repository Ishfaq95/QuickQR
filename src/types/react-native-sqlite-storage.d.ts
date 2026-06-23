declare module 'react-native-sqlite-storage' {
  export interface SQLiteDatabase {
    executeSql: (
      sql: string,
      params?: (string | number | null)[],
    ) => Promise<[SQLiteResultSet]>;
    close: () => Promise<void>;
  }

  export interface SQLiteResultSet {
    rows: {
      length: number;
      item: (index: number) => Record<string, string>;
    };
    rowsAffected: number;
  }

  export interface DatabaseParams {
    name: string;
    location?: string;
    createFromLocation?: number | string;
  }

  interface SQLiteStatic {
    enablePromise: (enable: boolean) => void;
    openDatabase: (params: DatabaseParams) => Promise<SQLiteDatabase>;
    deleteDatabase: (params: DatabaseParams) => Promise<void>;
  }

  const SQLite: SQLiteStatic;

  export default SQLite;
}
