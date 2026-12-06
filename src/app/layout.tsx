import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { getPortfolio } from '@/lib/data';
import { LEGAL_NAME, LOCAL_KEYWORDS, NAME_VARIANTS } from '@/lib/identity';
import { jsonLd, SITE_URL, siteDescription, siteSchema, siteTitle } from '@/lib/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

export const viewport: Viewport = { themeColor: '#0a0a0b', colorScheme: 'dark' };

export async function generateMetadata(): Promise<Metadata> {
  const { profile, technologies } = await getPortfolio();
  const title = siteTitle();
  const description = siteDescription(profile);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${LEGAL_NAME}` },
    description,
    applicationName: LEGAL_NAME,
    authors: [{ name: LEGAL_NAME, url: SITE_URL }],
    creator: LEGAL_NAME,
    keywords: [
      ...new Set([profile.full_name, ...NAME_VARIANTS]),
      'desarrollador full stack',
      'ingeniero de software',
      'portafolio',
      ...LOCAL_KEYWORDS,
      ...technologies.filter((t) => t.level === 'domino').map((t) => t.name),
    ],
    alternates: { canonical: '/' },
    openGraph: {
      type: 'profile',
      firstName: 'Adrián Hendrix',
      lastName: 'de Jesús Rubio',
      username: 'adrianhendrixdev',
      locale: 'es_DO',
      url: '/',
      siteName: `${LEGAL_NAME} · Adrian Hendrix Dev`,
      title,
      description,
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
    formatDetection: { telephone: false },
    ...(process.env.GOOGLE_SITE_VERIFICATION && { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }),
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const portfolio = await getPortfolio();
  return (
    <html lang="es" className={`${inter.variable} ${grotesk.variable} ${mono.variable}`}>
      <body className="min-h-dvh font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteSchema(portfolio)) }} />
        {children}
      </body>
    </html>
  );
}
