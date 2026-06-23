import type { LinkType } from '@/types/analytics';

export function inferLinkType(url: string): LinkType {
  const normalizedUrl = url.trim().toLowerCase();

  if (normalizedUrl.startsWith('http://') || normalizedUrl.startsWith('https://')) {
    return 'web';
  }

  if (normalizedUrl.startsWith('tel:')) {
    return 'tel';
  }

  if (normalizedUrl.startsWith('mailto:')) {
    return 'mailto';
  }

  if (
    normalizedUrl.startsWith('geo:') ||
    normalizedUrl.startsWith('maps:') ||
    normalizedUrl.includes('maps.google')
  ) {
    return 'maps';
  }

  return 'other';
}
