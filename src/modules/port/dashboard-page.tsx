import OperationCard from '../../components/operation-card';
import { getDashboardFull } from '../../lib/api';
import { defaultLocale } from '../../lib/i18n';
import { getMessages } from '../../lib/messages';
import { t } from '../../lib/t';
import PortShell from './port-shell';

export default async function PortDashboardPage() {
  const messages = await getMessages(defaultLocale);
  const dashboard = await getDashboardFull();

  const groups = [
    {
      key: 'awaitingArrival',
      title: t(messages.dashboard, 'groups.awaitingArrival'),
      items: dashboard.groups.awaitingArrival,
    },
    {
      key: 'awaitingReadiness',
      title: t(messages.dashboard, 'groups.awaitingReadiness'),
      items: dashboard.groups.awaitingReadiness,
    },
    {
      key: 'readyForQueue',
      title: t(messages.dashboard, 'groups.readyForQueue'),
      items: dashboard.groups.readyForQueue,
    },
    {
      key: 'inProgress',
      title: t(messages.dashboard, 'groups.inProgress'),
      items: dashboard.groups.inProgress,
    },
    {
      key: 'onHold',
      title: t(messages.dashboard, 'groups.onHold'),
      items: dashboard.groups.onHold,
    },
    {
      key: 'completed',
      title: t(messages.dashboard, 'groups.completed'),
      items: dashboard.groups.completed,
    },
  ];

  return (
    <PortShell
      title={t(messages.dashboard, 'title')}
      subtitle={t(messages.dashboard, 'summary')}
    >
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-500">
            {t(messages.dashboard, 'groups.awaitingArrival')}
          </div>
          <div className="mt-2 text-2xl font-bold">
            {dashboard.summary.awaitingArrival}
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-500">
            {t(messages.dashboard, 'groups.awaitingReadiness')}
          </div>
          <div className="mt-2 text-2xl font-bold">
            {dashboard.summary.awaitingReadiness}
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-500">
            {t(messages.dashboard, 'groups.readyForQueue')}
          </div>
          <div className="mt-2 text-2xl font-bold">
            {dashboard.summary.readyForQueue}
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-500">
            {t(messages.dashboard, 'groups.inProgress')}
          </div>
          <div className="mt-2 text-2xl font-bold">
            {dashboard.summary.inProgress}
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-500">
            {t(messages.dashboard, 'groups.onHold')}
          </div>
          <div className="mt-2 text-2xl font-bold">
            {dashboard.summary.onHold}
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <div className="text-sm text-gray-500">
            {t(messages.dashboard, 'groups.completed')}
          </div>
          <div className="mt-2 text-2xl font-bold">
            {dashboard.summary.completed}
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-8">
        {groups.map((group) => (
          <section key={group.key}>
            <h2 className="mb-4 text-xl font-semibold">{group.title}</h2>

            {group.items.length === 0 ? (
              <div className="rounded-2xl border bg-white p-4 text-gray-500">
                {t(messages.common, 'noOperationsFound')}
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {group.items.map((operation) => (
                  <OperationCard
                    key={operation.id}
                    operation={operation}
                    statusLabel={t(messages.statuses, `operation.${operation.status}`)}
                    labels={{
                      unnamedBarge: t(
                        messages.operations,
                        'unnamedBarge',
                        'Unnamed barge',
                      ),
                      client: t(messages.common, 'client'),
                      slot: t(messages.common, 'slot'),
                      arrival: t(messages.operations, 'labels.arrival', 'Arrival'),
                      arrivalStatus: t(
                        messages.statuses,
                        `arrival.${operation.arrivalStatus}`,
                      ),
                      cargo: t(messages.operations, 'labels.cargo', 'Cargo'),
                      cargoStatus: t(
                        messages.statuses,
                        `readiness.${operation.cargoStatus}`,
                      ),
                      docs: t(messages.operations, 'labels.docs', 'Docs'),
                      docsStatus: t(
                        messages.statuses,
                        `readiness.${operation.documentsStatus}`,
                      ),
                      emptyValue: t(messages.common, 'none'),
                    }}
                  />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </PortShell>
  );
}
