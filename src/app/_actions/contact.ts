'use server';

import { z } from 'zod';
import { isSupabaseConfigured } from '@/lib/env';
import { createAdminClient } from '@/lib/supabase/admin';

const schema = z.object({
  name: z.string().trim().min(2, 'Escribe tu nombre').max(120),
  email: z.email('Correo no válido').max(200),
  message: z.string().trim().min(10, 'Cuéntame un poco más (mínimo 10 caracteres)').max(4000),
  website: z.string().max(0).optional(), // trampa anti-bots
});

export type ContactState = { ok: boolean; message: string } | null;

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? 'Datos no válidos' };
  if (!isSupabaseConfigured) return { ok: false, message: 'El formulario aún no está conectado.' };

  const { name, email, message } = parsed.data;
  const { error } = await createAdminClient().from('contact_messages').insert({ name, email, message });
  if (error) return { ok: false, message: 'No se pudo enviar. Inténtalo de nuevo.' };
  return { ok: true, message: '¡Mensaje enviado! Te responderé pronto.' };
}
