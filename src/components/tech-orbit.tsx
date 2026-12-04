import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { Technology } from '@/lib/types';
import { TechIcon } from './tech-icon';

/**
 * Órbita doble alrededor de la foto: anillo interior = lo que dominas,
 * anillo exterior = lo que estás aprendiendo. Animada solo con CSS.
 */
export function TechOrbit({
  technologies,
  avatarUrl,
  name,
}: {
  technologies: Technology[];
  avatarUrl: string | null;
  name: string;
}) {
  const inner = technologies.filter((t) => t.level === 'domino').slice(0, 10);
  const outer = technologies.filter((t) => t.level === 'aprendiendo').slice(0, 14);
  // Si no hay nada "aprendiendo", reparte lo que dominas en los dos anillos.
  const [ring1, ring2] = outer.length ? [inner, outer] : [inner.slice(0, 6), inner.slice(6)];

  return (
    <div className="@container relative mx-auto aspect-square w-[88%] max-w-[520px] sm:w-full">
      <div className="absolute inset-[22%] rounded-full bg-cyan/10 blur-3xl" />
      <div className="absolute inset-[4%] rounded-full border border-dashed border-line" />
      <div className="absolute inset-[22%] rounded-full border border-line" />

      <Ring items={ring2} radius={43} duration={90} size={22} />
      <Ring items={ring1} radius={28} duration={60} reverse size={26} />

      <div className="absolute left-1/2 top-1/2 size-[34%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-white/10 bg-ink-2 shadow-[0_0_80px_-10px] shadow-cyan/40 ring-4 ring-cyan/20">
        {avatarUrl ? (
          <Image src={avatarUrl} alt={name} fill sizes="200px" className="object-cover" priority />
        ) : (
          <div className="grid size-full place-items-center font-display text-4xl font-bold text-gradient">
            {name
              .split(' ')
              .slice(0, 2)
              .map((w) => w[0])
              .join('')}
          </div>
        )}
      </div>
    </div>
  );
}

function Ring({
  items,
  radius,
  duration,
  reverse = false,
  size,
}: {
  items: Technology[];
  radius: number;
  duration: number;
  reverse?: boolean;
  size: number;
}) {
  if (!items.length) return null;
  const spin = (r: boolean): CSSProperties => ({
    animation: `orbit-spin ${duration}s linear infinite`,
    animationDirection: r ? 'reverse' : 'normal',
  });
  return (
    <div className="orbit-ring absolute inset-0" style={spin(reverse)}>
      {items.map((t, i) => (
        <div
          key={t.slug}
          className="orbit-item"
          style={{ '--angle': `${(360 / items.length) * i}deg`, '--radius': `${radius}cqw` } as CSSProperties}
        >
          <div className="-translate-x-1/2 -translate-y-1/2">
            <div className="orbit-counter" style={spin(!reverse)}>
              <div
                title={t.name}
                className="grid place-items-center rounded-2xl border border-line bg-ink-2/80 p-2.5 backdrop-blur transition hover:scale-110 hover:border-cyan/50"
              >
                <TechIcon tech={t} size={size} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
