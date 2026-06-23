import type { QRContentType } from '@/types/qrContent';
import type { BarcodeFormat } from 'react-native-vision-camera-barcode-scanner';

export type ScanSource = 'camera' | 'gallery';

export type ShareSource = 'scan_result' | 'app';

export type LinkType = 'web' | 'tel' | 'mailto' | 'maps' | 'other';

export interface ScanAnalyticsPayload {
  format: BarcodeFormat;
  contentType: QRContentType;
  source: ScanSource;
}

export interface ShareAnalyticsPayload {
  contentType?: QRContentType;
  source: ShareSource;
}

export interface OpenLinkAnalyticsPayload {
  linkType: LinkType;
}

export interface AnalyticsService {
  trackScan(payload: ScanAnalyticsPayload): void;
  trackShare(payload: ShareAnalyticsPayload): void;
  trackOpenLink(payload: OpenLinkAnalyticsPayload): void;
}
