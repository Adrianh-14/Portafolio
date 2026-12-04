import Link from 'next/link';
import { Suspense } from 'react';
import { PageHeader, PanelSkeleton } from '@/components/admin/page-header';
import { ProjectList } from '@/components/admin/project-list';
import { adminGetProjects } from '@/lib/admin-data';

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Proyectos"
        description="Ordénalos, publícalos u ocúltalos. El primero aparece primero en el sitio."
        action={
          <Link href="/admin/proyectos/nuevo" className="rounded-xl bg-fg px-4 py-2.5 text-sm font-semibold text-ink hover:bg-cyan">
            + Nuevo proyecto
          </Link>
        }
      />
      <Suspense fallback={<PanelSkeleton />}>
        <Loader />
      </Suspense>
    </>
  );
}

async function Loader() {
  return <ProjectList projects={await adminGetProjects()} />;
}
