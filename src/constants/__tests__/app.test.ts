import { Platform } from 'react-native';

import { getAppStoreListingUrl } from '@/constants/app';

jest.mock('react-native', () => ({
  Platform: {
    OS: 'ios',
  },
}));

describe('getAppStoreListingUrl', () => {
  it('returns the App Store URL on iOS', () => {
    Platform.OS = 'ios';
    expect(getAppStoreListingUrl()).toContain('apps.apple.com');
  });

  it('returns the Play Store URL on Android', () => {
    Platform.OS = 'android';
    expect(getAppStoreListingUrl()).toContain('play.google.com');
  });
});
