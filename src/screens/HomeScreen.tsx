import { useCallback, useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown } from 'react-native-reanimated';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { IconButton } from '@/components/IconButton';
import { ListItem } from '@/components/ListItem';
import { LoadingView } from '@/components/LoadingView';
import { PrimaryButton } from '@/components/PrimaryButton';
import { LOADING_MESSAGES } from '@/constants';
import { useGalleryImport } from '@/hooks';
import { ROUTES } from '@/navigation';
import type { RootStackParamList } from '@/navigation/types';
import {
  formatScanTimestamp,
  getContentMaxWidth,
  getScanPreviewValue,
  HOME_RECENT_SCANS_LIMIT,
  loadRecentScans,
} from '@/screens/home/homeHelpers';
import { useTheme } from '@/theme';
import type { ScanResult } from '@/types';
import { detectQRType } from '@/utils/detectQRType';
import { getContentTypeIcon } from '@/utils/qrContentActions';

const QUICK_ACTIONS = [
  {
    icon: 'qrcode-scan',
    id: 'scan',
    label: 'Scan QR',
  },
  {
    icon: 'image-outline',
    id: 'gallery',
    label: 'Scan from Gallery',
  },
  {
    icon: 'history',
    id: 'history',
    label: 'History',
  },
] as const;

type QuickActionId = (typeof QUICK_ACTIONS)[number]['id'];

export function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [recentScans, setRecentScans] = useState<ScanResult[]>([]);
  const [isRecentScansLoading, setIsRecentScansLoading] = useState(true);
  const { importFromGallery, isImporting } = useGalleryImport();

  const contentMaxWidth = getContentMaxWidth(
    width,
    theme.layout.screenPaddingHorizontal,
    theme.layout.contentMaxWidth,
  );
  const isWideLayout = width >= theme.layout.wideLayoutMinWidth;

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      setIsRecentScansLoading(true);

      void loadRecentScans(HOME_RECENT_SCANS_LIMIT).then(scans => {
        if (isActive) {
          setRecentScans(scans);
          setIsRecentScansLoading(false);
        }
      });

      return () => {
        isActive = false;
      };
    }, []),
  );

  const navigateToScanner = useCallback(() => {
    navigation.navigate(ROUTES.Scanner);
  }, [navigation]);

  const navigateToHistory = useCallback(() => {
    navigation.navigate(ROUTES.History);
  }, [navigation]);

  const navigateToSettings = useCallback(() => {
    navigation.navigate(ROUTES.Settings);
  }, [navigation]);

  const handleGalleryPress = useCallback(() => {
    void importFromGallery();
  }, [importFromGallery]);

  const handleQuickAction = useCallback(
    (actionId: QuickActionId) => {
      switch (actionId) {
        case 'scan':
          navigateToScanner();
          break;
        case 'gallery':
          handleGalleryPress();
          break;
        case 'history':
          navigateToHistory();
          break;
        default:
          break;
      }
    },
    [handleGalleryPress, navigateToHistory, navigateToScanner],
  );

  const handleRecentScanPress = useCallback(
    (scanResult: ScanResult) => {
      navigation.navigate(ROUTES.Result, { scanResult });
    },
    [navigation],
  );

  const animationDelay = useMemo(
    () => ({
      header: 0,
      hero: theme.animations.fast,
      quickActions: theme.animations.normal,
      recent: theme.animations.slow,
    }),
    [theme.animations.fast, theme.animations.normal, theme.animations.slow],
  );

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: insets.bottom + theme.spacing.xl,
            paddingHorizontal: theme.layout.screenPaddingHorizontal,
            paddingTop: insets.top + theme.spacing.md,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={[styles.content, { maxWidth: contentMaxWidth, width: '100%' }]}>
          <Animated.View
            entering={FadeInDown.duration(theme.animations.normal).delay(
              animationDelay.header,
            )}
            style={[
              styles.header,
              {
                marginBottom: theme.spacing.lg,
              },
            ]}>
            <View style={styles.brandRow}>
              <View
                style={[
                  styles.logoBadge,
                  {
                    backgroundColor: theme.colors.primaryContainer,
                    borderRadius: theme.radii.full,
                    height: theme.layout.minTouchTarget,
                    marginRight: theme.spacing.sm,
                    width: theme.layout.minTouchTarget,
                  },
                ]}>
                <MaterialCommunityIcons
                  color={theme.colors.primary}
                  name="qrcode"
                  size={theme.metrics.icon.lg}
                />
              </View>
              <Text style={[theme.typography.heading, { color: theme.colors.onBackground }]}>
                QuickQR
              </Text>
            </View>
            <IconButton
              accessibilityLabel="Open settings"
              icon={
                <MaterialCommunityIcons
                  color={theme.colors.onSurface}
                  name="cog-outline"
                  size={theme.metrics.icon.nav}
                />
              }
              onPress={navigateToSettings}
              variant="tonal"
            />
          </Animated.View>

          <Animated.View
            entering={FadeInDown.duration(theme.animations.normal).delay(
              animationDelay.hero,
            )}
            style={{ marginBottom: theme.spacing.lg }}>
            <Card elevated style={styles.heroCard}>
              <View
                style={[
                  styles.heroIconWrap,
                  {
                    backgroundColor: theme.colors.primaryContainer,
                    borderRadius: theme.radii.full,
                    height: theme.metrics.hero.badgeSize,
                    marginBottom: theme.spacing.lg,
                    width: theme.metrics.hero.badgeSize,
                  },
                ]}>
                <MaterialCommunityIcons
                  color={theme.colors.primary}
                  name="qrcode-scan"
                  size={theme.metrics.icon.hero}
                />
              </View>
              <Text
                style={[
                  theme.typography.heading,
                  {
                    color: theme.colors.onSurface,
                    marginBottom: theme.spacing.sm,
                    textAlign: 'center',
                  },
                ]}>
                Scan QR & Barcodes
              </Text>
              <Text
                style={[
                  theme.typography.body,
                  {
                    color: theme.colors.onSurfaceVariant,
                    marginBottom: theme.spacing.lg,
                    textAlign: 'center',
                  },
                ]}>
                Instantly scan QR codes and barcodes with your camera. Copy, share, or
                act on results in one tap.
              </Text>
              <PrimaryButton
                label="Start Scanning"
                onPress={navigateToScanner}
                style={styles.heroButton}
              />
            </Card>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.duration(theme.animations.normal).delay(
              animationDelay.quickActions,
            )}
            style={{ marginBottom: theme.spacing.lg }}>
            <Text
              style={[
                theme.typography.label,
                {
                  color: theme.colors.onBackground,
                  marginBottom: theme.spacing.sm,
                },
              ]}>
              Quick Actions
            </Text>
            <View
              style={[
                styles.quickActionsRow,
                { gap: theme.spacing.sm },
                isWideLayout ? styles.quickActionsRowWide : null,
              ]}>
              {QUICK_ACTIONS.map(action => (
                <Card
                  key={action.id}
                  elevated
                  style={[
                    styles.quickActionCard,
                    isWideLayout ? styles.quickActionCardWide : styles.quickActionCardCompact,
                  ]}>
                  <IconButton
                    accessibilityLabel={action.label}
                    icon={
                      <MaterialCommunityIcons
                        color={theme.colors.primary}
                        name={action.icon}
                        size={theme.metrics.icon.nav}
                      />
                    }
                    onPress={() => handleQuickAction(action.id)}
                    variant="tonal"
                  />
                  <Text
                    numberOfLines={2}
                    style={[
                      theme.typography.caption,
                      {
                        color: theme.colors.onSurface,
                        marginTop: theme.spacing.sm,
                        textAlign: 'center',
                      },
                    ]}>
                    {action.label}
                  </Text>
                </Card>
              ))}
            </View>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.duration(theme.animations.normal).delay(
              animationDelay.recent,
            )}>
            <Text
              style={[
                theme.typography.label,
                {
                  color: theme.colors.onBackground,
                  marginBottom: theme.spacing.sm,
                },
              ]}>
              Recent Scans
            </Text>
            {isRecentScansLoading ? (
              <Card>
                <LoadingView
                  message={LOADING_MESSAGES.RECENT_SCANS}
                  style={[
                    styles.recentScansLoading,
                    { minHeight: theme.layout.minTouchTarget * 3 },
                  ]}
                />
              </Card>
            ) : recentScans.length > 0 ? (
              <Card padded={false}>
                {recentScans.map((scan, index) => {
                  const content = detectQRType(scan.value);
                  const preview = getScanPreviewValue(scan);

                  return (
                    <ListItem
                      key={`${scan.scannedAt}-${scan.value}-${index}`}
                      leading={
                        <View
                          style={[
                            styles.recentIconBadge,
                            {
                              backgroundColor: theme.colors.primaryContainer,
                              borderRadius: theme.radii.full,
                              height: theme.metrics.list.badgeSize,
                              width: theme.metrics.list.badgeSize,
                            },
                          ]}>
                          <MaterialCommunityIcons
                            color={theme.colors.primary}
                            name={getContentTypeIcon(content.type)}
                            size={theme.metrics.icon.sm}
                          />
                        </View>
                      }
                      onPress={() => handleRecentScanPress(scan)}
                      showDivider={index < recentScans.length - 1}
                      subtitle={formatScanTimestamp(scan.scannedAt)}
                      title={preview}
                      trailing={
                        <MaterialCommunityIcons
                          color={theme.colors.onSurfaceVariant}
                          name="chevron-right"
                          size={theme.metrics.icon.md}
                        />
                      }
                    />
                  );
                })}
              </Card>
            ) : (
              <Card>
                <EmptyState
                  description="Your latest scans will appear here for quick access."
                  icon={
                    <MaterialCommunityIcons
                      color={theme.colors.onSurfaceVariant}
                      name="history"
                      size={theme.metrics.icon.display}
                    />
                  }
                  style={styles.emptyState}
                  title="No scans yet"
                />
              </Card>
            )}
          </Animated.View>
        </View>
      </ScrollView>
      {isImporting ? (
        <LoadingView
          message={LOADING_MESSAGES.GALLERY_IMPORT}
          overlay
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
  },
  content: {
    alignSelf: 'center',
  },
  emptyState: {
    flex: 0,
    paddingVertical: 0,
  },
  recentScansLoading: {
    flex: 0,
    paddingVertical: 0,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroButton: {
    alignSelf: 'stretch',
  },
  heroCard: {
    alignItems: 'center',
  },
  heroIconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionCard: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionCardCompact: {
    minWidth: 0,
  },
  quickActionCardWide: {
    minWidth: 0,
  },
  quickActionsRow: {
    flexDirection: 'row',
  },
  quickActionsRowWide: {
    flexDirection: 'row',
  },
  recentIconBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  root: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
