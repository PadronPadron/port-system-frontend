import Link from 'next/link';
import SupervisorShell from '../../modules/supervisor/supervisor-shell';
import { getDashboardFull } from '../../lib/api';

export default async function SupervisorDashboardPage() {
  const dashboard = await getDashboardFull();

  const cards = [
    {
      label: 'Awaiting Arrival',
      value: dashboard.summary.awaitingArrival,
      href: '/supervisor/operations',
    },
    {
      label: 'Awaiting Readiness',
      value: dashboard.summary.awaitingReadiness,
      href: '/supervisor/operations',
    },
    {
      label: 'Ready For Queue',
      value: dashboard.summary.readyForQueue,
      href: '/supervisor/operations',
    },
    {
      label: 'In Progress',
      value: dashboard.summary.inProgress,
      href: '/supervisor/operations',
    },
    {
      label: 'On Hold',
      value: dashboard.summary.onHold,
      href: '/supervisor/alerts',
    },
    {
      label: 'Completed',
      value: dashboard.summary.completed,
      href: '/supervisor/operations',
    },
  ];

  return (
    <SupervisorShell
      title="Supervisor Dashboard"
      subtitle="Cross-functional overview of operations, readiness, exceptions, and flow."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="text-sm text-gray-500">{card.label}</div>
            <div className="mt-2 text-3xl font-bold">{card.value}</div>
          </Link>
        ))}
      </div>
    </SupervisorShell>
  );
}
