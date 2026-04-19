'use client';

import { useState } from 'react';
import { formatDateTime } from '../lib/date';

type Slot = {
  id: string;
  resource: string;
  startAt: string;
};

type Props = {
  operationId: string;
  currentSlot: {
    id: string;
    resource: string;
    startAt: string;
  } | null;
  availableSlots: Slot[];
  assignAction: (formData: FormData) => void | Promise<void>;
  unassignAction: (formData: FormData) => void | Promise<void>;
  labels: {
    title: string;
    currentSlot: string;
    slotField: string;
    none: string;
    assign: string;
    unassign: string;
  };
};

export default function SlotActions({
  operationId,
  currentSlot,
  availableSlots,
  assignAction,
  unassignAction,
  labels,
}: Props) {
  const [selectedSlotId, setSelectedSlotId] = useState('');

  return (
    <div className="mb-6 rounded-2xl border p-4">
      <div className="mb-3 text-sm font-medium">{labels.title}</div>

      <div className="mb-4 text-sm text-gray-600">
        {labels.currentSlot}:{' '}
        {currentSlot
          ? `${currentSlot.resource} — ${formatDateTime(currentSlot.startAt)}`
          : '—'}
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-end">
        <form
          action={assignAction}
          className="flex flex-1 flex-col gap-2 md:flex-row md:items-end"
        >
          <input type="hidden" name="id" value={operationId} />
          <input type="hidden" name="slotId" value={selectedSlotId} />

          <div className="flex-1">
            <label className="mb-2 block text-sm font-medium">
              {labels.slotField}
            </label>

            <select
              className="w-full rounded-xl border px-3 py-2 outline-none"
              value={selectedSlotId}
              onChange={(e) => setSelectedSlotId(e.target.value)}
            >
              <option value="">{labels.none}</option>
              {availableSlots.map((slot) => (
                <option key={slot.id} value={slot.id}>
                  {slot.resource} — {formatDateTime(slot.startAt)}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={!selectedSlotId}
            className="rounded-xl border px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
          >
            {labels.assign}
          </button>
        </form>

        {currentSlot ? (
          <form action={unassignAction}>
            <input type="hidden" name="id" value={operationId} />
            <button
              type="submit"
              className="rounded-xl border px-4 py-2 text-sm font-medium"
            >
              {labels.unassign}
            </button>
          </form>
        ) : null}
      </div>
    </div>
  );
}