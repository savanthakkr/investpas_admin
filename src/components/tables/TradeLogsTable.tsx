type TradeLog = {
  id: string | number;
  trading_symbol?: string;
  buy_price?: string | number;
  sell_price?: string | number;
  quantity?: string | number;
  pnl?: number | string;
};

type TradeLogsTableProps = {
  tradeLogs: TradeLog[];
};

const getPnlClassName = (pnl: TradeLog["pnl"]) => {
  const numericPnl = Number(pnl);

  if (Number.isNaN(numericPnl)) {
    return "text-gray-700 dark:text-gray-300";
  }

  return numericPnl > 0 ? "text-green-600" : numericPnl < 0 ? "text-red-600" : "text-gray-700 dark:text-gray-300";
};

export default function TradeLogsTable({ tradeLogs }: TradeLogsTableProps) {
  if (tradeLogs.length === 0) {
    return <p className="text-sm text-gray-500 dark:text-gray-400">No Trade Logs</p>;
  }

  return (
    <table className="w-full border border-gray-200 text-left text-sm dark:border-gray-800">
      <thead className="bg-gray-50 dark:bg-white/[0.03]">
        <tr>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Symbol</th>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Buy</th>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Sell</th>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Qty</th>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">PNL</th>
        </tr>
      </thead>
      <tbody>
        {tradeLogs.map((item) => (
          <tr key={item.id} className="border-t border-gray-200 dark:border-gray-800">
            <td className="px-4 py-3">{item.trading_symbol ?? "-"}</td>
            <td className="px-4 py-3">{item.buy_price ?? "-"}</td>
            <td className="px-4 py-3">{item.sell_price ?? "-"}</td>
            <td className="px-4 py-3">{item.quantity ?? "-"}</td>
            <td className={`px-4 py-3 font-medium ${getPnlClassName(item.pnl)}`}>
              {item.pnl ?? "-"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}