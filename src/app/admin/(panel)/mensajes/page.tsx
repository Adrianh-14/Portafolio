import { Suspense } from 'react';
import { MessageList } from '@/components/admin/message-list';
import { PageHeader, PanelSkeleton } from '@/components/admin/page-header';
import { adminGetMessages } from '@/lib/admin-data';

export default function MessagesPage() {
  return (
    <>
      <PageHeader title="Mensajes" description="Lo que te escriben desde el formulario de contacto." />
      <Suspense fallback={<PanelSkeleton />}>
        <Loader />
      </Suspense>
    </>
  );
}

async function Loader() {
  return <MessageList messages={await adminGetMessages()} />;
}
