import {
  QR_CONTENT_TYPES,
  type DetectedQRContent,
  type EmailMetadata,
  type GeoMetadata,
  type PhoneMetadata,
  type SmsMetadata,
  type UrlMetadata,
  type WiFiMetadata,
} from '@/types/qrContent';

const URL_SCHEME_PATTERN = /^[a-z][a-z0-9+.-]*:/i;
const HTTP_URL_PATTERN =
  /^https?:\/\/(?:www\.)?[-a-z0-9@:%._+~#=]{1,256}\.[a-z0-9()]{1,6}\b(?:[-a-z0-9()@:%_+.~#?&/=]*)$/i;
const WWW_URL_PATTERN =
  /^www\.[-a-z0-9@:%._+~#=]{1,256}\.[a-z0-9()]{1,6}\b(?:[-a-z0-9()@:%_+.~#?&/=]*)$/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s().-]{7,}$/;

function unescapeWifiField(value: string): string {
  return value.replace(/\\([\\;,"])/g, '$1');
}

function parseQueryParams(search: string): Record<string, string> {
  const params: Record<string, string> = {};
  const query = search.startsWith('?') ? search.slice(1) : search;

  if (query.length === 0) {
    return params;
  }

  for (const part of query.split('&')) {
    if (part.length === 0) {
      continue;
    }

    const separatorIndex = part.indexOf('=');
    const rawKey = separatorIndex === -1 ? part : part.slice(0, separatorIndex);
    const rawValue = separatorIndex === -1 ? '' : part.slice(separatorIndex + 1);
    const key = decodeURIComponent(rawKey.replace(/\+/g, ' '));

    params[key] = decodeURIComponent(rawValue.replace(/\+/g, ' '));
  }

  return params;
}

export function parseWifiPayload(payload: string): WiFiMetadata | null {
  const content = payload.trim();
  const match = /^WIFI:(.*);?;?$/i.exec(content);

  if (!match) {
    return null;
  }

  const fields: Record<string, string> = {};
  const fieldPattern = /([A-Z]):((?:\\.|[^;\\])*)/gi;
  let fieldMatch: RegExpExecArray | null = fieldPattern.exec(match[1]);

  while (fieldMatch) {
    fields[fieldMatch[1].toUpperCase()] = unescapeWifiField(fieldMatch[2]);
    fieldMatch = fieldPattern.exec(match[1]);
  }

  const ssid = fields.S;
  if (!ssid) {
    return null;
  }

  const hiddenValue = fields.H?.toLowerCase();
  const hidden =
    hiddenValue === 'true' ? true : hiddenValue === 'false' ? false : undefined;

  return {
    ssid,
    password: fields.P,
    encryption: fields.T,
    hidden,
  };
}

export function parseMailtoPayload(payload: string): EmailMetadata | null {
  const content = payload.trim();
  const match = /^mailto:(.+)$/i.exec(content);

  if (!match) {
    return null;
  }

  const [addressPart, queryPart = ''] = match[1].split('?');
  const email = decodeURIComponent(addressPart.trim());

  if (!EMAIL_PATTERN.test(email)) {
    return null;
  }

  const params = parseQueryParams(queryPart);

  return {
    email,
    subject: params.subject,
    body: params.body,
  };
}

export function parseTelPayload(payload: string): PhoneMetadata | null {
  const content = payload.trim();
  const match = /^tel:([^?;]+)/i.exec(content);

  if (!match) {
    return null;
  }

  const phone = decodeURIComponent(match[1].trim());

  if (phone.length === 0) {
    return null;
  }

  return { phone };
}

export function parseSmsPayload(payload: string): SmsMetadata | null {
  const content = payload.trim();
  const smsMatch = /^sms:([^?;]+)(?:\?(.+))?$/i.exec(content);

  if (smsMatch) {
    const phone = decodeURIComponent(smsMatch[1].trim());
    const params = parseQueryParams(smsMatch[2] ?? '');

    return {
      phone,
      body: params.body,
    };
  }

  const smsToMatch = /^SMSTO:([^:;]+):?(.*)$/i.exec(content);

  if (smsToMatch) {
    return {
      phone: decodeURIComponent(smsToMatch[1].trim()),
      body: decodeURIComponent(smsToMatch[2].trim()) || undefined,
    };
  }

  return null;
}

export function parseGeoPayload(payload: string): GeoMetadata | null {
  const content = payload.trim();
  const match = /^geo:(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(?:,(-?\d+(?:\.\d+)?))?(?:\?(.*))?$/i.exec(
    content,
  );

  if (!match) {
    return null;
  }

  const latitude = Number(match[1]);
  const longitude = Number(match[2]);
  const altitude = match[3] != null ? Number(match[3]) : undefined;
  const params = parseQueryParams(match[4] ?? '');

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }

  return {
    latitude,
    longitude,
    altitude: altitude != null && Number.isFinite(altitude) ? altitude : undefined,
    query: params.q,
  };
}

export function parseUrlPayload(payload: string): UrlMetadata | null {
  const content = payload.trim();

  if (WWW_URL_PATTERN.test(content)) {
    const url = `https://${content}`;

    return {
      url,
      protocol: 'https:',
    };
  }

  if (!URL_SCHEME_PATTERN.test(content)) {
    return null;
  }

  if (/^mailto:/i.test(content) || /^tel:/i.test(content) || /^sms:/i.test(content)) {
    return null;
  }

  if (/^geo:/i.test(content)) {
    return null;
  }

  try {
    const parsed = new URL(content);

    if (!['http:', 'https:', 'ftp:', 'ftps:'].includes(parsed.protocol)) {
      return null;
    }

    return {
      url: content,
      protocol: parsed.protocol,
    };
  } catch {
    if (HTTP_URL_PATTERN.test(content)) {
      return {
        url: content,
        protocol: content.split(':')[0] + ':',
      };
    }

    return null;
  }
}

function countDigits(value: string): number {
  return (value.match(/\d/g) ?? []).length;
}

function isPlainEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}

function isPlainPhone(value: string): boolean {
  if (!PHONE_PATTERN.test(value)) {
    return false;
  }

  return countDigits(value) >= 7;
}

export function detectQRType(rawValue: string): DetectedQRContent {
  const value = rawValue.trim();

  if (value.length === 0) {
    return {
      type: QR_CONTENT_TYPES.TEXT,
      value: '',
    };
  }

  const wifi = parseWifiPayload(value);
  if (wifi) {
    return {
      type: QR_CONTENT_TYPES.WIFI,
      value: wifi.ssid,
      metadata: wifi,
    };
  }

  const email = parseMailtoPayload(value);
  if (email) {
    return {
      type: QR_CONTENT_TYPES.EMAIL,
      value: email.email,
      metadata: email,
    };
  }

  const phone = parseTelPayload(value);
  if (phone) {
    return {
      type: QR_CONTENT_TYPES.PHONE,
      value: phone.phone,
      metadata: phone,
    };
  }

  const sms = parseSmsPayload(value);
  if (sms) {
    return {
      type: QR_CONTENT_TYPES.SMS,
      value: sms.phone,
      metadata: sms,
    };
  }

  const geo = parseGeoPayload(value);
  if (geo) {
    return {
      type: QR_CONTENT_TYPES.GEO,
      value: `${geo.latitude},${geo.longitude}`,
      metadata: geo,
    };
  }

  const url = parseUrlPayload(value);
  if (url) {
    return {
      type: QR_CONTENT_TYPES.URL,
      value: url.url,
      metadata: url,
    };
  }

  if (isPlainEmail(value)) {
    const metadata: EmailMetadata = { email: value };

    return {
      type: QR_CONTENT_TYPES.EMAIL,
      value,
      metadata,
    };
  }

  if (isPlainPhone(value)) {
    const metadata: PhoneMetadata = { phone: value };

    return {
      type: QR_CONTENT_TYPES.PHONE,
      value,
      metadata,
    };
  }

  return {
    type: QR_CONTENT_TYPES.TEXT,
    value,
  };
}
