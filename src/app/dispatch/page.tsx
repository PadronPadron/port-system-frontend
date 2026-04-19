import Link from 'next/link';
import { redirect } from 'next/navigation';
import AppShell from '../../components/app-shell';
import LogoutForm from '../../components/layout/logout-form';
import { getCurrentAuthContext } from '../../lib/api';
import { defaultLocale } from '../../lib/i18n';
import { getMessages } from '../../lib/messages';
import { getDefaultRouteForRole } from '../../lib/permissions';
import { t } from '../../lib/t';

export const dynamic = 'force-dynamic';

export default async function DispatchWorkspacePage() {
  const auth = await getCurrentAuthContext();

  if (!auth) {
    redirect('/auth/login');
  }

  if (auth.role !== 'port_dispatcher' && auth.role !== 'gate_operator') {
    redirect(
      getDefaultRouteForRole(
        auth.role as Parameters<typeof getDefaultRouteForRole>[0],
        auth.role === 'client' ? auth.selectedPortId : auth.portId ?? null,
      ),
    );
  }

  const messages = await getMessages(defaultLocale);

  const sections =
    auth.role === 'gate_operator'
      ? [
          {
            label: 'Trucks',
            description: 'Open truck visits, slots, and gate queue execution.',
            href: '/dispatch/truck',
          },
          {
            label: 'Queue',
            description: 'Review the live gate queue and current arrivals.',
            href: '/dispatch/truck/gate-queue',
          },
        ]
      : [
          {
            label: 'Barges',
            description: 'Manage barge operations, queue readiness, and slot flow.',
            href: '/dispatch/barge',
          },
          {
            label: 'Trucks',
            description: 'Coordinate truck visits, slots, and gate execution.',
            href: '/dispatch/truck',
          },
          {
            label: 'Slots',
            description: 'Jump into slot planning for current dispatch activity.',
            href: '/dispatch/barge/slots',
          },
          {
            label: 'Queue',
            description: 'Monitor ready-to-execute queue items.',
            href: '/dispatch/barge/queue',
          },
        ];

  return (
    <AppShell
      appTitle="Dispatch Workspace"
      pageTitle="Dispatch"
      pageSubtitle="Choose the area you want to work in."
      navItems={[
        { label: 'Dispatch', href: '/dispatch' },
        ...(auth.role === 'gate_operator'
          ? [{ label: 'Trucks', href: '/dispatch/truck' }]
          : [
              { label: 'Barges', href: '/dispatch/barge' },
              { label: 'Trucks', href: '/dispatch/truck' },
            ]),
      ]}
      headerActions={<LogoutForm />}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="text-sm text-gray-500">
              {t(messages.navigation, 'dashboard', 'Dashboard')}
            </div>
            <div className="mt-2 text-xl font-semibold">{section.label}</div>
            <div className="mt-3 text-sm text-gray-600">{section.description}</div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
