import { useCallback, useMemo } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppError } from '@/components/AppErrorProvider';
import { Card } from '@/components/Card';
import { ListItem } from '@/components/ListItem';
import { ScreenHeader } from '@/components/ScreenHeader';
import { APP_VERSION } from '@/constants/app';
import { fromActionFailure } from '@/errors';
import type { RootStackParamList } from '@/navigation/types';
import {
  openPrivacyPolicy,
  rateApp,
  shareApp,
} from '@/services/appSettingsService';
import { SETTINGS_SECTIONS } from '@/screens/settings/settingsConfig';
import {
  getThemePreferenceLabel,
  THEME_PREFERENCE_OPTIONS,
} from '@/screens/settings/themeHelpers';
import { useTheme } from '@/theme';

export function SettingsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme, themePreference, setColorScheme } = useTheme();
  const insets = useSafeAreaInsets();
  const { showError } = useAppError();

  const sections = useMemo(
    () =>
      SETTINGS_SECTIONS.map(section => ({
        ...section,
        items: section.items.map(item =>
          item.id === 'appearance' && item.enabled
            ? {
                ...item,
                subtitle: getThemePreferenceLabel(themePreference),
              }
            : item,
        ),
      })),
    [themePreference],
  );

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const showActionUnavailableAlert = useCallback(() => {
    showError(fromActionFailure());
  }, [showError]);

  const handlePrivacyPolicyPress = useCallback(async () => {
    const opened = await openPrivacyPolicy();

    if (!opened) {
      showActionUnavailableAlert();
    }
  }, [showActionUnavailableAlert]);

  const handleRateAppPress = useCallback(async () => {
    const opened = await rateApp();

    if (!opened) {
      showActionUnavailableAlert();
    }
  }, [showActionUnavailableAlert]);

  const handleShareAppPress = useCallback(async () => {
    try {
      await shareApp();
    } catch {
      showActionUnavailableAlert();
    }
  }, [showActionUnavailableAlert]);

  const handleAppearancePress = useCallback(() => {
    Alert.alert(
      'Appearance',
      'Choose how QuickQR looks on this device.',
      [
        ...THEME_PREFERENCE_OPTIONS.map(option => ({
          text: option.label,
          onPress: () => {
            setColorScheme(option.value);
          },
        })),
        { style: 'cancel', text: 'Cancel' },
      ],
    );
  }, [setColorScheme]);

  const handleItemPress = useCallback(
    (itemId: string) => {
      switch (itemId) {
        case 'privacy-policy':
          void handlePrivacyPolicyPress();
          break;
        case 'rate-app':
          void handleRateAppPress();
          break;
        case 'share-app':
          handleShareAppPress();
          break;
        case 'appearance':
          handleAppearancePress();
          break;
        default:
          break;
      }
    },
    [
      handleAppearancePress,
      handlePrivacyPolicyPress,
      handleRateAppPress,
      handleShareAppPress,
    ],
  );

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <ScreenHeader onBack={handleBack} title="Settings" />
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
                  name="information-outline"
                  size={theme.metrics.icon.sm}
                />
              </View>
            }
            showDivider={false}
            subtitle="QuickQR"
            title="Version"
            trailing={
              <Text style={[theme.typography.bodyMedium, { color: theme.colors.onSurfaceVariant }]}>
                {APP_VERSION}
              </Text>
            }
          />
        </Card>

        {sections.map(section => (
          <View key={section.id} style={{ marginBottom: theme.spacing.lg }}>
            <Text
              style={[
                theme.typography.label,
                {
                  color: theme.colors.onBackground,
                  marginBottom: theme.spacing.sm,
                },
              ]}>
              {section.title}
            </Text>
            <Card padded={false}>
              {section.items.map((item, index) => (
                <ListItem
                  key={item.id}
                  disabled={!item.enabled}
                  leading={
                    <View
                      style={[
                        styles.iconBadge,
                        {
                          backgroundColor: theme.colors.primaryContainer,
                          borderRadius: theme.radii.full,
                          height: theme.metrics.list.badgeSize,
                          opacity: item.enabled ? 1 : 0.5,
                          width: theme.metrics.list.badgeSize,
                        },
                      ]}>
                      <MaterialCommunityIcons
                        color={theme.colors.primary}
                        name={item.icon}
                        size={theme.metrics.icon.sm}
                      />
                    </View>
                  }
                  onPress={
                    item.enabled
                      ? () => {
                          handleItemPress(item.id);
                        }
                      : undefined
                  }
                  showDivider={index < section.items.length - 1}
                  subtitle={item.subtitle}
                  title={item.title}
                  trailing={
                    item.enabled ? (
                      <MaterialCommunityIcons
                        color={theme.colors.onSurfaceVariant}
                        name="chevron-right"
                        size={theme.metrics.icon.md}
                      />
                    ) : null
                  }
                />
              ))}
            </Card>
          </View>
        ))}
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
});
