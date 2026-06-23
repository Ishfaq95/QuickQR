import { Platform } from 'react-native';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';

import {
  checkPhotoLibraryPermission,
  requestPhotoLibraryPermission,
} from '@/services/photoPermissionService';

const mockCheck = check as jest.MockedFunction<typeof check>;
const mockRequest = request as jest.MockedFunction<typeof request>;

function setAndroidVersion(version: number) {
  Object.defineProperty(Platform, 'OS', { configurable: true, value: 'android' });
  Object.defineProperty(Platform, 'Version', { configurable: true, value: version });
}

describe('photoPermissionService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    setAndroidVersion(33);
  });

  it('returns granted on iOS without calling native permission APIs', async () => {
    Object.defineProperty(Platform, 'OS', { configurable: true, value: 'ios' });

    await expect(checkPhotoLibraryPermission()).resolves.toEqual({
      status: RESULTS.GRANTED,
      isGranted: true,
      canAskAgain: false,
    });
    expect(mockCheck).not.toHaveBeenCalled();
  });

  it('checks Android 13+ photo permission', async () => {
    mockCheck.mockResolvedValueOnce(RESULTS.DENIED);

    await expect(checkPhotoLibraryPermission()).resolves.toEqual({
      status: RESULTS.DENIED,
      isGranted: false,
      canAskAgain: true,
    });
    expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.ANDROID.READ_MEDIA_IMAGES);
  });

  it('uses legacy storage permission on older Android versions', async () => {
    setAndroidVersion(32);
    mockCheck.mockResolvedValueOnce(RESULTS.GRANTED);

    await expect(checkPhotoLibraryPermission()).resolves.toEqual({
      status: RESULTS.GRANTED,
      isGranted: true,
      canAskAgain: false,
    });
    expect(mockCheck).toHaveBeenCalledWith(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
  });

  it('requests permission when Android access is denied', async () => {
    mockCheck.mockResolvedValueOnce(RESULTS.DENIED);
    mockRequest.mockResolvedValueOnce(RESULTS.GRANTED);

    await expect(requestPhotoLibraryPermission()).resolves.toEqual({
      status: RESULTS.GRANTED,
      isGranted: true,
      canAskAgain: false,
    });
    expect(mockRequest).toHaveBeenCalledWith(PERMISSIONS.ANDROID.READ_MEDIA_IMAGES);
  });
});
