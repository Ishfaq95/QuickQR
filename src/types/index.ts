export type {
  AppError,
  AppErrorCode,
} from '@/errors';
export {
  createAppError,
  fromActionFailure,
  fromBarcodeScannerError,
  fromCameraPermissionResult,
  fromCameraRuntimeError,
  fromCameraUnavailableError,
  fromDatabaseError,
  fromGalleryScanReason,
  fromPhotoPermissionResult,
  fromRenderCrash,
  getAppErrorMessage,
  isAppError,
  requiresSettingsAction,
  toAppError,
} from '@/errors';

export type {
  CameraPermissionResult,
  CameraPermissionStatus,
  PhotoPermissionResult,
  PhotoPermissionStatus,
} from './permissions';

export {
  canRequestCameraPermission,
  isCameraPermissionBlocked,
  isCameraPermissionDenied,
  isCameraPermissionGranted,
} from './permissions';

export type { UseCameraDeviceResult } from './camera';

export type {
  ScanResult,
  UseQRCodeScannerOptions,
  UseQRCodeScannerResult,
} from './scanner';

export {
  QR_CONTENT_TYPES,
} from './qrContent';

export type {
  DetectedQRContent,
  EmailMetadata,
  GeoMetadata,
  PhoneMetadata,
  QRContentMetadata,
  QRContentType,
  SmsMetadata,
  UrlMetadata,
  WiFiMetadata,
} from './qrContent';

export {
  QR_CONTENT_ACTIONS,
} from './qrContentActions';

export type {
  QRContentAction,
  ShareContentPayload,
} from './qrContentActions';

export type {
  DatabaseResult,
  SaveScanInput,
  ScanHistoryRecord,
} from './database';

export type {
  GalleryScanFailureReason,
  GalleryScanResult,
  GalleryScanSuccess,
} from './galleryScan';

export type {
  AnalyticsService,
  LinkType,
  OpenLinkAnalyticsPayload,
  ScanAnalyticsPayload,
  ScanSource,
  ShareAnalyticsPayload,
  ShareSource,
} from './analytics';

export type {
  PersistScanResult,
  RepositoryResult,
  ScanHistoryEntry,
} from './scanHistory';
