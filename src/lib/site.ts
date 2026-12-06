import { AREAS_TEXT, LEGAL_NAME, NAME_VARIANTS, ROLE_TEXT, SERVICE_AREAS } from '@/lib/identity';
import type { Portfolio, Project } from '@/lib/types';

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

export const siteTitle = () => `${LEGAL_NAME} | Desarrollador Full Stack en Higüey y Punta Cana, RD`;

export const siteDescription = (p: Portfolio['profile']) =>
  `${LEGAL_NAME} (Adrian Hendrix Dev): ${ROLE_TEXT.toLowerCase()} en ${AREAS_TEXT}. ` +
  (p.bio || 'Páginas web, sistemas y aplicaciones a medida. Mira mis proyectos y cotiza el tuyo.');

const areaServed = () => SERVICE_AREAS.map((a) => ({ '@type': a.type, name: a.name }));

/** Serializa JSON-LD evitando que un "<" cierre la etiqueta <script>. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export function personSchema({ profile, technologies }: Portfolio) {
  const sameAs = Object.values(profile.socials ?? {}).filter(Boolean);
  const alternateName = [...new Set([profile.full_name, ...NAME_VARIANTS])].filter((n) => n !== LEGAL_NAME);
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#persona`,
    name: LEGAL_NAME,
    givenName: 'Adrián Hendrix',
    familyName: 'de Jesús Rubio',
    alternateName,
    url: SITE_URL,
    mainEntityOfPage: SITE_URL,
    jobTitle: ['Desarrollador Full Stack', 'Ingeniero de Software', primaryRole(profile.role)],
    description: `${ROLE_TEXT} en ${AREAS_TEXT}.${profile.bio ? ` ${profile.bio}` : ''}`,
    image: profile.avatar_url ? absoluteUrl(profile.avatar_url) : undefined,
    email: profile.email ? `mailto:${profile.email}` : undefined,
    nationality: { '@type': 'Country', name: 'República Dominicana' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Higüey',
      addressRegion: 'La Altagracia',
      addressCountry: 'DO',
    },
    homeLocation: { '@type': 'Place', name: AREAS_TEXT },
    workLocation: areaServed().map((a) => ({ '@type': 'Place', name: a.name })),
    alumniOf: { '@type': 'EducationalOrganization', name: 'Instituto Tecnológico de Las Américas (ITLA)' },
    knowsAbout: ['Desarrollo web', 'Desarrollo full stack', 'Ingeniería de software', ...technologies.filter((t) => t.level === 'domino').map((t) => t.name)],
    knowsLanguage: ['es', 'en'],
    sameAs: sameAs.length ? sameAs : undefined,
  };
}

/** Servicio profesional local: ayuda a salir en búsquedas tipo "desarrollador web en Punta Cana". */
export function serviceSchema({ profile }: Portfolio) {
  return {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#servicio`,
    name: `${LEGAL_NAME} · Desarrollo web y de software`,
    alternateName: 'Adrian Hendrix Dev',
    url: SITE_URL,
    description: `Desarrollo de páginas web, sistemas y aplicaciones full stack a medida en ${AREAS_TEXT}. Trabajo también en remoto.`,
    image: profile.avatar_url ? absoluteUrl(profile.avatar_url) : `${SITE_URL}/opengraph-image`,
    email: profile.email || undefined,
    telephone: profile.whatsapp ? `+${profile.whatsapp.replace(/\D/g, '')}` : undefined,
    address: { '@type': 'PostalAddress', addressLocality: 'Higüey', addressRegion: 'La Altagracia', addressCountry: 'DO' },
    areaServed: areaServed(),
    founder: { '@id': `${SITE_URL}/#persona` },
    serviceType: ['Desarrollo web', 'Desarrollo de software a medida', 'Aplicaciones full stack', 'E-commerce'],
    priceRange: '$$',
  };
}

export function projectSchema(project: Project) {
  const url = `${SITE_URL}/proyectos/${project.slug}`;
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
        inLanguage: 'es',
        creator: { '@id': `${SITE_URL}/#persona` },
        sameAs: [project.live_url, project.repo_url].filter(Boolean),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Proyectos', item: `${SITE_URL}/#proyectos` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}

/** Datos estructurados de todo el sitio: el sitio web y la persona. */
export function siteSchema(portfolio: Portfolio) {
  const { profile } = portfolio;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#sitio`,
        url: SITE_URL,
        name: LEGAL_NAME,
        alternateName: [...new Set(['Adrian Hendrix Dev', profile.full_name])].filter((n) => n !== LEGAL_NAME),
        description: siteDescription(profile),
        inLanguage: 'es',
        publisher: { '@id': `${SITE_URL}/#persona` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#perfil`,
        url: SITE_URL,
        name: `${LEGAL_NAME} · Portafolio`,
        inLanguage: 'es',
        mainEntity: { '@id': `${SITE_URL}/#persona` },
      },
      personSchema(portfolio),
      serviceSchema(portfolio),
    ],
  };
}
