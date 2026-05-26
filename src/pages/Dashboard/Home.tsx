import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import { getUsers } from "../../services/admin.service";

export default function Home() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <PageMeta
        title="InvestPas Admin"
        description="Manage users, orders, challenges and trading activity."
      />
      <div className="space-y-6 p-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                Dashboard
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage users, orders, challenges and trading activity.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/admin/users")}
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-600"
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
                <h4 className="font-semibold text-gray-800 dark:text-white/90">
                  {user.dhan_client_name}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {user.dhan_client_ucc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
