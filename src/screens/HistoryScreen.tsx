import { useCallback } from 'react';
import {
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  type ListRenderItem,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { IconButton } from '@/components/IconButton';
import { LoadingView } from '@/components/LoadingView';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useAppError } from '@/components/AppErrorProvider';
import { fromDatabaseError } from '@/errors';
import { useScanHistory } from '@/hooks';
import { ROUTES } from '@/navigation';
import type { RootStackParamList } from '@/navigation/types';
import { HistoryListItem } from '@/screens/history/HistoryListItem';
import { LOADING_MESSAGES } from '@/constants';
import { useTheme } from '@/theme';
import type { ScanHistoryEntry } from '@/types/scanHistory';

const INITIAL_RENDER_COUNT = 12;
const MAX_RENDER_BATCH = 10;
const WINDOW_SIZE = 7;

export function HistoryScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { showError } = useAppError();
  const {
    clearAll,
    deleteEntry,
    entries,
    error,
    isLoading,
    isRefreshing,
    refresh,
  } = useScanHistory();

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleEntryPress = useCallback(
    (entry: ScanHistoryEntry) => {
      navigation.navigate(ROUTES.Result, { scanResult: entry.scanResult });
    },
    [navigation],
  );

  const handleDeleteEntry = useCallback(
    (id: string) => {
      void deleteEntry(id).then(result => {
        if (!result.success) {
          showError(fromDatabaseError('delete', result.error));
        }
      });
    },
    [deleteEntry, showError],
  );

  const handleClearAllPress = useCallback(() => {
    Alert.alert(
      'Clear history?',
      'This will permanently remove all saved scans.',
      [
        { style: 'cancel', text: 'Cancel' },
        {
          style: 'destructive',
          text: 'Clear all',
          onPress: () => {
            void clearAll().then(result => {
              if (!result.success) {
                showError(fromDatabaseError('delete', result.error));
              }
            });
          },
        },
      ],
    );
  }, [clearAll, showError]);

  const keyExtractor = useCallback((item: ScanHistoryEntry) => item.id, []);

  const renderItem: ListRenderItem<ScanHistoryEntry> = useCallback(
    ({ item, index }) => (
      <HistoryListItem
        entry={item}
        onDelete={handleDeleteEntry}
        onPress={handleEntryPress}
        showDivider={index < entries.length - 1}
      />
    ),
    [entries.length, handleDeleteEntry, handleEntryPress],
  );

  const listEmptyComponent = (
    <EmptyState
      description="Scans you save will appear here."
      icon={
        <MaterialCommunityIcons
          color={theme.colors.onSurfaceVariant}
          name="history"
          size={theme.metrics.icon.display}
        />
      }
      title="No scan history yet"
    />
  );

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <ScreenHeader
        onBack={handleBack}
        rightAction={
          entries.length > 0 ? (
            <IconButton
              accessibilityLabel="Clear all history"
              icon={
                <MaterialCommunityIcons
                  color={theme.colors.onSurface}
                  name="delete-sweep-outline"
                  size={theme.metrics.icon.nav}
                />
              }
              onPress={handleClearAllPress}
              variant="ghost"
            />
          ) : null
        }
        title="History"
      />
      {isLoading ? (
        <LoadingView fullScreen message={LOADING_MESSAGES.HISTORY} />
      ) : error ? (
        <EmptyState
          actionLabel="Try again"
          description={error.message}
          icon={
            <MaterialCommunityIcons
              color={theme.colors.onSurfaceVariant}
              name="alert-circle-outline"
              size={theme.metrics.icon.display}
            />
          }
          onAction={() => {
            void refresh();
          }}
          title={error.title}
        />
      ) : (
        <View
          style={[
            styles.listContainer,
            {
              paddingBottom: insets.bottom + theme.spacing.lg,
              paddingHorizontal: theme.layout.screenPaddingHorizontal,
              paddingTop: theme.spacing.md,
            },
          ]}>
          <Card padded={false} style={styles.listCard}>
            <FlatList
              ListEmptyComponent={listEmptyComponent}
              contentContainerStyle={
                entries.length === 0 ? styles.emptyListContent : undefined
              }
              data={entries}
              initialNumToRender={INITIAL_RENDER_COUNT}
              keyExtractor={keyExtractor}
              maxToRenderPerBatch={MAX_RENDER_BATCH}
              refreshControl={
                <RefreshControl
                  colors={[theme.colors.primary]}
                  onRefresh={() => {
                    void refresh();
                  }}
                  refreshing={isRefreshing}
                  tintColor={theme.colors.primary}
                />
              }
              removeClippedSubviews
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
              windowSize={WINDOW_SIZE}
            />
          </Card>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  emptyListContent: {
    flexGrow: 1,
  },
  listCard: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
  },
  root: {
    flex: 1,
  },
});
