export const QR_CONTENT_ACTIONS = {
  COPY: 'copy',
  SHARE: 'share',
  OPEN_URL: 'openUrl',
  CALL_PHONE: 'callPhone',
  SEND_EMAIL: 'sendEmail',
  OPEN_MAPS: 'openMaps',
} as const;

export type QRContentAction =
  (typeof QR_CONTENT_ACTIONS)[keyof typeof QR_CONTENT_ACTIONS];

export interface ShareContentPayload {
  title: string;
  message: string;
}
