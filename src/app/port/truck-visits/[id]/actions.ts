'use server';

import { revalidatePath } from 'next/cache';
import {
  cancelTruckVisit,
  completeTruckVisit,
  markTruckVisitArrived,
  markTruckVisitAtGate,
  startTruckVisitLoading,
} from '../../../../lib/api';

function getId(formData: FormData) {
  const id = formData.get('id');

  if (!id || typeof id !== 'string') {
    throw new Error('Invalid truck visit id');
  }

  return id;
}

function revalidateTruckVisit(id: string) {
  revalidatePath('/port/truck-visits');
  revalidatePath(`/port/truck-visits/${id}`);
}

export async function markTruckVisitArrivedAction(formData: FormData) {
  const id = getId(formData);
  await markTruckVisitArrived(id);
  revalidateTruckVisit(id);
}

export async function markTruckVisitAtGateAction(formData: FormData) {
  const id = getId(formData);
  await markTruckVisitAtGate(id);
  revalidateTruckVisit(id);
}

export async function startTruckVisitLoadingAction(formData: FormData) {
  const id = getId(formData);
  await startTruckVisitLoading(id);
  revalidateTruckVisit(id);
}

export async function completeTruckVisitAction(formData: FormData) {
  const id = getId(formData);
  await completeTruckVisit(id);
  revalidateTruckVisit(id);
}

export async function cancelTruckVisitAction(formData: FormData) {
  const id = getId(formData);
  await cancelTruckVisit(id);
  revalidateTruckVisit(id);
}
