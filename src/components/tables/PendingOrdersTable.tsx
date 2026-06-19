type PendingOrder = {
  id: string | number;
  order_id?: string | number;
  order_type?: string;
  quantity?: string | number;
  price?: string | number;
  status?: string;
};

type PendingOrdersTableProps = {
  pendingOrders: PendingOrder[];
};

export default function PendingOrdersTable({
  pendingOrders,
}: PendingOrdersTableProps) {
  if (pendingOrders.length === 0) {
    return <p className="text-sm text-gray-500 dark:text-gray-400">No Pending Orders</p>;
  }

  return (
    <table className="w-full border border-gray-200 text-left text-sm dark:border-gray-800">
      <thead className="bg-gray-50 dark:bg-white/[0.03]">
        <tr>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Order ID</th>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Type</th>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Qty</th>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Price</th>
          <th className="border-b border-gray-200 px-4 py-3 dark:border-gray-800">Status</th>
        </tr>
      </thead>
      <tbody>
        {pendingOrders.map((item) => (
          <tr key={item.id} className="border-t border-gray-200 dark:border-gray-800">
            <td className="px-4 py-3">{item.order_id ?? "-"}</td>
            <td className="px-4 py-3">{item.order_type ?? "-"}</td>
            <td className="px-4 py-3">{item.quantity ?? "-"}</td>
            <td className="px-4 py-3">{item.price ?? "-"}</td>
            <td className="px-4 py-3">{item.status ?? "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}