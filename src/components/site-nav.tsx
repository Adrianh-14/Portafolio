import Link from 'next/link';

const LINKS = [
  ['#proyectos', 'Proyectos'],
  ['#stack', 'Stack'],
  ['#contacto', 'Contacto'],
] as const;

export function SiteNav({ name, avatarUrl }: { name: string; avatarUrl: string | null }) {
  const words = name.split(' ');
  const short = words.slice(0, 2).join(' ');
  const initials = words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 py-7">
      <Link href="/" className="flex items-center gap-3">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatarUrl} alt="" className="size-10 rounded-[10px] object-cover" />
        ) : (
          <span className="grid size-10 place-items-center rounded-[10px] bg-fg font-display text-base font-bold text-ink">{initials}</span>
        )}
        <span className="font-display text-[15px] font-semibold">{short}</span>
      </Link>
      <ul className="hidden gap-7 text-sm text-dim sm:flex">
        {LINKS.map(([href, label]) => (
          <li key={href}>
            <Link href={`/${href}`} className="transition hover:text-cyan">
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/#contacto" className="rounded-full bg-cyan px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110">
        Hablemos
      </Link>
    </nav>
  );
}
