import type { MetadataRoute } from 'next';
import { company, nav } from '@/lib/config';
import { services } from '@/lib/data';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...nav.map(([, h]) => h), ...services.map(s => `/services/${s.slug}/`), '/privacy/', '/terms/'];
  return paths.map(p => ({ url: company.url + p, lastModified: new Date(), changeFrequency: 'monthly', priority: p === '/' ? 1 : p.startsWith('/services') ? 0.8 : 0.6 }));
}
