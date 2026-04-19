import Link from 'next/link';
import TruckDispatchShell from '../../../modules/dispatch/truck-shell';
import { getTruckVisits } from '../../../lib/api';

export default async function TruckDispatchDashboardPage() {
  const truckVisits = await getTruckVisits();

  const grouped = {
    requested: truckVisits.filter((item) => item.status === 'REQUESTED').length,
    scheduled: truckVisits.filter((item) => item.status === 'SCHEDULED').length,
    arrived: truckVisits.filter((item) => item.status === 'ARRIVED').length,
    atGate: truckVisits.filter((item) => item.status === 'AT_GATE').length,
    loading: truckVisits.filter((item) => item.status === 'LOADING').length,
  };

  const cards = [
    ['Requested', grouped.requested, '/dispatch/truck/visits'],
    ['Scheduled', grouped.scheduled, '/dispatch/truck/visits'],
    ['Arrived', grouped.arrived, '/dispatch/truck/gate-queue'],
    ['At Gate', grouped.atGate, '/dispatch/truck/gate-queue'],
    ['Loading', grouped.loading, '/dispatch/truck/visits'],
  ];

  return (
    <TruckDispatchShell
      title="Truck Dashboard"
      subtitle="Road transport queue, slot planning, and gate execution."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {cards.map(([label, value, href]) => (
          <Link
            key={label}
            href={href as string}
            className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="text-sm text-gray-500">{label}</div>
            <div className="mt-2 text-3xl font-bold">{value}</div>
          </Link>
        ))}
      </div>
    </TruckDispatchShell>
  );
}
