import OperationCard from '../../../components/operation-card';
import SupervisorShell from '../../../modules/supervisor/supervisor-shell';
import { getOperations } from '../../../lib/api';
import { defaultLocale } from '../../../lib/i18n';
import { getMessages } from '../../../lib/messages';
import { t } from '../../../lib/t';

export default async function SupervisorOperationsPage() {
  const [operations, messages] = await Promise.all([
    getOperations(),
    getMessages(defaultLocale),
  ]);

  return (
    <SupervisorShell
      title="Operations Board"
      subtitle="All barge operations in the current port context."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {operations.map((operation) => (
          <OperationCard
            key={operation.id}
            operation={operation}
            hrefBase="/dispatch/barge/operations"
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
    </SupervisorShell>
  );
}
