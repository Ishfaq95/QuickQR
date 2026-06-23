export const LOADING_MESSAGES = {
  PERMISSION: 'Checking permissions…',
  CAMERA_INIT: 'Starting camera…',
  HISTORY: 'Loading history…',
  GALLERY_IMPORT: 'Scanning image…',
  RECENT_SCANS: 'Loading recent scans…',
} as const;

export type LoadingMessageKey = keyof typeof LOADING_MESSAGES;
