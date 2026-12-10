import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cacheLife } from 'next/cache';
import { ContactForm } from '@/components/contact-form';
import { ArrowUpRight, WhatsappIcon } from '@/components/icons';
import { SocialLinks } from '@/components/socials';
import { SiteNav } from '@/components/site-nav';
import { EditorBackground } from '@/components/site/editor-background';
import { BlurWords, NumberTicker, Reveal, RotatingText, SpotlightCard } from '@/components/site/motion-bits';
import { ProjectShowcase } from '@/components/site/project-showcase';
import { StackGrid, TechBand } from '@/components/site/stack-grid';
import { getPortfolio } from '@/lib/data';
import { hasLocale, localePath, pathsFor, type Locale } from '@/lib/i18n/config';
import { localizePortfolio } from '@/lib/i18n/content';
import { getDictionary, type Dictionary } from '@/lib/i18n/dictionaries';
import { SERVICES } from '@/lib/i18n/services';
import { cityPath, CITIES } from '@/lib/i18n/cities';
import { LEGAL_NAME } from '@/lib/identity';
import { faqSchema, jsonLd } from '@/lib/site';
import { buildHtmlLines } from '@/lib/html-lines';
import { waLink } from '@/lib/whatsapp';

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const portfolio = localizePortfolio(await getPortfolio(), lang);
  const { profile, projects, technologies } = portfolio;
  const mastered = technologies.filter((t) => t.level === 'domino');
  const learning = technologies.filter((t) => t.level === 'aprendiendo');
  const roles = profile.role.split('|').map((r) => r.trim()).filter(Boolean);
  const nameWords = profile.full_name.split(' ').filter(Boolean);
  const waHref = waLink(profile.whatsapp ?? '', profile.whatsapp_message);
  const initials = nameWords.slice(0, 2).map((w) => w[0]).join('').toUpperCase();

  return (
    <div className="relative min-h-dvh overflow-clip">
      <EditorBackground lines={buildHtmlLines(portfolio, lang)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', ...faqSchema(d.faq.items) }) }} />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-8">
        <SiteNav name={profile.full_name} avatarUrl={profile.avatar_url} lang={lang} paths={pathsFor(() => '/')} />

        <main>
          {/* 01 · INICIO (bento) */}
          <section id="inicio" className="grid grid-cols-1 gap-4 pb-4 pt-6 lg:grid-cols-12">
            <SpotlightCard className="card flex flex-col justify-between gap-7 rounded-[28px] px-[22px] py-7 sm:p-12 lg:col-span-8">
              {profile.available && (
                <div className="flex items-center gap-2.5">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-[#4ADE80]" />
                  </span>
                  <span className="font-mono text-[13px] text-dim">
                    {[profile.badge, profile.location].filter(Boolean).join(' · ')}
                  </span>
                </div>
              )}
              <h1 className="font-display text-[44px] font-bold leading-[0.95] tracking-[-0.04em] sm:text-[60px] xl:text-[84px]">
                <BlurWords words={nameWords.slice(0, 2).map((text) => ({ text }))} />
                {nameWords.length > 2 && (
                  <>
                    <br />
                    <BlurWords delay={0.26} words={nameWords.slice(2).map((text) => ({ text, className: 'text-[#6B6B66]' }))} />
                  </>
                )}
              </h1>
              <p className="-mt-3 font-mono text-[13px] leading-relaxed text-dim sm:text-sm">
                {d.meta.role} · {d.meta.areas}
              </p>
              {profile.bio && <p className="max-w-[560px] text-[17px] leading-relaxed text-body sm:text-[19px]">{profile.bio}</p>}
              <div className="flex flex-wrap gap-3">
                <a href="#proyectos" className="rounded-[14px] bg-fg px-[26px] py-4 text-[15px] font-semibold text-ink transition hover:bg-cyan">
                  {d.hero.seeProjects}
                </a>
                {profile.cv_url ? (
                  <a href={profile.cv_url} target="_blank" rel="noreferrer" className="rounded-[14px] border border-line px-[26px] py-4 text-[15px] font-semibold transition hover:border-white/30">
                    {d.hero.downloadCv}
                  </a>
                ) : (
                  <a href="#contacto" className="rounded-[14px] border border-line px-[26px] py-4 text-[15px] font-semibold transition hover:border-white/30">
                    {d.hero.contact}
                  </a>
                )}
              </div>
            </SpotlightCard>

            <div className="relative grid min-h-[300px] place-items-center overflow-hidden rounded-[28px] border border-line-soft bg-[rgb(28_28_32/0.85)] backdrop-blur-[2px] sm:min-h-[420px] lg:col-span-4">
              {profile.avatar_url ? (
                <Image src={profile.avatar_url} alt={profile.full_name} fill priority sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
              ) : (
                <span className="font-display text-8xl font-bold tracking-[-0.04em] text-line">{initials}</span>
              )}
              {(roles.length > 0 || profile.photo_tag) && (
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-line bg-[rgb(11_11_12/0.8)] px-4 py-3.5 backdrop-blur-md">
                  <RotatingText items={roles} className="min-w-0 text-sm font-semibold" />
                  {profile.photo_tag && <span className="shrink-0 font-mono text-xs text-cyan">{profile.photo_tag}</span>}
                </div>
              )}
            </div>

            {learning.length > 0 && (
              <div className="card flex flex-col gap-4 rounded-[28px] p-7 lg:col-span-4">
                <span className="font-mono text-xs text-mute">{d.hero.learning}</span>
                <ul className="flex flex-wrap gap-2">
                  {learning.map((t) => (
                    <li key={t.slug} className="rounded-full border border-dashed border-[#3A3A3F] px-3.5 py-2 text-sm">
                      {t.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className={`grid grid-cols-1 gap-5 rounded-[28px] bg-cyan p-7 text-ink sm:grid-cols-2 ${learning.length ? 'lg:col-span-4' : 'lg:col-span-8'}`}>
              <Stat value={projects.length} label={d.stats.projects} />
              <Stat value={mastered.length} label={d.stats.mastered} />
              {profile.highlight && <p className="border-t border-ink/20 pt-3.5 text-sm font-medium sm:col-span-2">{profile.highlight}</p>}
            </div>

            <div className="card flex flex-col justify-between gap-4 rounded-[28px] p-7 lg:col-span-4">
              <span className="font-mono text-xs text-mute">{d.hero.writeMe}</span>
              {profile.email && (
                <a href={`mailto:${profile.email}`} className="break-all font-display text-[22px] font-semibold transition hover:text-cyan">
                  {profile.email} ↗
                </a>
              )}
              <SocialLinks socials={profile.socials} />
            </div>
          </section>

          <div className="pt-10">
            <TechBand technologies={technologies} />
          </div>

          {/* 02 · STACK */}
          <section id="stack" className="scroll-mt-6 pb-10 pt-[72px]">
            <Reveal className="flex flex-wrap items-end justify-between gap-6 gap-y-7">
              <Heading index="02" kicker="stack" title={profile.stack_title} subtitle={profile.stack_subtitle} />
              <StackGrid technologies={technologies} labels={d.stack} />
            </Reveal>
          </section>

          {/* 03 · PROYECTOS */}
          <section id="proyectos" className="flex scroll-mt-6 flex-col gap-8 py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Heading index="03" kicker={d.projects.kicker} title={profile.projects_title} subtitle={profile.projects_subtitle} />
              <span className="font-mono text-[13px] text-mute">{String(projects.length).padStart(2, '0')} {d.projects.cases}</span>
            </div>
            {projects.length ? (
              projects.map((p, i) => (
                <Reveal key={p.slug}>
                  <ProjectShowcase project={p} index={i} lang={lang} />
                </Reveal>
              ))
            ) : (
              <p className="text-dim">{d.projects.empty}</p>
            )}
          </section>

          {/* 04 · SERVICIOS */}
          <ServicesSection lang={lang} d={d} />

          {/* 05 · ZONA */}
          <section id="zona" className="scroll-mt-6 py-16">
            <Reveal className="card grid gap-6 rounded-[28px] p-7 sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="font-mono text-[13px] text-faint">{`// 05 · ${d.local.kicker}`}</span>
                <h2 className="mt-2 font-display text-[28px] font-bold tracking-[-0.03em] sm:text-4xl">{d.local.title}</h2>
              </div>
              <div className="flex flex-col gap-4 lg:col-span-5">
                <p className="leading-relaxed text-body">{d.local.text}</p>
                <ul className="flex flex-wrap gap-2 text-sm">
                  {lang === 'es' &&
                    CITIES.map((c) => (
                      <li key={c.slug}>
                        <Link href={cityPath(c.slug)} className="inline-block rounded-full border border-cyan/40 px-3.5 py-2 text-cyan transition hover:bg-cyan/10">
                          Programador en {c.name} →
                        </Link>
                      </li>
                    ))}
                  {['Bávaro', 'Cap Cana', 'Verón', 'La Altagracia', 'Santo Domingo', ...(lang === 'es' ? [] : ['Higüey', 'Punta Cana'])].map((z) => (
                    <li key={z} className="rounded-full border border-line px-3.5 py-2">
                      {z}
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-xs text-mute">{d.local.remote}</p>
              </div>
            </Reveal>
          </section>

          {/* 06 · PREGUNTAS */}
          <section id="preguntas" className="scroll-mt-6 py-16">
            <Heading index="06" kicker={d.faq.kicker} title={d.faq.title} />
            <div className="mt-8 grid gap-3 lg:grid-cols-2">
              {d.faq.items.map((item) => (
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

          {/* 07 · CONTACTO */}
          <section id="contacto" className="grid scroll-mt-6 grid-cols-1 gap-4 pb-16 pt-20 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col gap-5 lg:col-span-6 lg:pr-6">
              <span className="font-mono text-[13px] text-faint">{`// 07 · ${d.contact.kicker}`}</span>
              <h2 className="font-display text-4xl font-bold leading-none tracking-[-0.04em] sm:text-5xl xl:text-[64px]">{profile.contact_title}</h2>
              {(profile.contact_subtitle || profile.email) && (
                <p className="text-[17px] leading-relaxed text-body">
                  {profile.contact_subtitle}
                  {profile.email && (
                    <>
                      {' '}
                      {d.contact.alsoWrite}{' '}
                      <a href={`mailto:${profile.email}`} className="text-cyan hover:underline">
                        {profile.email}
                      </a>
                      .
                    </>
                  )}
                </p>
              )}
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 flex items-center justify-between gap-4 rounded-[20px] bg-[#25D366] px-[22px] py-[18px] font-semibold text-ink transition hover:brightness-110"
                >
                  <span className="flex items-center gap-3">
                    <WhatsappIcon width={22} height={22} />
                    <span>
                      {d.contact.whatsapp}
                      <span className="block text-[13px] font-medium opacity-75">{d.contact.whatsappSub}</span>
                    </span>
                  </span>
                  <ArrowUpRight width={18} height={18} className="shrink-0" />
                </a>
              )}
              <ContactList email={profile.email} location={profile.location} labels={d.contact} />
              <SocialLinks socials={profile.socials} />
            </div>
            <div className="min-w-0 lg:col-span-6">
              <ContactForm lang={lang} t={d.form} />
            </div>
          </section>
        </main>

        <footer className="flex flex-wrap justify-between gap-4 border-t border-[#232326] pb-10 pt-7 text-[13px] text-mute">
          <p className="max-w-[640px]">
            © <CurrentYear /> {LEGAL_NAME} (Adrian Hendrix Dev). {d.meta.role} · {d.meta.areas}. {d.footer.about}
            {lang === 'es' && (
              <>
                {' '}
                {CITIES.map((c, i) => (
                  <span key={c.slug}>
                    {i > 0 && ' · '}
                    <Link href={cityPath(c.slug)} className="underline-offset-2 hover:text-cyan hover:underline">
                      Programador en {c.name}
                    </Link>
                  </span>
                ))}
              </>
            )}
          </p>
          <span className="font-mono">{d.footer.builtWith}</span>
        </footer>
      </div>
    </div>
  );
}

function Heading({ index, kicker, title, subtitle }: { index: string; kicker: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-2xl">
      <span className="font-mono text-[13px] text-faint">{`// ${index} · ${kicker}`}</span>
      <h2 className="mt-2 font-display text-[30px] font-bold tracking-[-0.03em] sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-3 text-body">{subtitle}</p>}
    </div>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <NumberTicker value={value} className="block font-display text-[52px] font-bold leading-none" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}


function ContactList({ email, location, labels }: { email: string; location: string; labels: Dictionary['contact'] }) {
  const rows = [
    email && { label: labels.email, value: email, href: `mailto:${email}` },
    location && { label: labels.location, value: `${location} · ${labels.remote}` },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];
  return (
    <ul className="flex flex-col rounded-[20px] border border-line-soft bg-[rgb(22_22_26/0.62)]">
      {rows.map((r) => {
        const inner = (
          <>
            <span className="font-mono text-xs text-mute">{r.label}</span>
            <span className="flex min-w-0 items-center gap-1 truncate font-medium">
              {r.value}
              {r.href && <ArrowUpRight width={14} height={14} className="shrink-0" />}
            </span>
          </>
        );
        const cls = 'flex items-center justify-between gap-4 px-[22px] py-[18px]';
        return (
          <li key={r.label} className="border-b border-white/[0.06] last:border-0">
            {r.href ? (
              <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={`${cls} transition hover:text-cyan`}>
                {inner}
              </a>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

async function CurrentYear() {
  'use cache';
  cacheLife('days');
  return <>{new Date().getFullYear()}</>;
}

function ServicesSection({ lang, d }: { lang: Locale; d: Dictionary }) {
  return (
    <section id="servicios" className="scroll-mt-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading index="04" kicker={d.services.kicker} title={d.services.title} subtitle={d.services.subtitle} />
        <Link href={localePath(lang, '/servicios')} className="font-mono text-[13px] text-cyan hover:underline">
          {d.services.seeAll} →
        </Link>
      </div>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => {
          const t = s[lang];
          return (
            <li key={s.id}>
              <Link
                href={localePath(lang, `/servicios/${t.slug}`)}
                className="card flex h-full flex-col gap-3 rounded-[22px] p-6 transition hover:border-white/20"
              >
                <span className="font-mono text-xs text-cyan">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-xl font-semibold">{t.name}</h3>
                <p className="text-sm leading-relaxed text-body">{t.short}</p>
                <span className="mt-auto pt-2 text-sm font-semibold text-fg">{d.services.more} →</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
