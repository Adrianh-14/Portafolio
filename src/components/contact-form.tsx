'use client';

import { useActionState } from 'react';
import { sendContact, type ContactState } from '@/app/_actions/contact';

const field =
  'w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm outline-none transition placeholder:text-dim/50 focus:border-cyan/60 focus:ring-2 focus:ring-cyan/20';

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, null);

  if (state?.ok) {
    return (
      <div className="grid min-h-72 place-items-center rounded-3xl border border-cyan/30 bg-cyan/5 p-8 text-center">
        <div>
          <p className="font-mono text-sm text-cyan">$ status: 200 OK</p>
          <p className="mt-3 font-display text-2xl font-bold">{state.message}</p>
        </div>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4 rounded-3xl border border-line bg-glass p-6 backdrop-blur sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-xs font-medium uppercase tracking-wider text-dim">Nombre</span>
          <input name="name" required minLength={2} className={field} placeholder="Tu nombre" />
        </label>
        <label className="space-y-2">
          <span className="text-xs font-medium uppercase tracking-wider text-dim">Correo</span>
          <input name="email" type="email" required className={field} placeholder="tu@correo.com" />
        </label>
      </div>
      <label className="block space-y-2">
        <span className="text-xs font-medium uppercase tracking-wider text-dim">Mensaje</span>
        <textarea name="message" required minLength={10} rows={5} className={field} placeholder="Cuéntame sobre tu proyecto..." />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state && !state.ok && <p className="text-sm text-red-400">{state.message}</p>}
      <button
        disabled={pending}
        className="w-full rounded-xl bg-gradient-to-r from-cyan to-violet px-6 py-3.5 font-semibold text-ink transition hover:opacity-90 disabled:opacity-50"
      >
        {pending ? 'Enviando...' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
