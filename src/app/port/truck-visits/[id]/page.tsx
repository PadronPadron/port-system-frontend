import PortShell from '../../../../modules/port/port-shell';
import { getTruckVisit } from '../../../../lib/api';
import {
  cancelTruckVisitAction,
  completeTruckVisitAction,
  markTruckVisitArrivedAction,
  markTruckVisitAtGateAction,
  startTruckVisitLoadingAction,
} from './actions';

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PortTruckVisitDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const visit = await getTruckVisit(id);

  const actions = [
    {
      label: 'Mark arrived',
      visible: visit.status === 'SCHEDULED',
      action: markTruckVisitArrivedAction,
    },
    {
      label: 'Mark at gate',
      visible: visit.status === 'ARRIVED',
      action: markTruckVisitAtGateAction,
    },
    {
      label: 'Start loading',
      visible: visit.status === 'AT_GATE',
      action: startTruckVisitLoadingAction,
    },
    {
      label: 'Complete',
      visible: visit.status === 'LOADING',
      action: completeTruckVisitAction,
    },
    {
      label: 'Cancel',
      visible: !['COMPLETED', 'CANCELLED'].includes(visit.status),
      action: cancelTruckVisitAction,
    },
  ];

  return (
    <PortShell
      title={visit.truckNumber}
      subtitle="Truck visit execution flow for port staff."
    >
      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap gap-3">
            {actions.filter((item) => item.visible).map((item) => (
              <form key={item.label} action={item.action}>
                <input type="hidden" name="id" value={visit.id} />
                <button className="rounded-xl border px-4 py-2 text-sm font-medium">
                  {item.label}
                </button>
              </form>
            ))}
          </div>

          <dl className="grid gap-4 md:grid-cols-2">
            <div>
              <dt className="text-sm text-gray-500">Status</dt>
              <dd className="font-medium">{visit.status}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Client</dt>
              <dd className="font-medium">{visit.client?.name ?? 'No client'}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Driver</dt>
              <dd className="font-medium">{visit.driverName}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Driver document</dt>
              <dd className="font-medium">
                {visit.driverDocument ?? 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Trailer</dt>
              <dd className="font-medium">{visit.trailerNumber ?? 'No trailer'}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Slot</dt>
              <dd className="font-medium">{visit.slot?.resource ?? 'Unassigned'}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Planned arrival</dt>
              <dd className="font-medium">{visit.plannedArrival ?? 'Not set'}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Reference</dt>
              <dd className="font-medium">
                {visit.referenceNumber ?? 'No reference'}
              </dd>
            </div>
            <div className="md:col-span-2">
              <dt className="text-sm text-gray-500">Cargo description</dt>
              <dd className="font-medium">
                {visit.cargoDescription ?? 'No cargo description'}
              </dd>
            </div>
            <div className="md:col-span-2">
              <dt className="text-sm text-gray-500">Note</dt>
              <dd className="font-medium">{visit.note ?? 'No note'}</dd>
            </div>
          </dl>
        </section>

        <aside className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Timeline</h2>
          <div className="mt-5 space-y-4 text-sm">
            <div>
              <div className="text-gray-500">Arrived at</div>
              <div className="font-medium">{visit.arrivedAt ?? 'Not yet'}</div>
            </div>
            <div>
              <div className="text-gray-500">Gate in</div>
              <div className="font-medium">{visit.gateInAt ?? 'Not yet'}</div>
            </div>
            <div>
              <div className="text-gray-500">Loading started</div>
              <div className="font-medium">
                {visit.loadingStartedAt ?? 'Not yet'}
              </div>
            </div>
            <div>
              <div className="text-gray-500">Completed at</div>
              <div className="font-medium">{visit.completedAt ?? 'Not yet'}</div>
            </div>
          </div>
        </aside>
      </div>
    </PortShell>
  );
}
