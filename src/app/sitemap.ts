import type { MetadataRoute } from 'next';
import { cacheLife, cacheTag } from 'next/cache';
import { getPortfolio, PORTFOLIO_TAG } from '@/lib/data';
import { absoluteUrl, SITE_URL } from '@/lib/site';

// Se regenera cuando guardas algo en el admin (mismo tag que el contenido).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache';
  cacheTag(PORTFOLIO_TAG);
  cacheLife('max');

  const { profile, projects } = await getPortfolio();
  const now = new Date();
  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
      images: profile.avatar_url ? [absoluteUrl(profile.avatar_url)] : undefined,
    },
    ...projects.map((p) => ({
      url: `${SITE_URL}/proyectos/${p.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: p.images.map(absoluteUrl),
    })),
  ];
}
