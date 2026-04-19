import Link from 'next/link';
import SimpleTable from '../../../components/tables/simple-table';
import AdminShell from '../../../modules/admin/admin-shell';
import { getClients } from '../../../lib/api';
import { createClientAction } from '../actions';

export default async function AdminCompaniesPage() {
  const companies = await getClients();

  return (
    <AdminShell
      title="Companies"
      subtitle="Maintain legal entities, shippers, and logistics companies."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_1.8fr]">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Create company</h2>
          <form action={createClientAction} className="mt-5 space-y-4">
            <input
              name="name"
              placeholder="Company name"
              className="w-full rounded-xl border px-3 py-2 outline-none"
              required
            />
            <input
              name="code"
              placeholder="Code"
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />
            <input
              name="companyType"
              placeholder="Company type"
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />
            <textarea
              name="notes"
              placeholder="Notes"
              rows={4}
              className="w-full rounded-xl border px-3 py-2 outline-none"
            />
            <button className="rounded-xl border px-4 py-2 font-medium">
              Create company
            </button>
          </form>
        </section>

        <SimpleTable
          title="Companies"
          description="Open a company to review connected ports and representatives."
          rows={companies}
          columns={[
            {
              key: 'name',
              header: 'Company',
              render: (company) => (
                <div>
                  <Link
                    href={`/admin/companies/${company.id}`}
                    className="font-semibold text-gray-900 underline-offset-4 hover:underline"
                  >
                    {company.name}
                  </Link>
                  <div className="text-xs text-gray-500">
                    {company.code ?? 'No code'}
                  </div>
                </div>
              ),
            },
            {
              key: 'type',
              header: 'Type',
              render: (company) => company.companyType ?? 'Not set',
            },
            {
              key: 'state',
              header: 'State',
              render: (company) => (company.isActive ? 'Active' : 'Inactive'),
            },
          ]}
        />
      </div>
    </AdminShell>
  );
}
