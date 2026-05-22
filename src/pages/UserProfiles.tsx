import { useEffect, useState } from "react";
import { useParams } from "react-router";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import UserMetaCard from "../components/UserProfile/UserMetaCard";
import UserInfoCard from "../components/UserProfile/UserInfoCard";
import UserAddressCard from "../components/UserProfile/UserAddressCard";
import PageMeta from "../components/common/PageMeta";
import { getUserDetails } from "../services/api.js";
import UserChallenges from "../components/UserProfile/UserChallenges";

export default function UserProfiles() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      const response = await getUserDetails(id);

      if (response.data.status === "success") {
        setUser(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <PageMeta
        title="React.js Profile Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js Profile Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Profile" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Profile
        </h3>
        {user && (
          <div className="space-y-6">
            <UserMetaCard />
            <UserInfoCard />
            <UserAddressCard />
            <div>
              <h2 className="mb-3 text-lg font-semibold text-gray-800 dark:text-white/90">
                {user.dhan_client_name}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {user.dhan_client_ucc}
              </p>
            </div>

            <UserChallenges userId={id} />
          </div>
        )}
      </div>
    </>
  );
}
