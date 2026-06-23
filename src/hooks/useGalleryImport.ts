import { useCallback, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppError } from '@/components/AppErrorProvider';
import { fromGalleryScanReason } from '@/errors';
import { useScanHistoryPersistence } from '@/hooks/useScanHistoryPersistence';
import { ROUTES } from '@/navigation';
import type { RootStackParamList } from '@/navigation/types';
import { scanBarcodeFromGallery } from '@/repositories/galleryScanRepository';

export interface UseGalleryImportOptions {
  onComplete?: () => void;
  onStart?: () => void;
}

export function useGalleryImport(options: UseGalleryImportOptions = {}) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { persistScan } = useScanHistoryPersistence();
  const { showError } = useAppError();
  const [isImporting, setIsImporting] = useState(false);

  const isImportingRef = useRef(false);
  const onStartRef = useRef(options.onStart);
  onStartRef.current = options.onStart;
  const onCompleteRef = useRef(options.onComplete);
  onCompleteRef.current = options.onComplete;

  const importFromGallery = useCallback(async () => {
    if (isImportingRef.current) {
      return;
    }

    isImportingRef.current = true;
    setIsImporting(true);
    onStartRef.current?.();

    try {
      const result = await scanBarcodeFromGallery();

      if (!result.success) {
        if (result.reason != null) {
          const appError = fromGalleryScanReason(result.reason);

          if (appError != null) {
            showError(appError);
          }
        }

        return;
      }

      if (result.data != null) {
        void persistScan(result.data.scanResult, 'gallery');
        navigation.navigate(ROUTES.Result, { scanResult: result.data.scanResult });
      }
    } finally {
      isImportingRef.current = false;
      setIsImporting(false);
      onCompleteRef.current?.();
    }
  }, [navigation, persistScan, showError]);

  return {
    importFromGallery,
    isImporting,
  };
}
