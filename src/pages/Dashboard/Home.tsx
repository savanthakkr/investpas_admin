import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import { getUsers, getDashboardStats } from "../../services/admin.service";

export default function Home() {
  const [users, setUsers] = useState<any[]>([]);
  const [stats, setStats] = useState({
    total_active_users: 0,
    total_challenge_users: 0,
    total_demo_users: 0,
    total_active_challenges: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
    fetchDashboardStats();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      const response = await getDashboardStats();
      setStats(response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <PageMeta
        title="Dashboard"
        description="Admin Dashboard"
      />

      <div className="space-y-6 p-6">

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-500">Total Active Users</p>
            <h2 className="mt-2 text-3xl font-bold">
              {stats.total_active_users}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-500">Challenge Users</p>
            <h2 className="mt-2 text-3xl font-bold">
              {stats.total_challenge_users}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-500">Demo Users</p>
            <h2 className="mt-2 text-3xl font-bold">
              {stats.total_demo_users}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-500">Active Challenges</p>
            <h2 className="mt-2 text-3xl font-bold">
              {stats.total_active_challenges}
            </h2>
          </div>

        </div>

        {/* Users Section */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">
                Recent Users
              </h3>
              <p className="text-sm text-gray-500">
                Latest registered users
              </p>
            </div>

            <button
              onClick={() => navigate("/admin/users")}
              className="rounded-lg bg-brand-500 px-4 py-2 text-white hover:bg-brand-600"
            >
              View Users
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

            {users.slice(0, 6).map((user: any) => (
              <div
                key={user.id}
                onClick={() => navigate(`/admin/users/${user.id}`)}
                className="cursor-pointer rounded-xl border border-gray-200 p-4 transition hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-white/[0.03]"
              >
                <h4 className="font-semibold">
                  {user.dhan_client_name || "N/A"}
                </h4>

                <p className="text-sm text-gray-500">
                  {user.dhan_client_id}
                </p>

                <p className="mt-2 text-xs text-green-600">
                  {user.is_active ? "Active" : "Inactive"}
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>
    </>
  );
}
