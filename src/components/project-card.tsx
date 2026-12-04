import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/types';
import { ArrowUpRight, GithubIcon } from './icons';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cover = project.images[0];
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-glass transition duration-500 hover:-translate-y-1 hover:border-white/20">
      <Link href={`/proyectos/${project.slug}`} className="absolute inset-0 z-10" aria-label={`Ver ${project.title}`} />
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-ink-2">
        {cover ? (
          <>
            {/* Fondo difuminado para que capturas verticales (móvil) también luzcan bien */}
            <Image src={cover} alt="" aria-hidden fill sizes="64px" className="scale-125 object-cover opacity-50 blur-2xl" />
            <Image
              src={cover}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-contain p-4 drop-shadow-2xl transition duration-700 group-hover:scale-[1.04]"
            />
          </>
        ) : (
          <div className="grid size-full place-items-center font-display text-3xl text-dim/40">{project.title}</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink/70 px-3 py-1 font-mono text-[11px] text-dim backdrop-blur">
          {String(index + 1).padStart(2, '0')}
        </span>
        {project.images.length > 1 && (
          <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-ink/70 px-3 py-1 text-[11px] text-dim backdrop-blur">
            {project.images.length} capturas
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full border border-cyan/20 bg-cyan/5 px-2.5 py-0.5 text-[11px] font-medium text-cyan">
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-bold">{project.title}</h3>
          <ArrowUpRight className="mt-1 shrink-0 text-dim transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" />
        </div>
        <p className="text-sm leading-relaxed text-dim">{project.summary}</p>
        {(project.live_url || project.repo_url) && (
          <div className="relative z-20 mt-auto flex gap-2 pt-2">
            {project.live_url && (
              <a href={project.live_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl bg-fg px-3.5 py-2 text-xs font-semibold text-ink transition hover:bg-cyan">
                Ver en vivo <ArrowUpRight width={14} height={14} />
              </a>
            )}
            {project.repo_url && (
              <a href={project.repo_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3.5 py-2 text-xs font-semibold transition hover:border-white/30">
                <GithubIcon width={14} height={14} /> Código
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
