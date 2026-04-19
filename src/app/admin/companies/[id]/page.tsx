import SimpleTable from '../../../../components/tables/simple-table';
import AdminShell from '../../../../modules/admin/admin-shell';
import {
  getClients,
  getClientRepresentatives,
  getCompanyPortAccesses,
} from '../../../../lib/api';

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AdminCompanyDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const [companies, accesses, representatives] = await Promise.all([
    getClients(),
    getCompanyPortAccesses(id),
    getClientRepresentatives(),
  ]);

  const company = companies.find((item) => item.id === id);

  if (!company) {
    throw new Error(`Company ${id} not found`);
  }

  const companyRepresentatives = representatives.filter(
    (item) => item.clientId === id,
  );

  return (
    <AdminShell
      title={company.name}
      subtitle={`${company.code ?? 'No code'} · ${company.companyType ?? 'No type'}`}
    >
      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Company details</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div>
              <dt className="text-gray-500">Name</dt>
              <dd className="font-medium">{company.name}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Code</dt>
              <dd className="font-medium">{company.code ?? 'Not set'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Type</dt>
              <dd className="font-medium">{company.companyType ?? 'Not set'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Notes</dt>
              <dd className="font-medium">{company.notes ?? 'No notes'}</dd>
            </div>
          </dl>
        </section>

        <SimpleTable
          title="Connected ports"
          rows={accesses}
          columns={[
            {
              key: 'port',
              header: 'Port',
              render: (access) => `${access.portName} (${access.portCode})`,
            },
            {
              key: 'plan',
              header: 'Plan',
              render: (access) => access.plan,
            },
            {
              key: 'users',
              header: 'Max users',
              render: (access) => access.maxUsers,
            },
            {
              key: 'state',
              header: 'State',
              render: (access) => access.status,
            },
          ]}
        />

        <SimpleTable
          title="Representatives"
          rows={companyRepresentatives}
          columns={[
            {
              key: 'user',
              header: 'User',
              render: (user) => (
                <div>
                  <div className="font-semibold">{user.fullName}</div>
                  <div className="text-xs text-gray-500">{user.login}</div>
                </div>
              ),
            },
            {
              key: 'role',
              header: 'Company role',
              render: (user) => user.roleInCompany,
            },
            {
              key: 'email',
              header: 'Email',
              render: (user) => user.email ?? 'No email',
            },
            {
              key: 'state',
              header: 'State',
              render: (user) => (user.isActive ? 'Active' : 'Inactive'),
            },
          ]}
        />
      </div>
    </AdminShell>
  );
}
