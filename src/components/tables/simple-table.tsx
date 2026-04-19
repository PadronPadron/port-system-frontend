type Column<T> = {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
};

type Props<T> = {
  title?: string;
  description?: string;
  rows: T[];
  columns: Column<T>[];
  emptyLabel?: string;
};

export default function SimpleTable<T>({
  title,
  description,
  rows,
  columns,
  emptyLabel = 'No data yet.',
}: Props<T>) {
  return (
    <section className="rounded-2xl border bg-white shadow-sm">
      {title ? (
        <div className="border-b px-5 py-4">
          <div className="text-base font-semibold">{title}</div>
          {description ? (
            <div className="mt-1 text-sm text-gray-500">{description}</div>
          ) : null}
        </div>
      ) : null}

      {rows.length === 0 ? (
        <div className="px-5 py-6 text-sm text-gray-500">{emptyLabel}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500"
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {rows.map((row, index) => (
                <tr key={index} className="align-top">
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="px-5 py-4 text-sm text-gray-700"
                    >
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
