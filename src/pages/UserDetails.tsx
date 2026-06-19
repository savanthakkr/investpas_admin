import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

//import { getUserDetails } from "../services/admin.service";
import {
  getUserDetails,
  getUserDemoOrders,
  getUserDemoWallet,
  getUserCoinTransactions,
  getUserCoins,
  getUserWishlist,
} from "../services/admin.service";
import UserChallenges from "../components/UserProfile/UserChallenges";
import GenericTable from "../components/tables/GenericTable";
import SearchBar from "../components/SearchBar";
import { useSearch } from "../hooks/useSearch";

export default function UserDetails() {
  const { id } = useParams();

  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [demoOrders, setDemoOrders] = useState<any[]>([]);
  const [demoWallet, setDemoWallet] = useState<any[]>([]);
  const [coinTransactions, setCoinTransactions] = useState<any[]>([]);
  const [userCoins, setUserCoins] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);

  const { query: ordersQuery, setQuery: setOrdersQuery, filteredData: filteredOrders } = useSearch(
    demoOrders,
    ["trading_symbol", "transaction_type", "order_status", "quantity", "price", "pnl", "created_at"]
  );

  const { query: walletQuery, setQuery: setWalletQuery, filteredData: filteredWallet } = useSearch(
    demoWallet,
    ["dhan_client_id"]
  );

  const { query: txQuery, setQuery: setTxQuery, filteredData: filteredTx } = useSearch(
    coinTransactions,
    ["type", "description", "amount"]
  );

  const { query: wishlistQuery, setQuery: setWishlistQuery, filteredData: filteredWishlist } = useSearch(
    wishlist,
    ["security_id"]
  );

  const { query: pendingQuery, setQuery: setPendingQuery, filteredData: filteredPending } = useSearch(
    details?.pendingOrders ?? [],
    ["order_id", "order_type", "quantity", "price", "status"]
  );

  const { query: tradeQuery, setQuery: setTradeQuery, filteredData: filteredTrade } = useSearch(
    details?.tradeLogs ?? [],
    [
      "trading_symbol",
      "buy_price",
      "sell_price",
      "quantity",
      "pnl"
    ]
  );

  const { query: pauseQuery, setQuery: setPauseQuery, filteredData: filteredPause } = useSearch(
    details?.pauseLogs ?? [],
    [
      "rule_triggered",
      "pause_start",
      "pause_end"
    ]
  );

  useEffect(() => {
    loadDetails();
  }, [id]);

  const loadDetails = async () => {
    if (!id) return;

    try {
      setLoading(true);
      const [
        userData,
        orders,
        wallet,
        transactions,
        coins,
        watchlist,
      ] = await Promise.all([
        getUserDetails(id),
        getUserDemoOrders(id),
        getUserDemoWallet(id),
        getUserCoinTransactions(id),
        getUserCoins(id),
        getUserWishlist(id),
      ]);

      setDetails(userData);
      setDemoOrders(orders);
      setDemoWallet(wallet);
      setCoinTransactions(transactions);
      setUserCoins(coins);
      setWishlist(watchlist);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-6 text-sm text-gray-500 dark:text-gray-400">Loading...</div>;

  if (!details) {
    return <div className="p-6 text-sm text-gray-500 dark:text-gray-400">No details found</div>;
  }

  const coins = userCoins ?? [];

  return (
    <div className="space-y-6 p-6">
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
          {details.user.dhan_client_name}
        </h2>
        <div className="mt-3 grid gap-2 text-sm text-gray-500 dark:text-gray-400 sm:grid-cols-2 lg:grid-cols-4">
          <p>Client ID: {details.user.dhan_client_id}</p>
          <p>UCC: {details.user.dhan_client_ucc}</p>
          <p>Status: {details.user.is_active ? "Active" : "Inactive"}</p>
          <p>Created: {details.user.created_at ?? "-"}</p>
        </div>
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          Challenges
        </h3>
        <UserChallenges userId={id} />
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          Pending Orders
        </h3>
        <SearchBar
          value={pendingQuery}
          onChange={setPendingQuery}
          placeholder="Search pending orders (symbol, type, status)..."
        />
        <GenericTable
          data={filteredPending}
          columns={[
            { key: "order_id", label: "Order ID" },
            { key: "order_type", label: "Type" },
            { key: "quantity", label: "Qty" },
            { key: "price", label: "Price" },
            { key: "status", label: "Status" },
          ]}
        />
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          Trade Logs
        </h3>
        <SearchBar
          value={tradeQuery}
          onChange={setTradeQuery}
          placeholder="Search trade logs (symbol, type, status)..."
        />
        <GenericTable
          data={filteredTrade}
          columns={[
            { key: "trading_symbol", label: "Symbol" },
            { key: "buy_price", label: "Buy" },
            { key: "sell_price", label: "Sell" },
            { key: "quantity", label: "Qty" },
            { key: "pnl", label: "PNL" },
          ]}
        />
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          Pause Logs
        </h3>
        <SearchBar
          value={pauseQuery}
          onChange={setPauseQuery}
          placeholder="Search pause logs (reason, status)..."
        />
        <GenericTable
          data={filteredPause}
          columns={[
            { key: "rule_triggered", label: "Rule" },
            { key: "pause_start", label: "Start" },
            { key: "pause_end", label: "End" },
          ]}
        />
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          Demo Orders
        </h3>

        <SearchBar
          value={ordersQuery}
          onChange={setOrdersQuery}
          placeholder="Search orders (symbol, type, status)..."
        />

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="p-2">Symbol</th>
                <th className="p-2">Type</th>
                <th className="p-2">Qty</th>
                <th className="p-2">Price</th>
                <th className="p-2">Status</th>
                <th className="p-2">P&L</th>
                <th className="p-2">Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((o) => (
                <tr key={o.id} className="border-b hover:bg-gray-50 dark:hover:bg-white/5">
                  <td className="p-2">{o.trading_symbol}</td>

                  <td className={`p-2 font-semibold ${
                    o.transaction_type === "BUY" ? "text-green-600" : "text-red-600"
                  }`}>
                    {o.transaction_type}
                  </td>

                  <td className="p-2">{o.quantity}</td>
                  <td className="p-2">₹{o.price}</td>

                  <td className="p-2">
                    <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-700">
                      {o.order_status}
                    </span>
                  </td>

                  <td className={`p-2 ${
                    Number(o.pnl) > 0 ? "text-green-600" : "text-red-600"
                  }`}>
                    {o.pnl}
                  </td>

                  <td className="p-2 text-gray-500 text-xs">
                    {o.created_at}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          Demo Wallet
        </h3>
        {filteredWallet.length > 0 && (
          <>
            <SearchBar
              value={walletQuery}
              onChange={setWalletQuery}
              placeholder="Search wallet..."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg border">
                <p className="text-sm text-gray-500">Total Coins</p>
                <p className="text-xl font-bold">{filteredWallet[0].total_granted_coins}</p>
              </div>

              <div className="p-4 rounded-lg border">
                <p className="text-sm text-gray-500">First Activation</p>
                <p className="text-xl font-bold">
                  {filteredWallet[0].is_first_activation ? "Yes" : "No"}
                </p>
              </div>
            </div>
          </>
        )}
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          Coin Transactions
        </h3>
        <SearchBar
          value={txQuery}
          onChange={setTxQuery}
          placeholder="Search transactions (type, description, amount)..."
        />
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border border-gray-200 dark:border-gray-700">
            <thead className="bg-gray-100 dark:bg-gray-800">
              <tr>
                <th className="p-2">Type</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Description</th>
                <th className="p-2">Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredTx.map((t: any) => (
                <tr key={t.id} className="border-t dark:border-gray-700">
                  <td className="p-2">
                    <span
                      className={
                        t.type === "PURCHASE"
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {t.type}
                    </span>
                  </td>
                  <td className="p-2">{t.amount}</td>
                  <td className="p-2">{t.description}</td>
                  <td className="p-2">{t.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          User Coins
        </h3>
        {coins.length > 0 && (
          <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900">
            <p className="text-lg font-semibold">
              Balance: {coins[0].balance} coins
            </p>
            <p className="text-sm text-gray-500">
              Updated: {coins[0].updated_at}
            </p>
          </div>
        )}
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          Wishlist
        </h3>
        <SearchBar
          value={wishlistQuery}
          onChange={setWishlistQuery}
          placeholder="Search wishlist (security ID)..."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {filteredWishlist.map((w: any) => (
            <div
              key={w.id}
              className="p-3 border rounded-lg text-sm"
            >
              <p className="font-semibold">Security</p>
              <p>{w.security_id}</p>
              <p className="text-xs text-gray-500">{w.created_at}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}