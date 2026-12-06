import { LOCALES, localePath, type Locale, type LocalizedPaths } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { SERVICES } from '@/lib/i18n/services';
import { LEGAL_NAME, NAME_VARIANTS, SERVICE_AREAS } from '@/lib/identity';
import type { Portfolio, Project } from '@/lib/types';
import { waNumber } from '@/lib/whatsapp';

/**
 * URL pública del sitio. Prioridad: NEXT_PUBLIC_SITE_URL (pon aquí tu dominio
 * propio cuando lo tengas) → dominio de producción que Vercel expone solo →
 * localhost en desarrollo.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'http://localhost:3000'
).replace(/\/+$/, '');

export const absoluteUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`);

/** Primer rol del perfil ("Software Engineer | Full-stack …" → "Software Engineer"). */
export const primaryRole = (role: string) => role.split('|')[0]?.trim() || 'Desarrollador de software';

/** hreflang: canonical del idioma actual + alternativas + x-default (español). */
export const alternates = (lang: Locale, paths: LocalizedPaths) => ({
  canonical: paths[lang],
  languages: { ...Object.fromEntries(LOCALES.map((l) => [l, paths[l]])), 'x-default': paths.es },
});

/** Serializa JSON-LD evitando que un "<" cierre la etiqueta <script>. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

const PERSON_ID = `${SITE_URL}/#persona`;
const areaServed = () => SERVICE_AREAS.map((a) => ({ '@type': a.type, name: a.name }));
const address = { '@type': 'PostalAddress', addressLocality: 'Higüey', addressRegion: 'La Altagracia', postalCode: '23000', addressCountry: 'DO' };
const geo = { '@type': 'GeoCoordinates', latitude: 18.6152, longitude: -68.7076 };

export function personSchema({ profile, technologies }: Portfolio, lang: Locale) {
  const t = getDictionary(lang).meta;
  const sameAs = Object.values(profile.socials ?? {}).filter(Boolean);
  const alternateName = [...new Set([profile.full_name, ...NAME_VARIANTS])].filter((n) => n !== LEGAL_NAME);
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: LEGAL_NAME,
    givenName: 'Adrián Hendrix',
    familyName: 'de Jesús Rubio',
    alternateName,
    url: SITE_URL,
    mainEntityOfPage: absoluteUrl(localePath(lang)),
    jobTitle: lang === 'es' ? ['Desarrollador Full Stack', 'Ingeniero de Software'] : lang === 'pt' ? ['Desenvolvedor Full Stack', 'Engenheiro de Software'] : ['Full Stack Developer', 'Software Engineer'],
    description: `${t.role} — ${t.areas}.${profile.bio ? ` ${profile.bio}` : ''}`,
    image: profile.avatar_url ? absoluteUrl(profile.avatar_url) : undefined,
    email: profile.email ? `mailto:${profile.email}` : undefined,
    nationality: { '@type': 'Country', name: 'República Dominicana' },
    address,
    homeLocation: { '@type': 'Place', name: 'Higüey, La Altagracia', address, geo },
    workLocation: areaServed().map((a) => ({ '@type': 'Place', name: a.name })),
    alumniOf: { '@type': 'EducationalOrganization', name: 'Instituto Tecnológico de Las Américas (ITLA)' },
    knowsAbout: ['Full stack development', 'Software engineering', 'Web development', ...technologies.filter((x) => x.level === 'domino').map((x) => x.name)],
    sameAs: sameAs.length ? sameAs : undefined,
  };
}

/** Servicio profesional de una persona (no empresa): ayuda en búsquedas locales. */
export function serviceSchema({ profile }: Portfolio, lang: Locale) {
  const d = getDictionary(lang);
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#servicio`,
    name: `${LEGAL_NAME} · ${d.meta.role}`,
    alternateName: 'Adrian Hendrix Dev',
    url: absoluteUrl(localePath(lang)),
    description: d.meta.description,
    image: profile.avatar_url ? absoluteUrl(profile.avatar_url) : absoluteUrl(`${localePath(lang)}/opengraph-image`.replace('//', '/')),
    email: profile.email || undefined,
    telephone: profile.whatsapp ? `+${waNumber(profile.whatsapp)}` : undefined,
    address,
    geo,
    areaServed: [...areaServed(), { '@type': 'Place', name: 'Worldwide (remote)' }],
    founder: { '@id': PERSON_ID },
    employee: { '@id': PERSON_ID },
    knowsLanguage: ['es'],
    priceRange: '$$',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: d.services.title,
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s[lang].name, url: absoluteUrl(localePath(lang, `/servicios/${s[lang].slug}`)) },
      })),
    },
  };
}

/** Datos estructurados de todo el sitio: sitio web, página de perfil, persona y servicio. */
export function siteSchema(portfolio: Portfolio, lang: Locale) {
  const d = getDictionary(lang);
  const home = absoluteUrl(localePath(lang));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#sitio`,
        url: SITE_URL,
        name: LEGAL_NAME,
        alternateName: [...new Set(['Adrian Hendrix Dev', portfolio.profile.full_name])].filter((n) => n !== LEGAL_NAME),
        description: d.meta.description,
        inLanguage: LOCALES,
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${home}#perfil`,
        url: home,
        name: d.meta.title,
        inLanguage: lang,
        mainEntity: { '@id': PERSON_ID },
      },
      personSchema(portfolio, lang),
      serviceSchema(portfolio, lang),
    ],
  };
}

export function projectSchema(project: Project, lang: Locale) {
  const d = getDictionary(lang);
  const url = absoluteUrl(localePath(lang, `/proyectos/${project.slug}`));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#proyecto`,
        name: project.title,
        headline: project.title,
        description: project.summary,
        abstract: project.description && project.description !== project.summary ? project.description : undefined,
        url,
        image: project.images.map(absoluteUrl),
        keywords: project.tags.join(', ') || undefined,
        inLanguage: lang,
        creator: { '@id': PERSON_ID },
        sameAs: [project.live_url, project.repo_url].filter(Boolean),
      },
      breadcrumbs([
        [d.services.home, localePath(lang)],
        [d.nav.projects, localePath(lang, '/#proyectos')],
        [project.title, localePath(lang, `/proyectos/${project.slug}`)],
      ]),
    ],
  };
}

export function breadcrumbs(items: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absoluteUrl(path) })),
  };
}

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});
