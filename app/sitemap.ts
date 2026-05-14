import type { MetadataRoute } from 'next';

const BASE = 'https://americanmusicacademy.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/lessons/voice',
    '/lessons/instruments',
    '/lessons/acting',
    '/save-your-voice',
    '/about',
    '/stories',
    '/book',
  ];

  return routes.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }));
}
