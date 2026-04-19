import AdminShell from '../../../modules/admin/admin-shell';
import { getReferenceData } from '../../../lib/api';

function ReferenceBlock({
  title,
  items,
}: {
  title: string;
  items: Array<{ id: string; name: string }>;
}) {
  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item.id}
            className="rounded-full border bg-gray-50 px-3 py-1 text-sm"
          >
            {item.name}
          </span>
        ))}
      </div>
    </section>
  );
}

export default async function AdminReferenceDataPage() {
  const referenceData = await getReferenceData();

  return (
    <AdminShell
      title="Reference Data"
      subtitle="Shared lookup catalogs used by the admin panel, port staff, and client portal."
    >
      <div className="grid gap-6 xl:grid-cols-2">
        <ReferenceBlock title="Cargo Types" items={referenceData.cargoTypes} />
        <ReferenceBlock title="Document Types" items={referenceData.documentTypes} />
        <ReferenceBlock
          title="Required Document Types"
          items={referenceData.requiredDocumentTypes}
        />
        <ReferenceBlock title="Vessel Types" items={referenceData.vesselTypes} />
      </div>
    </AdminShell>
  );
}
