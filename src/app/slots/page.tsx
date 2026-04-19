import { Slot } from '../../lib/api';
import { createSlotAction } from './actions';
import { getSlots } from '../../lib/api';
import { defaultLocale } from '../../lib/i18n';
import { getMessages } from '../../lib/messages';
import { t } from '../../lib/t';
import Link from 'next/link';
import PortShell from '../../modules/port/port-shell';

type PageProps = {
  searchParams?: Promise<{
    status?: string;
  }>;
};

export default async function SlotsPage({ searchParams }: PageProps) {
  const locale = defaultLocale;
  const messages = await getMessages(locale);

  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const status = resolvedSearchParams?.status || '';

  const slots = await getSlots(status || undefined);

  const statusOptions = [
    'AVAILABLE',
    'RESERVED',
    'IN_USE',
    'COMPLETED',
    'BLOCKED',
  ];

  return (
    <PortShell
      title={t(messages.navigation, 'slots')}
      subtitle={t(messages.slots ?? {}, 'title', 'Slots')}
    >
      <div className="grid gap-6 xl:grid-cols-3">
        <section className="xl:col-span-1">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">
  {t(messages.slots, 'createSlot')}
</h2>

            <form action={createSlotAction} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
  {t(messages.common, 'resource')}
</label>
                <input
                  type="text"
                  name="resource"
                  className="w-full rounded-xl border px-3 py-2 outline-none"
                  placeholder="LINE_1"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
  {t(messages.common, 'start')}
</label>
                <input
                  type="datetime-local"
                  name="startAt"
                  className="w-full rounded-xl border px-3 py-2 outline-none"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
  {t(messages.common, 'end')}
</label>
                <input
                  type="datetime-local"
                  name="endAt"
                  className="w-full rounded-xl border px-3 py-2 outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="rounded-xl border px-4 py-2 font-medium"
              >
                {t(messages.common, 'create')}
              </button>
            </form>
          </div>
        </section>

        <section className="xl:col-span-2 space-y-6">
          <div className="rounded-2xl border bg-white p-4 shadow-sm">
            <form action="/port/slots" method="get" className="flex flex-wrap gap-3">
              <select
                name="status"
                defaultValue={status}
                className="rounded-xl border px-3 py-2 outline-none"
              >
                <option value="">{t(messages.common, 'none')}</option>
                {statusOptions.map((item) => (
                  <option key={item} value={item}>
                    {t(messages.statuses, `slot.${item}`)}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="rounded-xl border px-4 py-2 font-medium"
              >
                {t(messages.common, 'search')}
              </button>

              <Link
                href="/port/slots"
                className="rounded-xl border px-4 py-2 font-medium"
              >
                {t(messages.common, 'cancel')}
              </Link>
            </form>
          </div>

          <div className="grid gap-4">
            {slots.length === 0 ? (
              <div className="rounded-2xl border bg-white p-4 text-gray-500">
  {t(messages.slots, 'noSlots')}
</div>
            ) : (
              slots.map((slot: Slot) => (
                <div
                  key={slot.id}
                  className="rounded-2xl border bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="text-sm text-gray-500">{t(messages.common, 'resource')}</div>
                      <div className="text-lg font-semibold">{slot.resource}</div>
                    </div>

                    <div className="rounded-full border px-3 py-1 text-xs">
                      {t(messages.statuses, `slot.${slot.status}`)}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div>
                      <div className="text-sm text-gray-500">{t(messages.common, 'start')}</div>
                      <div className="font-medium">
                        {new Date(slot.startAt).toLocaleString()}
                      </div>
                    </div>

                    <div>
                      <div className="text-sm text-gray-500">{t(messages.common, 'end')}</div>
                      <div className="font-medium">
                        {new Date(slot.endAt).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="text-sm text-gray-500">{t(messages.common, 'operationsCount')}</div>
                    <div className="mt-1 font-medium">
                      {slot.operations?.length || 0}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </PortShell>
  );
}
