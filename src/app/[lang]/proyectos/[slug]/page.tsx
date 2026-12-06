import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ProjectGallery } from '@/components/project-gallery';
import { ArrowLeft, ArrowUpRight, GithubIcon } from '@/components/icons';
import { LangSwitcher } from '@/components/lang-switcher';
import { getPortfolio, getProjectBySlug } from '@/lib/data';
import { hasLocale, localePath, OG_LOCALE, pathsFor } from '@/lib/i18n/config';
import { localizeProject } from '@/lib/i18n/content';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { LEGAL_NAME } from '@/lib/identity';
import { alternates, jsonLd, projectSchema } from '@/lib/site';

export async function generateStaticParams() {
  const { projects } = await getPortfolio();
  // Con Cache Components debe devolver al menos un valor.
  return projects.length ? projects.map((p) => ({ slug: p.slug })) : [{ slug: 'proyecto' }];
}

export async function generateMetadata({ params }: PageProps<'/[lang]/proyectos/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const raw = await getProjectBySlug(slug);
  if (!raw) return { title: getDictionary(lang).projects.notFound, robots: { index: false } };
  const project = localizeProject(raw, lang);
  const title = `${project.title}${project.tags.length ? ` · ${project.tags.slice(0, 2).join(', ')}` : ''}`;
  const paths = pathsFor(() => `/proyectos/${project.slug}`);
  return {
    title,
    description: project.summary,
    keywords: [project.title, ...project.tags],
    alternates: alternates(lang, paths),
    openGraph: { type: 'article', locale: OG_LOCALE[lang], siteName: LEGAL_NAME, authors: [LEGAL_NAME], url: paths[lang], title: project.title, description: project.summary },
    twitter: { card: 'summary_large_image', title: project.title, description: project.summary },
  };
}

export default function ProjectPage({ params }: PageProps<'/[lang]/proyectos/[slug]'>) {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <Suspense fallback={<div className="mt-10 h-96 animate-pulse rounded-3xl bg-glass" />}>
        <ProjectDetail params={params} />
      </Suspense>
    </main>
  );
}

async function ProjectDetail({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const raw = await getProjectBySlug(slug);
  if (!raw) notFound();
  const project = localizeProject(raw, lang);
  const d = getDictionary(lang);
  const t = d.projects;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href={localePath(lang, '/#proyectos')} className="inline-flex items-center gap-2 text-sm text-dim transition hover:text-fg">
          <ArrowLeft width={16} height={16} /> {t.back}
        </Link>
        <LangSwitcher current={lang} paths={pathsFor(() => `/proyectos/${slug}`)} label={d.nav.language} />
      </div>
    <article className="mt-10 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(projectSchema(project, lang)) }} />
      <header className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-end">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-cyan/20 bg-cyan/5 px-3 py-1 text-xs font-medium text-cyan">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">{project.title}</h1>
          <p className="max-w-2xl text-lg text-dim">{project.summary}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          {project.live_url && (
            <a href={project.live_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-ink transition hover:bg-cyan">
              {t.live} <ArrowUpRight width={16} height={16} />
            </a>
          )}
          {project.repo_url && (
            <a href={project.repo_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-semibold transition hover:border-white/30">
              <GithubIcon width={16} height={16} /> {t.code}
            </a>
          )}
        </div>
      </header>

      {project.images.length > 0 && <ProjectGallery images={project.images} title={project.title} />}

      {project.description && project.description !== project.summary && (
        <div className="max-w-3xl space-y-4 whitespace-pre-line text-lg leading-relaxed text-fg/85">{project.description}</div>
      )}
    </article>
    </>
  );
}
