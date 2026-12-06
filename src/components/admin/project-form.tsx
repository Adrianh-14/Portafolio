'use client';

import { useState, useTransition } from 'react';
import { deleteProject, saveProject } from '@/app/admin/actions';
import type { Project } from '@/lib/types';
import { ImageUploader } from './image-uploader';
import { TranslationFields } from './translation-fields';
import { Card, Field, FormMessage, inputCls, SubmitButton, Toggle, useFormAction } from './ui';

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export function ProjectForm({ project, justSaved }: { project?: Project; justSaved?: boolean }) {
  const { state, onSubmit, pending } = useFormAction(saveProject);
  const [images, setImages] = useState<string[]>(project?.images ?? []);
  const [slug, setSlug] = useState(project?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(!!project);
  const [deleting, startDelete] = useTransition();
  const shown = state ?? (justSaved ? { ok: true, message: 'Proyecto guardado' } : null);

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {project?.id && <input type="hidden" name="id" value={project.id} />}
      <input type="hidden" name="images" value={JSON.stringify(images)} />

      <Card title="Imágenes" description="La primera es la portada. Pasa el mouse sobre una imagen para moverla o quitarla.">
        <ImageUploader value={images} onChange={setImages} folder="projects" multiple />
        <Field label="Tipo de capturas" hint="Escritorio: la portada dentro de una ventana de navegador. Móvil: las 2 primeras como teléfonos.">
          <select name="image_style" defaultValue={project?.image_style ?? 'desktop'} className={`${inputCls} max-w-xs`}>
            <option value="desktop">De escritorio</option>
            <option value="mobile">De móvil</option>
          </select>
        </Field>
      </Card>

      <Card title="Información">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Título">
            <input
              name="title"
              required
              defaultValue={project?.title}
              onChange={(e) => !slugTouched && setSlug(slugify(e.target.value))}
              className={inputCls}
            />
          </Field>
          <Field label="Slug (URL)" hint={`/proyectos/${slug || '...'}`}>
            <input
              name="slug"
              required
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(slugify(e.target.value));
              }}
              className={inputCls}
            />
          </Field>
        </div>
        <Field label="Resumen" hint="Una o dos líneas para la tarjeta.">
          <textarea name="summary" rows={2} defaultValue={project?.summary} className={inputCls} />
        </Field>
        <Field label="Descripción completa" hint="Se muestra en la página del proyecto. Puedes usar saltos de línea.">
          <textarea name="description" rows={7} defaultValue={project?.description} className={inputCls} />
        </Field>
        <Field label="Tags" hint="Separados por coma. Los 3 primeros van junto al número; el resto como etiquetas.">
          <input name="tags" defaultValue={project?.tags.join(', ')} className={inputCls} />
        </Field>
      </Card>

      <Card
        title="Traducciones (inglés y portugués)"
        description="Para la versión del sitio en inglés y en portugués. Si dejas un campo vacío se muestra el texto en español."
      >
        <TranslationFields
          values={project?.translations}
          fields={[
            { key: 'title', label: 'Título', es: project?.title },
            { key: 'summary', label: 'Resumen', multiline: true, es: project?.summary },
            { key: 'description', label: 'Descripción completa', multiline: true, es: project?.description },
          ]}
        />
      </Card>

      <Card title="Enlaces">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Link en vivo">
            <input name="live_url" type="url" placeholder="https://" defaultValue={project?.live_url ?? ''} className={inputCls} />
          </Field>
          <Field label="Repositorio">
            <input name="repo_url" type="url" placeholder="https://github.com/..." defaultValue={project?.repo_url ?? ''} className={inputCls} />
          </Field>
        </div>
        <div className="flex flex-wrap gap-6">
          <Toggle name="published" defaultChecked={project?.published ?? true} label="Publicado" />
          <Toggle name="featured" defaultChecked={project?.featured ?? false} label="Destacado" />
        </div>
      </Card>

      <div className="sticky bottom-4 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-ink-2/90 p-3 backdrop-blur">
        <SubmitButton pending={pending}>{project ? 'Guardar cambios' : 'Crear proyecto'}</SubmitButton>
        <FormMessage state={shown} />
        {project?.id && (
          <button
            type="button"
            disabled={deleting}
            onClick={() => {
              if (window.confirm(`¿Eliminar "${project.title}"? Esta acción no se puede deshacer.`)) {
                startDelete(() => deleteProject(project.id!));
              }
            }}
            className="ml-auto rounded-xl px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10"
          >
            {deleting ? 'Eliminando...' : 'Eliminar proyecto'}
          </button>
        )}
      </div>
    </form>
  );
}
