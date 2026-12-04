'use client';

import { useEffect, useMemo, useOptimistic, useState, useTransition } from 'react';
import {
  addCustomTechnology,
  addTechnology,
  removeTechnology,
  reorder,
  searchCatalog,
  updateTechnology,
  type CatalogIcon,
} from '@/app/admin/actions';
import { TechIcon } from '@/components/tech-icon';
import { TECH_CATEGORIES, type TechCategory, type Technology, type TechLevel } from '@/lib/types';
import { ImageUploader } from './image-uploader';
import { Card, Field, FormMessage, inputCls, SubmitButton, useFormAction } from './ui';

const LEVEL_CLS: Record<TechLevel, string> = {
  domino: 'bg-cyan/15 text-cyan border-cyan/30',
  aprendiendo: 'bg-violet/20 text-violet-300 border-violet/40',
};

export function TechManager({ technologies }: { technologies: Technology[] }) {
  const [, start] = useTransition();
  const [items, setItems] = useOptimistic(technologies);
  const selected = useMemo(() => new Map(items.map((t) => [t.slug, t])), [items]);

  const patch = (t: Technology, change: Partial<Pick<Technology, 'level' | 'visible' | 'category'>>) =>
    start(async () => {
      setItems(items.map((x) => (x.id === t.id ? { ...x, ...change } : x)));
      await updateTechnology(t.id!, change);
    });

  const remove = (t: Technology) =>
    start(async () => {
      setItems(items.filter((x) => x.id !== t.id));
      await removeTechnology(t.id!);
    });

  // Reordena dentro de una categoría y guarda el orden completo (categoría por categoría).
  const move = (list: Technology[], from: number, to: number) => {
    if (to < 0 || to >= list.length) return;
    const group = [...list];
    const [it] = group.splice(from, 1);
    group.splice(to, 0, it);
    const next = TECH_CATEGORIES.flatMap((c) => (c === it.category ? group : items.filter((x) => x.category === c)));
    start(async () => {
      setItems(next);
      await reorder('technologies', next.map((x) => x.id!));
    });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_1.1fr]">
      <div className="space-y-6">
        <p className="text-sm text-dim">
          {items.filter((t) => t.level === 'domino').length} que dominas · {items.filter((t) => t.level === 'aprendiendo').length} aprendiendo. Las que
          marques como “Aprendiendo” salen también en la tarjeta “Ahora mismo aprendo”.
        </p>
        {TECH_CATEGORIES.map((cat) => {
          const list = items.filter((t) => t.category === cat);
          return (
            <Card key={cat} title={`${cat} (${list.length})`}>
              {list.length === 0 ? (
                <p className="text-sm text-dim">Nada todavía. Agrégalas desde el catálogo.</p>
              ) : (
                <ul className="space-y-2">
                  {list.map((t, i) => (
                    <li key={t.slug} className={`flex flex-wrap items-center gap-3 rounded-xl border border-line bg-ink/40 p-2 pr-3 ${t.visible ? '' : 'opacity-50'}`}>
                      <div className="flex flex-col text-[10px] leading-none">
                        <button onClick={() => move(list, i, i - 1)} disabled={i === 0} className="px-1.5 py-0.5 text-dim hover:text-fg disabled:opacity-20" aria-label="Subir">▲</button>
                        <button onClick={() => move(list, i, i + 1)} disabled={i === list.length - 1} className="px-1.5 py-0.5 text-dim hover:text-fg disabled:opacity-20" aria-label="Bajar">▼</button>
                      </div>
                      <TechIcon tech={t} size={22} />
                      <span className="min-w-24 flex-1 truncate text-sm font-medium">{t.name}</span>
                      <button
                        onClick={() => patch(t, { level: t.level === 'domino' ? 'aprendiendo' : 'domino' })}
                        className={`rounded-lg border px-2 py-1 text-xs ${LEVEL_CLS[t.level]}`}
                        title="Cambiar nivel"
                      >
                        {t.level === 'domino' ? 'Domino' : 'Aprendiendo'}
                      </button>
                      <select
                        value={t.category}
                        onChange={(e) => patch(t, { category: e.target.value as TechCategory })}
                        aria-label={`Categoría de ${t.name}`}
                        className="rounded-lg border border-line bg-ink px-2 py-1 text-xs text-dim"
                      >
                        {TECH_CATEGORIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <button onClick={() => patch(t, { visible: !t.visible })} className="rounded-lg px-2 py-1 text-xs text-dim hover:text-fg" title={t.visible ? 'Ocultar' : 'Mostrar'}>
                        {t.visible ? 'Ocultar' : 'Mostrar'}
                      </button>
                      <button onClick={() => remove(t)} className="rounded-lg px-2 py-1 text-xs text-red-400 hover:bg-red-500/10" aria-label={`Quitar ${t.name}`}>
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          );
        })}
      </div>

      <div className="space-y-6">
        <Catalog selected={selected} />
        <CustomTech />
      </div>
    </div>
  );
}

function Catalog({ selected }: { selected: Map<string, Technology> }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CatalogIcon[]>([]);
  const [loading, setLoading] = useState(false);
  const [adding, startAdd] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const [category, setCategory] = useState<TechCategory | ''>('');

  useEffect(() => {
    let cancel = false;
    const id = setTimeout(async () => {
      setLoading(true);
      const r = await searchCatalog(query);
      if (!cancel) {
        setResults(r);
        setLoading(false);
      }
    }, 200);
    return () => {
      cancel = true;
      clearTimeout(id);
    };
  }, [query]);

  const add = (icon: CatalogIcon, level: TechLevel) =>
    startAdd(async () => {
      const res = await addTechnology(icon.slug, level, category || undefined);
      setMsg(res?.message ?? null);
    });

  return (
    <Card title="Catálogo de tecnologías" description="Más de 3.000 logos de Simple Icons. Sin búsqueda se muestran las más populares.">
      <div className="flex flex-wrap gap-2">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar: react, docker, figma, supabase..." className={`${inputCls} min-w-48 flex-1`} autoFocus />
        <select value={category} onChange={(e) => setCategory(e.target.value as TechCategory | '')} aria-label="Categoría al agregar" className={`${inputCls} w-auto`}>
          <option value="">Categoría automática</option>
          {TECH_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              Agregar en {c}
            </option>
          ))}
        </select>
      </div>
      {msg && <p className="text-xs text-emerald-300">{msg}</p>}
      <ul className={`grid max-h-[560px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 ${loading || adding ? 'opacity-60' : ''}`}>
        {results.map((icon) => {
          const current = selected.get(icon.slug);
          return (
            <li key={icon.slug} className="flex items-center gap-3 rounded-xl border border-line bg-ink/40 p-2.5">
              <TechIcon tech={{ name: icon.name, hex: icon.hex, svg_path: icon.path, icon_url: null }} size={22} />
              <span className="min-w-0 flex-1 truncate text-sm">{icon.name}</span>
              {current ? (
                <span className="rounded-md bg-white/5 px-2 py-1 text-[11px] text-dim">
                  {current.category} · {current.level === 'domino' ? 'Domino' : 'Aprendiendo'} ✓
                </span>
              ) : (
                <div className="flex gap-1">
                  <button onClick={() => add(icon, 'domino')} className="rounded-md border border-cyan/30 px-2 py-1 text-[11px] text-cyan hover:bg-cyan/10" title="Agregar como Domino">
                    + Domino
                  </button>
                  <button onClick={() => add(icon, 'aprendiendo')} className="rounded-md border border-violet/40 px-2 py-1 text-[11px] text-violet-300 hover:bg-violet/10" title="Agregar como Aprendiendo">
                    + Aprendo
                  </button>
                </div>
              )}
            </li>
          );
        })}
        {!loading && results.length === 0 && <li className="text-sm text-dim">No hay resultados. Puedes crearla abajo como tecnología propia.</li>}
      </ul>
    </Card>
  );
}

function CustomTech() {
  const { state, onSubmit, pending } = useFormAction(addCustomTechnology);
  const [icon, setIcon] = useState<string[]>([]);
  return (
    <Card title="¿No está en el catálogo?" description="Algunas marcas (C#, Java, SQL Server, Azure, AWS) no están en Simple Icons. Créalas con tu propio icono, o déjalo vacío y se mostrarán sus iniciales.">
      <form
        onSubmit={(e) => {
          onSubmit(e);
          setIcon([]);
        }}
        className="space-y-4"
      >
        <input type="hidden" name="icon_url" value={icon[0] ?? ''} />
        <div className="grid gap-4 sm:grid-cols-[1fr_auto_auto_auto]">
          <Field label="Nombre">
            <input name="name" required className={inputCls} placeholder="C#" />
          </Field>
          <Field label="Color">
            <input name="hex" type="color" defaultValue="#7c3aed" className="h-[42px] w-16 cursor-pointer rounded-xl border border-line bg-transparent" />
          </Field>
          <Field label="Grupo">
            <select name="level" className={inputCls}>
              <option value="domino">Domino</option>
              <option value="aprendiendo">Aprendiendo</option>
            </select>
          </Field>
          <Field label="Categoría">
            <select name="category" className={inputCls}>
              {TECH_CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Icono (SVG o PNG, opcional)">
          <ImageUploader value={icon} onChange={setIcon} folder="tech" shape="square" accept="image/svg+xml,image/png,image/webp" />
        </Field>
        <div className="flex items-center gap-3">
          <SubmitButton pending={pending}>Agregar</SubmitButton>
          <FormMessage state={state} />
        </div>
      </form>
    </Card>
  );
}
