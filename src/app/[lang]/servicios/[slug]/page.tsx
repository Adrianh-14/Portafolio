import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteNav } from '@/components/site-nav';
import { ProjectShowcase } from '@/components/site/project-showcase';
import { FaqList, ProcessSteps, QuoteCta } from '@/components/site/service-parts';
import { getPortfolio } from '@/lib/data';
import { hasLocale, LOCALES, localePath, OG_LOCALE, type Locale } from '@/lib/i18n/config';
import { localizePortfolio } from '@/lib/i18n/content';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { findService, SERVICES, type Service } from '@/lib/i18n/services';
import { localServicePath, localServicesFor } from '@/lib/i18n/local-services';
import { LEGAL_NAME, SERVICE_AREAS } from '@/lib/identity';
import { absoluteUrl, alternates, breadcrumbs, faqSchema, jsonLd } from '@/lib/site';
import { waLink } from '@/lib/whatsapp';

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  const lang = hasLocale(params.lang) ? params.lang : 'es';
  return SERVICES.map((s) => ({ slug: s[lang].slug }));
}

const pathsOf = (s: Service) => Object.fromEntries(LOCALES.map((l) => [l, localePath(l, `/servicios/${s[l].slug}`)])) as Record<Locale, string>;

export async function generateMetadata({ params }: PageProps<'/[lang]/servicios/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const service = findService(lang, slug);
  if (!service) return { robots: { index: false } };
  const t = service[lang];
  const paths = pathsOf(service);
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: alternates(lang, paths),
    openGraph: { type: 'website', locale: OG_LOCALE[lang], url: paths[lang], siteName: LEGAL_NAME, title: t.metaTitle, description: t.metaDescription },
    twitter: { card: 'summary_large_image', title: t.metaTitle, description: t.metaDescription },
  };
}

export default async function ServicePage({ params }: PageProps<'/[lang]/servicios/[slug]'>) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const service = findService(lang, slug);
  if (!service) notFound();
  const d = getDictionary(lang);
  const t = service[lang];
  const paths = pathsOf(service);
  const { profile, projects } = localizePortfolio(await getPortfolio(), lang);
  const related = projects.filter((p) => p.tags.some((tag) => service.relatedTags.some((r) => r.toLowerCase() === tag.toLowerCase())));
  const url = absoluteUrl(paths[lang]);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#servicio`,
        name: t.name,
        serviceType: t.name,
        description: t.metaDescription,
        url,
        inLanguage: lang,
        provider: { '@id': absoluteUrl('/#persona') },
        brand: { '@id': absoluteUrl('/#servicio') },
        areaServed: [...SERVICE_AREAS.map((a) => ({ '@type': a.type, name: a.name })), { '@type': 'Place', name: 'Worldwide (remote)' }],
        hasOfferCatalog: { '@type': 'OfferCatalog', name: t.name, itemListElement: t.includes.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) },
      },
      breadcrumbs([
        [d.services.home, localePath(lang)],
        [d.nav.services, localePath(lang, '/servicios')],
        [t.name, paths[lang]],
      ]),
      faqSchema(t.faq),
    ],
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <SiteNav name={profile.full_name} avatarUrl={profile.avatar_url} lang={lang} paths={paths} />
      <main className="space-y-16 pb-20 pt-6">
        <nav aria-label="breadcrumb" className="font-mono text-xs text-mute">
          <Link href={localePath(lang)} className="hover:text-cyan">{d.services.home}</Link> /{' '}
          <Link href={localePath(lang, '/servicios')} className="hover:text-cyan">{d.nav.services}</Link> / <span className="text-dim">{t.name}</span>
        </nav>

        <header className="card space-y-6 rounded-[28px] px-[22px] py-8 sm:p-12">
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl">{t.h1}</h1>
          {t.intro.map((p) => (
            <p key={p.slice(0, 24)} className="max-w-3xl text-[17px] leading-relaxed text-body sm:text-[19px]">
              {p}
            </p>
          ))}
          <p className="font-mono text-xs text-mute">
            {LEGAL_NAME} · {d.meta.role}
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-12">
          <section className="card space-y-5 rounded-[28px] p-7 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">{d.services.included}</h2>
            <ul className="space-y-3">
              {t.includes.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-body">
                  <span className="mt-[3px] font-mono text-cyan">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className="card space-y-5 rounded-[28px] p-7 sm:p-10 lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">{d.services.idealFor}</h2>
            <ul className="flex flex-wrap gap-2">
              {t.idealFor.map((item) => (
                <li key={item} className="rounded-full border border-line px-3.5 py-2 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {related.length > 0 && (
          <section className="space-y-6">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">{d.services.related}</h2>
            {related.map((p, i) => (
              <ProjectShowcase key={p.slug} project={p} index={i} lang={lang} />
            ))}
          </section>
        )}

        {lang === 'es' && localServicesFor(service.id).length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold">{t.name} por zona</h2>
            <ul className="flex flex-wrap gap-2">
              {localServicesFor(service.id).map((l) => (
                <li key={l.city}>
                  <Link href={localServicePath(l)} className="inline-block rounded-full border border-cyan/40 px-4 py-2.5 text-sm text-cyan transition hover:bg-cyan/10">
                    {l.h1} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <ProcessSteps d={d} />
        <FaqList title={d.services.faq} items={t.faq} />
        <QuoteCta lang={lang} d={d} whatsapp={waLink(profile.whatsapp ?? '', profile.whatsapp_message)} />

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold">{d.services.otherServices}</h2>
          <ul className="flex flex-wrap gap-2">
            {SERVICES.filter((s) => s.id !== service.id).map((s) => (
              <li key={s.id}>
                <Link href={localePath(lang, `/servicios/${s[lang].slug}`)} className="inline-block rounded-full border border-line px-4 py-2.5 text-sm transition hover:border-cyan hover:text-cyan">
                  {s[lang].name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
