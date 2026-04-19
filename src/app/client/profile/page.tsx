import { redirect } from 'next/navigation';
import ClientShell from '../../../modules/client/client-shell';
import { getCurrentAuthContext } from '../../../lib/api';

export default async function ClientProfilePage() {
  const auth = await getCurrentAuthContext();

  if (!auth || auth.role !== 'client') {
    redirect('/auth/login');
  }

  return (
    <ClientShell
      title="Profile"
      subtitle="Current authenticated client context."
    >
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <dl className="grid gap-4 md:grid-cols-2">
          <div>
            <dt className="text-sm text-gray-500">Role</dt>
            <dd className="font-medium">{auth.role}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Login</dt>
            <dd className="font-medium">{auth.login ?? 'Unknown'}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Client ID</dt>
            <dd className="font-medium">{auth.clientId}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Selected port</dt>
            <dd className="font-medium">{auth.selectedPortId ?? 'Not selected'}</dd>
          </div>
        </dl>
      </div>
    </ClientShell>
  );
}
