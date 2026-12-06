import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { getPortfolio } from '@/lib/data';
import { hasLocale, LOCALES, OG_LOCALE, pathsFor } from '@/lib/i18n/config';
import { localizePortfolio } from '@/lib/i18n/content';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { LEGAL_NAME, NAME_VARIANTS } from '@/lib/identity';
import { alternates, jsonLd, SITE_URL, siteSchema } from '@/lib/site';
import { fontVars } from '../fonts';
import '../globals.css';

export const viewport: Viewport = { themeColor: '#0a0a0b', colorScheme: 'dark' };

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const [{ profile, technologies }, d] = [await getPortfolio(), getDictionary(lang)];
  const { title, description } = d.meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${LEGAL_NAME}` },
    description,
    applicationName: LEGAL_NAME,
    authors: [{ name: LEGAL_NAME, url: SITE_URL }],
    creator: LEGAL_NAME,
    keywords: [...new Set([profile.full_name, ...NAME_VARIANTS]), ...d.meta.keywords, ...technologies.filter((t) => t.level === 'domino').map((t) => t.name)],
    alternates: alternates(lang, pathsFor(() => '/')),
    openGraph: {
      type: 'profile',
      firstName: 'Adrián Hendrix',
      lastName: 'de Jesús Rubio',
      username: 'adrianhendrixdev',
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      url: pathsFor(() => '/')[lang],
      siteName: `${LEGAL_NAME} · Adrian Hendrix Dev`,
      title,
      description,
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
    formatDetection: { telephone: false },
    other: { 'geo.region': 'DO-11', 'geo.placename': 'Higüey, La Altagracia', 'geo.position': '18.6152;-68.7076', ICBM: '18.6152, -68.7076' },
    ...(process.env.GOOGLE_SITE_VERIFICATION && { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }),
  };
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const portfolio = localizePortfolio(await getPortfolio(), lang);
  return (
    <html lang={lang} className={fontVars}>
      <body className="min-h-dvh font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteSchema(portfolio, lang)) }} />
        {children}
      </body>
    </html>
  );
}
