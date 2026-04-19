import Link from 'next/link';
import PortShell from '../../../modules/port/port-shell';
import { getTruckVisits } from '../../../lib/api';

export default async function PortTruckVisitsPage() {
  const truckVisits = await getTruckVisits();

  return (
    <PortShell
      title="Truck Visits"
      subtitle="Shared yard, gate, and loading flow for road transport."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {truckVisits.map((visit) => (
          <div key={visit.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm text-gray-500">{visit.status}</div>
                <div className="text-lg font-semibold">{visit.truckNumber}</div>
              </div>
              <span className="rounded-full border px-3 py-1 text-xs font-medium">
                {visit.client?.name ?? 'No client'}
              </span>
            </div>
            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <div>Driver: {visit.driverName}</div>
              <div>Slot: {visit.slot?.resource ?? 'Unassigned'}</div>
              <div>Planned arrival: {visit.plannedArrival ?? 'Not set'}</div>
            </div>
            <div className="mt-4">
              <Link
                href={`/port/truck-visits/${visit.id}`}
                className="text-sm font-medium underline-offset-4 hover:underline"
              >
                Open detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </PortShell>
  );
}
