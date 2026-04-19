import Link from 'next/link';
import TruckDispatchShell from '../../../../modules/dispatch/truck-shell';
import { getSlots } from '../../../../lib/api';

export default async function TruckDispatchSlotsPage() {
  const slots = await getSlots(undefined, 'TRUCK');

  return (
    <TruckDispatchShell
      title="Truck Slot Planning"
      subtitle="Review truck slot windows and planning state."
    >
      <div className="mb-6 flex justify-end">
        <Link
          href="/port/slots"
          className="rounded-xl border bg-white px-4 py-2 font-medium shadow-sm"
        >
          Open slot workspace
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {slots.map((slot) => (
          <div key={slot.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="text-sm text-gray-500">{slot.status}</div>
            <div className="mt-1 text-lg font-semibold">{slot.resource}</div>
            <div className="mt-3 text-sm text-gray-600">{slot.startAt}</div>
          </div>
        ))}
      </div>
    </TruckDispatchShell>
  );
}
