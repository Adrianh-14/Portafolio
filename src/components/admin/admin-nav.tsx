'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  ['/admin', 'Resumen'],
  ['/admin/perfil', 'Perfil y textos'],
  ['/admin/proyectos', 'Proyectos'],
  ['/admin/tecnologias', 'Tecnologías'],
  ['/admin/mensajes', 'Solicitudes'],
] as const;

export function AdminNav() {
  const path = usePathname();
  return (
    <nav className="mt-4 flex gap-1 overflow-x-auto lg:mt-10 lg:flex-col">
      {ITEMS.map(([href, label]) => {
        const active = href === '/admin' ? path === href : path.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm transition ${active ? 'bg-white/10 font-semibold text-fg' : 'text-dim hover:bg-white/5 hover:text-fg'}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
