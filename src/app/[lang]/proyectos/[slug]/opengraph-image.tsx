import { ImageResponse } from 'next/og';
import { OG_SIZE, OgCard } from '@/components/og/og-card';
import { getProjectBySlug } from '@/lib/data';
import { hasLocale } from '@/lib/i18n/config';
import { localizeProject } from '@/lib/i18n/content';
import { LEGAL_NAME } from '@/lib/identity';

export const alt = 'Proyecto del portafolio · Portfolio project';
export const size = OG_SIZE;
export const contentType = 'image/png';

const KICKER = { es: 'proyecto', en: 'project', pt: 'projeto' } as const;
const BY = { es: 'por', en: 'by', pt: 'por' } as const;

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: raw, slug } = await params;
  const lang = hasLocale(raw) ? raw : 'es';
  const found = await getProjectBySlug(slug);
  const project = found ? localizeProject(found, lang) : null;
  return new ImageResponse(
    <OgCard
      kicker={KICKER[lang]}
      title={project?.title ?? LEGAL_NAME}
      subtitle={project?.summary}
      tags={project?.tags}
      footer={`${BY[lang]} ${LEGAL_NAME}`}
    />,
    size,
  );
}
