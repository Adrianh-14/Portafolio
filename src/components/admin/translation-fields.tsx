'use client';

import { useState } from 'react';
import type { TranslationMap } from '@/lib/types';
import { Field, inputCls } from './ui';

export type TrField = { key: string; label: string; multiline?: boolean; es?: string };

const LANGS = [
  { code: 'en', name: 'Inglés' },
  { code: 'pt', name: 'Portugués' },
] as const;

/**
 * Campos de traducción (inglés / portugués). Si dejas uno vacío, la versión en
 * ese idioma muestra el texto en español.
 */
export function TranslationFields({ fields, values }: { fields: TrField[]; values?: TranslationMap | null }) {
  const [tab, setTab] = useState<'en' | 'pt'>('en');
  return (
    <div className="space-y-4">
      <div className="flex gap-2" role="tablist">
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            role="tab"
            aria-selected={tab === l.code}
            onClick={() => setTab(l.code)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${tab === l.code ? 'border-cyan bg-cyan/10 text-cyan' : 'border-line text-dim hover:text-fg'}`}
          >
            {l.name}
          </button>
        ))}
      </div>
      {LANGS.map((l) => (
        <div key={l.code} hidden={tab !== l.code} className="grid gap-4 sm:grid-cols-2">
          {fields.map((f) => {
            const props = {
              name: `tr.${l.code}.${f.key}`,
              defaultValue: values?.[l.code]?.[f.key] ?? '',
              placeholder: f.es ? `ES: ${f.es}` : '',
              className: inputCls,
            };
            return (
              <Field key={f.key} label={f.label} className={f.multiline ? 'sm:col-span-2' : ''}>
                {f.multiline ? <textarea rows={4} {...props} /> : <input {...props} />}
              </Field>
            );
          })}
        </div>
      ))}
    </div>
  );
}
