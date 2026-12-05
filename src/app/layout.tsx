import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { getPortfolio } from '@/lib/data';
import { jsonLd, SITE_URL, siteDescription, siteSchema, siteTitle } from '@/lib/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

export const viewport: Viewport = { themeColor: '#0a0a0b', colorScheme: 'dark' };

export async function generateMetadata(): Promise<Metadata> {
  const { profile, technologies } = await getPortfolio();
  const title = siteTitle(profile);
  const description = siteDescription(profile);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${profile.full_name}` },
    description,
    applicationName: profile.full_name,
    authors: [{ name: profile.full_name, url: SITE_URL }],
    creator: profile.full_name,
    keywords: [
      profile.full_name,
      'desarrollador de software',
      'portafolio',
      'programador',
      ...(profile.location ? [`desarrollador ${profile.location}`] : []),
      ...technologies.filter((t) => t.level === 'domino').map((t) => t.name),
    ],
    alternates: { canonical: '/' },
    openGraph: {
      type: 'profile',
      locale: 'es_DO',
      url: '/',
      siteName: profile.full_name,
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
