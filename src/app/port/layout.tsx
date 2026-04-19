import { redirect } from 'next/navigation';
import { getCurrentAuthContext } from '../../lib/api';
import {
  getDefaultRouteForRole,
  isPortRole,
} from '../../lib/permissions';

export const dynamic = 'force-dynamic';

export default async function PortLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = await getCurrentAuthContext();

  if (!auth) {
    redirect('/auth/login');
  }

  if (!isPortRole(auth.role as Parameters<typeof isPortRole>[0])) {
    redirect(
      getDefaultRouteForRole(
        auth.role as Parameters<typeof getDefaultRouteForRole>[0],
        auth.role === 'client' ? auth.selectedPortId : auth.portId ?? null,
      ),
    );
  }

  return children;
}
