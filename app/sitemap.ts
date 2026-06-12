import type { MetadataRoute } from 'next';
import { SERVICES } from '@/lib/data';

const BASE = 'https://meridian.studio';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '', '/about', '/services', '/case-studies', '/team',
    '/blog', '/careers', '/contact',
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...routes, ...serviceRoutes];
}
