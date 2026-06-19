type PauseLog = {
  id: string | number;
  rule_triggered?: string;
  pause_start?: string;
  pause_end?: string;
};

type PauseLogsTableProps = {
  pauseLogs: PauseLog[];
};

export default function PauseLogsTable({ pauseLogs }: PauseLogsTableProps) {
  if (pauseLogs.length === 0) {
    return <p className="text-sm text-gray-500 dark:text-gray-400">No Pause Logs</p>;
  }

  return (
    <table className="w-full border border-gray-200 text-left text-sm dark:border-gray-800">
      <thead className="bg-gray-50 dark:bg-white/[0.03]">
        <tr>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Rule</th>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Start</th>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">End</th>
        </tr>
      </thead>
      <tbody>
        {pauseLogs.map((item) => (
          <tr key={item.id} className="border-t border-gray-200 dark:border-gray-800">
            <td className="px-4 py-3">{item.rule_triggered ?? "-"}</td>
            <td className="px-4 py-3">{item.pause_start ?? "-"}</td>
            <td className="px-4 py-3">{item.pause_end ?? "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}