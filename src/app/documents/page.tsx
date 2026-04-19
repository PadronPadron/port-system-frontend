import DocumentsShell from '../../modules/documents/documents-shell';
import { getOperations } from '../../lib/api';

export default async function DocumentsDashboardPage() {
  const operations = await getOperations();
  const pending = operations.filter((item) => item.documentsStatus === 'PENDING');

  return (
    <DocumentsShell
      title="Documents Dashboard"
      subtitle="Pending and missing documents across current operations."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-gray-500">Pending operations</div>
          <div className="mt-2 text-3xl font-bold">{pending.length}</div>
        </div>
      </div>
    </DocumentsShell>
  );
}
