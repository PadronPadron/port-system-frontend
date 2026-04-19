import OperationCard from '../../components/operation-card';
import Link from 'next/link';
import { getOperations } from '../../lib/api';
import { defaultLocale } from '../../lib/i18n';
import { getMessages } from '../../lib/messages';
import { t } from '../../lib/t';
import PortShell from '../../modules/port/port-shell';

type PageProps = {
  searchParams?: Promise<{
    status?: string;
    bargeNumber?: string;
  }>;
};

export default async function OperationsPage({ searchParams }: PageProps) {
  const locale = defaultLocale;
  const messages = await getMessages(locale);

  const resolvedSearchParams = searchParams ? await searchParams : undefined;

  const status = resolvedSearchParams?.status || '';
  const bargeNumber = resolvedSearchParams?.bargeNumber || '';

  const operations = await getOperations({
    status: status || undefined,
    bargeNumber: bargeNumber || undefined,
  });

  const statusOptions = [
    'DRAFT',
    'PLANNED',
    'READY_FOR_QUEUE',
    'IN_PROGRESS',
    'COMPLETED',
    'ON_HOLD',
  ];

 return (
  <PortShell
    title={t(messages.operations, 'listTitle')}
    subtitle={t(messages.operations, 'title')}
  >
    <div className="mb-6 flex justify-end">
      <Link
        href="/port/operations/new"
        className="rounded-xl border bg-white px-4 py-2 font-medium shadow-sm"
      >
        {t(messages.common, 'create')}
      </Link>
    </div>

    <form
      className="grid gap-4 rounded-2xl border bg-white p-4 shadow-sm md:grid-cols-3"
      action="/port/operations"
      method="get"
    >
        <div>
          <label className="mb-2 block text-sm font-medium">
            {t(messages.operations, 'fields.bargeNumber')}
          </label>
          <input
            type="text"
            name="bargeNumber"
            defaultValue={bargeNumber}
            className="w-full rounded-xl border px-3 py-2 outline-none"
            placeholder={t(messages.common, 'search')}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            {t(messages.common, 'status')}
          </label>
          <select
            name="status"
            defaultValue={status}
            className="w-full rounded-xl border px-3 py-2 outline-none"
          >
            <option value="">{t(messages.common, 'none')}</option>
            {statusOptions.map((item) => (
              <option key={item} value={item}>
                {t(messages.statuses, `operation.${item}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end gap-3">
          <button
            type="submit"
            className="rounded-xl border px-4 py-2 font-medium"
          >
            {t(messages.common, 'search')}
          </button>

          <Link
            href="/port/operations"
            className="rounded-xl border px-4 py-2 font-medium"
          >
            {t(messages.common, 'cancel')}
          </Link>
        </div>
      </form>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {operations.length === 0 ? (
          <div className="rounded-2xl border bg-white p-4 text-gray-500">
            Empty
          </div>
        ) : (
          operations.map((operation) => (
           <OperationCard
  key={operation.id}
  operation={operation}
  statusLabel={t(messages.statuses, `operation.${operation.status}`)}
  labels={{
    unnamedBarge: t(messages.operations, 'unnamedBarge', 'Unnamed barge'),
    client: t(messages.common, 'client'),
    slot: t(messages.common, 'slot'),
    arrival: t(messages.operations, 'labels.arrival', 'Arrival'),
    arrivalStatus: t(messages.statuses, `arrival.${operation.arrivalStatus}`),
    cargo: t(messages.operations, 'labels.cargo', 'Cargo'),
    cargoStatus: t(messages.statuses, `readiness.${operation.cargoStatus}`),
    docs: t(messages.operations, 'labels.docs', 'Docs'),
    docsStatus: t(messages.statuses, `readiness.${operation.documentsStatus}`),
    emptyValue: t(messages.common, 'none'),
  }}
/>
          ))
        )}
      </div>
    </PortShell>
  );
}
