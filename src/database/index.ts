export {
  DATABASE_NAME,
  SCAN_HISTORY_TABLE,
} from './constants';

export {
  clearHistory,
  deleteScan,
  getScans,
  initializeDatabase,
  saveScan,
} from './scanHistoryService';
