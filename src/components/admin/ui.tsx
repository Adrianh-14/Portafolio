'use client';

import { startTransition, useActionState, type FormEvent } from 'react';
import { useFormStatus } from 'react-dom';
import type { FormState } from '@/app/admin/actions';

export const inputCls =
  'w-full rounded-xl border border-line bg-ink/60 px-3.5 py-2.5 text-sm outline-none transition placeholder:text-dim/50 focus:border-cyan/60 focus:ring-2 focus:ring-cyan/20';

export function Field({
  label,
  hint,
  children,
  className = '',
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block space-y-1.5 ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-dim">{label}</span>
      {children}
      {hint && <span className="block text-xs text-dim/70">{hint}</span>}
    </label>
  );
}

/**
 * Como useActionState, pero sin el reinicio automático del formulario de React 19:
 * si hay un error de validación no se pierde lo que escribiste.
 */
export function useFormAction(fn: (prev: FormState, form: FormData) => Promise<FormState>) {
  const [state, action, pending] = useActionState<FormState, FormData>(fn, null);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };
  return { state, onSubmit, pending };
}

export function SubmitButton({
  children,
  className = '',
  pending: pendingProp,
}: {
  children: React.ReactNode;
  className?: string;
  pending?: boolean;
}) {
  const status = useFormStatus();
  const pending = pendingProp ?? status.pending;
  return (
    <button
      disabled={pending}
      className={`rounded-xl bg-gradient-to-r from-cyan to-violet px-5 py-2.5 text-sm font-semibold text-ink transition hover:opacity-90 disabled:opacity-50 ${className}`}
    >
      {pending ? 'Guardando...' : children}
    </button>
  );
}

export function FormMessage({ state }: { state: FormState }) {
  if (!state) return null;
  return (
    <p
      role="status"
      className={`rounded-xl border px-4 py-2.5 text-sm ${state.ok ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' : 'border-red-500/30 bg-red-500/10 text-red-300'}`}
    >
      {state.message}
    </p>
  );
}

export function Card({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-5 rounded-2xl border border-line bg-glass p-6">
      <div>
        <h2 className="font-display text-lg font-bold">{title}</h2>
        {description && <p className="mt-1 text-sm text-dim">{description}</p>}
      </div>
      {children}
    </section>
  );
}

export function Toggle({ name, defaultChecked, label }: { name: string; defaultChecked?: boolean; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="relative h-6 w-11 rounded-full bg-white/10 transition peer-checked:bg-cyan/70 after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
      {label}
    </label>
  );
}
