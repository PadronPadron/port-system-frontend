import Link from 'next/link';

type NavItem = {
  label: string;
  href: string;
};

type Props = {
  title: string;
  items: NavItem[];
};

export default function Sidebar({ title, items }: Props) {
  return (
    <aside className="w-64 shrink-0 border-r bg-white">
      <div className="border-b px-6 py-5">
        <div className="text-xl font-bold">{title}</div>
        <div className="mt-1 text-sm text-gray-500">Port System</div>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
