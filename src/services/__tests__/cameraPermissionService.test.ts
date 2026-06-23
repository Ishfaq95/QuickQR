import { Platform } from 'react-native';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';

import {
  checkCameraPermission,
  requestCameraPermission,
} from '@/services/cameraPermissionService';

jest.mock('react-native-permissions', () => ({
  PERMISSIONS: {
    IOS: { CAMERA: 'ios.permission.CAMERA' },
    ANDROID: { CAMERA: 'android.permission.CAMERA' },
  },
  RESULTS: {
    GRANTED: 'granted',
    DENIED: 'denied',
    BLOCKED: 'blocked',
    LIMITED: 'limited',
    UNAVAILABLE: 'unavailable',
  },
  check: jest.fn(),
  request: jest.fn(),
}));

const mockCheck = check as jest.MockedFunction<typeof check>;
const mockRequest = request as jest.MockedFunction<typeof request>;

describe('cameraPermissionService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    Platform.OS = 'android';
  });

  it('checks camera permission status', async () => {
    mockCheck.mockResolvedValueOnce(RESULTS.GRANTED);

    await expect(checkCameraPermission()).resolves.toEqual({
      status: RESULTS.GRANTED,
      isGranted: true,
      canAskAgain: false,
    });
    expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.ANDROID.CAMERA);
  });

  it('returns the current status without requesting when already granted', async () => {
    mockCheck.mockResolvedValueOnce(RESULTS.GRANTED);

    await expect(requestCameraPermission()).resolves.toEqual({
      status: RESULTS.GRANTED,
      isGranted: true,
      canAskAgain: false,
    });
    expect(mockRequest).not.toHaveBeenCalled();
  });

  it('requests permission when the current status is denied', async () => {
    mockCheck.mockResolvedValueOnce(RESULTS.DENIED);
    mockRequest.mockResolvedValueOnce(RESULTS.GRANTED);

    await expect(requestCameraPermission()).resolves.toEqual({
      status: RESULTS.GRANTED,
      isGranted: true,
      canAskAgain: false,
    });
    expect(mockRequest).toHaveBeenCalledWith(PERMISSIONS.ANDROID.CAMERA);
  });

  it('does not request again when permission is blocked', async () => {
    mockCheck.mockResolvedValueOnce(RESULTS.BLOCKED);

    await expect(requestCameraPermission()).resolves.toEqual({
      status: RESULTS.BLOCKED,
      isGranted: false,
      canAskAgain: false,
    });
    expect(mockRequest).not.toHaveBeenCalled();
  });

  it('uses the iOS camera permission on iOS', async () => {
    Platform.OS = 'ios';
    mockCheck.mockResolvedValueOnce(RESULTS.LIMITED);

    await expect(checkCameraPermission()).resolves.toEqual({
      status: RESULTS.LIMITED,
      isGranted: true,
      canAskAgain: false,
    });
    expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.IOS.CAMERA);
  });
});
