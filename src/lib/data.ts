import { cacheLife, cacheTag } from 'next/cache';
import { isSupabaseConfigured } from '@/lib/env';
import { createPublicClient } from '@/lib/supabase/public';
import type { Portfolio, Profile, Project, Technology } from '@/lib/types';
import seed from '@/lib/seed-data.json';

export const PORTFOLIO_TAG = 'portfolio';

const seedPortfolio = seed as unknown as Portfolio;

/**
 * Todo el contenido público del portafolio, cacheado hasta que el admin
 * guarde un cambio (las acciones del admin llaman a updateTag(PORTFOLIO_TAG)).
 * Sin Supabase configurado devuelve el contenido inicial (útil en local).
 *
 * Nunca lanza: si Supabase falla, tarda demasiado o no responde, se sirve el
 * contenido inicial para que la página responda 200 (Google marca los 5xx como
 * "Error de servidor" y deja de indexar). Ese respaldo no se guarda en caché,
 * así que en la siguiente visita se vuelve a intentar con Supabase.
 */
export async function getPortfolio(): Promise<Portfolio> {
  if (!isSupabaseConfigured) return seedPortfolio;
  try {
    return await readPortfolio();
  } catch (error) {
    console.error('Error leyendo Supabase; se sirve el contenido inicial', error);
    return seedPortfolio;
  }
}

/** Lectura cacheada. Lanza si algo falla, para que el error no quede en caché. */
async function readPortfolio(): Promise<Portfolio> {
  'use cache';
  cacheTag(PORTFOLIO_TAG);
  cacheLife('max');

  const db = createPublicClient();
  const [profile, projects, technologies] = await Promise.all([
    db.from('profile').select('*').eq('id', 1).maybeSingle(),
    db.from('projects').select('*').eq('published', true).order('sort_order').order('created_at'),
    db.from('technologies').select('*').eq('visible', true).order('sort_order').order('name'),
  ]);

  const error = profile.error ?? projects.error ?? technologies.error;
  if (error) throw error;

  return {
    profile: { ...seedPortfolio.profile, ...(profile.data as Profile | null) },
    // Valores por defecto por si aún no se corrió supabase/rediseno.sql
    projects: ((projects.data ?? []) as Project[]).map((p) => ({ ...p, image_style: p.image_style ?? 'desktop' })),
    technologies: ((technologies.data ?? []) as Technology[]).map((t) => ({ ...t, category: t.category ?? 'Herramientas' })),
  };
}

export async function getProjectBySlug(slug: string) {
  const { projects } = await getPortfolio();
  return projects.find((p) => p.slug === slug) ?? null;
}
