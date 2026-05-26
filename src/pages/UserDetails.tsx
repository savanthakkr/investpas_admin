import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getUserDetails } from "../services/admin.service";
import UserChallenges from "../components/UserProfile/UserChallenges";
import PendingOrdersTable from "../components/tables/PendingOrdersTable";
import PauseLogsTable from "../components/tables/PauseLogsTable";
import TradeLogsTable from "../components/tables/TradeLogsTable";

export default function UserDetails() {
  const { id } = useParams();

  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDetails();
  }, [id]);

  const loadDetails = async () => {
    if (!id) return;

    try {
      setLoading(true);
      const data = await getUserDetails(id);
      setDetails(data);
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

  const pendingOrders = details.pendingOrders ?? [];
  const tradeLogs = details.tradeLogs ?? [];
  const pauseLogs = details.pauseLogs ?? [];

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
        <PendingOrdersTable pendingOrders={pendingOrders} />
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          Trade Logs
        </h3>
        <TradeLogsTable tradeLogs={tradeLogs} />
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          Pause Logs
        </h3>
        <PauseLogsTable pauseLogs={pauseLogs} />
      </section>
    </div>
  );
}