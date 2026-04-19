import AppShell from '../../components/app-shell';
import LogoutForm from '../../components/layout/logout-form';
import { defaultLocale } from '../../lib/i18n';
import { getMessages } from '../../lib/messages';
import { getTruckDispatchNavItems } from '../../lib/permissions';

type Props = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default async function TruckDispatchShell({
  title,
  subtitle,
  children,
}: Props) {
  const messages = await getMessages(defaultLocale);

  return (
    <AppShell
      appTitle="Truck Dispatch"
      pageTitle={title}
      pageSubtitle={subtitle}
      navItems={getTruckDispatchNavItems(messages.navigation)}
      headerActions={<LogoutForm />}
    >
      {children}
    </AppShell>
  );
}
