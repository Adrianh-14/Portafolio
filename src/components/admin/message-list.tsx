'use client';

import { useOptimistic, useTransition } from 'react';
import { deleteMessage, markMessageRead } from '@/app/admin/actions';
import type { ContactMessage } from '@/lib/types';

const fmt = new Intl.DateTimeFormat('es-DO', { dateStyle: 'medium', timeStyle: 'short' });

export function MessageList({ messages }: { messages: ContactMessage[] }) {
  const [, start] = useTransition();
  const [items, setItems] = useOptimistic(messages);

  if (!items.length) return <p className="rounded-2xl border border-dashed border-line p-10 text-center text-dim">Todavía no hay mensajes.</p>;

  return (
    <ul className="space-y-3">
      {items.map((m) => (
        <li key={m.id} className={`rounded-2xl border p-5 ${m.read ? 'border-line bg-glass' : 'border-cyan/30 bg-cyan/5'}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-semibold">
              {m.name}{' '}
              <a href={`mailto:${m.email}?subject=Re: tu mensaje en mi portafolio`} className="text-sm font-normal text-cyan hover:underline">
                {m.email}
              </a>
            </p>
            <span className="text-xs text-dim">{fmt.format(new Date(m.created_at))}</span>
          </div>
          <p className="mt-3 whitespace-pre-line text-sm text-fg/85">{m.message}</p>
          <div className="mt-4 flex gap-2 text-xs">
            <button
              onClick={() =>
                start(async () => {
                  setItems(items.map((x) => (x.id === m.id ? { ...x, read: !m.read } : x)));
                  await markMessageRead(m.id, !m.read);
                })
              }
              className="rounded-lg border border-line px-3 py-1.5 text-dim hover:text-fg"
            >
              {m.read ? 'Marcar como no leído' : 'Marcar como leído'}
            </button>
            <button
              onClick={() => {
                if (!window.confirm('¿Eliminar este mensaje?')) return;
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
  );
}
