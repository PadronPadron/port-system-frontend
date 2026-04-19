import WarehouseShell from '../../modules/warehouse/warehouse-shell';
import { getOperations } from '../../lib/api';

export default async function WarehouseDashboardPage() {
  const operations = await getOperations();
  const pending = operations.filter((item) => item.cargoStatus === 'PENDING');

  return (
    <WarehouseShell
      title="Warehouse Dashboard"
      subtitle="Cargo readiness and operation impact for yard operators."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-gray-500">Pending operations</div>
          <div className="mt-2 text-3xl font-bold">{pending.length}</div>
        </div>
      </div>
    </WarehouseShell>
  );
}
