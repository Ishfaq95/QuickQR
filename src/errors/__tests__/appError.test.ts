import {
  createAppError,
  fromCameraPermissionResult,
  fromCameraRuntimeError,
  fromCameraUnavailableError,
  fromDatabaseError,
  fromGalleryScanReason,
  fromPhotoPermissionResult,
  fromRenderCrash,
  isAppError,
  requiresSettingsAction,
  toAppError,
} from '@/errors';

describe('AppError', () => {
  it('identifies AppError objects', () => {
    const error = createAppError('unknown');

    expect(isAppError(error)).toBe(true);
    expect(isAppError(new Error('fail'))).toBe(false);
  });

  it('returns user-friendly camera runtime messages without technical details', () => {
    const error = fromCameraRuntimeError(new Error('AVCaptureSession failed'));

    expect(error.title).toBe('Camera unavailable');
    expect(error.message).not.toContain('AVCaptureSession');
  });

  it('maps camera permission states to friendly messages', () => {
    const denied = fromCameraPermissionResult({
      status: 'denied',
      isGranted: false,
      canAskAgain: true,
    });
    const blocked = fromCameraPermissionResult({
      status: 'blocked',
      isGranted: false,
      canAskAgain: false,
    });

    expect(denied?.message).toContain('Allow camera access');
    expect(blocked?.code).toBe('camera_permission_blocked');
    expect(requiresSettingsAction(blocked!)).toBe(true);
  });

  it('maps photo permission states to friendly messages', () => {
    const denied = fromPhotoPermissionResult({
      status: 'denied',
      isGranted: false,
      canAskAgain: true,
    });

    expect(denied?.message).toContain('Allow photo access');
  });

  it('maps database errors without exposing raw messages', () => {
    const error = fromDatabaseError('load', new Error('SQLITE_CORRUPT'));

    expect(error.title).toBe('Unable to load history');
    expect(error.message).not.toContain('SQLITE');
  });

  it('returns null for cancelled gallery imports', () => {
    expect(fromGalleryScanReason('cancelled')).toBeNull();
  });

  it('normalizes unknown values to AppError', () => {
    const error = toAppError('something broke');

    expect(error.code).toBe('unknown');
    expect(error.message).not.toContain('something broke');
  });

  it('maps render crashes to recoverable AppError', () => {
    const error = fromRenderCrash(new Error('Cannot read property x'));

    expect(error.title).toBe('Something went wrong');
    expect(error.message).not.toContain('property x');
  });

  it('maps unavailable camera devices to friendly copy', () => {
    const error = fromCameraUnavailableError();

    expect(error.message).toContain('does not have a camera');
  });
});
