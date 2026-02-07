import type { MetadataRoute } from 'next';

const BASE = 'https://www.testmasters.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '/',
    '/sat/texas/Houston',
    '/sat/texas/Houston/locations',
    '/sat/texas/Houston/live-online',
    '/sat/on-demand-online-course',
    '/sat/live-online-course',
    '/pe-civil/texas/Houston',
    '/pe-civil/texas/San-Antonio',
    '/pe-civil/texas/Dallas-Ft.Worth',
    '/pe-civil/florida/Miami',
    '/fe-civil/texas/Houston',
    '/fe-civil/texas/San-Antonio',
    '/fe-civil/texas/Dallas-Ft.Worth',
    '/fe-civil/florida/Miami',
    '/online-courses',
    '/compare/testmasters-vs-kaplan',
    '/compare/testmasters-vs-princeton-review',
    '/compare/testmasters-vs-khan-academy',
    '/compare/testmasters-vs-kaplan-princeton',
    '/compare/testmasters-vs-princeton-khan',
    '/compare/testmasters-vs-all',
  ];

  return pages.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '/' ? 1.0 : path.includes('compare') ? 0.8 : 0.9,
  }));
}
