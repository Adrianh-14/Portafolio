import { Suspense } from 'react';
import { PageHeader, PanelSkeleton } from '@/components/admin/page-header';
import { TechManager } from '@/components/admin/tech-manager';
import { adminGetTechnologies } from '@/lib/admin-data';

export default function TechPage() {
  return (
    <>
      <PageHeader
        title="Tecnologías"
        description="Busca en el catálogo completo y marca cada una como “Domino” o “Aprendiendo”. Así se arma la pasarela y la órbita."
      />
      <Suspense fallback={<PanelSkeleton />}>
        <Loader />
      </Suspense>
    </>
  );
}

async function Loader() {
  return <TechManager technologies={await adminGetTechnologies()} />;
}
