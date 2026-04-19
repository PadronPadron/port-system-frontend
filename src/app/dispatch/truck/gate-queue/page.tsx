import TruckDispatchShell from '../../../../modules/dispatch/truck-shell';
import { getTruckVisits } from '../../../../lib/api';

export default async function TruckDispatchGateQueuePage() {
  const truckVisits = await getTruckVisits();
  const queue = truckVisits.filter((item) =>
    ['ARRIVED', 'AT_GATE', 'LOADING'].includes(item.status),
  );

  return (
    <TruckDispatchShell
      title="Gate Queue"
      subtitle="Trucks already in the terminal flow and waiting for next step."
    >
      <div className="space-y-4">
        {queue.map((visit) => (
          <div key={visit.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="text-sm text-gray-500">{visit.status}</div>
            <div className="mt-1 text-lg font-semibold">{visit.truckNumber}</div>
            <div className="mt-3 text-sm text-gray-600">
              Driver: {visit.driverName}
            </div>
          </div>
        ))}
      </div>
    </TruckDispatchShell>
  );
}
