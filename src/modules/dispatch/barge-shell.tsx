import AppShell from '../../components/app-shell';
import LogoutForm from '../../components/layout/logout-form';
import { defaultLocale } from '../../lib/i18n';
import { getMessages } from '../../lib/messages';
import { getBargeDispatchNavItems } from '../../lib/permissions';

type Props = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default async function BargeDispatchShell({
  title,
  subtitle,
  children,
}: Props) {
  const messages = await getMessages(defaultLocale);

  return (
    <AppShell
      appTitle="Barge Dispatch"
      pageTitle={title}
      pageSubtitle={subtitle}
      navItems={getBargeDispatchNavItems(messages.navigation)}
      headerActions={<LogoutForm />}
    >
      {children}
    </AppShell>
  );
}
