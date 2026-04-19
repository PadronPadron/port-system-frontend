import AppShell from '../../components/app-shell';
import LogoutForm from '../../components/layout/logout-form';
import { defaultLocale } from '../../lib/i18n';
import { getMessages } from '../../lib/messages';
import { getSupervisorNavItems } from '../../lib/permissions';

type Props = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default async function SupervisorShell({
  title,
  subtitle,
  children,
}: Props) {
  const messages = await getMessages(defaultLocale);

  return (
    <AppShell
      appTitle="Supervisor Panel"
      pageTitle={title}
      pageSubtitle={subtitle}
      navItems={getSupervisorNavItems(messages.navigation)}
      headerActions={<LogoutForm />}
    >
      {children}
    </AppShell>
  );
}
