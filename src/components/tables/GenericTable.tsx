type Column<T> = {
  key: keyof T;
  label: string;
};

type GenericTableProps<T> = {
  columns: Column<T>[];
  data: T[];
};

export default function GenericTable<T>({
  columns,
  data,
}: GenericTableProps<T>) {
  if (!data || data.length === 0) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400">
        No data available
      </p>
    );
  }

  return (
    <table className="w-full border border-gray-200 text-left text-sm dark:border-gray-800">
      <thead className="bg-gray-50 dark:bg-white/[0.03]">
        <tr>
          {columns.map((col) => (
            <th
              key={String(col.key)}
              className="border-b border-gray-200 px-4 py-3 dark:border-gray-800"
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((item, index) => (
          <tr
            key={(item as any).id ?? index}
            className="border-t border-gray-200 dark:border-gray-800"
          >
            {columns.map((col) => (
              <td key={String(col.key)} className="px-4 py-3">
                {String(item[col.key] ?? "-")}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
