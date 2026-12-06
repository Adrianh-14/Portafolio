'use client';

import { LOCALE_COOKIE, LOCALES, type Locale, type LocalizedPaths } from '@/lib/i18n/config';

const SHORT: Record<Locale, string> = { es: 'ES', en: 'EN', pt: 'PT' };
const NAMES: Record<Locale, string> = { es: 'Español', en: 'English', pt: 'Português' };

/** Selector de idioma. Guarda la elección para que no se vuelva a detectar sola. */
function remember(l: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
}

export function LangSwitcher({ current, paths, label }: { current: Locale; paths: LocalizedPaths; label: string }) {
  return (
    <nav aria-label={label} className="flex items-center gap-1 rounded-full border border-line p-1 font-mono text-xs">
      {LOCALES.map((l) => (
        <a
          key={l}
          href={paths[l]}
          hrefLang={l}
          lang={l}
          title={NAMES[l]}
          aria-current={l === current ? 'true' : undefined}
          onClick={() => remember(l)}
          className={`rounded-full px-2.5 py-1.5 transition ${l === current ? 'bg-fg text-ink' : 'text-dim hover:text-fg'}`}
        >
          {SHORT[l]}
        </a>
      ))}
    </nav>
  );
}
