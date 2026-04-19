import BargeDispatchShell from '../../../../modules/dispatch/barge-shell';
import { getDashboardFull } from '../../../../lib/api';

export default async function BargeDispatchQueuePage() {
  const dashboard = await getDashboardFull();

  const groups = [
    ['Awaiting arrival', dashboard.groups.awaitingArrival.length],
    ['Awaiting readiness', dashboard.groups.awaitingReadiness.length],
    ['Ready for queue', dashboard.groups.readyForQueue.length],
    ['In progress', dashboard.groups.inProgress.length],
    ['On hold', dashboard.groups.onHold.length],
  ];

  return (
    <BargeDispatchShell
      title="Queue / Readiness"
      subtitle="Readiness-driven queue state for dispatch decisions."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {groups.map(([label, value]) => (
          <div key={label} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="text-sm text-gray-500">{label}</div>
            <div className="mt-2 text-3xl font-bold">{value}</div>
          </div>
        ))}
      </div>
    </BargeDispatchShell>
  );
}
