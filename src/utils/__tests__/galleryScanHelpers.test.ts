import { getGalleryScanErrorMessage, normalizeImagePath } from '@/utils/galleryScanHelpers';

describe('normalizeImagePath', () => {
  it('preserves file, content, and http URIs', () => {
    expect(normalizeImagePath('file:///tmp/image.jpg')).toBe('file:///tmp/image.jpg');
    expect(normalizeImagePath('content://media/external/images/1')).toBe(
      'content://media/external/images/1',
    );
    expect(normalizeImagePath('https://example.com/image.jpg')).toBe(
      'https://example.com/image.jpg',
    );
  });

  it('adds a file scheme to bare paths', () => {
    expect(normalizeImagePath('/tmp/image.jpg')).toBe('file:///tmp/image.jpg');
  });
});

describe('getGalleryScanErrorMessage', () => {
  it('returns user-friendly messages for known failures', () => {
    expect(getGalleryScanErrorMessage('no_code_found')).toContain('No QR code or barcode');
    expect(getGalleryScanErrorMessage('unsupported_image')).toContain('could not be read');
    expect(getGalleryScanErrorMessage('permission_denied')).toContain('Allow photo access');
  });

  it('returns an empty message for cancelled imports', () => {
    expect(getGalleryScanErrorMessage('cancelled')).toBe('');
  });
});
