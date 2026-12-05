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

export const siteTitle = (p: Portfolio['profile']) => `${p.full_name} | Desarrollador de software${p.location ? ` en ${p.location}` : ''}`;

export const siteDescription = (p: Portfolio['profile']) =>
  p.bio ||
  `Portafolio de ${p.full_name}: proyectos, tecnologías y contacto. Desarrollador de software${p.location ? ` en ${p.location}` : ''}.`;

/** Serializa JSON-LD evitando que un "<" cierre la etiqueta <script>. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export function personSchema({ profile, technologies }: Portfolio) {
  const sameAs = Object.values(profile.socials ?? {}).filter(Boolean);
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#persona`,
    name: profile.full_name,
    url: SITE_URL,
    jobTitle: primaryRole(profile.role),
    description: profile.bio || undefined,
    image: profile.avatar_url ? absoluteUrl(profile.avatar_url) : undefined,
    address: profile.location ? { '@type': 'PostalAddress', addressLocality: profile.location } : undefined,
    alumniOf: { '@type': 'EducationalOrganization', name: 'Instituto Tecnológico de Las Américas (ITLA)' },
    knowsAbout: technologies.filter((t) => t.level === 'domino').map((t) => t.name),
    sameAs: sameAs.length ? sameAs : undefined,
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
        name: profile.full_name,
        description: siteDescription(profile),
        inLanguage: 'es',
        publisher: { '@id': `${SITE_URL}/#persona` },
      },
      personSchema(portfolio),
    ],
  };
}
