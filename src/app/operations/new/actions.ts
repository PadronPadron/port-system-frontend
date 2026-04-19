'use server';

import { redirect } from 'next/navigation';
import { createOperation } from '../../../lib/api';

export async function createOperationAction(formData: FormData) {
  const bargeNumber = String(formData.get('bargeNumber') || '').trim();
  const bargeName = String(formData.get('bargeName') || '').trim();
  const clientId = String(formData.get('clientId') || '').trim();
  const vesselTypeId = String(formData.get('vesselTypeId') || '').trim();
  const note = String(formData.get('note') || '').trim();

  if (!bargeNumber) {
    throw new Error('bargeNumber is required');
  }

  const created = await createOperation({
    bargeNumber,
    bargeName: bargeName || undefined,
    clientId: clientId || undefined,
    vesselTypeId: vesselTypeId || undefined,
    note: note || undefined,
  });

  redirect(`/port/operations/${created.id}`);
}
