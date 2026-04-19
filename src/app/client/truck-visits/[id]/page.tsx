import { redirect } from 'next/navigation';
import ClientShell from '../../../../modules/client/client-shell';
import {
  getClientPortalTruckVisit,
  getCurrentAuthContext,
} from '../../../../lib/api';

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ClientTruckVisitDetailsPage({
  params,
}: PageProps) {
  const auth = await getCurrentAuthContext();

  if (!auth || auth.role !== 'client') {
    redirect('/auth/login');
  }

  if (!auth.selectedPortId) {
    redirect('/client/ports');
  }

  const { id } = await params;
  const visit = await getClientPortalTruckVisit(id);

  return (
    <ClientShell
      title={visit.truckNumber}
      subtitle="Truck visit detail in the selected client port context."
    >
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <dl className="grid gap-4 md:grid-cols-2">
          <div>
            <dt className="text-sm text-gray-500">Status</dt>
            <dd className="font-medium">{visit.status}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Driver</dt>
            <dd className="font-medium">{visit.driverName}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Client</dt>
            <dd className="font-medium">{visit.client?.name ?? 'No client'}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Slot</dt>
            <dd className="font-medium">{visit.slot?.resource ?? 'Unassigned'}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Planned arrival</dt>
            <dd className="font-medium">{visit.plannedArrival ?? 'Not set'}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Cargo</dt>
            <dd className="font-medium">
              {visit.cargoDescription ?? 'No cargo description'}
            </dd>
          </div>
        </dl>
      </div>
    </ClientShell>
  );
}
