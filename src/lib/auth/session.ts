import 'server-only';

import { cookies } from 'next/headers';

export type AuthMode = 'admin' | 'port' | 'client';

export type AuthSession = {
  mode: AuthMode;
  token: string;
  selectedPortId?: string | null;
};

const SESSION_COOKIE = 'port_system_session';

function serializeSession(session: AuthSession) {
  return JSON.stringify(session);
}

function parseSession(rawValue?: string): AuthSession | null {
  if (!rawValue) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawValue) as Partial<AuthSession>;

    if (
      (parsed.mode === 'admin' ||
        parsed.mode === 'port' ||
        parsed.mode === 'client') &&
      typeof parsed.token === 'string' &&
      parsed.token.length > 0
    ) {
      return {
        mode: parsed.mode,
        token: parsed.token,
        selectedPortId:
          typeof parsed.selectedPortId === 'string' ? parsed.selectedPortId : null,
      };
    }
  } catch {}

  return null;
}

export async function getAuthSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  return parseSession(cookieStore.get(SESSION_COOKIE)?.value);
}

export async function setAuthSession(session: AuthSession) {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, serializeSession(session), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAuthSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function updateSelectedPortId(selectedPortId: string | null) {
  const session = await getAuthSession();

  if (!session) {
    return;
  }

  await setAuthSession({
    ...session,
    selectedPortId,
  });
}
