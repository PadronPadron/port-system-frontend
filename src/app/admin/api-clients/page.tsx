import SimpleTable from '../../../components/tables/simple-table';
import AdminShell from '../../../modules/admin/admin-shell';
import { getApiClients } from '../../../lib/api';

export default async function AdminApiClientsPage() {
  const apiClients = await getApiClients();

  return (
    <AdminShell
      title="API Clients"
      subtitle="Technical identities used by integrations and platform administration."
    >
      <SimpleTable
        title="Registered API clients"
        rows={apiClients}
        columns={[
          {
            key: 'name',
            header: 'Name',
            render: (client) => client.name,
          },
          {
            key: 'role',
            header: 'Role',
            render: (client) => client.role,
          },
          {
            key: 'scope',
            header: 'Scope',
            render: (client) =>
              client.portId ?? client.clientId ?? 'Global platform scope',
          },
          {
            key: 'state',
            header: 'State',
            render: (client) => (client.isActive ? 'Active' : 'Inactive'),
          },
        ]}
      />
    </AdminShell>
  );
}
