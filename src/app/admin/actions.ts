'use server';

import { revalidatePath } from 'next/cache';
import {
  createClient,
  createClientRepresentative,
  createCompanyPortAccess,
  createPort,
  createPortUser,
  deactivateClientRepresentative,
  deactivateCompanyPortAccess,
  deactivatePortUser,
  reactivateClientRepresentative,
  reactivateCompanyPortAccess,
  reactivatePortUser,
  resetPortUserPassword,
} from '../../lib/api';

function getRequiredValue(formData: FormData, field: string) {
  const value = formData.get(field);

  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${field} is required`);
  }

  return value.trim();
}

function revalidateAdminPaths() {
  revalidatePath('/admin');
  revalidatePath('/admin/ports');
  revalidatePath('/admin/companies');
  revalidatePath('/admin/company-access');
  revalidatePath('/admin/port-staff');
}

export async function createPortAction(formData: FormData) {
  await createPort({
    code: getRequiredValue(formData, 'code'),
    name: getRequiredValue(formData, 'name'),
    country: String(formData.get('country') || '').trim() || undefined,
    city: String(formData.get('city') || '').trim() || undefined,
    timezone: String(formData.get('timezone') || '').trim() || undefined,
  });

  revalidateAdminPaths();
}

export async function createClientAction(formData: FormData) {
  await createClient({
    name: getRequiredValue(formData, 'name'),
    code: String(formData.get('code') || '').trim() || undefined,
    companyType: String(formData.get('companyType') || '').trim() || undefined,
    notes: String(formData.get('notes') || '').trim() || undefined,
  });

  revalidateAdminPaths();
}

export async function createCompanyPortAccessAction(formData: FormData) {
  const maxUsersValue = String(formData.get('maxUsers') || '').trim();

  await createCompanyPortAccess({
    clientId: getRequiredValue(formData, 'clientId'),
    portId: getRequiredValue(formData, 'portId'),
    plan:
      (String(formData.get('plan') || '').trim() as
        | 'BASIC'
        | 'STANDARD'
        | 'ENTERPRISE'
        | '') || undefined,
    maxUsers: maxUsersValue ? Number(maxUsersValue) : undefined,
    portalEnabled: formData.get('portalEnabled') === 'on',
    contractNumber:
      String(formData.get('contractNumber') || '').trim() || undefined,
  });

  revalidateAdminPaths();
}

export async function createPortUserAction(formData: FormData) {
  const portId = getRequiredValue(formData, 'portId');

  await createPortUser(portId, {
    fullName: getRequiredValue(formData, 'fullName'),
    email: String(formData.get('email') || '').trim() || undefined,
    login: getRequiredValue(formData, 'login'),
    role: getRequiredValue(formData, 'role'),
    password: String(formData.get('password') || '').trim() || undefined,
  });

  revalidatePath(`/admin/ports/${portId}`);
  revalidateAdminPaths();
}

export async function deactivatePortUserAction(formData: FormData) {
  const portId = getRequiredValue(formData, 'portId');
  const userId = getRequiredValue(formData, 'userId');
  await deactivatePortUser(portId, userId);
  revalidatePath(`/admin/ports/${portId}`);
}

export async function reactivatePortUserAction(formData: FormData) {
  const portId = getRequiredValue(formData, 'portId');
  const userId = getRequiredValue(formData, 'userId');
  await reactivatePortUser(portId, userId);
  revalidatePath(`/admin/ports/${portId}`);
}

export async function resetPortUserPasswordAction(formData: FormData) {
  const portId = getRequiredValue(formData, 'portId');
  const userId = getRequiredValue(formData, 'userId');
  await resetPortUserPassword(portId, userId);
  revalidatePath(`/admin/ports/${portId}`);
}

export async function deactivateCompanyPortAccessAction(formData: FormData) {
  await deactivateCompanyPortAccess(getRequiredValue(formData, 'accessId'));
  revalidatePath('/admin/company-access');
}

export async function reactivateCompanyPortAccessAction(formData: FormData) {
  await reactivateCompanyPortAccess(getRequiredValue(formData, 'accessId'));
  revalidatePath('/admin/company-access');
}

export async function createClientRepresentativeAction(formData: FormData) {
  await createClientRepresentative({
    clientId: getRequiredValue(formData, 'clientId'),
    fullName: getRequiredValue(formData, 'fullName'),
    email: String(formData.get('email') || '').trim() || undefined,
    login: getRequiredValue(formData, 'login'),
    password: String(formData.get('password') || '').trim() || undefined,
    roleInCompany:
      String(formData.get('roleInCompany') || '').trim() || undefined,
  });

  revalidatePath('/admin/client-representatives');
  revalidatePath('/admin/companies');
}

export async function deactivateClientRepresentativeAction(formData: FormData) {
  await deactivateClientRepresentative(getRequiredValue(formData, 'userId'));
  revalidatePath('/admin/client-representatives');
}

export async function reactivateClientRepresentativeAction(formData: FormData) {
  await reactivateClientRepresentative(getRequiredValue(formData, 'userId'));
  revalidatePath('/admin/client-representatives');
}
