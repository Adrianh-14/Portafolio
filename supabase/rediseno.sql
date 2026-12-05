-- Rediseño: ejecútalo en Supabase > SQL Editor si ya habías corrido schema.sql y seed.sql antes.
-- (Si es una instalación nueva, basta con schema.sql + seed.sql.)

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
alter table public.contact_messages add column if not exists project_types text[] not null default '{}';
alter table public.contact_messages add column if not exists budget text not null default '';
alter table public.contact_messages add column if not exists timeline text not null default '';
alter table public.contact_messages add column if not exists priority text not null default '';
alter table public.contact_messages add column if not exists phone text not null default '';
alter table public.profile          enable row level security;
alter table public.projects         enable row level security;
alter table public.technologies     enable row level security;
alter table public.contact_messages enable row level security;

update public.technologies set category = 'Frontend' where slug = 'react';
update public.technologies set category = 'Frontend' where slug = 'javascript';
update public.technologies set category = 'Frontend' where slug = 'typescript';
update public.technologies set category = 'Frontend' where slug = 'html5';
update public.technologies set category = 'Frontend' where slug = 'css';
update public.technologies set category = 'Backend' where slug = 'nodedotjs';
update public.technologies set category = 'Backend' where slug = 'python';
update public.technologies set category = 'Backend' where slug = 'dotnet';
update public.technologies set category = 'Datos' where slug = 'firebase';
update public.technologies set category = 'Herramientas' where slug = 'github';
update public.technologies set category = 'Herramientas' where slug = 'linux';
update public.technologies set category = 'Frontend' where slug = 'nextdotjs';
update public.technologies set category = 'Datos' where slug = 'supabase';
update public.technologies set category = 'Herramientas' where slug = 'docker';

update public.projects set image_style = 'mobile' where slug = 'kamila-rrhh';
update public.profile set photo_tag = 'ITLA ''26', highlight = '1 año en el sector financiero' where id = 1 and highlight = '';

insert into public.technologies (slug, name, hex, svg_path, icon_url, level, category, visible, sort_order)
values ('nextdotjs', 'Next.js', '000000', 'M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z', null, 'aprendiendo', 'Frontend', true, 11)
on conflict (slug) do nothing;

insert into public.technologies (slug, name, hex, svg_path, icon_url, level, category, visible, sort_order)
values ('supabase', 'Supabase', '3FCF8E', 'M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z', null, 'aprendiendo', 'Datos', true, 12)
on conflict (slug) do nothing;

insert into public.technologies (slug, name, hex, svg_path, icon_url, level, category, visible, sort_order)
values ('docker', 'Docker', '6172FF', 'M20.5 5A2.5 2.5 0 0 0 18 7.5 2.5 2.5 0 0 0 15.5 5H12v2a3 3 0 0 0 3 3h1.5v1.5H15A4.5 4.5 0 0 1 10.5 7V5H4a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h11a4 4 0 0 0 4-4v-5h2a3 3 0 0 0 3-3V5Z', null, 'aprendiendo', 'Herramientas', true, 13)
on conflict (slug) do nothing;

