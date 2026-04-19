import { redirect } from 'next/navigation';
import SimpleTable from '../../../components/tables/simple-table';
import ClientShell from '../../../modules/client/client-shell';
import {
  getClientCompanyUsers,
  getCurrentAuthContext,
} from '../../../lib/api';
import {
  createCompanyUserAction,
  deactivateCompanyUserAction,
  reactivateCompanyUserAction,
} from './actions';

export default async function ClientCompanyUsersPage() {
  const auth = await getCurrentAuthContext();

  if (!auth || auth.role !== 'client') {
    redirect('/auth/login');
  }

  if (!auth.selectedPortId) {
    redirect('/client/ports');
  }

  const companyUsers = await getClientCompanyUsers();

  return (
    <ClientShell
      title="Company Users"
      subtitle="Representatives working inside your company account."
    >
      <div className="grid gap-6 xl:grid-cols-[1.1fr_1.9fr]">
        <section className="space-y-6">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Company access</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-gray-500">Company</dt>
                <dd className="font-medium">{companyUsers.company.name}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Company type</dt>
                <dd className="font-medium">
                  {companyUsers.company.companyType ?? 'Not set'}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500">Selected port</dt>
                <dd className="font-medium">{companyUsers.selectedPort.portId}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Plan</dt>
                <dd className="font-medium">
                  {companyUsers.selectedPort.plan ?? 'Not set'}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500">Max users</dt>
                <dd className="font-medium">{companyUsers.selectedPort.maxUsers}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Invite company user</h2>
            <form action={createCompanyUserAction} className="mt-5 space-y-4">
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
                Create user
              </button>
            </form>
          </div>
        </section>

        <SimpleTable
          rows={companyUsers.users}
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
                      ? deactivateCompanyUserAction
                      : reactivateCompanyUserAction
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
    </ClientShell>
  );
}
