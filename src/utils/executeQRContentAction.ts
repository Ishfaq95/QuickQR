import Clipboard from '@react-native-clipboard/clipboard';
import { Linking } from 'react-native';
import Share from 'react-native-share';

import type { DetectedQRContent } from '@/types/qrContent';
import { QR_CONTENT_ACTIONS, type QRContentAction } from '@/types/qrContentActions';
import { analytics } from '@/services/analytics';
import { inferLinkType } from '@/services/analytics/analyticsHelpers';
import {
  buildMailtoUrl,
  buildMapsUrl,
  buildTelUrl,
  getCopyText,
  getEmailMetadata,
  getGeoMetadata,
  getPhoneNumber,
  getSharePayload,
  getWebUrl,
} from '@/utils/qrContentActions';

export async function openExternalUrl(url: string): Promise<boolean> {
  const canOpen = await Linking.canOpenURL(url);

  if (!canOpen) {
    return false;
  }

  await Linking.openURL(url);
  analytics.trackOpenLink({ linkType: inferLinkType(url) });
  return true;
}

export async function copyScannedContent(
  content: DetectedQRContent,
  rawValue: string,
): Promise<void> {
  Clipboard.setString(getCopyText(content, rawValue));
}

export async function shareScannedContent(
  content: DetectedQRContent,
  rawValue: string,
): Promise<void> {
  const payload = getSharePayload(content, rawValue);

  try {
    await Share.open({
      title: payload.title,
      message: payload.message,
    });

    analytics.trackShare({
      contentType: content.type,
      source: 'scan_result',
    });
  } catch (error) {
    if (isShareCancelled(error)) {
      return;
    }

    throw error;
  }
}

function isShareCancelled(error: unknown): boolean {
  if (typeof error !== 'object' || error == null || !('message' in error)) {
    return false;
  }

  const message = error.message;

  return typeof message === 'string' && message.includes('User did not share');
}

export async function openScannedUrl(content: DetectedQRContent): Promise<boolean> {
  const url = getWebUrl(content);

  if (!url) {
    return false;
  }

  return openExternalUrl(url);
}

export async function callScannedPhone(content: DetectedQRContent): Promise<boolean> {
  const phone = getPhoneNumber(content);

  if (!phone) {
    return false;
  }

  return openExternalUrl(buildTelUrl(phone));
}

export async function sendScannedEmail(content: DetectedQRContent): Promise<boolean> {
  const email = getEmailMetadata(content);

  if (!email) {
    return false;
  }

  return openExternalUrl(buildMailtoUrl(email));
}

export async function openScannedMaps(content: DetectedQRContent): Promise<boolean> {
  const geo = getGeoMetadata(content);

  if (!geo) {
    return false;
  }

  return openExternalUrl(buildMapsUrl(geo));
}

export async function performQRContentAction(
  action: QRContentAction,
  content: DetectedQRContent,
  rawValue: string,
): Promise<boolean | void> {
  switch (action) {
    case QR_CONTENT_ACTIONS.COPY:
      await copyScannedContent(content, rawValue);
      return;
    case QR_CONTENT_ACTIONS.SHARE:
      await shareScannedContent(content, rawValue);
      return;
    case QR_CONTENT_ACTIONS.OPEN_URL:
      return openScannedUrl(content);
    case QR_CONTENT_ACTIONS.CALL_PHONE:
      return callScannedPhone(content);
    case QR_CONTENT_ACTIONS.SEND_EMAIL:
      return sendScannedEmail(content);
    case QR_CONTENT_ACTIONS.OPEN_MAPS:
      return openScannedMaps(content);
    default:
      return false;
  }
}
