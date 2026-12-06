import Link from 'next/link';
import { localePath, type Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/dictionaries';

/** Pasos de trabajo, compartidos por las páginas de servicios. */
export function ProcessSteps({ d }: { d: Dictionary }) {
  return (
    <section className="space-y-6">
      <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">{d.services.process}</h2>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {d.process.map((step, i) => (
          <li key={step.title} className="card flex flex-col gap-2 rounded-[22px] p-6">
            <span className="font-mono text-xs text-cyan">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="font-display text-lg font-semibold">{step.title}</h3>
            <p className="text-sm leading-relaxed text-body">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FaqList({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section className="space-y-6">
      <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">{title}</h2>
      <div className="grid gap-3">
        {items.map((item) => (
          <details key={item.q} className="card group rounded-[20px] p-6 open:border-white/20">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-lg font-semibold">
              <h3>{item.q}</h3>
              <span className="mt-1 font-mono text-cyan transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-body">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function QuoteCta({ lang, d, whatsapp }: { lang: Locale; d: Dictionary; whatsapp?: string | null }) {
  return (
    <section className="grid gap-5 rounded-[28px] bg-cyan p-8 text-ink sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <div className="space-y-3">
        <h2 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{d.services.cta}</h2>
        <p className="text-base font-medium opacity-80">{d.services.ctaText}</p>
      </div>
      <div className="flex flex-wrap gap-3 lg:justify-end">
        <Link href={localePath(lang, '/#contacto')} className="rounded-[14px] bg-ink px-6 py-4 text-[15px] font-semibold text-fg transition hover:opacity-90">
          {d.nav.cta} →
        </Link>
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-[14px] border border-ink/30 px-6 py-4 text-[15px] font-semibold transition hover:bg-ink/10">
            WhatsApp
          </a>
        )}
      </div>
    </section>
  );
}
