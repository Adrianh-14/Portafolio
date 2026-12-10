import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { SiteNav } from '@/components/site-nav';
import { ProjectShowcase } from '@/components/site/project-showcase';
import { FaqList, ProcessSteps, QuoteCta } from '@/components/site/service-parts';
import { getPortfolio } from '@/lib/data';
import { cityPath, CITIES, findCity } from '@/lib/i18n/cities';
import { pathsFor } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { findLocalService, LOCAL_SERVICES, localServicePath, localServicesInCity } from '@/lib/i18n/local-services';
import { findService } from '@/lib/i18n/services';
import { LEGAL_NAME } from '@/lib/identity';
import { absoluteUrl, breadcrumbs, faqSchema, jsonLd } from '@/lib/site';
import { waLink } from '@/lib/whatsapp';


// Solo en español: compiten en búsquedas locales de RD.
export async function generateStaticParams({ params }: { params: { lang: string; slug: string } }) {
  if (params.lang !== 'es') return [{ ciudad: CITIES[0].slug }];
  const service = findService('es', params.slug);
  const list = LOCAL_SERVICES.filter((l) => l.service === service?.id);
  return list.length ? list.map((l) => ({ ciudad: l.city })) : [{ ciudad: CITIES[0].slug }];
}

function resolve(lang: string, slug: string, ciudad: string) {
  if (lang !== 'es') return null;
  const service = findService('es', slug);
  const city = findCity(ciudad);
  const local = service && city ? findLocalService(service.id, city.slug) : null;
  return service && city && local ? { service, city, local } : null;
}

export async function generateMetadata({ params }: PageProps<'/[lang]/servicios/[slug]/[ciudad]'>): Promise<Metadata> {
  const { lang, slug, ciudad } = await params;
  const found = resolve(lang, slug, ciudad);
  if (!found) return { robots: { index: false } };
  const { local } = found;
  const url = localServicePath(local);
  return {
    title: { absolute: local.metaTitle },
    description: local.metaDescription,
    alternates: { canonical: url, languages: { es: url, 'x-default': url } },
    openGraph: { type: 'website', locale: 'es_DO', url, siteName: LEGAL_NAME, title: local.metaTitle, description: local.metaDescription },
    twitter: { card: 'summary_large_image', title: local.metaTitle, description: local.metaDescription },
    other: { 'geo.region': 'DO-11', 'geo.placename': found.city.name },
  };
}

export default function LocalServicePage({ params }: PageProps<'/[lang]/servicios/[slug]/[ciudad]'>) {
  return (
    <Suspense fallback={<div className="mx-auto mt-10 h-96 max-w-[1240px] animate-pulse rounded-3xl bg-glass" />}>
      <LocalServiceContent params={params} />
    </Suspense>
  );
}

async function LocalServiceContent({ params }: { params: Promise<{ lang: string; slug: string; ciudad: string }> }) {
  const { lang, slug, ciudad } = await params;
  const found = resolve(lang, slug, ciudad);
  if (!found) notFound();
  const { service, city, local } = found;
  const d = getDictionary('es');
  const t = service.es;
  const { profile, projects } = await getPortfolio();
  const path = localServicePath(local);
  const url = absoluteUrl(path);
  const related = projects.filter((p) => p.tags.some((tag) => service.relatedTags.some((r) => r.toLowerCase() === tag.toLowerCase())));
  const shown = (related.length ? related : projects).slice(0, 2);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#servicio`,
        name: local.h1,
        serviceType: t.name,
        description: local.metaDescription,
        url,
        inLanguage: 'es',
        provider: { '@id': absoluteUrl('/#persona') },
        brand: { '@id': absoluteUrl('/#servicio') },
        areaServed: city.places.map((name) => ({ '@type': 'Place', name: `${name}, República Dominicana` })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: local.h1,
          itemListElement: local.examples.map((e) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: e.title, description: e.text } })),
        },
      },
      breadcrumbs([
        [d.services.home, '/'],
        [d.nav.services, '/servicios'],
        [t.name, `/servicios/${t.slug}`],
        [city.name, path],
      ]),
      faqSchema(local.faq),
    ],
  };

  const others = localServicesInCity(city.slug).filter((l) => l !== local);
  const sameServiceOtherCity = LOCAL_SERVICES.filter((l) => l.service === local.service && l.city !== city.slug);

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <SiteNav name={profile.full_name} avatarUrl={profile.avatar_url} lang="es" paths={{ ...pathsFor((l) => `/servicios/${service[l].slug}`), es: path }} />
      <main className="space-y-16 pb-20 pt-6">
        <nav aria-label="breadcrumb" className="font-mono text-xs text-mute">
          <Link href="/" className="hover:text-cyan">{d.services.home}</Link> /{' '}
          <Link href="/servicios" className="hover:text-cyan">{d.nav.services}</Link> /{' '}
          <Link href={`/servicios/${t.slug}`} className="hover:text-cyan">{t.name}</Link> / <span className="text-dim">{city.name}</span>
        </nav>

        <header className="card space-y-6 rounded-[28px] px-[22px] py-8 sm:p-12">
          <span className="font-mono text-[13px] text-faint">{`// ${t.name.toLowerCase()} · ${city.name.toLowerCase()}`}</span>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl">{local.h1}</h1>
          {local.intro.map((p) => (
            <p key={p.slice(0, 24)} className="max-w-3xl text-[17px] leading-relaxed text-body sm:text-[19px]">
              {p}
            </p>
          ))}
          <div className="flex flex-wrap gap-3">
            <Link href="/#contacto" className="rounded-[14px] bg-cyan px-[26px] py-4 text-[15px] font-semibold text-ink transition hover:brightness-110">
              Cotizar mi proyecto
            </Link>
            <Link href={cityPath(city.slug)} className="rounded-[14px] border border-line px-[26px] py-4 text-[15px] font-semibold transition hover:border-white/30">
              Programador en {city.name}
            </Link>
          </div>
        </header>

        <section className="space-y-6">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">Qué puedo construir para tu negocio en {city.name}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {local.examples.map((e) => (
              <li key={e.title} className="card space-y-2 rounded-[22px] p-6">
                <h3 className="font-display text-lg font-semibold">{e.title}</h3>
                <p className="text-sm leading-relaxed text-body">{e.text}</p>
              </li>
            ))}
          </ul>
        </section>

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
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em]">¿Por qué conmigo y no con una agencia?</h2>
            <ul className="space-y-3">
              {local.differences.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-body">
                  <span className="mt-[2px] font-mono text-cyan">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {shown.length > 0 && (
          <section className="space-y-6">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">Proyectos reales que he construido</h2>
            {shown.map((p, i) => (
              <ProjectShowcase key={p.slug} project={p} index={i} lang="es" />
            ))}
          </section>
        )}

        <ProcessSteps d={d} />
        <FaqList title={`Preguntas frecuentes: ${local.h1.toLowerCase()}`} items={local.faq} />
        <QuoteCta lang="es" d={d} whatsapp={waLink(profile.whatsapp ?? '', `Hola Adrian, quiero cotizar: ${t.name.toLowerCase()} en ${city.name}.`)} />

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold">Más servicios en {city.name} y la zona</h2>
          <ul className="flex flex-wrap gap-2">
            {[...others, ...sameServiceOtherCity].map((l) => (
              <li key={`${l.service}-${l.city}`}>
                <Link href={localServicePath(l)} className="inline-block rounded-full border border-line px-4 py-2.5 text-sm transition hover:border-cyan hover:text-cyan">
                  {l.h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
