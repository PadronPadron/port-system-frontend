import Link from 'next/link';
import SupervisorShell from '../../../modules/supervisor/supervisor-shell';
import { getTruckVisits } from '../../../lib/api';

export default async function SupervisorTruckVisitsPage() {
  const truckVisits = await getTruckVisits();

  return (
    <SupervisorShell
      title="Truck Visits Overview"
      subtitle="Queue, gate flow, and loading state for road transport."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {truckVisits.map((visit) => (
          <Link
            key={visit.id}
            href={`/dispatch/truck/visits/${visit.id}`}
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
    </SupervisorShell>
  );
}
