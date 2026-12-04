import { ContactForm } from '@/components/contact-form';
import { DownloadIcon, MailIcon, PinIcon } from '@/components/icons';
import { ProjectCard } from '@/components/project-card';
import { SiteNav } from '@/components/site-nav';
import { SocialLinks } from '@/components/socials';
import { TechMarquee } from '@/components/tech-marquee';
import { TechOrbit } from '@/components/tech-orbit';
import { cacheLife } from 'next/cache';
import { getPortfolio } from '@/lib/data';

export default async function Home() {
  const { profile, projects, technologies } = await getPortfolio();
  const mastered = technologies.filter((t) => t.level === 'domino');
  const learning = technologies.filter((t) => t.level === 'aprendiendo');

  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-mesh" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid" />
      <SiteNav name={profile.full_name} />

      <main className="mx-auto max-w-6xl px-5">
        {/* HERO */}
        <section id="inicio" className="grid min-h-[min(100svh,960px)] items-center gap-12 pb-16 pt-32 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-8">
            {profile.available && profile.badge && (
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/5 px-4 py-1.5 text-xs font-medium text-cyan">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-cyan" />
                </span>
                {profile.badge}
              </span>
            )}
            <div className="space-y-3">
              <p className="font-mono text-sm text-dim">
                {'// '}
                {profile.full_name} · {profile.role}
              </p>
              <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                {profile.hero_title}
                <br />
                <span className="text-gradient">{profile.hero_highlight}</span>
              </h1>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-dim">{profile.bio}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#proyectos" className="rounded-xl bg-fg px-6 py-3 text-sm font-semibold text-ink transition hover:bg-cyan">
                Ver proyectos
              </a>
              <a href="#contacto" className="rounded-xl border border-line px-6 py-3 text-sm font-semibold transition hover:border-white/30">
                Contactar
              </a>
              {profile.cv_url && (
                <a href={profile.cv_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-3 text-sm text-dim transition hover:text-cyan">
                  <DownloadIcon width={16} height={16} /> Descargar CV
                </a>
              )}
            </div>
            <SocialLinks socials={profile.socials} />
          </div>
          <TechOrbit technologies={technologies} avatarUrl={profile.avatar_url} name={profile.full_name} />
        </section>

        {/* SOBRE MÍ */}
        <section id="sobre-mi" className="scroll-mt-28 py-20">
          <div className="grid gap-10 rounded-3xl border border-line bg-glass p-8 backdrop-blur sm:p-12 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="font-mono text-sm text-cyan">01 / sobre mí</p>
              <h2 className="mt-3 font-display text-3xl font-bold">Quién soy</h2>
            </div>
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-fg/90">{profile.about}</p>
              <dl className="grid grid-cols-3 gap-4 border-t border-line pt-6">
                <Stat value={projects.length} label="Proyectos" />
                <Stat value={mastered.length} label="Tecnologías" />
                <Stat value={learning.length} label="Aprendiendo" />
              </dl>
            </div>
          </div>
        </section>

        {/* STACK */}
        <section id="stack" className="scroll-mt-28 py-20">
          <SectionHeader index="02" kicker="stack" title={profile.stack_title} subtitle={profile.stack_subtitle} />
          <div className="mt-12 space-y-8">
            <TechMarquee items={mastered} label="Domino" accent="cyan" />
            <TechMarquee items={learning} label="Aprendiendo" accent="violet" reverse />
          </div>
        </section>

        {/* PROYECTOS */}
        <section id="proyectos" className="scroll-mt-28 py-20">
          <SectionHeader index="03" kicker="proyectos" title={profile.projects_title} subtitle={profile.projects_subtitle} />
          {projects.length ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {projects.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          ) : (
            <p className="mt-12 text-dim">Pronto habrá proyectos aquí.</p>
          )}
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="scroll-mt-28 py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-8">
              <SectionHeader index="04" kicker="contacto" title={profile.contact_title} subtitle={profile.contact_subtitle} />
              <div className="overflow-hidden rounded-2xl border border-line bg-ink-2 font-mono text-sm">
                <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                  <span className="size-3 rounded-full bg-[#ff5f57]" />
                  <span className="size-3 rounded-full bg-[#febc2e]" />
                  <span className="size-3 rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-xs text-dim/60">bash — contact.sh</span>
                </div>
                <div className="space-y-2 p-5 text-dim">
                  <p>&gt; status: <span className="text-[#28c840]">online</span></p>
                  {profile.email && (
                    <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-fg transition hover:text-cyan">
                      <MailIcon width={16} height={16} /> {profile.email}
                    </a>
                  )}
                  {profile.location && (
                    <p className="flex items-center gap-2">
                      <PinIcon width={16} height={16} /> {profile.location}
                    </p>
                  )}
                </div>
              </div>
              <SocialLinks socials={profile.socials} />
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="mt-10 border-t border-line px-5 py-10 text-center text-xs text-dim">
        © <CurrentYear /> {profile.full_name}. Hecho con código y café.
      </footer>
    </>
  );
}

function SectionHeader({ index, kicker, title, subtitle }: { index: string; kicker: string; title: string; subtitle: string }) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="font-mono text-sm text-cyan">
        {index} / {kicker}
      </p>
      <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {subtitle && <p className="text-lg text-dim">{subtitle}</p>}
    </div>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-dim">{label}</dt>
      <dd className="mt-1 font-display text-4xl font-bold">{value}</dd>
    </div>
  );
}

async function CurrentYear() {
  'use cache';
  cacheLife('days');
  return <>{new Date().getFullYear()}</>;
}
