'use client';

import { useState } from 'react';
import StatusBadge from './status-badge';
import { getDocumentVariant } from '../lib/status-variant';

type DocumentType = {
  id: string;
  name: string;
};

type OperationDocument = {
  id: string;
  documentTypeId: string;
  title: string;
  comment?: string | null;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
  documentType?: {
    name?: string | null;
  } | null;
};

type Props = {
  operationId: string;
  document: OperationDocument;
  documentTypes: DocumentType[];
  updateAction: (formData: FormData) => void | Promise<void>;
  verifyAction: (formData: FormData) => void | Promise<void>;
  rejectAction: (formData: FormData) => void | Promise<void>;
  labels: {
    documentType: string;
    title: string;
    comment: string;
    status: string;
    edit: string;
    save: string;
    cancel: string;
    verify: string;
    reject: string;
    emptyValue: string;
    statusLabel: string;
  };
};

export default function DocumentCard({
  operationId,
  document,
  documentTypes,
  updateAction,
  verifyAction,
  rejectAction,
  labels,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <div className="rounded-xl border p-4">
        <form action={updateAction} className="space-y-3">
          <input type="hidden" name="id" value={operationId} />
          <input type="hidden" name="documentId" value={document.id} />

          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm font-medium">
                {labels.documentType}
              </label>
              <select
                name="documentTypeId"
                defaultValue={document.documentTypeId}
                className="w-full rounded-xl border px-3 py-2 outline-none"
              >
                {documentTypes.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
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
                defaultValue={document.title}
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
                defaultValue={document.comment || ''}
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
      <div className="font-medium">{document.title}</div>
      <div className="mt-1 text-sm text-gray-500">
        {document.documentType?.name || labels.emptyValue}
      </div>
      <div className="mt-2 text-sm">
        <StatusBadge
          label={`${labels.status}: ${labels.statusLabel}`}
          variant={getDocumentVariant(document.status)}
        />
      </div>
      <div className="mt-1 text-sm text-gray-600">
        {document.comment || labels.emptyValue}
      </div>

      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="rounded-xl border px-4 py-2 text-sm font-medium"
        >
          {labels.edit}
        </button>

        <form action={verifyAction}>
          <input type="hidden" name="id" value={operationId} />
          <input type="hidden" name="documentId" value={document.id} />
          <button
            type="submit"
            className="rounded-xl border px-4 py-2 text-sm font-medium"
          >
            {labels.verify}
          </button>
        </form>

        <form action={rejectAction}>
          <input type="hidden" name="id" value={operationId} />
          <input type="hidden" name="documentId" value={document.id} />
          <button
            type="submit"
            className="rounded-xl border px-4 py-2 text-sm font-medium"
          >
            {labels.reject}
          </button>
        </form>
      </div>
    </div>
  );
}
