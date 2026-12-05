'use client';

import confetti from 'canvas-confetti';
import { startTransition, useActionState, useEffect, useState, type FormEvent } from 'react';
import { sendContact, type ContactState } from '@/app/_actions/contact';
import { BUDGETS, PRIORITIES, PROJECT_TYPES, TIMELINES } from '@/lib/contact-options';

const field =
  'w-full rounded-xl border border-line bg-[rgb(8_8_10/0.7)] p-3.5 text-[15px] text-fg outline-none transition placeholder:text-faint focus:border-cyan/60 focus:ring-2 focus:ring-cyan/20';
const label = 'flex flex-col gap-2 text-[13px] text-dim';

function celebrate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#3EE6F0', '#EDEDE8', '#A78BFA', '#C6F432'];
  confetti({ particleCount: 90, spread: 75, origin: { y: 0.7 }, colors });
  setTimeout(() => confetti({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, colors }), 180);
  setTimeout(() => confetti({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, colors }), 300);
}

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, null);
  const [types, setTypes] = useState<string[]>(['Sitio web']);
  const [priority, setPriority] = useState<string>('Media');

  useEffect(() => {
    if (state?.ok) celebrate();
  }, [state]);

  if (state?.ok) {
    return (
      <div className="card grid min-h-[420px] place-items-center rounded-[28px] p-8 text-center">
        <div className="space-y-3">
          <p className="font-mono text-sm text-cyan">$ status: 200 OK</p>
          <p className="font-display text-3xl font-bold">{state.message}</p>
          <p className="text-sm text-mute">Revisaré tu solicitud y te contacto por correo o WhatsApp.</p>
        </div>
      </div>
    );
  }

  // Enviamos a mano para que el formulario no se vacíe si hay un error.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };

  const toggle = (t: string) => setTypes((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  return (
    <form onSubmit={onSubmit} className="card flex flex-col gap-5 rounded-[28px] p-[22px] sm:p-8">
      <label className={label}>
        Nombre
        <input name="name" required minLength={2} autoComplete="name" placeholder="Tu nombre" className={field} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={label}>
          Correo
          <input name="email" type="email" required autoComplete="email" placeholder="tu@correo.com" className={field} />
        </label>
        <label className={label}>
          Teléfono / WhatsApp
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            pattern="\+?[0-9\s\(\)\.\-]{7,20}"
            title="Solo números, espacios, guiones o + (ej. 809-555-1234)"
            placeholder="809-555-1234"
            className={field}
          />
        </label>
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-[13px] text-dim">
          ¿Qué necesitas? <span className="text-[#6B6B66]">(marca todas las que apliquen)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {PROJECT_TYPES.map((t) => {
            const on = types.includes(t);
            return (
              <label
                key={t}
                className={`flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2.5 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyan/40 ${on ? 'border-cyan bg-cyan/[0.08]' : 'border-line hover:border-white/30'}`}
              >
                <input type="checkbox" name="project_types" value={t} checked={on} onChange={() => toggle(t)} className="sr-only" />
                <span className={`inline-block size-3.5 rounded border-[1.5px] ${on ? 'border-cyan bg-cyan' : 'border-line'}`} />
                {t}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className={label}>
          Presupuesto (USD)
          <select name="budget" required defaultValue="" className={field}>
            <option value="" disabled>
              Selecciona un rango
            </option>
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          ¿Para cuándo lo necesitas?
          <select name="timeline" required defaultValue="" className={field}>
            <option value="" disabled>
              Selecciona un plazo
            </option>
            {TIMELINES.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
      </div>

      <fieldset>
        <legend className="mb-2.5 text-[13px] text-dim">Prioridad</legend>
        <div className="grid grid-cols-4 gap-1.5 rounded-[14px] border border-line bg-[rgb(8_8_10/0.7)] p-[5px]">
          {PRIORITIES.map((p) => {
            const on = priority === p;
            return (
              <label
                key={p}
                className={`cursor-pointer rounded-[10px] px-1.5 py-[11px] text-center text-sm font-semibold transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyan/40 ${on ? (p === 'Urgente' ? 'bg-[#FF7A45] text-ink' : 'bg-fg text-ink') : 'text-dim hover:text-fg'}`}
              >
                <input type="radio" name="priority" value={p} checked={on} onChange={() => setPriority(p)} className="sr-only" />
                {p}
              </label>
            );
          })}
        </div>
      </fieldset>

      <label className={label}>
        Cuéntame del proyecto
        <textarea
          name="message"
          required
          minLength={10}
          rows={4}
          placeholder="¿Qué quieres construir, para quién y qué problema resuelve?"
          className={`${field} resize-y`}
        />
      </label>

      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state && !state.ok && (
        <p role="alert" className="text-sm text-red-400">
          {state.message}
        </p>
      )}
      <button disabled={pending} className="shimmer rounded-[14px] bg-cyan p-4 text-[15px] font-semibold text-ink transition hover:brightness-110 disabled:opacity-60">
        {pending ? 'Enviando…' : 'Enviar solicitud'}
      </button>
      <p className="text-center font-mono text-xs text-mute">Tu solicitud me llega directo al panel.</p>
    </form>
  );
}
