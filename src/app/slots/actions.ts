'use server';

import { revalidatePath } from 'next/cache';
import { createSlot } from '../../lib/api';

export async function createSlotAction(formData: FormData) {
  const resource = String(formData.get('resource') || '').trim();
  const startAt = String(formData.get('startAt') || '').trim();
  const endAt = String(formData.get('endAt') || '').trim();

  if (!resource || !startAt || !endAt) {
    throw new Error('resource, startAt and endAt are required');
  }

  await createSlot({
    resource,
    startAt: new Date(startAt).toISOString(),
    endAt: new Date(endAt).toISOString(),
  });

  revalidatePath('/slots');
  revalidatePath('/port/slots');
  revalidatePath('/');
  revalidatePath('/port');
}
