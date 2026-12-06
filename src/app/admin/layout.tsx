import type { Metadata, Viewport } from 'next';
import { fontVars } from '../fonts';
import '../globals.css';

export const viewport: Viewport = { themeColor: '#0a0a0b', colorScheme: 'dark' };
export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default function AdminRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={fontVars}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
