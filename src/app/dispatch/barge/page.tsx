import Link from 'next/link';
import BargeDispatchShell from '../../../modules/dispatch/barge-shell';
import { getDashboardFull } from '../../../lib/api';

export default async function BargeDispatchDashboardPage() {
  const dashboard = await getDashboardFull();

  const cards = [
    ['Awaiting arrival', dashboard.summary.awaitingArrival, '/dispatch/barge/operations'],
    ['Awaiting readiness', dashboard.summary.awaitingReadiness, '/dispatch/barge/queue'],
    ['Ready for queue', dashboard.summary.readyForQueue, '/dispatch/barge/queue'],
    ['In progress', dashboard.summary.inProgress, '/dispatch/barge/operations'],
    ['On hold', dashboard.summary.onHold, '/dispatch/barge/operations'],
    ['Completed', dashboard.summary.completed, '/dispatch/barge/operations'],
  ];

  return (
    <BargeDispatchShell
      title="Barge Dashboard"
      subtitle="Plan and execute barge operations, slots, and queue readiness."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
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
    </BargeDispatchShell>
  );
}
