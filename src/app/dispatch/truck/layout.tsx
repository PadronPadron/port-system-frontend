import { redirect } from 'next/navigation';
import { getCurrentAuthContext } from '../../../lib/api';
import {
  getDefaultRouteForRole,
  isTruckDispatcherRole,
} from '../../../lib/permissions';

export const dynamic = 'force-dynamic';

export default async function TruckDispatchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = await getCurrentAuthContext();

  if (!auth) {
    redirect('/auth/login');
  }

  if (
    !isTruckDispatcherRole(
      auth.role as Parameters<typeof isTruckDispatcherRole>[0],
    )
  ) {
    redirect(
      getDefaultRouteForRole(
        auth.role as Parameters<typeof getDefaultRouteForRole>[0],
        auth.role === 'client' ? auth.selectedPortId : auth.portId ?? null,
      ),
    );
  }

  return children;
}
