import type { AnalyticsService } from '@/types/analytics';

import {
  analytics,
  getAnalyticsService,
  setAnalyticsService,
} from '@/services/analytics/analyticsService';
import { NoOpAnalyticsService } from '@/services/analytics/noOpAnalyticsService';

describe('analyticsService', () => {
  afterEach(() => {
    setAnalyticsService(new NoOpAnalyticsService());
  });

  it('uses a no-op implementation by default', () => {
    expect(() => {
      analytics.trackScan({
        contentType: 'url',
        format: 'qr-code',
        source: 'camera',
      });
      analytics.trackShare({ source: 'app' });
      analytics.trackOpenLink({ linkType: 'web' });
    }).not.toThrow();
  });

  it('allows replacing the analytics implementation', () => {
    const mockService: AnalyticsService = {
      trackScan: jest.fn(),
      trackShare: jest.fn(),
      trackOpenLink: jest.fn(),
    };

    setAnalyticsService(mockService);

    analytics.trackScan({
      contentType: 'text',
      format: 'qr-code',
      source: 'gallery',
    });

    expect(mockService.trackScan).toHaveBeenCalledWith({
      contentType: 'text',
      format: 'qr-code',
      source: 'gallery',
    });
    expect(getAnalyticsService()).toBe(mockService);
  });
});
