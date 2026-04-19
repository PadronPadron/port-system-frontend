'use server';

import { revalidatePath } from 'next/cache';
import {
  createClientCompanyUser,
  deactivateClientCompanyUser,
  reactivateClientCompanyUser,
} from '../../../lib/api';

function getRequiredValue(formData: FormData, field: string) {
  const value = formData.get(field);

  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${field} is required`);
  }

  return value.trim();
}

export async function createCompanyUserAction(formData: FormData) {
  await createClientCompanyUser({
    fullName: getRequiredValue(formData, 'fullName'),
    email: String(formData.get('email') || '').trim() || undefined,
    login: getRequiredValue(formData, 'login'),
    password: String(formData.get('password') || '').trim() || undefined,
    roleInCompany:
      String(formData.get('roleInCompany') || '').trim() || undefined,
  });

  revalidatePath('/client/company-users');
}

export async function deactivateCompanyUserAction(formData: FormData) {
  await deactivateClientCompanyUser(getRequiredValue(formData, 'userId'));
  revalidatePath('/client/company-users');
}

export async function reactivateCompanyUserAction(formData: FormData) {
  await reactivateClientCompanyUser(getRequiredValue(formData, 'userId'));
  revalidatePath('/client/company-users');
}
