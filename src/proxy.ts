import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { CITY_SEGMENT } from '@/lib/i18n/cities';
import { SERVICES } from '@/lib/i18n/services';
import { DEFAULT_LOCALE, hasLocale, LOCALE_COOKIE, LOCALES, localePath, SEGMENT_TO_FOLDER, type Locale } from '@/lib/i18n/config';

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/admin')) return adminProxy(request);
  return localeProxy(request);
}

// ---------------- Idiomas ----------------

const BOTS = /bot|crawl|spider|slurp|google|bing|yandex|baidu|duckduck|facebookexternalhit|whatsapp|telegram|twitter|linkedin|lighthouse|pagespeed|semrush|ahrefs|preview/i;
const ASSET = /^(opengraph|twitter)-image/;

/** Idioma preferido según Accept-Language. Idiomas no soportados → inglés. */
function preferred(header: string | null): Locale {
  const langs = (header ?? '')
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { lang: tag.toLowerCase().split('-')[0], q: q ? Number(q) : 1 };
    })
    .filter((l) => l.lang && l.lang !== '*')
    .sort((a, b) => b.q - a.q);
  if (!langs.length) return DEFAULT_LOCALE;
  return (langs.find((l) => hasLocale(l.lang))?.lang as Locale | undefined) ?? 'en';
}

/**
 * "/" y rutas sin prefijo son español (se reescriben a /es por dentro).
 * /en y /pt se sirven tal cual. Las carpetas internas tienen nombre en español,
 * así que /en/projects/x → /en/proyectos/x. A los visitantes nuevos con el
 * navegador en otro idioma se les manda una vez a su versión; los buscadores nunca
 * se redirigen, para que Google indexe cada idioma en su URL.
 */
/** Páginas locales que solo existen en español: no se redirigen a otro idioma. */
const spanishOnly = (rest: string[]) => rest[0] === CITY_SEGMENT || (rest[0] === 'servicios' && rest.length >= 3);

function localeProxy(request: NextRequest) {
  const url = request.nextUrl;
  const parts = url.pathname.split('/').filter(Boolean);
  const last = parts.at(-1) ?? '';

  // /es/... → versión sin prefijo (la canónica)
  if (parts[0] === DEFAULT_LOCALE && !ASSET.test(last)) {
    const target = url.clone();
    target.pathname = `/${parts.slice(1).join('/')}`;
    return NextResponse.redirect(target, 308);
  }

  let lang: Locale = DEFAULT_LOCALE;
  let rest = parts;
  if (parts[0] && hasLocale(parts[0])) {
    lang = parts[0];
    rest = parts.slice(1);
  } else if (request.method === 'GET' && !ASSET.test(last) && !spanishOnly(rest)) {
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    const isBot = BOTS.test(request.headers.get('user-agent') ?? '');
    const wanted = saved && hasLocale(saved) ? saved : isBot ? DEFAULT_LOCALE : preferred(request.headers.get('accept-language'));
    if (wanted !== DEFAULT_LOCALE) {
      const folder = SEGMENT_TO_FOLDER[rest[0]] ?? rest[0];
      let tail = rest.slice(1);
      // Las páginas de servicio tienen un slug distinto en cada idioma.
      if (folder === 'servicios' && tail[0]) {
        const service = SERVICES.find((s) => LOCALES.some((l) => s[l].slug === tail[0]));
        if (service) tail = [service[wanted].slug];
      }
      const internal = [folder, ...tail].filter(Boolean).join('/');
      const target = url.clone();
      target.pathname = localePath(wanted, `/${internal}`);
      const res = NextResponse.redirect(target, 307);
      res.cookies.set(LOCALE_COOKIE, wanted, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });
      res.headers.set('Vary', 'Accept-Language, Cookie');
      return res;
    }
  }

  if (rest[0] && SEGMENT_TO_FOLDER[rest[0]]) rest = [SEGMENT_TO_FOLDER[rest[0]], ...rest.slice(1)];
  const target = url.clone();
  target.pathname = `/${[lang, ...rest].join('/')}`;
  const res = NextResponse.rewrite(target);
  res.headers.set('Vary', 'Accept-Language, Cookie');
  return res;
}

// ---------------- Admin ----------------

// Refresca la sesión de Supabase y protege /admin.
async function adminProxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY;
  const isLogin = request.nextUrl.pathname.startsWith('/admin/login');

  if (!url || !key) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // Si Supabase no responde, se trata como sesión cerrada en lugar de dar un 500.
  const { data } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }));

  if (!data.user && !isLogin) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/admin/login';
    return NextResponse.redirect(loginUrl);
  }
  return response;
}

export const config = {
  // Todo menos archivos internos, la API y archivos con extensión (imágenes, robots.txt, sitemap.xml…).
  matcher: ['/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)'],
};
