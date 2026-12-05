'use client';

import { useOptimistic, useState, useTransition } from 'react';
import { deleteMessage, markMessageRead } from '@/app/admin/actions';
import type { ContactMessage } from '@/lib/types';

const fmt = new Intl.DateTimeFormat('es-DO', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Santo_Domingo' });

const PRIORITY_CLS: Record<string, string> = {
  Urgente: 'border-[#FF7A45]/50 bg-[#FF7A45]/15 text-[#FF9C70]',
  Alta: 'border-amber-400/40 bg-amber-400/10 text-amber-300',
  Media: 'border-line bg-white/5 text-fg',
  Baja: 'border-line bg-transparent text-dim',
};

type Filter = 'todas' | 'sin-leer';

/** Número para wa.me: solo dígitos; los de 10 dígitos (809/829/849) se asumen de RD y llevan el 1 delante. */
function whatsapp(phone: string) {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 ? `1${digits}` : digits;
}

export function MessageList({ messages }: { messages: ContactMessage[] }) {
  const [, start] = useTransition();
  const [items, setItems] = useOptimistic(messages);
  const [filter, setFilter] = useState<Filter>('todas');
  const unread = items.filter((m) => !m.read).length;
  const shown = filter === 'sin-leer' ? items.filter((m) => !m.read) : items;

  if (!items.length)
    return (
      <p className="rounded-2xl border border-dashed border-line p-10 text-center text-dim">
        Todavía no hay solicitudes. Cuando alguien llene el formulario de contacto, aparecerá aquí.
      </p>
    );

  const toggleRead = (m: ContactMessage) =>
    start(async () => {
      setItems(items.map((x) => (x.id === m.id ? { ...x, read: !m.read } : x)));
      await markMessageRead(m.id, !m.read);
    });

  return (
    <div className="space-y-4">
      <div className="flex gap-2 text-sm">
        {(
          [
            ['todas', `Todas (${items.length})`],
            ['sin-leer', `Sin leer (${unread})`],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            className={`rounded-full border px-4 py-1.5 ${filter === k ? 'border-fg bg-fg text-ink' : 'border-line text-dim hover:text-fg'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="space-y-3">
        {shown.map((m) => (
          <li key={m.id} className={`rounded-2xl border p-5 ${m.read ? 'border-line bg-glass' : 'border-cyan/40 bg-cyan/5'}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 font-semibold">
                  {!m.read && <span className="size-2 rounded-full bg-cyan" aria-label="Sin leer" />}
                  {m.name}
                </p>
                <div className="flex flex-wrap gap-x-4 text-sm">
                  <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: tu proyecto')}`} className="text-cyan hover:underline">
                    {m.email}
                  </a>
                  {m.phone && (
                    <a href={`tel:${m.phone.replace(/[^\d+]/g, '')}`} className="text-fg/80 hover:underline">
                      {m.phone}
                    </a>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {m.priority && <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${PRIORITY_CLS[m.priority] ?? PRIORITY_CLS.Media}`}>{m.priority}</span>}
                <span className="text-xs text-dim">{fmt.format(new Date(m.created_at))}</span>
              </div>
            </div>

            {(m.project_types.length > 0 || m.budget || m.timeline) && (
              <dl className="mt-4 grid gap-3 rounded-xl border border-line bg-ink/40 p-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-dim">Necesita</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {m.project_types.length
                      ? m.project_types.map((t) => (
                          <span key={t} className="rounded-full bg-white/5 px-2 py-0.5 text-xs">
                            {t}
                          </span>
                        ))
                      : '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-dim">Presupuesto</dt>
                  <dd className="mt-1 font-medium">{m.budget || '—'}</dd>
                </div>
                <div>
                  <dt className="text-xs text-dim">Plazo</dt>
                  <dd className="mt-1 font-medium">{m.timeline || '—'}</dd>
                </div>
              </dl>
            )}

            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-fg/85">{m.message}</p>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <a
                href={`mailto:${m.email}?subject=${encodeURIComponent('Re: tu proyecto')}`}
                onClick={() => !m.read && toggleRead(m)}
                className="rounded-lg bg-fg px-3 py-1.5 font-semibold text-ink hover:bg-cyan"
              >
                Responder por correo
              </a>
              {m.phone && (
                <a
                  href={`https://wa.me/${whatsapp(m.phone)}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => !m.read && toggleRead(m)}
                  className="rounded-lg border border-[#25D366]/40 px-3 py-1.5 font-semibold text-[#25D366] hover:bg-[#25D366]/10"
                >
                  WhatsApp
                </a>
              )}
              <button onClick={() => toggleRead(m)} className="rounded-lg border border-line px-3 py-1.5 text-dim hover:text-fg">
                {m.read ? 'Marcar como no leída' : 'Marcar como leída'}
              </button>
              <button
                onClick={() => {
                  if (!window.confirm('¿Eliminar esta solicitud?')) return;
                  start(async () => {
                    setItems(items.filter((x) => x.id !== m.id));
                    await deleteMessage(m.id);
                  });
                }}
                className="rounded-lg px-3 py-1.5 text-red-400 hover:bg-red-500/10"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
