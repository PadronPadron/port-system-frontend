import SimpleTable from '../../../components/tables/simple-table';
import AdminShell from '../../../modules/admin/admin-shell';
import {
  getClientRepresentatives,
  getClients,
} from '../../../lib/api';
import {
  createClientRepresentativeAction,
  deactivateClientRepresentativeAction,
  reactivateClientRepresentativeAction,
} from '../actions';

export default async function AdminClientRepresentativesPage() {
  const [representatives, clients] = await Promise.all([
    getClientRepresentatives(),
    getClients(),
  ]);

  return (
    <AdminShell
      title="Client Representatives"
      subtitle="Company users who can access the client portal."
    >
      <div className="grid gap-6 xl:grid-cols-[1.1fr_1.9fr]">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Create representative</h2>
          <form action={createClientRepresentativeAction} className="mt-5 space-y-4">
            <select
              name="clientId"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select company
              </option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
            <input
              name="fullName"
              placeholder="Full name"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              required
            />
            <input
              name="email"
              placeholder="Email"
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />
            <input
              name="login"
              placeholder="Login"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Temporary password"
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />
            <select
              name="roleInCompany"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              defaultValue="COMPANY_USER"
            >
              <option value="COMPANY_ADMIN">Company admin</option>
              <option value="COMPANY_USER">Company user</option>
            </select>
            <button className="rounded-xl border px-4 py-2 font-medium">
              Create representative
            </button>
          </form>
        </section>

        <SimpleTable
          title="Representative users"
          rows={representatives}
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
              key: 'company',
              header: 'Company',
              render: (user) => user.client?.name ?? 'Unknown company',
            },
            {
              key: 'role',
              header: 'Role',
              render: (user) => user.roleInCompany,
            },
            {
              key: 'state',
              header: 'State',
              render: (user) => (user.isActive ? 'Active' : 'Inactive'),
            },
            {
              key: 'actions',
              header: 'Actions',
              render: (user) => (
                <form
                  action={
                    user.isActive
                      ? deactivateClientRepresentativeAction
                      : reactivateClientRepresentativeAction
                  }
                >
                  <input type="hidden" name="userId" value={user.id} />
                  <button className="rounded-lg border px-3 py-1 text-xs font-medium">
                    {user.isActive ? 'Deactivate' : 'Reactivate'}
                  </button>
                </form>
              ),
            },
          ]}
        />
      </div>
    </AdminShell>
  );
}
