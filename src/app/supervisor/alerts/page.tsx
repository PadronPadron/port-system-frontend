import SupervisorShell from '../../../modules/supervisor/supervisor-shell';
import { getDashboardFull } from '../../../lib/api';

export default async function SupervisorAlertsPage() {
  const dashboard = await getDashboardFull();

  const alerts = [
    ['Missing documents', dashboard.alerts.missingDocuments.count],
    ['Missing cargo', dashboard.alerts.missingCargo.count],
    [
      'Slot assigned but not arrived',
      dashboard.alerts.slotAssignedButNotArrived.count,
    ],
    ['Overdue planned start', dashboard.alerts.overduePlannedStart.count],
  ];

  return (
    <SupervisorShell
      title="Alerts / Exceptions"
      subtitle="Operational exceptions that need supervisor attention."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {alerts.map(([label, value]) => (
          <div key={label} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="text-sm text-gray-500">{label}</div>
            <div className="mt-2 text-3xl font-bold">{value}</div>
          </div>
        ))}
      </div>
    </SupervisorShell>
  );
}
