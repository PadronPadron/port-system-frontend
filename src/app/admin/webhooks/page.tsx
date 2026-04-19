import SimpleTable from '../../../components/tables/simple-table';
import AdminShell from '../../../modules/admin/admin-shell';
import { getWebhookDeliveries, getWebhookEndpoints } from '../../../lib/api';

export default async function AdminWebhooksPage() {
  const [endpoints, deliveries] = await Promise.all([
    getWebhookEndpoints(),
    getWebhookDeliveries(),
  ]);

  return (
    <AdminShell
      title="Webhooks"
      subtitle="Observe outbound subscriptions and delivery history."
    >
      <div className="space-y-6">
        <SimpleTable
          title="Endpoints"
          rows={endpoints}
          columns={[
            {
              key: 'url',
              header: 'Target URL',
              render: (endpoint) => endpoint.url,
            },
            {
              key: 'event',
              header: 'Event',
              render: (endpoint) => endpoint.eventType,
            },
            {
              key: 'state',
              header: 'State',
              render: (endpoint) => (endpoint.isActive ? 'Active' : 'Inactive'),
            },
          ]}
        />

        <SimpleTable
          title="Deliveries"
          rows={deliveries}
          columns={[
            {
              key: 'event',
              header: 'Event',
              render: (delivery) => delivery.eventType,
            },
            {
              key: 'target',
              header: 'Target',
              render: (delivery) => delivery.targetUrl,
            },
            {
              key: 'status',
              header: 'Status',
              render: (delivery) => delivery.status,
            },
            {
              key: 'error',
              header: 'Last error',
              render: (delivery) => delivery.lastError ?? 'None',
            },
          ]}
        />
      </div>
    </AdminShell>
  );
}
