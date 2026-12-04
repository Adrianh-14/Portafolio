import { Suspense } from 'react';
import { PageHeader, PanelSkeleton } from '@/components/admin/page-header';
import { ProfileForm } from '@/components/admin/profile-form';
import { adminGetProfile } from '@/lib/admin-data';

export default function ProfilePage() {
  return (
    <>
      <PageHeader title="Perfil y textos" description="Tu foto, tu presentación, tus redes y los títulos de cada sección." />
      <Suspense fallback={<PanelSkeleton />}>
        <ProfileLoader />
      </Suspense>
    </>
  );
}

async function ProfileLoader() {
  const profile = await adminGetProfile();
  return <ProfileForm profile={profile} />;
}
