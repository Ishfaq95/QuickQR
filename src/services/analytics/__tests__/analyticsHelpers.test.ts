import { inferLinkType } from '@/services/analytics/analyticsHelpers';

describe('inferLinkType', () => {
  it('classifies common link schemes', () => {
    expect(inferLinkType('https://example.com')).toBe('web');
    expect(inferLinkType('tel:+15551234567')).toBe('tel');
    expect(inferLinkType('mailto:hello@example.com')).toBe('mailto');
    expect(inferLinkType('geo:37.33,-122.03')).toBe('maps');
  });

  it('falls back to other for unknown schemes', () => {
    expect(inferLinkType('custom:payload')).toBe('other');
  });
});
