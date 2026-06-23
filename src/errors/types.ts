export type AppErrorCode =
  | 'unknown'
  | 'camera_unavailable'
  | 'camera_runtime'
  | 'camera_permission_denied'
  | 'camera_permission_blocked'
  | 'photo_permission_denied'
  | 'photo_permission_blocked'
  | 'database_unavailable'
  | 'database_load'
  | 'database_save'
  | 'database_delete'
  | 'gallery_scan'
  | 'barcode_scanner'
  | 'render_crash'
  | 'action_failed';

export interface AppError {
  code: AppErrorCode;
  title: string;
  message: string;
  recoverable: boolean;
  cause?: unknown;
}

export function isAppError(value: unknown): value is AppError {
  if (typeof value !== 'object' || value == null) {
    return false;
  }

  return (
    'code' in value &&
    'title' in value &&
    'message' in value &&
    typeof value.code === 'string' &&
    typeof value.title === 'string' &&
    typeof value.message === 'string'
  );
}
