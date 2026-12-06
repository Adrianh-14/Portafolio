'use server';

import { del } from '@vercel/blob';
import { updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import * as icons from 'simple-icons';
import { z } from 'zod';
import { requireAdmin } from '@/lib/auth';
import { PORTFOLIO_TAG } from '@/lib/data';
import { createAdminClient } from '@/lib/supabase/admin';
import { createSessionClient } from '@/lib/supabase/server';
import { PROFILE_I18N_FIELDS, PROJECT_I18N_FIELDS } from '@/lib/i18n/content';
import { SOCIAL_KEYS, TECH_CATEGORIES, type TechCategory, type TechLevel, type TranslationMap } from '@/lib/types';

export type FormState = { ok: boolean; message: string } | null;

const url = z.union([z.literal(''), z.url('URL no válida')]).transform((v) => v || null);
const text = (max = 2000) => z.string().trim().max(max);

function fail(e: unknown): FormState {
  if (e instanceof z.ZodError) return { ok: false, message: e.issues[0]?.message ?? 'Datos no válidos' };
  return { ok: false, message: (e as Error)?.message ?? 'Error inesperado' };
}

/** Junta los campos "tr.en.bio", "tr.pt.title"… en { en: { bio }, pt: { title } }. */
function readTranslations(raw: Record<string, string>, allowed: readonly string[]): TranslationMap {
  const out: TranslationMap = {};
  for (const [name, value] of Object.entries(raw)) {
    const m = /^tr\.(en|pt)\.(\w+)$/.exec(name);
    const v = String(value ?? '').trim().slice(0, 8000);
    if (!m || !v || !allowed.includes(m[2])) continue;
    (out[m[1] as 'en' | 'pt'] ??= {})[m[2]] = v;
  }
  return out;
}

const NO_TR_COLUMN = 'Guardado, pero sin traducciones: falta correr supabase/idiomas.sql en Supabase.';
const missingTrColumn = (e: { message?: string; code?: string } | null) => !!e && /translations/.test(e.message ?? '') && e.code !== '23505';

async function db() {
  await requireAdmin();
  return createAdminClient();
}

function changed() {
  updateTag(PORTFOLIO_TAG);
}

/** Borra de Vercel Blob las imágenes que ya no se usan (ignora las de /public). */
async function removeBlobs(urls: (string | null | undefined)[]) {
  const blobs = urls.filter((u): u is string => !!u && u.includes('.blob.vercel-storage.com'));
  if (blobs.length && (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID)) {
    await del(blobs).catch((e) => console.error('No se pudo borrar en Blob', e));
  }
}

// ---------------- Sesión ----------------

export async function signIn(_prev: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get('email') ?? '');
  const password = String(form.get('password') ?? '');
  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, message: 'Correo o contraseña incorrectos' };
  redirect('/admin');
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect('/admin/login');
}

// ---------------- Perfil ----------------

const profileSchema = z.object({
  full_name: text(120).min(2, 'El nombre es obligatorio'),
  role: text(120),
  badge: text(120),
  bio: text(600),
  photo_tag: text(40),
  highlight: text(160),
  whatsapp: z
    .string()
    .trim()
    .refine((v) => v === '' || /^\+?[\d\s().-]{7,20}$/.test(v), 'WhatsApp: escribe solo el número (ej. 809-555-1234)'),
  whatsapp_message: text(300),
  email: z.union([z.literal(''), z.email('Correo no válido')]),
  location: text(120),
  available: z.boolean(),
  avatar_url: url,
  cv_url: url,
  socials: z.object(Object.fromEntries(SOCIAL_KEYS.map((k) => [k, url])) as Record<(typeof SOCIAL_KEYS)[number], typeof url>),
  projects_title: text(120),
  projects_subtitle: text(300),
  stack_title: text(120),
  stack_subtitle: text(300),
  contact_title: text(120),
  contact_subtitle: text(300),
});

export async function saveProfile(_prev: FormState, form: FormData): Promise<FormState> {
  try {
    const raw = Object.fromEntries(form) as Record<string, string>;
    const data = profileSchema.parse({
      ...raw,
      available: raw.available === 'on',
      socials: Object.fromEntries(SOCIAL_KEYS.map((k) => [k, raw[`socials.${k}`] ?? ''])),
    });
    const socials = Object.fromEntries(Object.entries(data.socials).filter(([, v]) => v));
    const client = await db();
    const { data: prev } = await client.from('profile').select('avatar_url, cv_url').eq('id', 1).maybeSingle();
    const row = { id: 1, ...data, socials, updated_at: new Date().toISOString() };
    let note = 'Perfil guardado';
    let { error } = await client.from('profile').upsert({ ...row, translations: readTranslations(raw, PROFILE_I18N_FIELDS) });
    if (missingTrColumn(error)) {
      ({ error } = await client.from('profile').upsert(row));
      note = NO_TR_COLUMN;
    }
    if (error) throw error;
    if (prev) {
      await removeBlobs([prev.avatar_url !== data.avatar_url ? prev.avatar_url : null, prev.cv_url !== data.cv_url ? prev.cv_url : null]);
    }
    changed();
    return { ok: true, message: note };
  } catch (e) {
    return fail(e);
  }
}

// ---------------- Proyectos ----------------

const projectSchema = z.object({
  id: z.string().optional(),
  title: text(120).min(2, 'El título es obligatorio'),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'El slug solo puede tener minúsculas, números y guiones'),
  summary: text(400),
  description: text(8000),
  tags: z.array(text(40)).max(12),
  images: z.array(z.string().min(1)).max(20),
  live_url: url,
  repo_url: url,
  image_style: z.enum(['desktop', 'mobile']),
  featured: z.boolean(),
  published: z.boolean(),
});

export async function saveProject(_prev: FormState, form: FormData): Promise<FormState> {
  let id: string | undefined;
  try {
    const raw = Object.fromEntries(form) as Record<string, string>;
    const data = projectSchema.parse({
      ...raw,
      id: raw.id || undefined,
      tags: (raw.tags ?? '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      images: JSON.parse(raw.images || '[]'),
      image_style: raw.image_style || 'desktop',
      featured: raw.featured === 'on',
      published: raw.published === 'on',
    });
    const client = await db();
    const { id: projectId, ...base } = data;
    const translations = readTranslations(raw, PROJECT_I18N_FIELDS);
    let fields: typeof base & { translations?: TranslationMap } = { ...base, translations };
    const { error: probe } = await client.from('projects').select('translations').limit(1);
    if (missingTrColumn(probe)) fields = base;

    if (projectId) {
      const { data: prev } = await client.from('projects').select('images').eq('id', projectId).single();
      const { error } = await client
        .from('projects')
        .update({ ...fields, updated_at: new Date().toISOString() })
        .eq('id', projectId);
      if (error) throw error;
      await removeBlobs((prev?.images ?? []).filter((u: string) => !fields.images.includes(u)));
      id = projectId;
    } else {
      const { count } = await client.from('projects').select('*', { count: 'exact', head: true });
      const { data: inserted, error } = await client
        .from('projects')
        .insert({ ...fields, sort_order: count ?? 0 })
        .select('id')
        .single();
      if (error) throw error;
      id = inserted.id;
    }
    changed();
  } catch (e) {
    const err = e as { code?: string };
    if (err?.code === '23505') return { ok: false, message: 'Ya existe un proyecto con ese slug' };
    return fail(e);
  }
  redirect(`/admin/proyectos/${id}?guardado=1`);
}

export async function deleteProject(id: string) {
  const client = await db();
  const { data } = await client.from('projects').select('images').eq('id', id).single();
  await client.from('projects').delete().eq('id', id);
  await removeBlobs(data?.images ?? []);
  changed();
  redirect('/admin/proyectos');
}

export async function toggleProjectPublished(id: string, published: boolean) {
  const client = await db();
  await client.from('projects').update({ published }).eq('id', id);
  changed();
}

/** Guarda un nuevo orden (lista de ids) para proyectos o tecnologías. */
export async function reorder(table: 'projects' | 'technologies', ids: string[]) {
  const client = await db();
  await Promise.all(ids.map((id, i) => client.from(table).update({ sort_order: i }).eq('id', id)));
  changed();
}

// ---------------- Tecnologías ----------------

export type CatalogIcon = { slug: string; name: string; hex: string; path: string };

const catalog: CatalogIcon[] = Object.values(icons)
  .filter((i): i is icons.SimpleIcon => typeof i === 'object' && i !== null && 'slug' in i)
  .map((i) => ({ slug: i.slug, name: i.title, hex: i.hex, path: i.path }))
  .sort((a, b) => a.name.localeCompare(b.name));

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9+#]/g, '');

/** Busca en el catálogo completo de Simple Icons (más de 3.000 logos). */
export async function searchCatalog(query: string): Promise<CatalogIcon[]> {
  await requireAdmin();
  const q = norm(query);
  if (!q) return catalog.filter((i) => POPULAR.includes(i.slug));
  const starts: CatalogIcon[] = [];
  const contains: CatalogIcon[] = [];
  for (const icon of catalog) {
    const n = norm(icon.name);
    if (n.startsWith(q) || icon.slug.startsWith(q)) starts.push(icon);
    else if (n.includes(q) || icon.slug.includes(q)) contains.push(icon);
    if (starts.length >= 60) break;
  }
  return [...starts, ...contains].slice(0, 60);
}

const POPULAR = [
  'javascript', 'typescript', 'python', 'dotnet', 'react', 'nextdotjs', 'nodedotjs', 'angular', 'vuedotjs',
  'html5', 'css', 'tailwindcss', 'postgresql', 'mysql', 'mongodb', 'supabase', 'firebase', 'docker',
  'git', 'github', 'linux', 'vercel', 'figma', 'postman', 'redis', 'kubernetes', 'go', 'rust', 'php',
  'laravel', 'django', 'flask', 'fastapi', 'express', 'nestjs', 'flutter', 'kotlin', 'swift', 'cplusplus',
  'graphql', 'prisma', 'vite', 'svelte', 'rabbitmq', 'jest', 'githubactions', 'blazor', 'dotenv',
];

/** Categoría sugerida para un logo del catálogo (se puede cambiar luego). */
function guessCategory(slug: string): TechCategory {
  const map: Record<string, TechCategory> = {
    react: 'Frontend', nextdotjs: 'Frontend', angular: 'Frontend', vuedotjs: 'Frontend', svelte: 'Frontend', html5: 'Frontend',
    css: 'Frontend', tailwindcss: 'Frontend', javascript: 'Frontend', typescript: 'Frontend', vite: 'Frontend', flutter: 'Frontend',
    nodedotjs: 'Backend', python: 'Backend', dotnet: 'Backend', express: 'Backend', nestjs: 'Backend', django: 'Backend',
    flask: 'Backend', fastapi: 'Backend', laravel: 'Backend', php: 'Backend', go: 'Backend', rust: 'Backend', kotlin: 'Backend',
    graphql: 'Backend', blazor: 'Backend', cplusplus: 'Backend', swift: 'Backend',
    postgresql: 'Datos', mysql: 'Datos', mongodb: 'Datos', supabase: 'Datos', firebase: 'Datos', redis: 'Datos', prisma: 'Datos',
    sqlite: 'Datos', mariadb: 'Datos',
  };
  return map[slug] ?? 'Herramientas';
}

export async function addTechnology(slug: string, level: TechLevel, category?: TechCategory): Promise<FormState> {
  try {
    const icon = catalog.find((i) => i.slug === slug);
    if (!icon) throw new Error('Icono no encontrado');
    const client = await db();
    const { count } = await client.from('technologies').select('*', { count: 'exact', head: true });
    const { error } = await client.from('technologies').upsert(
      {
        slug: icon.slug,
        name: icon.name,
        hex: icon.hex,
        svg_path: icon.path,
        level,
        category: category && TECH_CATEGORIES.includes(category) ? category : guessCategory(icon.slug),
        visible: true,
        sort_order: count ?? 0,
      },
      { onConflict: 'slug' },
    );
    if (error) throw error;
    changed();
    return { ok: true, message: `${icon.name} agregado` };
  } catch (e) {
    return fail(e);
  }
}

const customTechSchema = z.object({
  name: text(60).min(1, 'Escribe el nombre'),
  hex: z
    .string()
    .trim()
    .regex(/^#?[0-9a-fA-F]{6}$/, 'Color en formato #RRGGBB')
    .transform((v) => v.replace('#', '')),
  icon_url: url,
  level: z.enum(['domino', 'aprendiendo']),
  category: z.enum(TECH_CATEGORIES),
});

/** Para tecnologías que no están en Simple Icons (p. ej. C#, Java, SQL Server). */
export async function addCustomTechnology(_prev: FormState, form: FormData): Promise<FormState> {
  try {
    const data = customTechSchema.parse(Object.fromEntries(form));
    const client = await db();
    const { count } = await client.from('technologies').select('*', { count: 'exact', head: true });
    const slug = `custom-${norm(data.name) || Date.now()}`;
    const { error } = await client
      .from('technologies')
      .upsert({ ...data, slug, svg_path: null, visible: true, sort_order: count ?? 0 }, { onConflict: 'slug' });
    if (error) throw error;
    changed();
    return { ok: true, message: `${data.name} agregado` };
  } catch (e) {
    return fail(e);
  }
}

export async function updateTechnology(id: string, patch: { level?: TechLevel; visible?: boolean; category?: TechCategory }) {
  if (patch.category && !TECH_CATEGORIES.includes(patch.category)) return;
  const client = await db();
  await client.from('technologies').update(patch).eq('id', id);
  changed();
}

export async function removeTechnology(id: string) {
  const client = await db();
  const { data } = await client.from('technologies').select('icon_url').eq('id', id).single();
  await client.from('technologies').delete().eq('id', id);
  await removeBlobs([data?.icon_url]);
  changed();
}

// ---------------- Mensajes ----------------

export async function markMessageRead(id: string, read: boolean) {
  const client = await db();
  await client.from('contact_messages').update({ read }).eq('id', id);
  updateTag('messages');
}

export async function deleteMessage(id: string) {
  const client = await db();
  await client.from('contact_messages').delete().eq('id', id);
  updateTag('messages');
}
