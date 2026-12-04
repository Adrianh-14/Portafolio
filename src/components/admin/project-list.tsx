'use client';

import Link from 'next/link';
import { useOptimistic, useTransition } from 'react';
import { reorder, toggleProjectPublished } from '@/app/admin/actions';
import type { Project } from '@/lib/types';

export function ProjectList({ projects }: { projects: Project[] }) {
  const [, start] = useTransition();
  const [items, setItems] = useOptimistic(projects);

  if (!projects.length) {
    return <p className="rounded-2xl border border-dashed border-line p-10 text-center text-dim">Aún no hay proyectos.</p>;
  }

  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length) return;
    const next = [...items];
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    start(async () => {
      setItems(next);
      await reorder('projects', next.map((p) => p.id!));
    });
  };

  const toggle = (p: Project) =>
    start(async () => {
      setItems(items.map((x) => (x.id === p.id ? { ...x, published: !p.published } : x)));
      await toggleProjectPublished(p.id!, !p.published);
    });

  return (
    <ul className="space-y-3">
      {items.map((p, i) => (
        <li key={p.id} className="flex items-center gap-4 rounded-2xl border border-line bg-glass p-3 pr-4">
          <div className="flex flex-col">
            <button onClick={() => move(i, i - 1)} disabled={i === 0} className="px-2 text-dim hover:text-fg disabled:opacity-20" aria-label="Subir">
              ▲
            </button>
            <button onClick={() => move(i, i + 1)} disabled={i === items.length - 1} className="px-2 text-dim hover:text-fg disabled:opacity-20" aria-label="Bajar">
              ▼
            </button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {p.images[0] ? <img src={p.images[0]} alt="" className="aspect-[16/10] w-28 rounded-lg border border-line object-cover object-top" /> : <div className="aspect-[16/10] w-28 rounded-lg bg-white/5" />}
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{p.title}</p>
            <p className="truncate text-sm text-dim">{p.summary}</p>
            <p className="mt-1 text-xs text-dim/70">
              {p.images.length} imágenes · {p.tags.join(', ') || 'sin tags'}
            </p>
          </div>
          <button
            onClick={() => toggle(p)}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${p.published ? 'bg-emerald-500/15 text-emerald-300' : 'bg-white/5 text-dim'}`}
          >
            {p.published ? 'Publicado' : 'Oculto'}
          </button>
          <Link href={`/admin/proyectos/${p.id}`} className="rounded-xl border border-line px-3 py-1.5 text-sm hover:border-cyan/50">
            Editar
          </Link>
        </li>
      ))}
    </ul>
  );
}
