import { redirect } from 'next/navigation';
import ClientShell from '../../../modules/client/client-shell';
import {
  getClientPortalOperations,
  getCurrentAuthContext,
} from '../../../lib/api';

export default async function ClientOperationsPage() {
  const auth = await getCurrentAuthContext();

  if (!auth || auth.role !== 'client') {
    redirect('/auth/login');
  }

  if (!auth.selectedPortId) {
    redirect('/client/ports');
  }

  const operations = await getClientPortalOperations();

  return (
    <ClientShell
      title="My Barge Operations"
      subtitle="Operations visible to the authenticated company in the selected port."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {operations.map((operation) => (
          <div key={operation.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="text-sm text-gray-500">{operation.status}</div>
            <div className="mt-1 text-lg font-semibold">{operation.bargeNumber}</div>
            <div className="mt-2 text-sm text-gray-600">
              {operation.bargeName ?? 'Unnamed barge'}
            </div>
            <div className="mt-3 text-sm text-gray-600">
              Slot: {operation.slot?.resource ?? 'Unassigned'}
            </div>
          </div>
        ))}
      </div>
    </ClientShell>
  );
}
