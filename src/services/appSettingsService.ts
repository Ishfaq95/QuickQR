import { Platform } from 'react-native';
import Share from 'react-native-share';

import {
  APP_NAME,
  APP_PRIVACY_POLICY_URL,
  APP_SHARE_MESSAGE,
  getAppShareUrl,
  getAppStoreListingUrl,
} from '@/constants/app';
import { analytics } from '@/services/analytics';
import { openExternalUrl } from '@/utils/executeQRContentAction';

function isShareCancelled(error: unknown): boolean {
  if (typeof error !== 'object' || error == null || !('message' in error)) {
    return false;
  }

  const message = error.message;

  return typeof message === 'string' && message.includes('User did not share');
}

export async function openPrivacyPolicy(): Promise<boolean> {
  return openExternalUrl(APP_PRIVACY_POLICY_URL);
}

export async function rateApp(): Promise<boolean> {
  const listingUrl = getAppStoreListingUrl();
  const reviewUrl =
    Platform.OS === 'ios'
      ? `${listingUrl}?action=write-review`
      : listingUrl;

  return openExternalUrl(reviewUrl);
}

export async function shareApp(): Promise<boolean> {
  try {
    const shareUrl = getAppShareUrl();

    await Share.open({
      title: APP_NAME,
      message: `${APP_SHARE_MESSAGE}\n${shareUrl}`,
      url: Platform.OS === 'ios' ? shareUrl : undefined,
    });

    analytics.trackShare({ source: 'app' });

    return true;
  } catch (error) {
    if (isShareCancelled(error)) {
      return false;
    }

    throw error;
  }
}
