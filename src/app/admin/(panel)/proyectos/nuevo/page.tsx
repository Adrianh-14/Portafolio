import { Suspense } from 'react';
import { PageHeader, PanelSkeleton } from '@/components/admin/page-header';
import { ProjectForm } from '@/components/admin/project-form';
import { requireAdmin } from '@/lib/auth';

export default function NewProjectPage() {
  return (
    <>
      <PageHeader title="Nuevo proyecto" />
      <Suspense fallback={<PanelSkeleton />}>
        <Gate />
      </Suspense>
    </>
  );
}

async function Gate() {
  await requireAdmin();
  return <ProjectForm />;
}
