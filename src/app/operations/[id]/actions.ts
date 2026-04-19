'use server';

import { revalidatePath } from 'next/cache';
import {
  completeOperation,
  holdOperation,
  markOperationArrived,
  startOperation,
  assignSlotToOperation,
  unassignSlotFromOperation,
  createOperationDocument,
  reviewOperationDocument,
  updateOperationDocument,
  createCargoItem,
  reviewCargoItem,
  deleteCargoItem,
  reopenCargoItem,
  updateCargoItem,
} from '../../../lib/api';

function getId(formData: FormData) {
  const id = formData.get('id');
  if (!id || typeof id !== 'string') {
    throw new Error('Invalid operation id');
  }
  return id;
}

export async function markArrivedAction(formData: FormData) {
  const id = getId(formData);

  await markOperationArrived(id);

  revalidatePath(`/operations/${id}`);
  revalidatePath(`/port/operations/${id}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}

export async function startOperationAction(formData: FormData) {
  const id = getId(formData);

  await startOperation(id);

  revalidatePath(`/operations/${id}`);
  revalidatePath(`/port/operations/${id}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}

export async function completeOperationAction(formData: FormData) {
  const id = getId(formData);

  await completeOperation(id);

  revalidatePath(`/operations/${id}`);
  revalidatePath(`/port/operations/${id}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}

export async function holdOperationAction(formData: FormData) {
  const id = getId(formData);

  await holdOperation(id);

  revalidatePath(`/operations/${id}`);
  revalidatePath(`/port/operations/${id}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}
export async function assignSlotAction(formData: FormData) {
  const id = getId(formData);

  const slotId = formData.get('slotId');
  if (!slotId || typeof slotId !== 'string') {
    throw new Error('Invalid slot id');
  }

  await assignSlotToOperation(id, slotId);

  revalidatePath(`/operations/${id}`);
  revalidatePath(`/port/operations/${id}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}

export async function unassignSlotAction(formData: FormData) {
  const id = getId(formData);

  await unassignSlotFromOperation(id);

  revalidatePath(`/operations/${id}`);
  revalidatePath(`/port/operations/${id}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}
export async function createDocumentAction(formData: FormData) {
  const operationId = getId(formData);

  const documentTypeId = formData.get('documentTypeId');
  const title = formData.get('title');
  const comment = formData.get('comment');

  if (!documentTypeId || typeof documentTypeId !== 'string') {
    throw new Error('Invalid document type id');
  }

  if (!title || typeof title !== 'string' || !title.trim()) {
    throw new Error('Document title is required');
  }

  await createOperationDocument({
    operationId,
    documentTypeId,
    title: title.trim(),
    comment: typeof comment === 'string' && comment.trim() ? comment.trim() : undefined,
  });

  revalidatePath(`/operations/${operationId}`);
  revalidatePath(`/port/operations/${operationId}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}

export async function verifyDocumentAction(formData: FormData) {
  const operationId = getId(formData);

  const documentId = formData.get('documentId');
  if (!documentId || typeof documentId !== 'string') {
    throw new Error('Invalid document id');
  }

  await reviewOperationDocument(documentId, {
    status: 'VERIFIED',
  });

  revalidatePath(`/operations/${operationId}`);
  revalidatePath(`/port/operations/${operationId}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}

export async function rejectDocumentAction(formData: FormData) {
  const operationId = getId(formData);

  const documentId = formData.get('documentId');
  if (!documentId || typeof documentId !== 'string') {
    throw new Error('Invalid document id');
  }

  await reviewOperationDocument(documentId, {
    status: 'REJECTED',
  });

  revalidatePath(`/operations/${operationId}`);
  revalidatePath(`/port/operations/${operationId}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}
export async function createCargoItemAction(formData: FormData) {
  const operationId = getId(formData);

  const cargoTypeId = formData.get('cargoTypeId');
  const title = formData.get('title');
  const quantity = formData.get('quantity');
  const unit = formData.get('unit');
  const comment = formData.get('comment');

  if (!cargoTypeId || typeof cargoTypeId !== 'string') {
    throw new Error('Invalid cargo type id');
  }

  if (!title || typeof title !== 'string' || !title.trim()) {
    throw new Error('Cargo title is required');
  }

  await createCargoItem({
    operationId,
    cargoTypeId,
    title: title.trim(),
    quantity:
      typeof quantity === 'string' && quantity.trim()
        ? quantity.trim()
        : undefined,
    unit:
      typeof unit === 'string' && unit.trim() ? unit.trim() : undefined,
    comment:
      typeof comment === 'string' && comment.trim()
        ? comment.trim()
        : undefined,
  });

  revalidatePath(`/operations/${operationId}`);
  revalidatePath(`/port/operations/${operationId}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}

export async function markCargoItemReadyAction(formData: FormData) {
  const operationId = getId(formData);

  const cargoItemId = formData.get('cargoItemId');
  if (!cargoItemId || typeof cargoItemId !== 'string') {
    throw new Error('Invalid cargo item id');
  }

  await reviewCargoItem(cargoItemId, {
    status: 'READY',
  });

  revalidatePath(`/operations/${operationId}`);
  revalidatePath(`/port/operations/${operationId}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}
export async function updateCargoItemAction(formData: FormData) {
  const operationId = getId(formData);

  const cargoItemId = formData.get('cargoItemId');
  const cargoTypeId = formData.get('cargoTypeId');
  const title = formData.get('title');
  const quantity = formData.get('quantity');
  const unit = formData.get('unit');
  const comment = formData.get('comment');

  if (!cargoItemId || typeof cargoItemId !== 'string') {
    throw new Error('Invalid cargo item id');
  }

  await updateCargoItem(cargoItemId, {
    cargoTypeId: typeof cargoTypeId === 'string' && cargoTypeId.trim() ? cargoTypeId : undefined,
    title: typeof title === 'string' && title.trim() ? title.trim() : undefined,
    quantity: typeof quantity === 'string' && quantity.trim() ? quantity.trim() : undefined,
    unit: typeof unit === 'string' && unit.trim() ? unit.trim() : undefined,
    comment: typeof comment === 'string' && comment.trim() ? comment.trim() : undefined,
  });

  revalidatePath(`/operations/${operationId}`);
  revalidatePath(`/port/operations/${operationId}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}

export async function deleteCargoItemAction(formData: FormData) {
  const operationId = getId(formData);

  const cargoItemId = formData.get('cargoItemId');
  if (!cargoItemId || typeof cargoItemId !== 'string') {
    throw new Error('Invalid cargo item id');
  }

  await deleteCargoItem(cargoItemId);

  revalidatePath(`/operations/${operationId}`);
  revalidatePath(`/port/operations/${operationId}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}

export async function reopenCargoItemAction(formData: FormData) {
  const operationId = getId(formData);

  const cargoItemId = formData.get('cargoItemId');
  if (!cargoItemId || typeof cargoItemId !== 'string') {
    throw new Error('Invalid cargo item id');
  }

  await reopenCargoItem(cargoItemId);

  revalidatePath(`/operations/${operationId}`);
  revalidatePath(`/port/operations/${operationId}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}
export async function updateDocumentAction(formData: FormData) {
  const operationId = getId(formData);

  const documentId = formData.get('documentId');
  const documentTypeId = formData.get('documentTypeId');
  const title = formData.get('title');
  const comment = formData.get('comment');

  if (!documentId || typeof documentId !== 'string') {
    throw new Error('Invalid document id');
  }

  await updateOperationDocument(documentId, {
    documentTypeId:
      typeof documentTypeId === 'string' && documentTypeId.trim()
        ? documentTypeId
        : undefined,
    title:
      typeof title === 'string' && title.trim() ? title.trim() : undefined,
    comment:
      typeof comment === 'string' && comment.trim() ? comment.trim() : undefined,
  });

  revalidatePath(`/operations/${operationId}`);
  revalidatePath(`/port/operations/${operationId}`);
  revalidatePath('/operations');
  revalidatePath('/port/operations');
  revalidatePath('/');
  revalidatePath('/port');
}
