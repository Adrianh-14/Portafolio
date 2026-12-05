import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ProjectGallery } from '@/components/project-gallery';
import { ArrowLeft, ArrowUpRight, GithubIcon } from '@/components/icons';
import { getPortfolio, getProjectBySlug } from '@/lib/data';
import { jsonLd, projectSchema } from '@/lib/site';

export async function generateStaticParams() {
  const { projects } = await getPortfolio();
  // Con Cache Components debe devolver al menos un valor.
  return projects.length ? projects.map((p) => ({ slug: p.slug })) : [{ slug: 'proyecto' }];
}

export async function generateMetadata({ params }: PageProps<'/proyectos/[slug]'>): Promise<Metadata> {
  const [{ profile }, project] = await Promise.all([getPortfolio(), getProjectBySlug((await params).slug)]);
  if (!project) return { title: 'Proyecto no encontrado', robots: { index: false } };
  const title = `${project.title}${project.tags.length ? ` · ${project.tags.slice(0, 2).join(', ')}` : ''}`;
  const url = `/proyectos/${project.slug}`;
  return {
    title,
    description: project.summary,
    keywords: [project.title, ...project.tags],
    alternates: { canonical: url },
    openGraph: { type: 'article', locale: 'es_DO', siteName: profile.full_name, authors: [profile.full_name], url, title: project.title, description: project.summary },
    twitter: { card: 'summary_large_image', title: project.title, description: project.summary },
  };
}

export default function ProjectPage({ params }: PageProps<'/proyectos/[slug]'>) {
  return (
    <>
      <main className="mx-auto max-w-6xl px-5 py-12">
        <Link href="/#proyectos" className="inline-flex items-center gap-2 text-sm text-dim transition hover:text-fg">
          <ArrowLeft width={16} height={16} /> Volver a proyectos
        </Link>
        <Suspense fallback={<div className="mt-10 h-96 animate-pulse rounded-3xl bg-glass" />}>
          <ProjectDetail params={params} />
        </Suspense>
      </main>
    </>
  );
}

async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const project = await getProjectBySlug((await params).slug);
  if (!project) notFound();

  return (
    <article className="mt-10 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(projectSchema(project)) }} />
      <header className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-end">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full border border-cyan/20 bg-cyan/5 px-3 py-1 text-xs font-medium text-cyan">
                {t}
              </span>
            ))}
          </div>
          <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">{project.title}</h1>
          <p className="max-w-2xl text-lg text-dim">{project.summary}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          {project.live_url && (
            <a href={project.live_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-ink transition hover:bg-cyan">
              Ver en vivo <ArrowUpRight width={16} height={16} />
            </a>
          )}
          {project.repo_url && (
            <a href={project.repo_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-semibold transition hover:border-white/30">
              <GithubIcon width={16} height={16} /> Código
            </a>
          )}
        </div>
      </header>

      {project.images.length > 0 && <ProjectGallery images={project.images} title={project.title} />}

      {project.description && project.description !== project.summary && (
        <div className="max-w-3xl space-y-4 whitespace-pre-line text-lg leading-relaxed text-fg/85">{project.description}</div>
      )}
    </article>
  );
}
