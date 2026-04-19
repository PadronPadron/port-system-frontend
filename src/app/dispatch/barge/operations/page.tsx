import Link from 'next/link';
import OperationCard from '../../../../components/operation-card';
import BargeDispatchShell from '../../../../modules/dispatch/barge-shell';
import { getOperations } from '../../../../lib/api';
import { defaultLocale } from '../../../../lib/i18n';
import { getMessages } from '../../../../lib/messages';
import { t } from '../../../../lib/t';

export default async function BargeDispatchOperationsPage() {
  const [operations, messages] = await Promise.all([
    getOperations({ transportType: 'BARGE' }),
    getMessages(defaultLocale),
  ]);

  return (
    <BargeDispatchShell
      title="Barge Operations List"
      subtitle="Create, assign, arrive, start, complete, hold, and resume barge work."
    >
      <div className="mb-6 flex justify-end">
        <Link
          href="/port/operations/new"
          className="rounded-xl border bg-white px-4 py-2 font-medium shadow-sm"
        >
          Create operation
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {operations.map((operation) => (
          <OperationCard
            key={operation.id}
            operation={operation}
            hrefBase="/port/operations"
            statusLabel={t(messages.statuses, `operation.${operation.status}`)}
            labels={{
              unnamedBarge: t(messages.operations, 'unnamedBarge', 'Unnamed barge'),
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
    </BargeDispatchShell>
  );
}
