import { ImageResponse } from 'next/og';
import { OG_SIZE, OgCard } from '@/components/og/og-card';
import { hasLocale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { LEGAL_NAME } from '@/lib/identity';
import { SITE_URL } from '@/lib/site';

export const alt = 'Adrián Hendrix de Jesús Rubio · Full stack developer';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const d = getDictionary(hasLocale(raw) ? raw : 'es').meta;
  return new ImageResponse(
    <OgCard kicker={`${d.role} · Higüey · Punta Cana`} title={LEGAL_NAME} subtitle={d.areas} footer={SITE_URL.replace(/^https?:\/\//, '')} />,
    size,
  );
}
