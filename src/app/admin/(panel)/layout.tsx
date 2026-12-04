import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { signOut } from '@/app/admin/actions';
import { AdminNav } from '@/components/admin/admin-nav';

export const metadata: Metadata = { title: 'Admin', robots: { index: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-line bg-ink-2 p-4 lg:sticky lg:top-0 lg:h-dvh lg:border-b-0 lg:border-r lg:p-6">
        <div className="flex items-center justify-between lg:block">
          <Link href="/admin" className="font-display text-sm font-bold uppercase tracking-[0.18em]">
            Admin<span className="text-cyan">.</span>
          </Link>
          <Link href="/" target="_blank" className="text-xs text-dim hover:text-cyan lg:mt-2 lg:block">
            Ver sitio ↗
          </Link>
        </div>
        <Suspense fallback={<div className="mt-4 h-40 lg:mt-10" />}>
          <AdminNav />
        </Suspense>
        <form action={signOut} className="mt-4 lg:absolute lg:bottom-6">
          <button className="text-sm text-dim transition hover:text-red-400">Cerrar sesión</button>
        </form>
      </aside>
      <main className="mx-auto w-full max-w-5xl p-5 lg:p-10">{children}</main>
    </div>
  );
}
