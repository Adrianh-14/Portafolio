-- Teléfono en las solicitudes + botón de WhatsApp del sitio.
-- Ejecútalo una vez en Supabase > SQL Editor (es seguro correrlo más de una vez).
alter table public.contact_messages add column if not exists phone text not null default '';
alter table public.profile add column if not exists whatsapp text not null default '';
alter table public.profile add column if not exists whatsapp_message text not null default 'Hola Adrian, quiero cotizar un proyecto.';
