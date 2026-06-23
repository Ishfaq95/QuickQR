import { useCallback, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';

import { fromDatabaseError, type AppError } from '@/errors';
import {
  clearScanHistory,
  fetchScanHistory,
  removeScanHistoryItem,
} from '@/repositories';
import type { ScanHistoryEntry } from '@/types/scanHistory';

export function useScanHistory() {
  const [entries, setEntries] = useState<ScanHistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<AppError | null>(null);
  const hasLoadedRef = useRef(false);

  const loadHistory = useCallback(async (refreshing = false) => {
    if (refreshing) {
      setIsRefreshing(true);
    } else if (!hasLoadedRef.current) {
      setIsLoading(true);
    }

    const result = await fetchScanHistory();

    if (result.success) {
      setEntries(result.data ?? []);
      setError(null);
    } else {
      setEntries([]);
      setError(fromDatabaseError('load', result.error));
    }

    hasLoadedRef.current = true;
    setIsLoading(false);
    setIsRefreshing(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadHistory(hasLoadedRef.current);
    }, [loadHistory]),
  );

  const refresh = useCallback(async () => {
    await loadHistory(true);
  }, [loadHistory]);

  const deleteEntry = useCallback(async (id: string) => {
    const result = await removeScanHistoryItem(id);

    if (result.success) {
      setEntries(current => current.filter(entry => entry.id !== id));
    }

    return result;
  }, []);

  const clearAll = useCallback(async () => {
    const result = await clearScanHistory();

    if (result.success) {
      setEntries([]);
    }

    return result;
  }, []);

  return {
    clearAll,
    deleteEntry,
    entries,
    error,
    isLoading,
    isRefreshing,
    refresh,
  };
}
