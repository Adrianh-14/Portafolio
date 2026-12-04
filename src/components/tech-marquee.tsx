import type { CSSProperties } from 'react';
import type { Technology } from '@/lib/types';
import { TechIcon } from './tech-icon';

/** Pasarela infinita de tecnologías. */
export function TechMarquee({
  items,
  label,
  reverse = false,
  accent,
}: {
  items: Technology[];
  label: string;
  reverse?: boolean;
  accent: 'cyan' | 'violet';
}) {
  if (!items.length) return null;
  // Repetimos la lista para que la banda siempre llene el ancho.
  const base = items.length < 8 ? Array.from({ length: Math.ceil(8 / items.length) }, () => items).flat() : items;
  const loop = [...base, ...base];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 px-1">
        <span className={`size-2 rounded-full ${accent === 'cyan' ? 'bg-cyan shadow-[0_0_12px] shadow-cyan' : 'bg-violet shadow-[0_0_12px] shadow-violet'}`} />
        <span className="font-display text-sm uppercase tracking-[0.2em] text-dim">{label}</span>
        <span className="text-xs text-dim/60">{items.length}</span>
      </div>
      <div className="marquee-mask overflow-hidden">
        <ul
          className="marquee-track flex w-max gap-3 animate-marquee"
          style={{ '--marquee-duration': `${Math.max(20, base.length * 4)}s`, animationDirection: reverse ? 'reverse' : 'normal' } as CSSProperties}
        >
          {loop.map((t, i) => (
            <li
              key={`${t.slug}-${i}`}
              aria-hidden={i >= base.length}
              className="flex items-center gap-3 rounded-2xl border border-line bg-glass px-5 py-3 backdrop-blur transition hover:border-white/20"
            >
              <TechIcon tech={t} size={22} />
              <span className="whitespace-nowrap text-sm font-medium">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
