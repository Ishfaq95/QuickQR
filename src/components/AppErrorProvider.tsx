import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import { Alert } from 'react-native';
import { openSettings } from 'react-native-permissions';

import {
  requiresSettingsAction,
  toAppError,
  type AppError,
  type AppErrorCode,
} from '@/errors';

interface AppErrorContextValue {
  showError: (error: AppError) => void;
  reportError: (error: unknown, fallbackCode?: AppErrorCode) => void;
}

const AppErrorContext = createContext<AppErrorContextValue | null>(null);

export interface AppErrorProviderProps {
  children: ReactNode;
}

export function AppErrorProvider({ children }: AppErrorProviderProps) {
  const showError = useCallback((error: AppError) => {
    if (requiresSettingsAction(error)) {
      Alert.alert(error.title, error.message, [
        { style: 'cancel', text: 'Cancel' },
        {
          text: 'Open Settings',
          onPress: () => {
            void openSettings().catch(() => undefined);
          },
        },
      ]);
      return;
    }

    Alert.alert(error.title, error.message, [{ text: 'OK' }]);
  }, []);

  const reportError = useCallback(
    (error: unknown, fallbackCode: AppErrorCode = 'unknown') => {
      showError(toAppError(error, fallbackCode));
    },
    [showError],
  );

  const value = useMemo(
    () => ({
      showError,
      reportError,
    }),
    [reportError, showError],
  );

  return (
    <AppErrorContext.Provider value={value}>{children}</AppErrorContext.Provider>
  );
}

export function useAppError(): AppErrorContextValue {
  const context = useContext(AppErrorContext);

  if (context == null) {
    throw new Error('useAppError must be used within AppErrorProvider');
  }

  return context;
}
