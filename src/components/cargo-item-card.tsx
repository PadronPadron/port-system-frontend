'use client';

import { useState } from 'react';
import StatusBadge from './status-badge';
import { getReadinessVariant } from '../lib/status-variant';

type CargoType = {
  id: string;
  name: string;
};

type CargoItem = {
  id: string;
  cargoTypeId: string;
  title: string;
  quantity?: string | null;
  unit?: string | null;
  comment?: string | null;
  status: 'PENDING' | 'READY';
  cargoType?: {
    name?: string | null;
  } | null;
};

type Props = {
  operationId: string;
  item: CargoItem;
  cargoTypes: CargoType[];
  updateAction: (formData: FormData) => void | Promise<void>;
  deleteAction: (formData: FormData) => void | Promise<void>;
  markReadyAction: (formData: FormData) => void | Promise<void>;
  reopenAction: (formData: FormData) => void | Promise<void>;
  labels: {
    cargoType: string;
    title: string;
    quantity: string;
    unit: string;
    comment: string;
    status: string;
    edit: string;
    save: string;
    cancel: string;
    delete: string;
    markReady: string;
    returnToPending: string;
    emptyValue: string;
    statusLabel: string;
  };
};

export default function CargoItemCard({
  operationId,
  item,
  cargoTypes,
  updateAction,
  deleteAction,
  markReadyAction,
  reopenAction,
  labels,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);

  if (item.status === 'READY') {
    return (
      <div className="rounded-xl border p-4">
        <div className="font-medium">{item.title}</div>
        <div className="mt-1 text-sm text-gray-500">
          {item.cargoType?.name || labels.emptyValue}
        </div>
        <div className="mt-2 text-sm">
          {item.quantity || labels.emptyValue} {item.unit || ''}
        </div>
        <div className="mt-1 text-sm">
          <StatusBadge
            label={`${labels.status}: ${labels.statusLabel}`}
            variant={getReadinessVariant(item.status)}
          />
        </div>
        <div className="mt-1 text-sm text-gray-600">
          {item.comment || labels.emptyValue}
        </div>

        <div className="mt-4 flex gap-3">
          <form action={reopenAction}>
            <input type="hidden" name="id" value={operationId} />
            <input type="hidden" name="cargoItemId" value={item.id} />
            <button
              type="submit"
              className="rounded-xl border px-4 py-2 text-sm font-medium"
            >
              {labels.returnToPending}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div className="rounded-xl border p-4">
        <form action={updateAction} className="space-y-3">
          <input type="hidden" name="id" value={operationId} />
          <input type="hidden" name="cargoItemId" value={item.id} />

          <div className="grid gap-3 md:grid-cols-5">
            <div>
              <label className="mb-1 block text-sm font-medium">
                {labels.cargoType}
              </label>
              <select
                name="cargoTypeId"
                defaultValue={item.cargoTypeId}
                className="w-full rounded-xl border px-3 py-2 outline-none"
              >
                {cargoTypes.map((cargoType) => (
                  <option key={cargoType.id} value={cargoType.id}>
                    {cargoType.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                {labels.title}
              </label>
              <input
                type="text"
                name="title"
                defaultValue={item.title}
                className="w-full rounded-xl border px-3 py-2 outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                {labels.quantity}
              </label>
              <input
                type="text"
                name="quantity"
                defaultValue={item.quantity || ''}
                className="w-full rounded-xl border px-3 py-2 outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                {labels.unit}
              </label>
              <input
                type="text"
                name="unit"
                defaultValue={item.unit || ''}
                className="w-full rounded-xl border px-3 py-2 outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                {labels.comment}
              </label>
              <input
                type="text"
                name="comment"
                defaultValue={item.comment || ''}
                className="w-full rounded-xl border px-3 py-2 outline-none"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-xl border px-4 py-2 text-sm font-medium"
            >
              {labels.save}
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="rounded-xl border px-4 py-2 text-sm font-medium"
            >
              {labels.cancel}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="rounded-xl border p-4">
      <div className="font-medium">{item.title}</div>
      <div className="mt-1 text-sm text-gray-500">
        {item.cargoType?.name || labels.emptyValue}
      </div>
      <div className="mt-2 text-sm">
        {item.quantity || labels.emptyValue} {item.unit || ''}
      </div>
      <div className="mt-1 text-sm">
        <StatusBadge
          label={`${labels.status}: ${labels.statusLabel}`}
          variant={getReadinessVariant(item.status)}
        />
      </div>
      <div className="mt-1 text-sm text-gray-600">
        {item.comment || labels.emptyValue}
      </div>

      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="rounded-xl border px-4 py-2 text-sm font-medium"
        >
          {labels.edit}
        </button>

        <form action={markReadyAction}>
          <input type="hidden" name="id" value={operationId} />
          <input type="hidden" name="cargoItemId" value={item.id} />
          <button
            type="submit"
            className="rounded-xl border px-4 py-2 text-sm font-medium"
          >
            {labels.markReady}
          </button>
        </form>

        <form action={deleteAction}>
          <input type="hidden" name="id" value={operationId} />
          <input type="hidden" name="cargoItemId" value={item.id} />
          <button
            type="submit"
            className="rounded-xl border px-4 py-2 text-sm font-medium"
          >
            {labels.delete}
          </button>
        </form>
      </div>
    </div>
  );
}
