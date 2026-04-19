import Link from 'next/link';
import SupervisorShell from '../../../modules/supervisor/supervisor-shell';
import { getOperations } from '../../../lib/api';
import { defaultLocale } from '../../../lib/i18n';
import { getMessages } from '../../../lib/messages';
import { t } from '../../../lib/t';

export default async function SupervisorWarehousePage() {
  const messages = await getMessages(defaultLocale);
  const operations = await getOperations();
  const pending = operations.filter((item) => item.cargoStatus === 'PENDING');

  return (
    <SupervisorShell
      title="Warehouse Overview"
      subtitle="Operations waiting on cargo readiness and yard handling."
    >
      <div className="space-y-4">
        {pending.map((operation) => (
          <Link
            key={operation.id}
            href={`/operations/${operation.id}`}
            className="block rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="text-sm text-gray-500">{operation.bargeNumber}</div>
            <div className="mt-1 text-lg font-semibold">
              {operation.bargeName ?? 'Unnamed barge'}
            </div>
            <div className="mt-2 text-sm text-gray-600">
              Cargo: {t(messages.statuses, `readiness.${operation.cargoStatus}`)}
            </div>
          </Link>
        ))}
      </div>
    </SupervisorShell>
  );
}
