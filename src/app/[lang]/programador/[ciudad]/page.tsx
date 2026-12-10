import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteNav } from '@/components/site-nav';
import { ProjectShowcase } from '@/components/site/project-showcase';
import { FaqList, ProcessSteps, QuoteCta } from '@/components/site/service-parts';
import { getPortfolio } from '@/lib/data';
import { cityPath, CITIES, findCity } from '@/lib/i18n/cities';
import { localePath, pathsFor } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { SERVICES } from '@/lib/i18n/services';
import { findLocalService, localServicePath } from '@/lib/i18n/local-services';
import { LEGAL_NAME } from '@/lib/identity';
import { absoluteUrl, breadcrumbs, faqSchema, jsonLd } from '@/lib/site';
import { waLink } from '@/lib/whatsapp';

// Páginas locales solo en español (las buscan clientes de RD).
export async function generateStaticParams({ params }: { params: { lang: string } }) {
  return params.lang === 'es' ? CITIES.map((c) => ({ ciudad: c.slug })) : [{ ciudad: CITIES[0].slug }];
}

export async function generateMetadata({ params }: PageProps<'/[lang]/programador/[ciudad]'>): Promise<Metadata> {
  const { lang, ciudad } = await params;
  const city = findCity(ciudad);
  if (lang !== 'es' || !city) return { robots: { index: false } };
  const url = cityPath(city.slug);
  return {
    title: { absolute: city.metaTitle },
    description: city.metaDescription,
    alternates: { canonical: url, languages: { es: url, 'x-default': url } },
    openGraph: { type: 'website', locale: 'es_DO', url, siteName: LEGAL_NAME, title: city.metaTitle, description: city.metaDescription },
    twitter: { card: 'summary_large_image', title: city.metaTitle, description: city.metaDescription },
    other: { 'geo.region': 'DO-11', 'geo.placename': city.name },
  };
}

export default async function CityPage({ params }: PageProps<'/[lang]/programador/[ciudad]'>) {
  const { lang, ciudad } = await params;
  const city = findCity(ciudad);
  if (lang !== 'es' || !city) notFound();
  const d = getDictionary('es');
  const { profile, projects } = await getPortfolio();
  const path = cityPath(city.slug);
  const url = absoluteUrl(path);
  const home = pathsFor(() => '/');

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#servicio`,
        name: city.h1,
        serviceType: ['Programación', 'Desarrollo de software', 'Ingeniería de software', 'Desarrollo de sistemas', 'Diseño de páginas web', 'Aplicaciones web'],
        description: city.metaDescription,
        url,
        inLanguage: 'es',
        provider: { '@id': absoluteUrl('/#persona') },
        brand: { '@id': absoluteUrl('/#servicio') },
        areaServed: city.places.map((name) => ({ '@type': 'Place', name: `${name}, República Dominicana` })),
      },
      breadcrumbs([
        [d.services.home, '/'],
        [d.nav.services, '/servicios'],
        [city.h1, path],
      ]),
      faqSchema(city.faq),
    ],
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <SiteNav name={profile.full_name} avatarUrl={profile.avatar_url} lang="es" paths={{ ...home, es: path }} />
      <main className="space-y-16 pb-20 pt-6">
        <nav aria-label="breadcrumb" className="font-mono text-xs text-mute">
          <Link href="/" className="hover:text-cyan">{d.services.home}</Link> /{' '}
          <Link href="/servicios" className="hover:text-cyan">{d.nav.services}</Link> / <span className="text-dim">{city.name}</span>
        </nav>

        <header className="card space-y-6 rounded-[28px] px-[22px] py-8 sm:p-12">
          <span className="font-mono text-[13px] text-faint">{`// ${city.name.toLowerCase()} · la altagracia · república dominicana`}</span>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl">{city.h1}</h1>
          {city.intro.map((p) => (
            <p key={p.slice(0, 24)} className="max-w-3xl text-[17px] leading-relaxed text-body sm:text-[19px]">
              {p}
            </p>
          ))}
          <div className="flex flex-wrap gap-3">
            <Link href="/#contacto" className="rounded-[14px] bg-cyan px-[26px] py-4 text-[15px] font-semibold text-ink transition hover:brightness-110">
              Cotizar mi proyecto
            </Link>
            <Link href="/#proyectos" className="rounded-[14px] border border-line px-[26px] py-4 text-[15px] font-semibold transition hover:border-white/30">
              Ver proyectos
            </Link>
          </div>
        </header>

        <section className="space-y-6">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">Lo que puedo hacer por tu negocio en {city.name}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => {
              const local = findLocalService(s.id, city.slug);
              return (
              <li key={s.id}>
                <Link href={local ? localServicePath(local) : localePath('es', `/servicios/${s.es.slug}`)} className="card flex h-full flex-col gap-2 rounded-[22px] p-6 transition hover:border-white/20">
                  <h3 className="font-display text-xl font-semibold">{s.es.name} en {city.name}</h3>
                  <p className="text-sm leading-relaxed text-body">{s.es.short}</p>
                  <span className="mt-auto pt-2 text-sm font-semibold">{d.services.more} →</span>
                </Link>
              </li>
              );
            })}
          </ul>
        </section>

        <section className="space-y-6">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">Negocios de {city.name} con los que trabajo</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {city.sectors.map((s) => (
              <li key={s.title} className="card space-y-2 rounded-[22px] p-6">
                <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-body">{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-4 lg:grid-cols-12">
          <section className="card space-y-5 rounded-[28px] p-7 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">¿Por qué un programador de la zona?</h2>
            <ul className="space-y-3">
              {city.whyLocal.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-body">
                  <span className="mt-[3px] font-mono text-cyan">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className="card space-y-5 rounded-[28px] p-7 sm:p-10 lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em]">Si estás buscando…</h2>
            <ul className="flex flex-wrap gap-2">
              {city.searches.map((item) => (
                <li key={item} className="rounded-full border border-line px-3.5 py-2 text-sm">
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-dim">…estás en el lugar correcto. Escríbeme y lo hablamos.</p>
          </section>
        </div>

        {projects.length > 0 && (
          <section className="space-y-6">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em]">Proyectos que he construido</h2>
            {projects.slice(0, 3).map((p, i) => (
              <ProjectShowcase key={p.slug} project={p} index={i} lang="es" />
            ))}
          </section>
        )}

        <ProcessSteps d={d} />
        <FaqList title={`Preguntas frecuentes en ${city.name}`} items={city.faq} />
        <QuoteCta lang="es" d={d} whatsapp={waLink(profile.whatsapp ?? '', profile.whatsapp_message)} />

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold">También trabajo en</h2>
          <ul className="flex flex-wrap gap-2">
            {CITIES.filter((c) => c.slug !== city.slug).map((c) => (
              <li key={c.slug}>
                <Link href={cityPath(c.slug)} className="inline-block rounded-full border border-line px-4 py-2.5 text-sm transition hover:border-cyan hover:text-cyan">
                  Programador en {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/servicios" className="inline-block rounded-full border border-line px-4 py-2.5 text-sm transition hover:border-cyan hover:text-cyan">
                Toda República Dominicana y remoto
              </Link>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
