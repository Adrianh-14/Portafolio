import { ImageResponse } from 'next/og';
import { OG_SIZE, OgCard } from '@/components/og/og-card';
import { getPortfolio } from '@/lib/data';
import { primaryRole, SITE_URL } from '@/lib/site';

export const alt = 'Portafolio de desarrollo de software';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  const { profile } = await getPortfolio();
  return new ImageResponse(
    <OgCard
      kicker={['portafolio', profile.location].filter(Boolean).join(' · ')}
      title={profile.full_name}
      subtitle={profile.bio || primaryRole(profile.role)}
      footer={SITE_URL.replace(/^https?:\/\//, '')}
    />,
    size,
  );
}
