import SlotActions from '../../../components/slot-actions';
import CargoItemCard from '../../../components/cargo-item-card';
import DocumentCard from '../../../components/document-card';
import {
  AuditItem,
  CargoItem,
  getAvailableSlots,
  getCargoTypes,
  getDocumentTypes,
  getOperationFull,
  NamedEntity,
  OperationDocument,
} from '../../../lib/api';
import { defaultLocale } from '../../../lib/i18n';
import { getMessages } from '../../../lib/messages';
import { t } from '../../../lib/t';
import PortShell from '../../../modules/port/port-shell';
import {
  markArrivedAction,
  completeOperationAction,
  startOperationAction,
  holdOperationAction,
  createCargoItemAction,
  deleteCargoItemAction,
  markCargoItemReadyAction,
  reopenCargoItemAction,
  updateCargoItemAction,
  createDocumentAction,
  rejectDocumentAction,
  updateDocumentAction,
  verifyDocumentAction,
  assignSlotAction,
  unassignSlotAction,
} from './actions';
import StatusBadge from '../../../components/status-badge';
import {
  getArrivalVariant,
  getOperationStatusVariant,
  getReadinessVariant,
} from '../../../lib/status-variant';

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function OperationDetailsPage({ params }: PageProps) {
  const { id } = await params;

  const locale = defaultLocale;
  const messages = await getMessages(locale);

  const data = await getOperationFull(id);
  const operation = data.operation;
  const documentsSummary = data.summaries.documents;
  const cargoSummary = data.summaries.cargo;
  const audit = data.audit;

  const availableSlots = await getAvailableSlots();
  const documentTypes = await getDocumentTypes();
  const cargoTypes = await getCargoTypes();

  return (
    <PortShell
      title={operation.bargeName || operation.bargeNumber}
      subtitle={t(messages.operations, 'detailsTitle')}
    >
      <div className="grid gap-6 xl:grid-cols-3">
        <section className="space-y-6 xl:col-span-2">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">
              {t(messages.common, 'details')}
            </h2>

            <div className="mb-6 flex flex-wrap gap-3">
  {operation.arrivalStatus === 'NOT_ARRIVED' ? (
    <form action={markArrivedAction}>
      <input type="hidden" name="id" value={operation.id} />
      <button
        type="submit"
        className="rounded-xl border px-4 py-2 text-sm font-medium"
      >
        {t(messages.operations, 'actions.markArrived')}
      </button>
    </form>
  ) : null}

  {operation.status === 'READY_FOR_QUEUE' ? (
    <form action={startOperationAction}>
      <input type="hidden" name="id" value={operation.id} />
      <button
        type="submit"
        className="rounded-xl border px-4 py-2 text-sm font-medium"
      >
        {t(messages.operations, 'actions.start')}
      </button>
    </form>
  ) : null}

  {operation.status === 'IN_PROGRESS' ? (
    <form action={completeOperationAction}>
      <input type="hidden" name="id" value={operation.id} />
      <button
        type="submit"
        className="rounded-xl border px-4 py-2 text-sm font-medium"
      >
        {t(messages.operations, 'actions.complete')}
      </button>
    </form>
  ) : null}

  {operation.status !== 'COMPLETED' ? (
    <form action={holdOperationAction}>
      <input type="hidden" name="id" value={operation.id} />
      <button
        type="submit"
        className="rounded-xl border px-4 py-2 text-sm font-medium"
      >
        {t(messages.operations, 'actions.hold')}
      </button>
    </form>
  ) : null}
</div>

            <SlotActions
              operationId={operation.id}
              currentSlot={operation.slot ?? null}
              availableSlots={availableSlots}
              assignAction={assignSlotAction}
              unassignAction={unassignSlotAction}
              labels={{
              title: t(messages.operations, 'actions.assignSlot'),
              currentSlot: t(messages.common, 'currentSlot'),
              slotField: t(messages.operations, 'fields.slot'),
              none: t(messages.common, 'none'),
              assign: t(messages.operations, 'actions.assignSlot'),
              unassign: t(messages.operations, 'actions.unassignSlot'),
            }}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.bargeNumber')}
                </div>
                <div className="font-medium">{operation.bargeNumber}</div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.bargeName')}
                </div>
                <div className="font-medium">{operation.bargeName || '—'}</div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.client')}
                </div>
                <div className="font-medium">{operation.client?.name || '—'}</div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.vesselType')}
                </div>
                <div className="font-medium">
                  {operation.vesselType?.name || '—'}
                </div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.status')}
                </div>
                <div className="font-medium">
                <StatusBadge
                  label={t(messages.statuses, `operation.${operation.status}`)}
                  variant={getOperationStatusVariant(operation.status)}
                />
              </div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.arrivalStatus')}
                </div>
                <div className="font-medium">
                <StatusBadge
                  label={t(messages.statuses, `arrival.${operation.arrivalStatus}`)}
                  variant={getArrivalVariant(operation.arrivalStatus)}
                />
              </div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.cargoStatus')}
                </div>
                <div className="font-medium">
                <StatusBadge
                  label={t(messages.statuses, `readiness.${operation.cargoStatus}`)}
                  variant={getReadinessVariant(operation.cargoStatus)}
                />
              </div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.documentsStatus')}
                </div>
                <div className="font-medium">
                <StatusBadge
                label={t(messages.statuses, `readiness.${operation.documentsStatus}`)}
                variant={getReadinessVariant(operation.documentsStatus)}
                />
                </div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.plannedStart')}
                </div>
                <div className="font-medium">
                  {operation.plannedStart
                    ? new Date(operation.plannedStart).toLocaleString()
                    : '—'}
                </div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.plannedEnd')}
                </div>
                <div className="font-medium">
                  {operation.plannedEnd
                    ? new Date(operation.plannedEnd).toLocaleString()
                    : '—'}
                </div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.actualStart')}
                </div>
                <div className="font-medium">
                  {operation.actualStart
                    ? new Date(operation.actualStart).toLocaleString()
                    : '—'}
                </div>
              </div>

              <div>
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.actualFinish')}
                </div>
                <div className="font-medium">
                  {operation.actualFinish
                    ? new Date(operation.actualFinish).toLocaleString()
                    : '—'}
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.slot')}
                </div>
                <div className="font-medium">
                  {operation.slot
                    ? `${operation.slot.resource} — ${new Date(
                        operation.slot.startAt,
                      ).toLocaleString()}`
                    : '—'}
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="text-sm text-gray-500">
                  {t(messages.operations, 'fields.note')}
                </div>
                <div className="font-medium">{operation.note || '—'}</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">
              {t(messages.operations, 'summaries.documents')}
            </h2>
            <form
            action={createDocumentAction}
            className="mb-6 rounded-2xl border p-4"
          >
            <input type="hidden" name="id" value={operation.id} />

            <div className="grid gap-4 md:grid-cols-3">
              <div>
      <label className="mb-2 block text-sm font-medium">
        Document type
      </label>
      <select
        name="documentTypeId"
        className="w-full rounded-xl border px-3 py-2 outline-none"
        defaultValue=""
        required
      >
        <option value="">{t(messages.common, 'none')}</option>
        {documentTypes.map((item: NamedEntity) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium">
        Title
      </label>
      <input
        type="text"
        name="title"
        className="w-full rounded-xl border px-3 py-2 outline-none"
        required
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium">
        Comment
      </label>
      <input
        type="text"
        name="comment"
        className="w-full rounded-xl border px-3 py-2 outline-none"
      />
    </div>
  </div>

  <div className="mt-4">
    <button
      type="submit"
      className="rounded-xl border px-4 py-2 text-sm font-medium"
    >
      Add document
    </button>
  </div>
</form>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border p-4">
                <div className="text-sm text-gray-500">{t(messages.common, 'total')}</div>
                <div className="text-xl font-bold">{documentsSummary.total}</div>
              </div>

              <div className="rounded-xl border p-4">
                <div className="text-sm text-gray-500">{t(messages.documents, 'verified')}</div>
                <div className="text-xl font-bold">
                  {documentsSummary.verifiedCount}
                </div>
              </div>

              <div className="rounded-xl border p-4">
                <div className="text-sm text-gray-500">{t(messages.documents, 'missingRequired')}</div>
                <div className="text-xl font-bold">
                  {documentsSummary.missingRequiredCount}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {operation.documents.length === 0 ? (
                <div className="text-gray-500">
  {t(messages.documents, 'noDocuments')}
</div>
              ) : (
                operation.documents.map((doc: OperationDocument) => (
  <DocumentCard
    key={doc.id}
    operationId={operation.id}
    document={doc}
    documentTypes={documentTypes}
    updateAction={updateDocumentAction}
    verifyAction={verifyDocumentAction}
    rejectAction={rejectDocumentAction}
  labels={{
  documentType: t(messages.documents, 'documentType'),
  title: t(messages.common, 'title'),
  comment: t(messages.common, 'comment'),
  status: t(messages.common, 'status'),
  statusLabel: t(messages.statuses, `document.${doc.status}`),
  edit: t(messages.common, 'edit'),
  save: t(messages.common, 'save'),
  cancel: t(messages.common, 'cancel'),
  verify: t(messages.common, 'verify'),
  reject: t(messages.common, 'reject'),
  emptyValue: t(messages.common, 'none'),
}}
  />
))
              )}
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">
              {t(messages.operations, 'summaries.cargo')}
            </h2>
            <form
  action={createCargoItemAction}
  className="mb-6 rounded-2xl border p-4"
>
  <input type="hidden" name="id" value={operation.id} />

  <div className="grid gap-4 md:grid-cols-5">
    <div>
      <label className="mb-2 block text-sm font-medium">
        Cargo type
      </label>
      <select
        name="cargoTypeId"
        className="w-full rounded-xl border px-3 py-2 outline-none"
        defaultValue=""
        required
      >
        <option value="">{t(messages.common, 'none')}</option>
        {cargoTypes.map((item: NamedEntity) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium">
        Title
      </label>
      <input
        type="text"
        name="title"
        className="w-full rounded-xl border px-3 py-2 outline-none"
        required
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium">
        Quantity
      </label>
      <input
        type="text"
        name="quantity"
        className="w-full rounded-xl border px-3 py-2 outline-none"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium">
        Unit
      </label>
      <input
        type="text"
        name="unit"
        className="w-full rounded-xl border px-3 py-2 outline-none"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium">
        Comment
      </label>
      <input
        type="text"
        name="comment"
        className="w-full rounded-xl border px-3 py-2 outline-none"
      />
    </div>
  </div>

  <div className="mt-4">
    <button
      type="submit"
      className="rounded-xl border px-4 py-2 text-sm font-medium"
    >
      Add cargo item
    </button>
  </div>
</form>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border p-4">
                <div className="text-sm text-gray-500">{t(messages.common, 'total')}</div>
                <div className="text-xl font-bold">{cargoSummary.total}</div>
              </div>

              <div className="rounded-xl border p-4">
                <div className="text-sm text-gray-500">{t(messages.common, 'ready')}</div>
                <div className="text-xl font-bold">{cargoSummary.readyCount}</div>
              </div>

              <div className="rounded-xl border p-4">
                <div className="text-sm text-gray-500">{t(messages.common, 'pending')}</div>
                <div className="text-xl font-bold">{cargoSummary.pendingCount}</div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {operation.cargoItems.length === 0 ? (
                <div className="text-gray-500">
  {t(messages.warehouse, 'noCargoItems')}
</div>
              ) : (
              operation.cargoItems.map((item: CargoItem) => (
  <CargoItemCard
    key={item.id}
    operationId={operation.id}
    item={item}
    cargoTypes={cargoTypes}
    updateAction={updateCargoItemAction}
    deleteAction={deleteCargoItemAction}
    markReadyAction={markCargoItemReadyAction}
    reopenAction={reopenCargoItemAction}
  labels={{
  cargoType: t(messages.warehouse, 'cargoType'),
  title: t(messages.common, 'title'),
  quantity: t(messages.common, 'quantity'),
  unit: t(messages.common, 'unit'),
  comment: t(messages.common, 'comment'),
  status: t(messages.common, 'status'),
  statusLabel: t(messages.statuses, `cargo.${item.status}`),
  edit: t(messages.common, 'edit'),
  save: t(messages.common, 'save'),
  cancel: t(messages.common, 'cancel'),
  delete: t(messages.common, 'delete'),
  markReady: t(messages.common, 'markReady'),
  returnToPending: t(messages.common, 'returnToPending'),
  emptyValue: t(messages.common, 'none'),
}}
  />
))
              )}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">
              {t(messages.operations, 'summaries.audit')}
            </h2>

            <div className="space-y-3">
              {audit.length === 0 ? (
                <div className="text-gray-500">
  {t(messages.common, 'noAuditRecords')}
</div>
              ) : (
                audit.map((item: AuditItem) => (
                  <div key={item.id} className="rounded-xl border p-4">
                    <div className="font-medium">{item.action}</div>
                    <div className="mt-1 text-sm text-gray-500">
                      {item.message || '—'}
                    </div>
                    <div className="mt-2 text-xs text-gray-400">
                      {new Date(item.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </PortShell>
  );
}
