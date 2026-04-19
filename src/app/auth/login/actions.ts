'use server';

import { redirect } from 'next/navigation';
import {
  ApiError,
  getAuthContextByToken,
  getAuthContextByApiKey,
  loginClientUser,
  loginPortUser,
  logoutCurrentSession,
  selectClientPort,
} from '../../../lib/api';
import {
  clearAuthSession,
  getAuthSession,
  setAuthSession,
  updateSelectedPortId,
} from '../../../lib/auth/session';
import { getDefaultRouteForRole } from '../../../lib/permissions';

export type LoginFormState = {
  error?: string;
};

function getRequiredValue(formData: FormData, field: string) {
  const value = formData.get(field);

  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${field} is required`);
  }

  return value.trim();
}

function getRedirectTargetFromAuth(
  auth: Awaited<ReturnType<typeof getAuthContextByApiKey>>,
) {
  return getDefaultRouteForRole(
    auth.role as Parameters<typeof getDefaultRouteForRole>[0],
    auth.role === 'client' ? auth.selectedPortId : auth.portId ?? null,
  );
}

export async function loginAdminAction(
  _prevState: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  try {
    const apiKey = getRequiredValue(formData, 'apiKey');
    const auth = await getAuthContextByApiKey(apiKey);

    await setAuthSession({
      mode: 'admin',
      token: apiKey,
      selectedPortId:
        auth.role === 'client' ? auth.selectedPortId : auth.portId ?? null,
    });

    redirect(getRedirectTargetFromAuth(auth));
  } catch (error) {
    if (error instanceof Error) {
      return { error: 'Invalid admin access key' };
    }

    return { error: 'Unable to sign in right now' };
  }
}

export async function loginAction(
  _prevState: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  const login = getRequiredValue(formData, 'login');
  const password = getRequiredValue(formData, 'password');

  try {
    const portResult = await loginPortUser({ login, password });
    const auth = await getAuthContextByToken(
      portResult.accessToken,
      portResult.user.portId,
    );

    await setAuthSession({
      mode: 'port',
      token: portResult.accessToken,
      selectedPortId: auth.role === 'client' ? auth.selectedPortId : auth.portId ?? null,
    });

    redirect(getRedirectTargetFromAuth(auth));
  } catch (portError) {
    if (!(portError instanceof ApiError) || portError.status !== 401) {
      return { error: 'Unable to sign in right now' };
    }
  }

  try {
    const clientResult = await loginClientUser({ login, password });
    const auth = await getAuthContextByToken(
      clientResult.accessToken,
      clientResult.selectedPortId,
    );

    await setAuthSession({
      mode: 'client',
      token: clientResult.accessToken,
      selectedPortId:
        auth.role === 'client' ? auth.selectedPortId : auth.portId ?? null,
    });

    redirect(getRedirectTargetFromAuth(auth));
  } catch (clientError) {
    if (clientError instanceof ApiError && clientError.status === 401) {
      return { error: 'Invalid login or password' };
    }

    return { error: 'Unable to sign in right now' };
  }
}

export async function logoutAction() {
  const session = await getAuthSession();

  if (session && (session.mode === 'port' || session.mode === 'client')) {
    try {
      await logoutCurrentSession(session.mode);
    } catch {}
  }

  await clearAuthSession();
  redirect('/auth/login');
}

export async function selectClientPortAction(formData: FormData) {
  const portId = getRequiredValue(formData, 'portId');
  await selectClientPort(portId);
  await updateSelectedPortId(portId);
  redirect('/client');
}
