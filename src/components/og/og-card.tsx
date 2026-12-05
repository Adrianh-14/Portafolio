/** Tarjeta 1200×630 para Open Graph / Twitter, con el estilo editor del sitio. */
export const OG_SIZE = { width: 1200, height: 630 };

export function OgCard({ kicker, title, subtitle, tags, footer }: { kicker: string; title: string; subtitle?: string; tags?: string[]; footer: string }) {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0B0B0C', color: '#EDEDE8', fontFamily: 'sans-serif' }}>
      {/* números de línea */}
      <div style={{ width: 90, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', paddingTop: 56, paddingRight: 22, borderRight: '1px solid #1A1A1D', color: '#2C2C31', fontSize: 22, lineHeight: '44px' }}>
        {Array.from({ length: 13 }, (_, i) => (
          <span key={i}>{String(i + 1).padStart(2, '0')}</span>
        ))}
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 72px 52px 64px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <span style={{ fontSize: 26, color: '#86868B' }}>{`// ${kicker}`}</span>
          <span style={{ fontSize: title.length > 26 ? 76 : 92, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.04em' }}>{title}</span>
          {subtitle && <span style={{ fontSize: 32, lineHeight: 1.35, color: '#C9C9C4', maxWidth: 900 }}>{clip(subtitle, 150)}</span>}
          {tags && tags.length > 0 && (
            <div style={{ display: 'flex', gap: 12 }}>
              {tags.slice(0, 5).map((t) => (
                <span key={t} style={{ fontSize: 22, color: '#3EE6F0', border: '1px solid rgba(62,230,240,0.35)', borderRadius: 999, padding: '6px 18px' }}>
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 24, color: '#8A8A85' }}>
          <span>{footer}</span>
          <span style={{ width: 120, height: 10, borderRadius: 5, background: '#3EE6F0' }} />
        </div>
      </div>
    </div>
  );
}

const clip = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, max).replace(/\s+\S*$/, '')}…`);
