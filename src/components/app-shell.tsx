import Sidebar from './sidebar';
import Topbar from './topbar';

type NavItem = {
  label: string;
  href: string;
};

type Props = {
  appTitle: string;
  pageTitle: string;
  pageSubtitle?: string;
  navItems: NavItem[];
  headerActions?: React.ReactNode;
  children: React.ReactNode;
};

export default function AppShell({
  appTitle,
  pageTitle,
  pageSubtitle,
  navItems,
  headerActions,
  children,
}: Props) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar title={appTitle} items={navItems} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar title={pageTitle} subtitle={pageSubtitle} actions={headerActions} />

        <main className="flex-1 p-6">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
