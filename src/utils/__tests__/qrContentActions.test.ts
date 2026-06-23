import { QR_CONTENT_TYPES, type DetectedQRContent } from '@/types/qrContent';
import { QR_CONTENT_ACTIONS } from '@/types/qrContentActions';
import {
  buildMailtoUrl,
  buildMapsUrl,
  buildTelUrl,
  getActionIcon,
  getActionLabel,
  getAvailableActions,
  getContentTypeIcon,
  getContentTypeLabel,
  getCopyText,
  getSharePayload,
  getWebUrl,
} from '@/utils/qrContentActions';

describe('getAvailableActions', () => {
  it('always includes copy and share', () => {
    const content: DetectedQRContent = {
      type: QR_CONTENT_TYPES.TEXT,
      value: 'Hello',
    };

    expect(getAvailableActions(content)).toEqual([
      QR_CONTENT_ACTIONS.COPY,
      QR_CONTENT_ACTIONS.SHARE,
    ]);
  });

  it('includes open URL for website content', () => {
    const content: DetectedQRContent = {
      type: QR_CONTENT_TYPES.URL,
      value: 'https://example.com',
      metadata: { url: 'https://example.com', protocol: 'https:' },
    };

    expect(getAvailableActions(content)).toContain(QR_CONTENT_ACTIONS.OPEN_URL);
  });

  it('includes call phone for SMS content', () => {
    const content: DetectedQRContent = {
      type: QR_CONTENT_TYPES.SMS,
      value: '+15550100',
      metadata: { phone: '+15550100', body: 'Hi' },
    };

    expect(getAvailableActions(content)).toContain(QR_CONTENT_ACTIONS.CALL_PHONE);
  });

  it('includes send email for email content', () => {
    const content: DetectedQRContent = {
      type: QR_CONTENT_TYPES.EMAIL,
      value: 'hello@example.com',
      metadata: { email: 'hello@example.com' },
    };

    expect(getAvailableActions(content)).toContain(QR_CONTENT_ACTIONS.SEND_EMAIL);
  });

  it('includes open maps for geo content', () => {
    const content: DetectedQRContent = {
      type: QR_CONTENT_TYPES.GEO,
      value: '48.8584,2.2945',
      metadata: { latitude: 48.8584, longitude: 2.2945 },
    };

    expect(getAvailableActions(content)).toContain(QR_CONTENT_ACTIONS.OPEN_MAPS);
  });
});

describe('buildMailtoUrl', () => {
  it('builds a mailto URL with optional params', () => {
    expect(
      buildMailtoUrl({
        email: 'hello@example.com',
        subject: 'Hello',
        body: 'World',
      }),
    ).toBe('mailto:hello@example.com?subject=Hello&body=World');
  });
});

describe('buildTelUrl', () => {
  it('builds a tel URL', () => {
    expect(buildTelUrl('+1 555 0100')).toBe('tel:+1 555 0100');
  });
});

describe('buildMapsUrl', () => {
  it('builds a geo URL with optional label', () => {
    expect(
      buildMapsUrl({
        latitude: 48.8584,
        longitude: 2.2945,
        query: 'Eiffel Tower',
      }),
    ).toBe('geo:48.8584,2.2945?q=Eiffel%20Tower');
  });
});

describe('getCopyText', () => {
  it('formats Wi-Fi details for copying', () => {
    const content: DetectedQRContent = {
      type: QR_CONTENT_TYPES.WIFI,
      value: 'Cafe',
      metadata: {
        ssid: 'Cafe',
        password: '1234',
        encryption: 'WPA',
        hidden: false,
      },
    };

    expect(getCopyText(content, 'WIFI:...')).toBe(
      'Network: Cafe\nEncryption: WPA\nPassword: 1234\nHidden: No',
    );
  });
});

describe('getSharePayload', () => {
  it('uses the content type as the share title', () => {
    expect(
      getSharePayload(
        {
          type: QR_CONTENT_TYPES.URL,
          value: 'https://example.com',
          metadata: { url: 'https://example.com' },
        },
        'https://example.com',
      ),
    ).toEqual({
      title: 'Website',
      message: 'https://example.com',
    });
  });
});

describe('labels and icons', () => {
  it('returns labels and icons for content types', () => {
    expect(getContentTypeLabel(QR_CONTENT_TYPES.EMAIL)).toBe('Email');
    expect(getContentTypeIcon(QR_CONTENT_TYPES.EMAIL)).toBe('email-outline');
  });

  it('returns labels and icons for actions', () => {
    expect(getActionLabel(QR_CONTENT_ACTIONS.COPY)).toBe('Copy to clipboard');
    expect(getActionIcon(QR_CONTENT_ACTIONS.COPY)).toBe('content-copy');
  });
});

describe('getWebUrl', () => {
  it('returns the parsed URL for website content', () => {
    expect(
      getWebUrl({
        type: QR_CONTENT_TYPES.URL,
        value: 'https://example.com',
        metadata: { url: 'https://example.com', protocol: 'https:' },
      }),
    ).toBe('https://example.com');
  });
});
