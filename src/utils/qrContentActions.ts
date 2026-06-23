import {
  QR_CONTENT_ACTIONS,
  type QRContentAction,
  type ShareContentPayload,
} from '@/types/qrContentActions';
import {
  QR_CONTENT_TYPES,
  type DetectedQRContent,
  type EmailMetadata,
  type GeoMetadata,
  type QRContentType,
} from '@/types/qrContent';

const CONTENT_TYPE_LABELS: Record<QRContentType, string> = {
  [QR_CONTENT_TYPES.URL]: 'Website',
  [QR_CONTENT_TYPES.EMAIL]: 'Email',
  [QR_CONTENT_TYPES.PHONE]: 'Phone Number',
  [QR_CONTENT_TYPES.WIFI]: 'Wi-Fi Network',
  [QR_CONTENT_TYPES.SMS]: 'SMS',
  [QR_CONTENT_TYPES.GEO]: 'Location',
  [QR_CONTENT_TYPES.TEXT]: 'Text',
};

const CONTENT_TYPE_ICONS: Record<QRContentType, string> = {
  [QR_CONTENT_TYPES.URL]: 'link-variant',
  [QR_CONTENT_TYPES.EMAIL]: 'email-outline',
  [QR_CONTENT_TYPES.PHONE]: 'phone-outline',
  [QR_CONTENT_TYPES.WIFI]: 'wifi',
  [QR_CONTENT_TYPES.SMS]: 'message-text-outline',
  [QR_CONTENT_TYPES.GEO]: 'map-marker-outline',
  [QR_CONTENT_TYPES.TEXT]: 'text',
};

const ACTION_LABELS: Record<QRContentAction, string> = {
  [QR_CONTENT_ACTIONS.COPY]: 'Copy to clipboard',
  [QR_CONTENT_ACTIONS.SHARE]: 'Share',
  [QR_CONTENT_ACTIONS.OPEN_URL]: 'Open URL',
  [QR_CONTENT_ACTIONS.CALL_PHONE]: 'Call phone number',
  [QR_CONTENT_ACTIONS.SEND_EMAIL]: 'Send email',
  [QR_CONTENT_ACTIONS.OPEN_MAPS]: 'Open maps',
};

const ACTION_ICONS: Record<QRContentAction, string> = {
  [QR_CONTENT_ACTIONS.COPY]: 'content-copy',
  [QR_CONTENT_ACTIONS.SHARE]: 'share-variant',
  [QR_CONTENT_ACTIONS.OPEN_URL]: 'open-in-new',
  [QR_CONTENT_ACTIONS.CALL_PHONE]: 'phone',
  [QR_CONTENT_ACTIONS.SEND_EMAIL]: 'email-send-outline',
  [QR_CONTENT_ACTIONS.OPEN_MAPS]: 'map-marker',
};

export function getContentTypeLabel(type: QRContentType): string {
  return CONTENT_TYPE_LABELS[type];
}

export function getContentTypeIcon(type: QRContentType): string {
  return CONTENT_TYPE_ICONS[type];
}

export function getActionLabel(action: QRContentAction): string {
  return ACTION_LABELS[action];
}

export function getActionIcon(action: QRContentAction): string {
  return ACTION_ICONS[action];
}

export function getAvailableActions(content: DetectedQRContent): QRContentAction[] {
  const actions: QRContentAction[] = [
    QR_CONTENT_ACTIONS.COPY,
    QR_CONTENT_ACTIONS.SHARE,
  ];

  switch (content.type) {
    case QR_CONTENT_TYPES.URL:
      actions.push(QR_CONTENT_ACTIONS.OPEN_URL);
      break;
    case QR_CONTENT_TYPES.EMAIL:
      actions.push(QR_CONTENT_ACTIONS.SEND_EMAIL);
      break;
    case QR_CONTENT_TYPES.PHONE:
      actions.push(QR_CONTENT_ACTIONS.CALL_PHONE);
      break;
    case QR_CONTENT_TYPES.SMS:
      actions.push(QR_CONTENT_ACTIONS.CALL_PHONE);
      break;
    case QR_CONTENT_TYPES.GEO:
      actions.push(QR_CONTENT_ACTIONS.OPEN_MAPS);
      break;
    default:
      break;
  }

  return actions;
}

export function buildMailtoUrl(metadata: EmailMetadata): string {
  const params: string[] = [];

  if (metadata.subject) {
    params.push(`subject=${encodeURIComponent(metadata.subject)}`);
  }

  if (metadata.body) {
    params.push(`body=${encodeURIComponent(metadata.body)}`);
  }

  const query = params.length > 0 ? `?${params.join('&')}` : '';

  return `mailto:${metadata.email}${query}`;
}

export function buildTelUrl(phone: string): string {
  return `tel:${phone.trim()}`;
}

export function buildMapsUrl(metadata: GeoMetadata): string {
  const coordinates = `${metadata.latitude},${metadata.longitude}`;

  if (metadata.query) {
    return `geo:${coordinates}?q=${encodeURIComponent(metadata.query)}`;
  }

  return `geo:${coordinates}`;
}

export function getWebUrl(content: DetectedQRContent): string | null {
  if (content.type !== QR_CONTENT_TYPES.URL) {
    return null;
  }

  if (content.metadata && 'url' in content.metadata) {
    return content.metadata.url;
  }

  return content.value;
}

export function getPhoneNumber(content: DetectedQRContent): string | null {
  if (content.type === QR_CONTENT_TYPES.PHONE && content.metadata && 'phone' in content.metadata) {
    return content.metadata.phone;
  }

  if (content.type === QR_CONTENT_TYPES.SMS && content.metadata && 'phone' in content.metadata) {
    return content.metadata.phone;
  }

  return null;
}

export function getEmailMetadata(content: DetectedQRContent): EmailMetadata | null {
  if (content.type !== QR_CONTENT_TYPES.EMAIL || !content.metadata || !('email' in content.metadata)) {
    return null;
  }

  return content.metadata;
}

export function getGeoMetadata(content: DetectedQRContent): GeoMetadata | null {
  if (content.type !== QR_CONTENT_TYPES.GEO || !content.metadata || !('latitude' in content.metadata)) {
    return null;
  }

  return content.metadata;
}

export function getCopyText(content: DetectedQRContent, rawValue: string): string {
  switch (content.type) {
    case QR_CONTENT_TYPES.WIFI: {
      if (!content.metadata || !('ssid' in content.metadata)) {
        return rawValue;
      }

      const lines = [`Network: ${content.metadata.ssid}`];

      if (content.metadata.encryption) {
        lines.push(`Encryption: ${content.metadata.encryption}`);
      }

      if (content.metadata.password) {
        lines.push(`Password: ${content.metadata.password}`);
      }

      if (content.metadata.hidden != null) {
        lines.push(`Hidden: ${content.metadata.hidden ? 'Yes' : 'No'}`);
      }

      return lines.join('\n');
    }
    case QR_CONTENT_TYPES.SMS: {
      if (!content.metadata || !('phone' in content.metadata)) {
        return content.value;
      }

      const smsMetadata = content.metadata;

      if ('body' in smsMetadata && smsMetadata.body) {
        return `${smsMetadata.phone}\n${smsMetadata.body}`;
      }

      return smsMetadata.phone;
    }
    case QR_CONTENT_TYPES.GEO: {
      const geo = getGeoMetadata(content);

      if (!geo) {
        return content.value;
      }

      if (geo.query) {
        return `${geo.latitude},${geo.longitude}\n${geo.query}`;
      }

      return `${geo.latitude},${geo.longitude}`;
    }
    default:
      return content.value || rawValue;
  }
}

export function getSharePayload(
  content: DetectedQRContent,
  rawValue: string,
): ShareContentPayload {
  return {
    title: getContentTypeLabel(content.type),
    message: getCopyText(content, rawValue),
  };
}

export function getContentSubtitle(content: DetectedQRContent): string | undefined {
  switch (content.type) {
    case QR_CONTENT_TYPES.WIFI:
      if (content.metadata && 'encryption' in content.metadata && content.metadata.encryption) {
        return content.metadata.encryption;
      }
      return undefined;
    case QR_CONTENT_TYPES.SMS:
      if (content.metadata && 'body' in content.metadata && content.metadata.body) {
        return content.metadata.body;
      }
      return undefined;
    case QR_CONTENT_TYPES.GEO: {
      const geo = getGeoMetadata(content);
      return geo?.query;
    }
    case QR_CONTENT_TYPES.EMAIL: {
      const email = getEmailMetadata(content);

      if (email?.subject) {
        return email.subject;
      }

      return undefined;
    }
    default:
      return undefined;
  }
}
