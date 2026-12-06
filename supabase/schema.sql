-- =========================================================
-- Portafolio de Adrian — esquema de Supabase
-- Ejecuta este archivo completo en Supabase > SQL Editor.
-- Es idempotente: puedes correrlo más de una vez.
-- =========================================================

-- Perfil (una sola fila, id = 1)
create table if not exists public.profile (
  id            int primary key default 1 check (id = 1),
  full_name     text not null default '',
  role          text not null default '',
  badge         text not null default '',
  hero_title    text not null default '',
  hero_highlight text not null default '',
  bio           text not null default '',
  about         text not null default '',
  avatar_url    text,
  email         text not null default '',
  location      text not null default '',
  cv_url        text,
  socials       jsonb not null default '{}'::jsonb,
  available     boolean not null default true,
  projects_title text not null default 'Proyectos',
  projects_subtitle text not null default '',
  stack_title   text not null default 'Tech Stack',
  stack_subtitle text not null default '',
  contact_title text not null default '',
  contact_subtitle text not null default '',
  translations  jsonb not null default '{}'::jsonb,
  updated_at    timestamptz not null default now()
);

-- Proyectos
create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  title       text not null,
  summary     text not null default '',
  description text not null default '',
  tags        text[] not null default '{}',
  images      text[] not null default '{}',
  live_url    text,
  repo_url    text,
  featured    boolean not null default false,
  published   boolean not null default true,
  sort_order  int not null default 0,
  translations jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Tecnologías (las que aparecen en la pasarela)
create table if not exists public.technologies (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  hex         text not null default 'ffffff',
  svg_path    text,            -- path SVG de Simple Icons (24x24)
  icon_url    text,            -- o un icono propio subido a Vercel Blob
  level       text not null default 'domino' check (level in ('domino', 'aprendiendo')),
  visible     boolean not null default true,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

-- Mensajes del formulario de contacto
create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  message    text not null,
  read       boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- Columnas del rediseño (seguro correrlo aunque ya tengas las tablas)
-- ---------------------------------------------------------
alter table public.profile add column if not exists photo_tag text not null default '';
alter table public.profile add column if not exists highlight text not null default '';
alter table public.profile add column if not exists whatsapp text not null default '';
alter table public.profile add column if not exists whatsapp_message text not null default 'Hola Adrian, quiero cotizar un proyecto.';

alter table public.projects add column if not exists image_style text not null default 'desktop';
alter table public.projects drop constraint if exists projects_image_style_check;
alter table public.projects add constraint projects_image_style_check check (image_style in ('desktop', 'mobile'));

alter table public.technologies add column if not exists category text not null default 'Herramientas';
alter table public.technologies drop constraint if exists technologies_category_check;
alter table public.technologies add constraint technologies_category_check
  check (category in ('Frontend', 'Backend', 'Datos', 'Herramientas'));

-- Solicitudes del formulario: tipo de proyecto, presupuesto, plazo y prioridad
alter table public.contact_messages add column if not exists project_types text[] not null default '{}';
alter table public.contact_messages add column if not exists budget text not null default '';
alter table public.contact_messages add column if not exists timeline text not null default '';
alter table public.contact_messages add column if not exists priority text not null default '';
alter table public.contact_messages add column if not exists phone text not null default '';

-- ---------------------------------------------------------
-- Seguridad (RLS): el público solo puede LEER lo publicado.
-- Las escrituras las hace el servidor con la service role key
-- después de verificar que quien llama es el administrador.
-- ---------------------------------------------------------
alter table public.profile          enable row level security;
alter table public.projects         enable row level security;
alter table public.technologies     enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "lectura publica perfil" on public.profile;
create policy "lectura publica perfil" on public.profile for select using (true);

drop policy if exists "lectura publica proyectos" on public.projects;
create policy "lectura publica proyectos" on public.projects for select using (published);

drop policy if exists "lectura publica tecnologias" on public.technologies;
create policy "lectura publica tecnologias" on public.technologies for select using (visible);
-- contact_messages: sin políticas => nadie con la anon key puede leer ni escribir.
