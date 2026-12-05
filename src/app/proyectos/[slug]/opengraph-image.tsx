import { ImageResponse } from 'next/og';
import { OG_SIZE, OgCard } from '@/components/og/og-card';
import { getPortfolio, getProjectBySlug } from '@/lib/data';

export const alt = 'Proyecto del portafolio';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const [{ profile }, project] = await Promise.all([getPortfolio(), getProjectBySlug((await params).slug)]);
  return new ImageResponse(
    <OgCard
      kicker="proyecto"
      title={project?.title ?? profile.full_name}
      subtitle={project?.summary}
      tags={project?.tags}
      footer={`por ${profile.full_name}`}
    />,
    size,
  );
}
