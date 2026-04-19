import Link from 'next/link';
import PortShell from '../../../modules/port/port-shell';
import { getOperations } from '../../../lib/api';
import { defaultLocale } from '../../../lib/i18n';
import { getMessages } from '../../../lib/messages';
import { t } from '../../../lib/t';

export default async function PortWarehousePage() {
  const messages = await getMessages(defaultLocale);
  const operations = await getOperations();
  const pendingCargo = operations.filter(
    (operation) => operation.cargoStatus === 'PENDING',
  );

  return (
    <PortShell
      title="Warehouse"
      subtitle="Operations waiting for cargo readiness confirmation."
    >
      <div className="space-y-4">
        {pendingCargo.map((operation) => (
          <Link
            key={operation.id}
            href={`/port/operations/${operation.id}`}
            className="block rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm text-gray-500">{operation.bargeNumber}</div>
                <div className="text-lg font-semibold">
                  {operation.bargeName ?? 'Unnamed barge'}
                </div>
              </div>
              <span className="rounded-full border px-3 py-1 text-xs font-medium">
                {t(messages.statuses, `readiness.${operation.cargoStatus}`)}
              </span>
            </div>
            <div className="mt-3 text-sm text-gray-600">
              Slot: {operation.slot?.resource ?? 'No slot'}
            </div>
          </Link>
        ))}
      </div>
    </PortShell>
  );
}
