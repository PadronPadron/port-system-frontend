import Link from 'next/link';
import { redirect } from 'next/navigation';
import ClientShell from '../../../modules/client/client-shell';
import {
  getClientPortalTruckVisits,
  getCurrentAuthContext,
} from '../../../lib/api';

export default async function ClientTruckVisitsPage() {
  const auth = await getCurrentAuthContext();

  if (!auth || auth.role !== 'client') {
    redirect('/auth/login');
  }

  if (!auth.selectedPortId) {
    redirect('/client/ports');
  }

  const truckVisits = await getClientPortalTruckVisits();

  return (
    <ClientShell
      title="My Truck Visits"
      subtitle="Road transport requests and execution status for the selected port."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {truckVisits.map((visit) => (
          <Link
            key={visit.id}
            href={`/client/truck-visits/${visit.id}`}
            className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="text-sm text-gray-500">{visit.status}</div>
            <div className="mt-1 text-lg font-semibold">{visit.truckNumber}</div>
            <div className="mt-3 text-sm text-gray-600">
              Driver: {visit.driverName}
            </div>
          </Link>
        ))}
      </div>
    </ClientShell>
  );
}
