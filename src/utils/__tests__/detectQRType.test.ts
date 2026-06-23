import {
  detectQRType,
  parseGeoPayload,
  parseMailtoPayload,
  parseSmsPayload,
  parseTelPayload,
  parseUrlPayload,
  parseWifiPayload,
} from '@/utils/detectQRType';
import { QR_CONTENT_TYPES } from '@/types/qrContent';

describe('parseWifiPayload', () => {
  it('parses a standard Wi-Fi QR code', () => {
    expect(parseWifiPayload('WIFI:T:WPA;S:MyNetwork;P:secret;H:false;;')).toEqual({
      ssid: 'MyNetwork',
      password: 'secret',
      encryption: 'WPA',
      hidden: false,
    });
  });

  it('unescapes special characters in Wi-Fi fields', () => {
    expect(parseWifiPayload('WIFI:T:WPA;S:My\\;Network;P:pa\\,ss;H:true;;')).toEqual({
      ssid: 'My;Network',
      password: 'pa,ss',
      encryption: 'WPA',
      hidden: true,
    });
  });

  it('returns null when SSID is missing', () => {
    expect(parseWifiPayload('WIFI:T:WPA;P:secret;;')).toBeNull();
  });
});

describe('parseMailtoPayload', () => {
  it('parses a mailto link with query params', () => {
    expect(parseMailtoPayload('mailto:user@example.com?subject=Hello&body=World')).toEqual({
      email: 'user@example.com',
      subject: 'Hello',
      body: 'World',
    });
  });

  it('returns null for invalid mailto addresses', () => {
    expect(parseMailtoPayload('mailto:not-an-email')).toBeNull();
  });
});

describe('parseTelPayload', () => {
  it('parses a tel link', () => {
    expect(parseTelPayload('tel:+1-555-0100')).toEqual({
      phone: '+1-555-0100',
    });
  });
});

describe('parseSmsPayload', () => {
  it('parses an sms link with body', () => {
    expect(parseSmsPayload('sms:+15550100?body=Hello')).toEqual({
      phone: '+15550100',
      body: 'Hello',
    });
  });

  it('parses an SMSTO link', () => {
    expect(parseSmsPayload('SMSTO:+15550100:Hello there')).toEqual({
      phone: '+15550100',
      body: 'Hello there',
    });
  });
});

describe('parseGeoPayload', () => {
  it('parses geo coordinates with query label', () => {
    expect(parseGeoPayload('geo:37.7749,-122.4194?q=San+Francisco')).toEqual({
      latitude: 37.7749,
      longitude: -122.4194,
      query: 'San Francisco',
    });
  });

  it('parses geo coordinates with altitude', () => {
    expect(parseGeoPayload('geo:37.7749,-122.4194,15')).toEqual({
      latitude: 37.7749,
      longitude: -122.4194,
      altitude: 15,
    });
  });
});

describe('parseUrlPayload', () => {
  it('parses an https URL', () => {
    expect(parseUrlPayload('https://example.com/path')).toEqual({
      url: 'https://example.com/path',
      protocol: 'https:',
    });
  });

  it('normalizes www URLs to https', () => {
    expect(parseUrlPayload('www.example.com/page')).toEqual({
      url: 'https://www.example.com/page',
      protocol: 'https:',
    });
  });
});

describe('detectQRType', () => {
  it('detects Wi-Fi content', () => {
    expect(detectQRType('WIFI:T:WPA;S:Cafe;P:1234;H:false;;')).toEqual({
      type: QR_CONTENT_TYPES.WIFI,
      value: 'Cafe',
      metadata: {
        ssid: 'Cafe',
        password: '1234',
        encryption: 'WPA',
        hidden: false,
      },
    });
  });

  it('detects email content from mailto links', () => {
    expect(detectQRType('mailto:hello@example.com')).toEqual({
      type: QR_CONTENT_TYPES.EMAIL,
      value: 'hello@example.com',
      metadata: {
        email: 'hello@example.com',
      },
    });
  });

  it('detects plain email addresses', () => {
    expect(detectQRType('hello@example.com')).toEqual({
      type: QR_CONTENT_TYPES.EMAIL,
      value: 'hello@example.com',
      metadata: {
        email: 'hello@example.com',
      },
    });
  });

  it('detects phone numbers from tel links', () => {
    expect(detectQRType('tel:+441234567890')).toEqual({
      type: QR_CONTENT_TYPES.PHONE,
      value: '+441234567890',
      metadata: {
        phone: '+441234567890',
      },
    });
  });

  it('detects plain phone numbers', () => {
    expect(detectQRType('+1 (555) 010-9999')).toEqual({
      type: QR_CONTENT_TYPES.PHONE,
      value: '+1 (555) 010-9999',
      metadata: {
        phone: '+1 (555) 010-9999',
      },
    });
  });

  it('detects SMS content', () => {
    expect(detectQRType('sms:+15550100?body=Hi')).toEqual({
      type: QR_CONTENT_TYPES.SMS,
      value: '+15550100',
      metadata: {
        phone: '+15550100',
        body: 'Hi',
      },
    });
  });

  it('detects geo locations', () => {
    expect(detectQRType('geo:48.8584,2.2945')).toEqual({
      type: QR_CONTENT_TYPES.GEO,
      value: '48.8584,2.2945',
      metadata: {
        latitude: 48.8584,
        longitude: 2.2945,
      },
    });
  });

  it('detects URLs', () => {
    expect(detectQRType('https://quickqr.app/scan')).toEqual({
      type: QR_CONTENT_TYPES.URL,
      value: 'https://quickqr.app/scan',
      metadata: {
        url: 'https://quickqr.app/scan',
        protocol: 'https:',
      },
    });
  });

  it('falls back to plain text', () => {
    expect(detectQRType('Just some text')).toEqual({
      type: QR_CONTENT_TYPES.TEXT,
      value: 'Just some text',
    });
  });

  it('trims surrounding whitespace', () => {
    expect(detectQRType('  hello@example.com  ')).toEqual({
      type: QR_CONTENT_TYPES.EMAIL,
      value: 'hello@example.com',
      metadata: {
        email: 'hello@example.com',
      },
    });
  });

  it('prefers structured schemes over plain-text heuristics', () => {
    expect(detectQRType('mailto:hello@example.com')).toEqual({
      type: QR_CONTENT_TYPES.EMAIL,
      value: 'hello@example.com',
      metadata: {
        email: 'hello@example.com',
      },
    });
  });
});
