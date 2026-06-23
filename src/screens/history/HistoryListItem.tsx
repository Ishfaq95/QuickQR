import { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { IconButton } from '@/components/IconButton';
import { ListItem } from '@/components/ListItem';
import { formatScanTimestamp, getScanPreviewValue } from '@/screens/home/homeHelpers';
import { useTheme } from '@/theme';
import type { QRContentType } from '@/types';
import type { ScanHistoryEntry } from '@/types/scanHistory';
import { getContentTypeIcon } from '@/utils/qrContentActions';

export interface HistoryListItemProps {
  entry: ScanHistoryEntry;
  showDivider: boolean;
  onDelete: (id: string) => void;
  onPress: (entry: ScanHistoryEntry) => void;
}

export const HistoryListItem = memo(function HistoryListItem({
  entry,
  showDivider,
  onDelete,
  onPress,
}: HistoryListItemProps) {
  const { theme } = useTheme();

  const handlePress = useCallback(() => {
    onPress(entry);
  }, [entry, onPress]);

  const handleDelete = useCallback(() => {
    onDelete(entry.id);
  }, [entry.id, onDelete]);

  return (
    <ListItem
      leading={
        <View
          style={[
            styles.iconBadge,
            {
              backgroundColor: theme.colors.primaryContainer,
              borderRadius: theme.radii.full,
              height: theme.metrics.list.badgeSize,
              width: theme.metrics.list.badgeSize,
            },
          ]}>
          <MaterialCommunityIcons
            color={theme.colors.primary}
            name={getContentTypeIcon(entry.type as QRContentType)}
            size={theme.metrics.icon.sm}
          />
        </View>
      }
      onPress={handlePress}
      showDivider={showDivider}
      subtitle={formatScanTimestamp(entry.scannedAt)}
      title={getScanPreviewValue(entry.scanResult)}
      trailing={
        <IconButton
          accessibilityLabel="Delete scan"
          icon={
            <MaterialCommunityIcons
              color={theme.colors.onSurfaceVariant}
              name="delete-outline"
              size={theme.metrics.icon.md}
            />
          }
          onPress={handleDelete}
          size="sm"
          variant="ghost"
        />
      }
    />
  );
});

const styles = StyleSheet.create({
  iconBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
