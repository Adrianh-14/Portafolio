import 'server-only';
import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import type { ContactMessage, Profile, Project, Technology } from '@/lib/types';
import seed from '@/lib/seed-data.json';

// Lecturas del admin: sin caché e incluyendo lo no publicado / oculto.

export async function adminGetProfile(): Promise<Profile> {
  await requireAdmin();
  const { data } = await createAdminClient().from('profile').select('*').eq('id', 1).maybeSingle();
  return { ...(seed.profile as Profile), ...(data ?? {}) };
}

export async function adminGetProjects(): Promise<Project[]> {
  await requireAdmin();
  const { data } = await createAdminClient().from('projects').select('*').order('sort_order').order('created_at');
  return (data ?? []) as Project[];
}

export async function adminGetProject(id: string): Promise<Project | null> {
  await requireAdmin();
  const { data } = await createAdminClient().from('projects').select('*').eq('id', id).maybeSingle();
  return data as Project | null;
}

export async function adminGetTechnologies(): Promise<Technology[]> {
  await requireAdmin();
  const { data } = await createAdminClient().from('technologies').select('*').order('sort_order').order('name');
  return ((data ?? []) as Technology[]).map((t) => ({ ...t, category: t.category ?? 'Herramientas' }));
}

export async function adminGetMessages(): Promise<ContactMessage[]> {
  await requireAdmin();
  const { data } = await createAdminClient()
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);
  return ((data ?? []) as ContactMessage[]).map((m) => ({
    ...m,
    phone: m.phone ?? '',
    project_types: m.project_types ?? [],
    budget: m.budget ?? '',
    timeline: m.timeline ?? '',
    priority: m.priority ?? '',
  }));
}
