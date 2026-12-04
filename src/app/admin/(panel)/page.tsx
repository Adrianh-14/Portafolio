import Link from 'next/link';
import { Suspense } from 'react';
import { PageHeader, PanelSkeleton } from '@/components/admin/page-header';
import { adminGetMessages, adminGetProjects, adminGetTechnologies } from '@/lib/admin-data';

export default function AdminHome() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <Overview />
    </Suspense>
  );
}

async function Overview() {
  const [projects, techs, messages] = await Promise.all([adminGetProjects(), adminGetTechnologies(), adminGetMessages()]);
  const unread = messages.filter((m) => !m.read).length;
  const cards = [
    { href: '/admin/proyectos', label: 'Proyectos', value: projects.length, sub: `${projects.filter((p) => p.published).length} publicados` },
    { href: '/admin/tecnologias', label: 'Tecnologías', value: techs.length, sub: `${techs.filter((t) => t.level === 'aprendiendo').length} aprendiendo` },
    { href: '/admin/mensajes', label: 'Solicitudes', value: messages.length, sub: `${unread} sin leer` },
  ];
  return (
    <>
      <PageHeader title="Hola, Adrian 👋" description="Todo lo que cambies aquí se refleja en el sitio al guardar." />
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="rounded-2xl border border-line bg-glass p-6 transition hover:border-cyan/40">
            <p className="text-xs font-semibold uppercase tracking-wider text-dim">{c.label}</p>
            <p className="mt-2 font-display text-4xl font-bold">{c.value}</p>
            <p className="mt-1 text-sm text-dim">{c.sub}</p>
          </Link>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/proyectos/nuevo" className="rounded-xl bg-fg px-4 py-2.5 text-sm font-semibold text-ink hover:bg-cyan">
          + Nuevo proyecto
        </Link>
        <Link href="/admin/perfil" className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold hover:border-white/30">
          Cambiar foto o textos
        </Link>
      </div>
    </>
  );
}
