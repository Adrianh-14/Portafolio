/**
 * Idiomas del sitio. Español va sin prefijo (/), inglés en /en y portugués en /pt.
 * El proxy reescribe "/" → "/es" por dentro y, la primera vez, manda a /en o /pt
 * a quien tenga el navegador en esos idiomas (nunca a los buscadores).
 */
export const LOCALES = ['es', 'en', 'pt'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';
export const LOCALE_COOKIE = 'lang';

export const hasLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

export const LOCALE_NAMES: Record<Locale, string> = { es: 'Español', en: 'English', pt: 'Português' };
export const OG_LOCALE: Record<Locale, string> = { es: 'es_DO', en: 'en_US', pt: 'pt_BR' };

/** Nombre del segmento de cada sección en la URL pública, por idioma. */
export const SEGMENTS = {
  proyectos: { es: 'proyectos', en: 'projects', pt: 'projetos' },
  servicios: { es: 'servicios', en: 'services', pt: 'servicos' },
} as const satisfies Record<string, Record<Locale, string>>;

/** Segmento público → carpeta interna (p. ej. "projects" → "proyectos"). */
export const SEGMENT_TO_FOLDER: Record<string, string> = Object.fromEntries(
  Object.entries(SEGMENTS).flatMap(([folder, byLang]) => Object.values(byLang).map((seg) => [seg, folder])),
);

/** Ruta pública: localePath('en', '/proyectos/x') → '/en/projects/x'. */
export function localePath(lang: Locale, path = '/') {
  const [pathname, hash = ''] = path.split('#');
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] && parts[0] in SEGMENTS) parts[0] = SEGMENTS[parts[0] as keyof typeof SEGMENTS][lang];
  const prefix = lang === DEFAULT_LOCALE ? '' : `/${lang}`;
  const joined = `${prefix}/${parts.join('/')}`.replace(/\/$/, '') || '/';
  return hash ? `${joined}#${hash}` : joined;
}

/** Rutas de la misma página en cada idioma (para hreflang y el selector). */
export type LocalizedPaths = Record<Locale, string>;
export const pathsFor = (byLang: (l: Locale) => string): LocalizedPaths =>
  Object.fromEntries(LOCALES.map((l) => [l, localePath(l, byLang(l))])) as LocalizedPaths;
