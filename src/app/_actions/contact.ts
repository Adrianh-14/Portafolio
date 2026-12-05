'use server';

import { z } from 'zod';
import { BUDGETS, PRIORITIES, PROJECT_TYPES, TIMELINES } from '@/lib/contact-options';
import { isSupabaseConfigured } from '@/lib/env';
import { createAdminClient } from '@/lib/supabase/admin';

const schema = z.object({
  name: z.string().trim().min(2, 'Escribe tu nombre').max(120),
  email: z.email('Correo no válido').max(200),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s().-]{7,20}$/, 'Escribe un teléfono válido (ej. 809-555-1234)'),
  project_types: z.array(z.enum(PROJECT_TYPES)).min(1, 'Marca al menos un tipo de proyecto').max(PROJECT_TYPES.length),
  budget: z.enum(BUDGETS, 'Elige un presupuesto'),
  timeline: z.enum(TIMELINES, 'Elige para cuándo lo necesitas'),
  priority: z.enum(PRIORITIES, 'Elige una prioridad'),
  message: z.string().trim().min(10, 'Cuéntame un poco más del proyecto (mínimo 10 caracteres)').max(4000),
  website: z.string().max(0).optional(), // trampa anti-bots
});

export type ContactState = { ok: boolean; message: string } | null;

/** Guarda la solicitud en Supabase; el admin la ve en /admin/mensajes. */
export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const parsed = schema.safeParse({
    ...Object.fromEntries(form),
    project_types: form.getAll('project_types'),
  });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? 'Datos no válidos' };
  if (!isSupabaseConfigured) return { ok: false, message: 'El formulario aún no está conectado.' };

  const { name, email, phone, project_types, budget, timeline, priority, message } = parsed.data;
  const { error } = await createAdminClient()
    .from('contact_messages')
    .insert({ name, email, phone, project_types, budget, timeline, priority, message });
  if (error) {
    console.error('No se pudo guardar la solicitud', error);
    return { ok: false, message: 'No se pudo enviar. Inténtalo de nuevo.' };
  }
  return { ok: true, message: '¡Solicitud enviada! Te respondo pronto.' };
}
