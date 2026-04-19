import Link from 'next/link';
import PortShell from '../../../modules/port/port-shell';
import { getOperations } from '../../../lib/api';
import { defaultLocale } from '../../../lib/i18n';
import { getMessages } from '../../../lib/messages';
import { t } from '../../../lib/t';

export default async function PortDocumentsPage() {
  const messages = await getMessages(defaultLocale);
  const operations = await getOperations();
  const pendingDocuments = operations.filter(
    (operation) => operation.documentsStatus === 'PENDING',
  );

  return (
    <PortShell
      title="Documents"
      subtitle="Operations that still need document review or missing uploads."
    >
      <div className="space-y-4">
        {pendingDocuments.map((operation) => (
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
                {t(messages.statuses, `readiness.${operation.documentsStatus}`)}
              </span>
            </div>
            <div className="mt-3 text-sm text-gray-600">
              Client: {operation.client?.name ?? 'No client'}
            </div>
          </Link>
        ))}
      </div>
    </PortShell>
  );
}
