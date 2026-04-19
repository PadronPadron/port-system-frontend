import Link from 'next/link';
import { OperationCard as OperationCardType } from '../types/dashboard';
import StatusBadge from './status-badge';
import {
  getArrivalVariant,
  getOperationStatusVariant,
  getReadinessVariant,
} from '../lib/status-variant';

type Props = {
  operation: OperationCardType;
  statusLabel: string;
  hrefBase?: string;
  labels: {
    unnamedBarge: string;
    client: string;
    slot: string;
    arrival: string;
    arrivalStatus: string;
    cargo: string;
    cargoStatus: string;
    docs: string;
    docsStatus: string;
    emptyValue: string;
  };
};

export default function OperationCard({
  operation,
  statusLabel,
  hrefBase = '/port/operations',
  labels,
}: Props) {
  return (
    <Link
      href={`${hrefBase}/${operation.id}`}
      className="block rounded-2xl border bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-gray-500">{operation.bargeNumber}</div>
          <div className="text-lg font-semibold">
            {operation.bargeName || labels.unnamedBarge}
          </div>
        </div>

        <StatusBadge
          label={statusLabel}
          variant={getOperationStatusVariant(operation.status)}
        />
      </div>

      <div className="mt-3 space-y-2 text-sm text-gray-700">
        <div>
          <span className="font-medium">{labels.client}:</span>{' '}
          {operation.client?.name || labels.emptyValue}
        </div>

        <div className="flex flex-wrap gap-2">
          <StatusBadge
            label={`${labels.arrival}: ${labels.arrivalStatus}`}
            variant={getArrivalVariant(operation.arrivalStatus)}
          />
          <StatusBadge
            label={`${labels.cargo}: ${labels.cargoStatus}`}
            variant={getReadinessVariant(operation.cargoStatus)}
          />
          <StatusBadge
            label={`${labels.docs}: ${labels.docsStatus}`}
            variant={getReadinessVariant(operation.documentsStatus)}
          />
        </div>

        <div>
          <span className="font-medium">{labels.slot}:</span>{' '}
          {operation.slot
            ? `${operation.slot.resource} (${new Date(
                operation.slot.startAt,
              ).toLocaleString()})`
            : labels.emptyValue}
        </div>
      </div>
    </Link>
  );
}
