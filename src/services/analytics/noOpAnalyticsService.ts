import type { AnalyticsService } from '@/types/analytics';

export class NoOpAnalyticsService implements AnalyticsService {
  trackScan(): void {}

  trackShare(): void {}

  trackOpenLink(): void {}
}
