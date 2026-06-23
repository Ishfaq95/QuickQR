import { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppErrorProvider } from '@/components/AppErrorProvider';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { initializeDatabase } from '@/database';
import { RootNavigator } from '@/navigation';
import { ThemeProvider, useTheme } from '@/theme';

function AppContent() {
  const { theme } = useTheme();

  useEffect(() => {
    void initializeDatabase();
  }, []);

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </>
  );
}

function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AppErrorProvider>
            <ErrorBoundary>
              <AppContent />
            </ErrorBoundary>
          </AppErrorProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
