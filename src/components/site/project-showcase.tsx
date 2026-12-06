import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, GithubIcon } from '@/components/icons';
import { localePath, type Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { Project } from '@/lib/types';

const btn = 'inline-flex items-center gap-1.5 rounded-xl px-[18px] py-3 text-sm font-semibold transition';

/** Proyecto en formato "caso": capturas a un lado e info al otro (se alternan). */
export function ProjectShowcase({ project, index, lang }: { project: Project; index: number; lang: Locale }) {
  const t = getDictionary(lang).projects;
  const reverse = index % 2 === 1;
  const mobile = project.image_style === 'mobile';
  const kicker = [String(index + 1).padStart(2, '0'), ...project.tags.slice(0, 3)].join(' · ');
  const extraTags = project.tags.slice(3);

  return (
    <article className="card tilt grid grid-cols-1 gap-4 rounded-[28px] p-4 lg:grid-cols-12">
      <div className={`min-w-0 lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        {mobile ? <Phones project={project} alt={t.phoneAlt} /> : <BrowserShot project={project} alt={t.shotAlt} />}
      </div>
      <div className={`flex min-w-0 flex-col justify-center gap-[18px] p-3 sm:p-7 lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
        <span className="font-mono text-[13px] text-cyan">{kicker}</span>
        <h3 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-[40px] sm:leading-tight">{project.title}</h3>
        <p className="text-base leading-relaxed text-body">{project.summary}</p>
        {extraTags.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {extraTags.map((t) => (
              <li key={t} className="rounded-full bg-ink-2 px-3 py-1.5 text-[13px] text-body">
                {t}
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap gap-2.5">
          {project.live_url && (
            <a href={project.live_url} target="_blank" rel="noreferrer" className={`${btn} bg-fg text-ink hover:bg-cyan`}>
              {t.live} <ArrowUpRight width={14} height={14} />
            </a>
          )}
          {project.repo_url && (
            <a href={project.repo_url} target="_blank" rel="noreferrer" className={`${btn} border border-line hover:border-white/30`}>
              <GithubIcon width={14} height={14} /> {t.code}
            </a>
          )}
          <Link href={localePath(lang, `/proyectos/${project.slug}`)} className={`${btn} border border-line hover:border-white/30`}>
            {project.images.length > 1 ? t.screenshots(project.images.length) : t.fullCase}
          </Link>
        </div>
      </div>
    </article>
  );
}

function BrowserShot({ project, alt }: { project: Project; alt: (t: string) => string }) {
  const cover = project.images[0];
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-ink-2">
      <div className="flex gap-1.5 border-b border-line px-3.5 py-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2.5 rounded-full bg-[#3A3A3F]" />
        ))}
      </div>
      {cover ? (
        <Image src={cover} alt={alt(project.title)} width={1280} height={800} sizes="(min-width: 1024px) 680px, 100vw" className="block h-auto w-full" />
      ) : (
        <div className="grid aspect-[16/10] place-items-center font-display text-2xl text-faint">{project.title}</div>
      )}
    </div>
  );
}

function Phones({ project, alt }: { project: Project; alt: (t: string, i: number) => string }) {
  const shots = project.images.slice(0, 2);
  return (
    <div className="flex h-[340px] justify-center gap-3 overflow-hidden rounded-[20px] border border-line bg-ink-2 px-3 pt-6 sm:h-[460px] sm:gap-6 sm:px-6 sm:pt-9">
      {shots.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={alt(project.title, i + 1)}
          width={420}
          height={900}
          sizes="210px"
          className={`h-auto w-[44%] max-w-[210px] self-start rounded-t-3xl border-[6px] border-b-0 border-line ${i === 1 ? 'mt-12' : ''}`}
        />
      ))}
    </div>
  );
}
