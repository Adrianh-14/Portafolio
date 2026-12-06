-- Traducciones (inglés y portugués) para el perfil y los proyectos.
-- Córrelo una vez en Supabase → SQL Editor. Se puede correr más de una vez sin problema.
alter table public.profile  add column if not exists translations jsonb not null default '{}'::jsonb;
alter table public.projects add column if not exists translations jsonb not null default '{}'::jsonb;

-- Nombre completo y ubicación para el SEO (cámbialos luego desde el admin si quieres).
update public.profile
set full_name = 'Adrián Hendrix de Jesús Rubio',
    location  = 'Higüey, La Altagracia, RD'
where id = 1 and full_name in ('Adrian Hendrix De Jesus', 'Adrian Hendrix de Jesus');
