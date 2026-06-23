import { Platform } from 'react-native';

import packageJson from '../../package.json';

export const APP_NAME = packageJson.name;
export const APP_VERSION = packageJson.version;

export const APP_PRIVACY_POLICY_URL = 'https://example.com/quickqr/privacy';

export const APP_STORE_URL = 'https://apps.apple.com/app/id0000000000';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.nexcraft.QuickQR';

export const APP_SHARE_MESSAGE = `Check out ${APP_NAME} — scan QR codes and barcodes instantly.`;

export function getAppStoreListingUrl(): string {
  return Platform.OS === 'ios' ? APP_STORE_URL : PLAY_STORE_URL;
}

export function getAppShareUrl(): string {
  return getAppStoreListingUrl();
}
