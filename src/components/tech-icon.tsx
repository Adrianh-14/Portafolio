import type { Technology } from '@/lib/types';

/** Dibuja el logo de una tecnología: path de Simple Icons, imagen propia o iniciales. */
export function TechIcon({
  tech,
  size = 28,
  mono = false,
  className = '',
}: {
  tech: Pick<Technology, 'name' | 'hex' | 'svg_path' | 'icon_url'>;
  size?: number;
  mono?: boolean;
  className?: string;
}) {
  const color = mono ? 'currentColor' : readableHex(tech.hex);

  if (tech.icon_url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={tech.icon_url} alt={tech.name} width={size} height={size} className={`object-contain ${className}`} />;
  }
  if (tech.svg_path) {
    return (
      <svg role="img" aria-label={tech.name} viewBox="0 0 24 24" width={size} height={size} fill={color} className={className}>
        <path d={tech.svg_path} />
      </svg>
    );
  }
  const initials = tech.name.replace(/[^A-Za-z0-9#+]/g, '').slice(0, 3);
  return (
    <span
      aria-label={tech.name}
      style={{ width: size, height: size, color, fontSize: size * 0.38 }}
      className={`inline-grid place-items-center rounded-md border border-current font-display font-bold ${className}`}
    >
      {initials}
    </span>
  );
}

/** Los logos negros u oscuros (GitHub, Next.js...) no se ven sobre fondo oscuro. */
export function readableHex(hex: string) {
  const h = (hex || 'ffffff').replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  if (luminance < 0.18) return '#e8e8ec';
  // Oscuros pero con color (p. ej. .NET): los aclaramos un poco.
  if (luminance < 0.4) return `color-mix(in oklab, #${h} 60%, white)`;
  return `#${h}`;
}
