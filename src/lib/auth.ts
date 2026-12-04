import 'server-only';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { ADMIN_EMAILS, isSupabaseConfigured } from '@/lib/env';
import { createSessionClient } from '@/lib/supabase/server';

export function isAdminEmail(email?: string | null) {
  if (!email) return false;
  // Si ADMIN_EMAIL no está definido, cualquier usuario de Supabase Auth es admin
  // (desactiva los registros públicos en Supabase para que solo exista el tuyo).
  return ADMIN_EMAILS.length === 0 || ADMIN_EMAILS.includes(email.toLowerCase());
}

export async function getAdminUser() {
  await connection(); // siempre en tiempo de petición, nunca prerenderizado
  if (!isSupabaseConfigured) return null;
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getUser();
  return data.user && isAdminEmail(data.user.email) ? data.user : null;
}

/** Para páginas y acciones del admin: redirige al login si no hay sesión válida. */
export async function requireAdmin() {
  const user = await getAdminUser();
  if (!user) redirect('/admin/login');
  return user;
}
