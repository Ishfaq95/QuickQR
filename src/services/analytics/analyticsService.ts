import type { AnalyticsService } from '@/types/analytics';

import { NoOpAnalyticsService } from './noOpAnalyticsService';

let analyticsService: AnalyticsService = new NoOpAnalyticsService();

export function getAnalyticsService(): AnalyticsService {
  return analyticsService;
}

export function setAnalyticsService(service: AnalyticsService): void {
  analyticsService = service;
}

export const analytics = {
  trackScan(payload: Parameters<AnalyticsService['trackScan']>[0]): void {
    getAnalyticsService().trackScan(payload);
  },
  trackShare(payload: Parameters<AnalyticsService['trackShare']>[0]): void {
    getAnalyticsService().trackShare(payload);
  },
  trackOpenLink(payload: Parameters<AnalyticsService['trackOpenLink']>[0]): void {
    getAnalyticsService().trackOpenLink(payload);
  },
};
