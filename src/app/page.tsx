export const dynamic = 'force-dynamic';

import { redirect } from 'next/navigation';
import { getCurrentAuthContext } from '../lib/api';
import { getDefaultRouteForRole } from '../lib/permissions';

export default async function HomePage() {
  const auth = await getCurrentAuthContext();

  if (!auth) {
    redirect('/auth/login');
  }

  redirect(
    getDefaultRouteForRole(
      auth.role as Parameters<typeof getDefaultRouteForRole>[0],
      auth.role === 'client' ? auth.selectedPortId : auth.portId ?? null,
    ),
  );
}
