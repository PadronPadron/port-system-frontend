import SimpleTable from '../../../components/tables/simple-table';
import AdminShell from '../../../modules/admin/admin-shell';
import {
  getClients,
  getCompanyPortAccesses,
  getPorts,
} from '../../../lib/api';
import {
  createCompanyPortAccessAction,
  deactivateCompanyPortAccessAction,
  reactivateCompanyPortAccessAction,
} from '../actions';

export default async function AdminCompanyAccessPage() {
  const [accesses, clients, ports] = await Promise.all([
    getCompanyPortAccesses(),
    getClients(),
    getPorts(),
  ]);

  return (
    <AdminShell
      title="Company Port Access"
      subtitle="Connect companies to ports with plans, user limits, and portal access."
    >
      <div className="grid gap-6 xl:grid-cols-[1.1fr_1.9fr]">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Connect company to port</h2>
          <form action={createCompanyPortAccessAction} className="mt-5 space-y-4">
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

            <select
              name="portId"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select port
              </option>
              {ports.map((port) => (
                <option key={port.id} value={port.id}>
                  {port.name}
                </option>
              ))}
            </select>

            <select
              name="plan"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              defaultValue="BASIC"
            >
              <option value="BASIC">Basic</option>
              <option value="STANDARD">Standard</option>
              <option value="ENTERPRISE">Enterprise</option>
            </select>

            <input
              name="maxUsers"
              type="number"
              min="1"
              defaultValue="3"
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />

            <input
              name="contractNumber"
              placeholder="Contract number"
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />

            <label className="flex items-center gap-3 rounded-xl border px-3 py-2 text-sm">
              <input type="checkbox" name="portalEnabled" defaultChecked />
              Portal enabled
            </label>

            <button className="rounded-xl border px-4 py-2 font-medium">
              Create access
            </button>
          </form>
        </section>

        <SimpleTable
          title="Access records"
          rows={accesses}
          columns={[
            {
              key: 'company',
              header: 'Company',
              render: (access) => access.clientName,
            },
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
              key: 'status',
              header: 'Status',
              render: (access) => access.status,
            },
            {
              key: 'actions',
              header: 'Actions',
              render: (access) => (
                <form
                  action={
                    access.isActive
                      ? deactivateCompanyPortAccessAction
                      : reactivateCompanyPortAccessAction
                  }
                >
                  <input type="hidden" name="accessId" value={access.id} />
                  <button className="rounded-lg border px-3 py-1 text-xs font-medium">
                    {access.isActive ? 'Suspend' : 'Reactivate'}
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
