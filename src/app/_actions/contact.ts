'use server';

import { z } from 'zod';
import { BUDGETS, PRIORITIES, PROJECT_TYPES, TIMELINES } from '@/lib/contact-options';
import { isSupabaseConfigured } from '@/lib/env';
import { hasLocale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { createAdminClient } from '@/lib/supabase/admin';

const makeSchema = (e: ReturnType<typeof getDictionary>['form']['errors']) =>
  z.object({
    name: z.string().trim().min(2, e.name).max(120),
    email: z.email(e.email).max(200),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s().-]{7,20}$/, e.phone),
    project_types: z.array(z.enum(PROJECT_TYPES)).min(1, e.types).max(PROJECT_TYPES.length),
    budget: z.enum(BUDGETS, e.budget),
    timeline: z.enum(TIMELINES, e.timeline),
    priority: z.enum(PRIORITIES, e.priority),
    message: z.string().trim().min(10, e.message).max(4000),
    website: z.string().max(0).optional(), // trampa anti-bots
  });

export type ContactState = { ok: boolean; message: string } | null;

/** Guarda la solicitud en Supabase; el admin la ve en /admin/mensajes. */
export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const rawLang = String(form.get('lang') ?? 'es');
  const lang = hasLocale(rawLang) ? rawLang : 'es';
  const e = getDictionary(lang).form.errors;
  const parsed = makeSchema(e).safeParse({
    ...Object.fromEntries(form),
    project_types: form.getAll('project_types'),
  });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? e.invalid };
  if (!isSupabaseConfigured) return { ok: false, message: e.notConnected };

  const { name, email, phone, project_types, budget, timeline, priority, message } = parsed.data;
  const prefix = lang === 'es' ? '' : `[${lang.toUpperCase()}] `;
  const { error } = await createAdminClient()
    .from('contact_messages')
    .insert({ name, email, phone, project_types, budget, timeline, priority, message: `${prefix}${message}` });
  if (error) {
    console.error('No se pudo guardar la solicitud', error);
    return { ok: false, message: e.failed };
  }
  return { ok: true, message: e.ok };
}
