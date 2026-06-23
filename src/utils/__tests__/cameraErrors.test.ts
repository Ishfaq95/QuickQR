import { isBenignCameraError } from '@/utils/cameraErrors';

describe('isBenignCameraError', () => {
  it('ignores torch errors on inactive camera sessions', () => {
    expect(
      isBenignCameraError(
        'androidx.camera.core.CameraControl$OperationCanceledException: Camera is not active.',
      ),
    ).toBe(true);
  });

  it('does not ignore unrelated camera failures', () => {
    expect(isBenignCameraError('Camera permission was denied.')).toBe(false);
  });
});
