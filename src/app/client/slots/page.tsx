import { redirect } from 'next/navigation';
import SimpleTable from '../../../components/tables/simple-table';
import ClientShell from '../../../modules/client/client-shell';
import {
  getClientPortalSlots,
  getCurrentAuthContext,
} from '../../../lib/api';

export default async function ClientSlotsPage() {
  const auth = await getCurrentAuthContext();

  if (!auth || auth.role !== 'client') {
    redirect('/auth/login');
  }

  if (!auth.selectedPortId) {
    redirect('/client/ports');
  }

  const slots = await getClientPortalSlots();

  return (
    <ClientShell
      title="My Slots"
      subtitle="Reserved and assigned slots connected to your company in the active port."
    >
      <SimpleTable
        rows={slots}
        columns={[
          {
            key: 'resource',
            header: 'Resource',
            render: (slot) => slot.resource,
          },
          {
            key: 'start',
            header: 'Start',
            render: (slot) => slot.startAt,
          },
          {
            key: 'end',
            header: 'End',
            render: (slot) => slot.endAt,
          },
          {
            key: 'status',
            header: 'Status',
            render: (slot) => slot.status,
          },
        ]}
      />
    </ClientShell>
  );
}
