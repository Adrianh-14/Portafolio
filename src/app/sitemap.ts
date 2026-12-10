import type { MetadataRoute } from 'next';
import { cacheLife, cacheTag } from 'next/cache';
import { getPortfolio, PORTFOLIO_TAG } from '@/lib/data';
import { LOCALES, localePath, type Locale } from '@/lib/i18n/config';
import { SERVICES } from '@/lib/i18n/services';
import { cityPath, CITIES } from '@/lib/i18n/cities';
import { LOCAL_SERVICES, localServicePath } from '@/lib/i18n/local-services';
import { absoluteUrl } from '@/lib/site';

type Entry = MetadataRoute.Sitemap[number];

/** Una entrada por idioma, cada una con sus alternativas hreflang. */
function localized(pathFor: (l: Locale) => string, extra: Omit<Entry, 'url'>): Entry[] {
  const languages = {
    ...Object.fromEntries(LOCALES.map((l) => [l, absoluteUrl(localePath(l, pathFor(l)))])),
    'x-default': absoluteUrl(localePath('es', pathFor('es'))),
  };
  return LOCALES.map((l) => ({ ...extra, url: absoluteUrl(localePath(l, pathFor(l))), alternates: { languages } }));
}

// Se regenera cuando guardas algo en el admin (mismo tag que el contenido).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache';
  cacheTag(PORTFOLIO_TAG);
  cacheLife('max');

  const { profile, projects } = await getPortfolio();
  const lastModified = new Date();
  return [
    ...localized(() => '/', {
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
      images: profile.avatar_url ? [absoluteUrl(profile.avatar_url)] : undefined,
    }),
    ...localized(() => '/servicios', { lastModified, changeFrequency: 'monthly', priority: 0.9 }),
    ...SERVICES.flatMap((s) => localized((l) => `/servicios/${s[l].slug}`, { lastModified, changeFrequency: 'monthly', priority: 0.9 })),
    ...CITIES.map((c) => ({
      url: absoluteUrl(cityPath(c.slug)),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.95,
      alternates: { languages: { es: absoluteUrl(cityPath(c.slug)), 'x-default': absoluteUrl(cityPath(c.slug)) } },
    })),
    ...LOCAL_SERVICES.map((l) => ({
      url: absoluteUrl(localServicePath(l)),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: { es: absoluteUrl(localServicePath(l)), 'x-default': absoluteUrl(localServicePath(l)) } },
    })),
    ...projects.flatMap((p) =>
      localized(() => `/proyectos/${p.slug}`, { lastModified, changeFrequency: 'monthly', priority: 0.7, images: p.images.map(absoluteUrl) }),
    ),
  ];
}
