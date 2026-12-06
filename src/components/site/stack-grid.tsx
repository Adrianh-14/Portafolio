'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { TechIcon } from '@/components/tech-icon';
import { TECH_CATEGORIES, type TechCategory, type Technology } from '@/lib/types';

type Filter = 'all' | TechCategory;

export type StackLabels = { all: string; mastered: string; learning: string; categories: Record<TechCategory, string> };

/** Cuadrícula del stack con filtros por categoría. */
export function StackGrid({ technologies, labels }: { technologies: Technology[]; labels: StackLabels }) {
  const [filter, setFilter] = useState<Filter>('all');
  const present = TECH_CATEGORIES.filter((c) => technologies.some((t) => t.category === c));
  const shown = technologies.filter((t) => filter === 'all' || t.category === filter);

  return (
    <>
      {present.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label={labels.all}>
          {(['all', ...present] as Filter[]).map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`rounded-full border border-line px-[18px] py-2.5 text-sm transition ${filter === c ? 'bg-fg text-ink' : 'hover:border-white/30'}`}
            >
              {c === 'all' ? labels.all : labels.categories[c]}
            </button>
          ))}
        </div>
      )}
      <motion.ul layout className="grid basis-full grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(170px,1fr))]">
        <AnimatePresence mode="popLayout">
          {shown.map((t) => {
            const hex = `#${(t.hex || 'ffffff').replace('#', '')}`;
            return (
              <motion.li
                key={t.slug}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                className="card flex flex-col gap-3.5 rounded-[18px] p-[18px] transition-colors hover:border-white/20"
              >
                <span
                  className="grid size-12 place-items-center rounded-xl border"
                  style={{ background: `${hex}1F`, borderColor: `${hex}40` }}
                >
                  <TechIcon tech={t} size={26} />
                </span>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[15px] font-semibold">{t.name}</span>
                  <span className="font-mono text-[11px]" style={{ color: t.level === 'domino' ? 'var(--color-mute)' : 'var(--color-cyan)' }}>
                    {t.level === 'domino' ? labels.mastered : labels.learning}
                  </span>
                </div>
                <span className="-mt-2 font-mono text-[11px] text-faint">{labels.categories[t.category] ?? t.category}</span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}

/** Banda de logos que se desliza sola. */
export function TechBand({ technologies }: { technologies: Technology[] }) {
  if (!technologies.length) return null;
  const loop = [...technologies, ...technologies];
  return (
    <div className="marquee-mask overflow-hidden">
      <ul className="marquee-track flex w-max animate-marquee gap-3">
        {loop.map((t, i) => (
          <li
            key={`${t.slug}-${i}`}
            aria-hidden={i >= technologies.length}
            className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line-soft bg-[rgb(22_22_26/0.62)] px-[18px] py-3 text-sm font-medium"
          >
            <TechIcon tech={t} size={18} />
            {t.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
