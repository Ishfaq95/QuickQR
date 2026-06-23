export interface SettingsActionItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  enabled: true;
}

export interface SettingsPlaceholderItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  enabled: false;
}

export type SettingsListItem = SettingsActionItem | SettingsPlaceholderItem;

export interface SettingsSection {
  id: string;
  title: string;
  items: SettingsListItem[];
}

export const SETTINGS_SECTIONS: SettingsSection[] = [
  {
    id: 'general',
    title: 'General',
    items: [
      {
        id: 'privacy-policy',
        title: 'Privacy Policy',
        icon: 'shield-check-outline',
        enabled: true,
      },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    items: [
      {
        id: 'rate-app',
        title: 'Rate QuickQR',
        icon: 'star-outline',
        enabled: true,
      },
      {
        id: 'share-app',
        title: 'Share QuickQR',
        icon: 'share-variant-outline',
        enabled: true,
      },
    ],
  },
  {
    id: 'preferences',
    title: 'Preferences',
    items: [
      {
        id: 'appearance',
        title: 'Appearance',
        icon: 'theme-light-dark',
        enabled: true,
      },
      {
        id: 'scan-sounds',
        title: 'Scan sounds',
        subtitle: 'Coming soon',
        icon: 'volume-high',
        enabled: false,
      },
      {
        id: 'auto-open-links',
        title: 'Auto-open links',
        subtitle: 'Coming soon',
        icon: 'link-variant',
        enabled: false,
      },
      {
        id: 'history-retention',
        title: 'History retention',
        subtitle: 'Coming soon',
        icon: 'clock-outline',
        enabled: false,
      },
    ],
  },
];
