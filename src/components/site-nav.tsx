import Link from 'next/link';
import { LangSwitcher } from '@/components/lang-switcher';
import { localePath, type Locale, type LocalizedPaths } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';

export function SiteNav({ name, avatarUrl, lang, paths }: { name: string; avatarUrl: string | null; lang: Locale; paths: LocalizedPaths }) {
  const d = getDictionary(lang).nav;
  const links = [
    [localePath(lang, '/servicios'), d.services],
    [localePath(lang, '/#proyectos'), d.projects],
    [localePath(lang, '/#stack'), d.stack],
    [localePath(lang, '/#contacto'), d.contact],
  ] as const;
  const words = name.split(' ');
  const short = words.slice(0, 2).join(' ');
  const initials = words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 py-7">
      <Link href={localePath(lang)} className="flex items-center gap-3">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatarUrl} alt="" className="size-10 rounded-[10px] object-cover" />
        ) : (
          <span className="grid size-10 place-items-center rounded-[10px] bg-fg font-display text-base font-bold text-ink">{initials}</span>
        )}
        <span className="font-display text-[15px] font-semibold">{short}</span>
      </Link>
      <ul className="hidden gap-7 text-sm text-dim md:flex">
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="transition hover:text-cyan">
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <LangSwitcher current={lang} paths={paths} label={d.language} />
        <Link href={localePath(lang, '/#contacto')} className="hidden rounded-full bg-cyan sm:inline-block px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110">
          {d.cta}
        </Link>
      </div>
    </nav>
  );
}
