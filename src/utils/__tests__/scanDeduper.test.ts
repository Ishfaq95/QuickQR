import { createScanResult, shouldAcceptScan } from '@/utils/scanDeduper';

describe('shouldAcceptScan', () => {
  it('rejects empty values', () => {
    expect(shouldAcceptScan('', null, null, 1000, 2000)).toBe(false);
  });

  it('accepts the first scan', () => {
    expect(shouldAcceptScan('hello', null, null, 1000, 2000)).toBe(true);
  });

  it('rejects duplicate scans inside the threshold window', () => {
    expect(shouldAcceptScan('hello', 'hello', 1000, 1500, 2000)).toBe(false);
  });

  it('accepts duplicate scans after the threshold window', () => {
    expect(shouldAcceptScan('hello', 'hello', 1000, 3100, 2000)).toBe(true);
  });

  it('accepts different values inside the threshold window', () => {
    expect(shouldAcceptScan('world', 'hello', 1000, 1500, 2000)).toBe(true);
  });
});

describe('createScanResult', () => {
  it('builds a scan result with optional display value', () => {
    expect(
      createScanResult('raw-value', 'qr-code', 'Display value', 1234567890),
    ).toEqual({
      value: 'raw-value',
      format: 'qr-code',
      displayValue: 'Display value',
      scannedAt: 1234567890,
    });
  });
});
