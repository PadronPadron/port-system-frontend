import Link from 'next/link';
import { getReferenceData } from '../../../lib/api';
import { defaultLocale } from '../../../lib/i18n';
import { getMessages } from '../../../lib/messages';
import { t } from '../../../lib/t';
import PortShell from '../../../modules/port/port-shell';
import { createOperationAction } from './actions';

export default async function NewOperationPage() {
  const locale = defaultLocale;
  const messages = await getMessages(locale);
  const referenceData = await getReferenceData();

  return (
    <PortShell
      title={t(messages.common, 'create')}
      subtitle={t(messages.operations, 'createTitle', 'Create operation')}
    >
      <form
        action={createOperationAction}
        className="max-w-3xl rounded-2xl border bg-white p-6 shadow-sm"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              {t(messages.operations, 'fields.bargeNumber')}
            </label>
            <input
              type="text"
              name="bargeNumber"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {t(messages.operations, 'fields.bargeName')}
            </label>
            <input
              type="text"
              name="bargeName"
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {t(messages.operations, 'fields.client')}
            </label>
            <select
              name="clientId"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              defaultValue=""
            >
              <option value="">{t(messages.common, 'none')}</option>
              {referenceData.clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {t(messages.operations, 'fields.vesselType')}
            </label>
            <select
              name="vesselTypeId"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              defaultValue=""
            >
              <option value="">{t(messages.common, 'none')}</option>
              {referenceData.vesselTypes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium">
              {t(messages.operations, 'fields.note')}
            </label>
            <textarea
              name="note"
              rows={4}
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="submit"
            className="rounded-xl border px-4 py-2 font-medium"
          >
            {t(messages.common, 'create')}
          </button>

          <Link
            href="/port/operations"
            className="rounded-xl border px-4 py-2 font-medium"
          >
            {t(messages.common, 'cancel')}
          </Link>
        </div>
      </form>
    </PortShell>
  );
}
