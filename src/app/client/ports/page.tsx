import { redirect } from 'next/navigation';
import ClientShell from '../../../modules/client/client-shell';
import { getCurrentAuthContext } from '../../../lib/api';
import { selectClientPortAction } from '../../auth/login/actions';

export default async function ClientPortsPage() {
  const auth = await getCurrentAuthContext();

  if (!auth || auth.role !== 'client') {
    redirect('/auth/login');
  }

  return (
    <ClientShell
      title="Port Selector"
      subtitle="Choose the active port context for operations, truck visits, documents, and slots."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {auth.availablePorts.map((port) => (
          <form
            key={port.portId}
            action={selectClientPortAction}
            className="rounded-2xl border bg-white p-5 shadow-sm"
          >
            <input type="hidden" name="portId" value={port.portId} />
            <div className="text-sm text-gray-500">{port.portCode}</div>
            <div className="mt-1 text-lg font-semibold">{port.portName}</div>
            <div className="mt-3 text-sm text-gray-600">
              Plan: {port.plan ?? 'Not set'}
            </div>
            <button className="mt-4 rounded-xl border px-4 py-2 font-medium">
              Select port
            </button>
          </form>
        ))}
      </div>
    </ClientShell>
  );
}
