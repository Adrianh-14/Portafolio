import type { Metadata } from 'next';
import Link from 'next/link';
import { fontVars } from './fonts';
import './globals.css';

export const metadata: Metadata = { title: 'Página no encontrada · Page not found', robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="es" className={fontVars}>
      <body className="grid min-h-dvh place-items-center px-5 font-sans">
        <main className="space-y-4 text-center">
          <p className="font-mono text-sm text-cyan">$ status: 404</p>
          <h1 className="font-display text-4xl font-bold">Página no encontrada</h1>
          <p className="text-dim">Page not found · Página não encontrada</p>
          <nav className="flex justify-center gap-4 text-sm">
            <Link href="/" className="text-cyan hover:underline">Inicio</Link>
            <Link href="/en" className="text-cyan hover:underline">Home</Link>
            <Link href="/pt" className="text-cyan hover:underline">Início</Link>
          </nav>
        </main>
      </body>
    </html>
  );
}
