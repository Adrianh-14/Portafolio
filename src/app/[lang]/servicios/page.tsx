import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteNav } from '@/components/site-nav';
import { FaqList, ProcessSteps, QuoteCta } from '@/components/site/service-parts';
import { getPortfolio } from '@/lib/data';
import { hasLocale, localePath, OG_LOCALE, pathsFor } from '@/lib/i18n/config';
import { localizeProfile } from '@/lib/i18n/content';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { SERVICES } from '@/lib/i18n/services';
import { cityPath, CITIES } from '@/lib/i18n/cities';
import { LEGAL_NAME } from '@/lib/identity';
import { absoluteUrl, alternates, breadcrumbs, faqSchema, jsonLd } from '@/lib/site';
import { waLink } from '@/lib/whatsapp';

const PATHS = pathsFor(() => '/servicios');

export async function generateMetadata({ params }: PageProps<'/[lang]/servicios'>): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    title: d.services.hubMetaTitle,
    description: d.services.hubIntro.slice(0, 300),
    alternates: alternates(lang, PATHS),
    openGraph: { type: 'website', locale: OG_LOCALE[lang], url: PATHS[lang], siteName: LEGAL_NAME, title: d.services.hubMetaTitle, description: d.meta.description },
  };
}

export default async function ServicesPage({ params }: PageProps<'/[lang]/servicios'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const profile = localizeProfile((await getPortfolio()).profile, lang);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        url: absoluteUrl(PATHS[lang]),
        name: d.services.hubTitle,
        inLanguage: lang,
        about: { '@id': absoluteUrl('/#servicio') },
        hasPart: SERVICES.map((s) => ({ '@type': 'Service', name: s[lang].name, url: absoluteUrl(localePath(lang, `/servicios/${s[lang].slug}`)) })),
      },
      breadcrumbs([
        [d.services.home, localePath(lang)],
        [d.nav.services, PATHS[lang]],
      ]),
      faqSchema(d.faq.items),
    ],
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <SiteNav name={profile.full_name} avatarUrl={profile.avatar_url} lang={lang} paths={PATHS} />
      <main className="space-y-16 pb-20 pt-6">
        <header className="card space-y-5 rounded-[28px] px-[22px] py-8 sm:p-12">
          <span className="font-mono text-[13px] text-faint">{`// ${d.services.kicker}`}</span>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl">{d.services.hubTitle}</h1>
          <p className="max-w-3xl text-[17px] leading-relaxed text-body sm:text-[19px]">{d.services.hubIntro}</p>
        </header>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const t = s[lang];
            return (
              <li key={s.id}>
                <Link href={localePath(lang, `/servicios/${t.slug}`)} className="card flex h-full flex-col gap-3 rounded-[22px] p-7 transition hover:border-white/20">
                  <span className="font-mono text-xs text-cyan">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="font-display text-2xl font-semibold">{t.name}</h2>
                  <p className="leading-relaxed text-body">{t.short}</p>
                  <span className="mt-auto pt-2 text-sm font-semibold">{d.services.more} →</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <section className="card grid gap-6 rounded-[28px] p-7 sm:p-12 lg:grid-cols-2">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">{d.local.title}</h2>
          <div className="space-y-4">
            <p className="leading-relaxed text-body">{d.local.text}</p>
            {lang === 'es' && (
              <ul className="flex flex-wrap gap-2">
                {CITIES.map((c) => (
                  <li key={c.slug}>
                    <Link href={cityPath(c.slug)} className="inline-block rounded-full border border-cyan/40 px-4 py-2.5 text-sm text-cyan transition hover:bg-cyan/10">
                      Programador en {c.name} →
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <ProcessSteps d={d} />
        <FaqList title={d.faq.title} items={d.faq.items} />
        <QuoteCta lang={lang} d={d} whatsapp={waLink(profile.whatsapp ?? '', profile.whatsapp_message)} />
      </main>
    </div>
  );
}
