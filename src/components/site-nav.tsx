import Link from 'next/link';

const LINKS = [
  ['#sobre-mi', 'Sobre mí'],
  ['#stack', 'Stack'],
  ['#proyectos', 'Proyectos'],
  ['#contacto', 'Contacto'],
] as const;

export function SiteNav({ name }: { name: string }) {
  const short = name.split(' ').slice(0, 2).join(' ');
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-line bg-ink/70 px-5 py-3 backdrop-blur-xl">
        <Link href="/" className="font-display text-sm font-bold uppercase tracking-[0.18em]">
          {short}
          <span className="text-cyan">.</span>
        </Link>
        <ul className="hidden items-center gap-7 text-sm text-dim md:flex">
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <Link href={`/${href}`} className="transition hover:text-fg">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/#contacto" className="rounded-xl bg-fg px-4 py-2 text-xs font-semibold text-ink transition hover:bg-cyan">
          Hablemos
        </Link>
      </nav>
    </header>
  );
}
