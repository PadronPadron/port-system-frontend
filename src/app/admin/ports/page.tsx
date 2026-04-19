import Link from 'next/link';
import SimpleTable from '../../../components/tables/simple-table';
import AdminShell from '../../../modules/admin/admin-shell';
import { getPorts } from '../../../lib/api';
import { createPortAction } from '../actions';

export default async function AdminPortsPage() {
  const ports = await getPorts();

  return (
    <AdminShell
      title="Ports"
      subtitle="Create port tenants and open each port's operational summary."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_1.8fr]">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Create port</h2>
          <form action={createPortAction} className="mt-5 space-y-4">
            <input
              name="code"
              placeholder="Code"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              required
            />
            <input
              name="name"
              placeholder="Name"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              required
            />
            <input
              name="country"
              placeholder="Country"
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />
            <input
              name="city"
              placeholder="City"
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />
            <input
              name="timezone"
              placeholder="Timezone"
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />
            <button className="rounded-xl border px-4 py-2 font-medium">
              Create port
            </button>
          </form>
        </section>

        <SimpleTable
          title="Port tenants"
          description="Open a port to manage staff, company access, and summary metrics."
          rows={ports}
          columns={[
            {
              key: 'name',
              header: 'Port',
              render: (port) => (
                <div>
                  <Link
                    href={`/admin/ports/${port.id}`}
                    className="font-semibold text-gray-900 underline-offset-4 hover:underline"
                  >
                    {port.name}
                  </Link>
                  <div className="text-xs text-gray-500">{port.code}</div>
                </div>
              ),
            },
            {
              key: 'location',
              header: 'Location',
              render: (port) => `${port.city ?? 'Unknown city'}, ${port.country ?? 'Unknown country'}`,
            },
            {
              key: 'timezone',
              header: 'Timezone',
              render: (port) => port.timezone ?? 'Not set',
            },
            {
              key: 'state',
              header: 'State',
              render: (port) => (port.isActive ? 'Active' : 'Inactive'),
            },
          ]}
        />
      </div>
    </AdminShell>
  );
}
