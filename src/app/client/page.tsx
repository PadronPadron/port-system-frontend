import { redirect } from 'next/navigation';
import ClientShell from '../../modules/client/client-shell';
import {
  getClientPortalDashboard,
  getCurrentAuthContext,
} from '../../lib/api';

export default async function ClientDashboardPage() {
  const auth = await getCurrentAuthContext();

  if (!auth || auth.role !== 'client') {
    redirect('/auth/login');
  }

  if (!auth.selectedPortId) {
    redirect('/client/ports');
  }

  const dashboard = await getClientPortalDashboard();
  const entries = Object.entries(dashboard).filter(
    ([, value]) => typeof value === 'number',
  ) as Array<[string, number]>;

  return (
    <ClientShell
      title="Dashboard"
      subtitle={`Working in port ${auth.selectedPortId}`}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {entries.map(([key, value]) => (
          <div key={key} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="text-sm text-gray-500">{key}</div>
            <div className="mt-2 text-3xl font-bold">{value}</div>
          </div>
        ))}
      </div>
    </ClientShell>
  );
}
