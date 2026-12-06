'use client';

import { useState } from 'react';
import { saveProfile } from '@/app/admin/actions';
import { SOCIAL_KEYS, type Profile } from '@/lib/types';
import { SOCIAL_META } from '@/components/socials';
import { ImageUploader } from './image-uploader';
import { TranslationFields } from './translation-fields';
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

      <Card title="Botón de WhatsApp" description="Aparece junto al formulario de contacto. Al tocarlo se abre WhatsApp con tu mensaje ya escrito. Si dejas el número vacío, el botón no se muestra.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Número de WhatsApp" hint="Con código de país si no es de RD, ej. +1 809 555 1234.">
            <input name="whatsapp" type="tel" defaultValue={profile.whatsapp ?? ''} placeholder="809-555-1234" className={inputCls} />
          </Field>
          <Field label="Mensaje que se escribe solo">
            <input name="whatsapp_message" defaultValue={profile.whatsapp_message ?? ''} placeholder="Hola Adrian, quiero cotizar un proyecto." className={inputCls} />
          </Field>
        </div>
      </Card>

      <Card title="Contacto y redes" description="Las redes con enlace salen como iconos en la sección de contacto. Deja vacías las que no uses.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Correo público">
            <input name="email" type="email" defaultValue={profile.email} className={inputCls} />
          </Field>
          <Field label="Ubicación">
            <input name="location" defaultValue={profile.location} className={inputCls} />
          </Field>
          {SOCIAL_KEYS.map((k) => (
            <Field key={k} label={SOCIAL_META[k].label}>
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

      <Card
        title="Traducciones (inglés y portugués)"
        description="El sitio se muestra en español, inglés o portugués según el navegador de cada visitante. Escribe aquí tus textos en esos idiomas. Si dejas un campo vacío se usa una traducción automática de los textos iniciales o, si no hay, el texto en español."
      >
        <TranslationFields
          values={profile.translations}
          fields={[
            { key: 'bio', label: 'Presentación corta', multiline: true, es: profile.bio },
            { key: 'role', label: 'Roles (separados por |)', es: profile.role },
            { key: 'badge', label: 'Disponibilidad', es: profile.badge },
            { key: 'highlight', label: 'Dato destacado', es: profile.highlight },
            { key: 'photo_tag', label: 'Etiqueta de la foto', es: profile.photo_tag },
            { key: 'location', label: 'Ubicación', es: profile.location },
            { key: 'whatsapp_message', label: 'Mensaje de WhatsApp', es: profile.whatsapp_message },
            { key: 'stack_title', label: 'Stack: título', es: profile.stack_title },
            { key: 'stack_subtitle', label: 'Stack: subtítulo', es: profile.stack_subtitle },
            { key: 'projects_title', label: 'Proyectos: título', es: profile.projects_title },
            { key: 'projects_subtitle', label: 'Proyectos: subtítulo', es: profile.projects_subtitle },
            { key: 'contact_title', label: 'Contacto: título', es: profile.contact_title },
            { key: 'contact_subtitle', label: 'Contacto: texto', multiline: true, es: profile.contact_subtitle },
          ]}
        />
      </Card>

      <div className="sticky bottom-4 flex items-center gap-4 rounded-2xl border border-line bg-ink-2/90 p-3 backdrop-blur">
        <SubmitButton pending={pending}>Guardar cambios</SubmitButton>
        <FormMessage state={state} />
      </div>
    </form>
  );
}
