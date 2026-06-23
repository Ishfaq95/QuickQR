export const QR_CONTENT_TYPES = {
  URL: 'url',
  EMAIL: 'email',
  PHONE: 'phone',
  WIFI: 'wifi',
  SMS: 'sms',
  GEO: 'geo',
  TEXT: 'text',
} as const;

export type QRContentType = (typeof QR_CONTENT_TYPES)[keyof typeof QR_CONTENT_TYPES];

export interface WiFiMetadata {
  ssid: string;
  password?: string;
  encryption?: string;
  hidden?: boolean;
}

export interface EmailMetadata {
  email: string;
  subject?: string;
  body?: string;
}

export interface PhoneMetadata {
  phone: string;
}

export interface SmsMetadata {
  phone: string;
  body?: string;
}

export interface GeoMetadata {
  latitude: number;
  longitude: number;
  altitude?: number;
  query?: string;
}

export interface UrlMetadata {
  url: string;
  protocol?: string;
}

export type QRContentMetadata =
  | WiFiMetadata
  | EmailMetadata
  | PhoneMetadata
  | SmsMetadata
  | GeoMetadata
  | UrlMetadata;

export interface DetectedQRContent {
  type: QRContentType;
  value: string;
  metadata?: QRContentMetadata;
}
