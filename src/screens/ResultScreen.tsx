import { useCallback, useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '@/components/Card';
import { ListItem } from '@/components/ListItem';
import { ScreenHeader } from '@/components/ScreenHeader';
import { ROUTES } from '@/navigation';
import type { RootStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme';
import type { QRContentAction } from '@/types/qrContentActions';
import { detectQRType } from '@/utils/detectQRType';
import {
  getActionIcon,
  getActionLabel,
  getAvailableActions,
  getContentSubtitle,
  getContentTypeIcon,
  getContentTypeLabel,
} from '@/utils/qrContentActions';
import { performQRContentAction } from '@/utils/executeQRContentAction';

type ResultScreenRouteProp = RouteProp<RootStackParamList, typeof ROUTES.Result>;

export function ResultScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const route = useRoute<ResultScreenRouteProp>();
  const { scanResult } = route.params;

  const rawValue = scanResult.displayValue ?? scanResult.value;
  const content = useMemo(() => detectQRType(scanResult.value), [scanResult.value]);
  const actions = useMemo(() => getAvailableActions(content), [content]);
  const subtitle = useMemo(() => getContentSubtitle(content), [content]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleAction = useCallback(
    (action: QRContentAction) => {
      void performQRContentAction(action, content, rawValue);
    },
    [content, rawValue],
  );

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <ScreenHeader onBack={handleBack} title="Scan Result" />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: insets.bottom + theme.spacing.lg,
            paddingHorizontal: theme.layout.screenPaddingHorizontal,
            paddingTop: theme.spacing.md,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        <Card elevated style={{ marginBottom: theme.spacing.lg }}>
          <View style={styles.typeRow}>
            <View
              style={[
                styles.iconBadge,
                {
                  backgroundColor: theme.colors.primaryContainer,
                  borderRadius: theme.radii.full,
                  height: theme.metrics.result.badgeSize,
                  marginRight: theme.spacing.md,
                  width: theme.metrics.result.badgeSize,
                },
              ]}>
              <MaterialCommunityIcons
                color={theme.colors.primary}
                name={getContentTypeIcon(content.type)}
                size={theme.metrics.icon.xl}
              />
            </View>
            <View style={styles.typeCopy}>
              <Text
                style={[
                  theme.typography.caption,
                  {
                    color: theme.colors.onSurfaceVariant,
                    marginBottom: theme.spacing.xs,
                    textTransform: 'uppercase',
                  },
                ]}>
                {getContentTypeLabel(content.type)}
              </Text>
              <Text
                selectable
                style={[theme.typography.heading, { color: theme.colors.onBackground }]}>
                {content.value}
              </Text>
              {subtitle ? (
                <Text
                  selectable
                  style={[
                    theme.typography.body,
                    {
                      color: theme.colors.onSurfaceVariant,
                      marginTop: theme.spacing.sm,
                    },
                  ]}>
                  {subtitle}
                </Text>
              ) : null}
            </View>
          </View>
        </Card>

        <Card padded={false}>
          {actions.map((action, index) => (
            <ListItem
              key={action}
              leading={
                <MaterialCommunityIcons
                  color={theme.colors.primary}
                  name={getActionIcon(action)}
                  size={theme.metrics.icon.nav}
                />
              }
              onPress={() => handleAction(action)}
              showDivider={index < actions.length - 1}
              title={getActionLabel(action)}
            />
          ))}
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
  iconBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  root: {
    flex: 1,
  },
  typeCopy: {
    flex: 1,
  },
  typeRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
});
