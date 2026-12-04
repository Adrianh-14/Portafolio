import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { PageHeader, PanelSkeleton } from '@/components/admin/page-header';
import { ProjectForm } from '@/components/admin/project-form';
import { adminGetProject } from '@/lib/admin-data';

export default function EditProjectPage({ params, searchParams }: PageProps<'/admin/proyectos/[id]'>) {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <Loader params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Loader({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const project = await adminGetProject(id);
  if (!project) notFound();
  return (
    <>
      <PageHeader title={project.title} description={project.published ? 'Publicado' : 'Oculto (borrador)'} />
      <ProjectForm project={project} justSaved={sp.guardado === '1'} />
    </>
  );
}
