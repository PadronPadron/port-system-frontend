import Link from 'next/link';
import AdminShell from '../../../modules/admin/admin-shell';
import { getPorts, getPortSummary } from '../../../lib/api';

export default async function AdminPortStaffPage() {
  const ports = await getPorts();
  const summaries = await Promise.all(ports.map((port) => getPortSummary(port.id)));

  return (
    <AdminShell
      title="Port Staff"
      subtitle="Jump into a port to manage users, passwords, and staffing footprint."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {ports.map((port, index) => (
          <Link
            key={port.id}
            href={`/admin/ports/${port.id}`}
            className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="text-sm text-gray-500">{port.code}</div>
            <div className="mt-1 text-xl font-semibold">{port.name}</div>
            <div className="mt-4 text-sm text-gray-600">
              Active staff: {summaries[index].activeStaffCount}
            </div>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
