'use client';

import { useState } from 'react';
import { saveProfile } from '@/app/admin/actions';
import type { Profile } from '@/lib/types';
import { ImageUploader } from './image-uploader';
import { Card, Field, FormMessage, inputCls, SubmitButton, Toggle, useFormAction } from './ui';

export function ProfileForm({ profile }: { profile: Profile }) {
  const { state, onSubmit, pending } = useFormAction(saveProfile);
  const [avatar, setAvatar] = useState(profile.avatar_url ? [profile.avatar_url] : []);
  const [cv, setCv] = useState(profile.cv_url ? [profile.cv_url] : []);

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <input type="hidden" name="avatar_url" value={avatar[0] ?? ''} />
      <input type="hidden" name="cv_url" value={cv[0] ?? ''} />

      <Card title="Foto de perfil" description="Aparece en la tarjeta grande junto a tu nombre y en el menú.">
        <ImageUploader value={avatar} onChange={setAvatar} folder="profile" shape="round" />
      </Card>

      <Card title="Presentación">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nombre completo" hint="Las dos primeras palabras van en blanco y el resto en gris.">
            <input name="full_name" defaultValue={profile.full_name} required className={inputCls} />
          </Field>
          <Field label="Roles" hint="Sepáralos con | y van rotando sobre la foto.">
            <input name="role" defaultValue={profile.role} className={inputCls} placeholder="Software Engineer | Full-stack .NET + React" />
          </Field>
          <Field label="Etiqueta de la foto" hint={"Texto pequeño en color, p. ej. ITLA '26."}>
            <input name="photo_tag" defaultValue={profile.photo_tag} className={inputCls} />
          </Field>
          <Field label="Dato destacado" hint="Va en la tarjeta de color, debajo de los números.">
            <input name="highlight" defaultValue={profile.highlight} className={inputCls} placeholder="1 año en el sector financiero" />
          </Field>
          <Field label="Disponibilidad" className="sm:col-span-2" hint="Se muestra con un punto verde junto a tu ubicación.">
            <div className="flex flex-wrap items-center gap-4">
              <input name="badge" defaultValue={profile.badge} className={`${inputCls} max-w-sm`} />
              <Toggle name="available" defaultChecked={profile.available} label="Mostrar como disponible" />
            </div>
          </Field>
        </div>
        <Field label="Presentación corta" hint="El párrafo debajo de tu nombre.">
          <textarea name="bio" defaultValue={profile.bio} rows={3} className={inputCls} />
        </Field>
      </Card>

      <Card title="Contacto y redes">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Correo público">
            <input name="email" type="email" defaultValue={profile.email} className={inputCls} />
          </Field>
          <Field label="Ubicación">
            <input name="location" defaultValue={profile.location} className={inputCls} />
          </Field>
          {(['github', 'linkedin', 'x', 'instagram', 'website'] as const).map((k) => (
            <Field key={k} label={k === 'website' ? 'Sitio web' : k === 'x' ? 'X (Twitter)' : k[0].toUpperCase() + k.slice(1)}>
              <input name={`socials.${k}`} type="url" defaultValue={profile.socials?.[k] ?? ''} placeholder="https://" className={inputCls} />
            </Field>
          ))}
        </div>
        <Field label="Currículum (PDF, opcional)">
          <ImageUploader value={cv} onChange={setCv} folder="docs" accept="application/pdf" shape="square" />
        </Field>
      </Card>

      <Card title="Títulos de las secciones">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Stack: título">
            <input name="stack_title" defaultValue={profile.stack_title} className={inputCls} />
          </Field>
          <Field label="Stack: subtítulo (opcional)">
            <input name="stack_subtitle" defaultValue={profile.stack_subtitle} className={inputCls} />
          </Field>
          <Field label="Proyectos: título">
            <input name="projects_title" defaultValue={profile.projects_title} className={inputCls} />
          </Field>
          <Field label="Proyectos: subtítulo (opcional)">
            <input name="projects_subtitle" defaultValue={profile.projects_subtitle} className={inputCls} />
          </Field>
          <Field label="Contacto: título">
            <input name="contact_title" defaultValue={profile.contact_title} className={inputCls} />
          </Field>
          <Field label="Contacto: texto">
            <input name="contact_subtitle" defaultValue={profile.contact_subtitle} className={inputCls} />
          </Field>
        </div>
      </Card>

      <div className="sticky bottom-4 flex items-center gap-4 rounded-2xl border border-line bg-ink-2/90 p-3 backdrop-blur">
        <SubmitButton pending={pending}>Guardar cambios</SubmitButton>
        <FormMessage state={state} />
      </div>
    </form>
  );
}
