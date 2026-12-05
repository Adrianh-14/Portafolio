-- Agrega el teléfono a las solicitudes del formulario.
-- Ejecútalo una vez en Supabase > SQL Editor (es seguro correrlo más de una vez).
alter table public.contact_messages add column if not exists phone text not null default '';
