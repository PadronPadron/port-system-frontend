import SupervisorShell from '../../../modules/supervisor/supervisor-shell';
import { getSlots } from '../../../lib/api';

export default async function SupervisorSlotsPage() {
  const slots = await getSlots();

  return (
    <SupervisorShell
      title="Slots Overview"
      subtitle="Current barge slot availability and reservations."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {slots.map((slot) => (
          <div key={slot.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="text-sm text-gray-500">{slot.status}</div>
            <div className="mt-1 text-lg font-semibold">{slot.resource}</div>
            <div className="mt-3 text-sm text-gray-600">{slot.startAt}</div>
          </div>
        ))}
      </div>
    </SupervisorShell>
  );
}
