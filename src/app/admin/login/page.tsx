import type { Metadata } from 'next';
import { isSupabaseConfigured } from '@/lib/env';
import { LoginForm } from './login-form';

export const metadata: Metadata = { title: 'Admin', robots: { index: false } };

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh place-items-center px-5">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-mesh" />
      <div className="w-full max-w-sm space-y-6 rounded-3xl border border-line bg-ink-2/80 p-8 backdrop-blur">
        <div>
          <p className="font-mono text-xs text-cyan">$ sudo admin</p>
          <h1 className="mt-2 font-display text-2xl font-bold">Panel del portafolio</h1>
        </div>
        {isSupabaseConfigured ? (
          <LoginForm />
        ) : (
          <p className="text-sm text-dim">
            Falta conectar Supabase. Agrega <code className="text-cyan">NEXT_PUBLIC_SUPABASE_URL</code> y{' '}
            <code className="text-cyan">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> en Vercel.
          </p>
        )}
      </div>
    </main>
  );
}
