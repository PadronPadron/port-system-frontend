import Link from 'next/link';
import AdminShell from '../../modules/admin/admin-shell';
import {
  getApiClients,
  getClientRepresentatives,
  getClients,
  getOperations,
  getPorts,
  getTruckVisits,
} from '../../lib/api';

export default async function AdminDashboardPage() {
  const [ports, companies, representatives, operations, truckVisits, apiClients] =
    await Promise.all([
      getPorts(),
      getClients(),
      getClientRepresentatives(),
      getOperations(),
      getTruckVisits(),
      getApiClients(),
    ]);

  const cards = [
    { label: 'Ports', value: ports.length, href: '/admin/ports' },
    { label: 'Companies', value: companies.length, href: '/admin/companies' },
    {
      label: 'Active Staff',
      value: representatives.filter((user) => user.isActive).length,
      href: '/admin/client-representatives',
    },
    { label: 'Operations', value: operations.length, href: '/port/operations' },
    { label: 'Truck Visits', value: truckVisits.length, href: '/port/truck-visits' },
    {
      label: 'Pending Documents',
      value: operations.filter((item) => item.documentsStatus === 'PENDING').length,
      href: '/port/documents',
    },
    { label: 'API Clients', value: apiClients.length, href: '/admin/api-clients' },
  ];

  return (
    <AdminShell
      title="Dashboard"
      subtitle="Platform-level overview across ports, companies, staff, and integrations."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="text-sm text-gray-500">{card.label}</div>
            <div className="mt-3 text-3xl font-bold">{card.value}</div>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
