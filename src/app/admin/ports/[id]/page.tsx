import SimpleTable from '../../../../components/tables/simple-table';
import AdminShell from '../../../../modules/admin/admin-shell';
import {
  getPortDetails,
  getPortSummary,
  getPortUsers,
} from '../../../../lib/api';
import {
  createPortUserAction,
  deactivatePortUserAction,
  reactivatePortUserAction,
  resetPortUserPasswordAction,
} from '../../actions';

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AdminPortDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const [port, summary, users] = await Promise.all([
    getPortDetails(id),
    getPortSummary(id),
    getPortUsers(id),
  ]);

  const summaryCards = [
    ['Active staff', summary.activeStaffCount],
    ['Connected companies', summary.companyCount],
    ['Operations', summary.operationCount],
    ['Active operations', summary.activeOperationCount],
    ['Truck visits', summary.truckVisitCount],
    ['Pending documents', summary.pendingDocumentsCount],
    ['Available slots', summary.availableSlotsCount],
    ['Reserved slots', summary.reservedSlotsCount],
  ];

  return (
    <AdminShell
      title={port.name}
      subtitle={`${port.code} · ${port.city ?? 'No city'} · ${port.timezone ?? 'No timezone'}`}
    >
      <div className="grid gap-6 xl:grid-cols-[1.1fr_1.9fr]">
        <section className="space-y-6">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Port summary</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {summaryCards.map(([label, value]) => (
                <div key={label} className="rounded-xl border p-4">
                  <div className="text-sm text-gray-500">{label}</div>
                  <div className="mt-2 text-2xl font-bold">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Create staff user</h2>
            <form action={createPortUserAction} className="mt-5 space-y-4">
              <input type="hidden" name="portId" value={id} />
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
              <select
                name="role"
                className="w-full rounded-xl border px-3 py-2 outline-none"
                defaultValue="DISPATCHER"
              >
                <option value="SUPERVISOR">Supervisor</option>
                <option value="DISPATCHER">Dispatcher</option>
                <option value="OPERATOR">Terminal Operator</option>
                <option value="GATE_OPERATOR">Gate Operator</option>
                <option value="WAREHOUSE">Yard Operator</option>
                <option value="DOCUMENTS">Documents Officer</option>
                <option value="VIEWER">Viewer</option>
              </select>
              <input
                name="password"
                type="password"
                placeholder="Temporary password"
                className="w-full rounded-xl border px-3 py-2 outline-none"
              />
              <button className="rounded-xl border px-4 py-2 font-medium">
                Create user
              </button>
            </form>
          </div>
        </section>

        <SimpleTable
          title="Port staff"
          description="Operational accounts attached to this port."
          rows={users}
          columns={[
            {
              key: 'identity',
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
              render: (user) => user.role,
            },
            {
              key: 'email',
              header: 'Email',
              render: (user) => user.email ?? 'No email',
            },
            {
              key: 'actions',
              header: 'Actions',
              render: (user) => (
                <div className="flex flex-wrap gap-2">
                  <form action={user.isActive ? deactivatePortUserAction : reactivatePortUserAction}>
                    <input type="hidden" name="portId" value={id} />
                    <input type="hidden" name="userId" value={user.id} />
                    <button className="rounded-lg border px-3 py-1 text-xs font-medium">
                      {user.isActive ? 'Deactivate' : 'Reactivate'}
                    </button>
                  </form>
                  <form action={resetPortUserPasswordAction}>
                    <input type="hidden" name="portId" value={id} />
                    <input type="hidden" name="userId" value={user.id} />
                    <button className="rounded-lg border px-3 py-1 text-xs font-medium">
                      Reset password
                    </button>
                  </form>
                </div>
              ),
            },
          ]}
        />
      </div>
    </AdminShell>
  );
}
