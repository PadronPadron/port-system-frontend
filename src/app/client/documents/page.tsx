import { redirect } from 'next/navigation';
import SimpleTable from '../../../components/tables/simple-table';
import ClientShell from '../../../modules/client/client-shell';
import {
  getClientPortalDocuments,
  getCurrentAuthContext,
} from '../../../lib/api';

export default async function ClientDocumentsPage() {
  const auth = await getCurrentAuthContext();

  if (!auth || auth.role !== 'client') {
    redirect('/auth/login');
  }

  if (!auth.selectedPortId) {
    redirect('/client/ports');
  }

  const documents = await getClientPortalDocuments();

  return (
    <ClientShell
      title="My Documents"
      subtitle="Documents and review state for the selected port."
    >
      <SimpleTable
        rows={documents}
        columns={[
          {
            key: 'title',
            header: 'Title',
            render: (doc) => doc.title,
          },
          {
            key: 'type',
            header: 'Type',
            render: (doc) => doc.documentType?.name ?? 'Unknown',
          },
          {
            key: 'operation',
            header: 'Operation',
            render: (doc) => doc.operation?.bargeNumber ?? 'No operation',
          },
          {
            key: 'status',
            header: 'Status',
            render: (doc) => doc.status,
          },
        ]}
      />
    </ClientShell>
  );
}
