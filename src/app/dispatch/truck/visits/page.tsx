import Link from 'next/link';
import TruckDispatchShell from '../../../../modules/dispatch/truck-shell';
import { getTruckVisits } from '../../../../lib/api';

export default async function TruckDispatchVisitsPage() {
  const truckVisits = await getTruckVisits();

  return (
    <TruckDispatchShell
      title="Truck Visits List"
      subtitle="Manage truck slots, arrivals, gate movement, loading, and completion."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {truckVisits.map((visit) => (
          <Link
            key={visit.id}
            href={`/port/truck-visits/${visit.id}`}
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
    </TruckDispatchShell>
  );
}
