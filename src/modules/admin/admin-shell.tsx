import AppShell from '../../components/app-shell';
import LogoutForm from '../../components/layout/logout-form';
import { defaultLocale } from '../../lib/i18n';
import { getMessages } from '../../lib/messages';
import { getAdminNavItems } from '../../lib/permissions';

type Props = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default async function AdminShell({ title, subtitle, children }: Props) {
  const messages = await getMessages(defaultLocale);

  return (
    <AppShell
      appTitle="Admin Panel"
      pageTitle={title}
      pageSubtitle={subtitle}
      navItems={getAdminNavItems(messages.navigation)}
      headerActions={<LogoutForm />}
    >
      {children}
    </AppShell>
  );
}
