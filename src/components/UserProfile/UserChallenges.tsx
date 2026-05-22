import { useEffect, useState } from "react";
import { getUserChallenges } from "../../services/api.js";

type UserChallengesProps = {
  userId: string | undefined;
};

export default function UserChallenges({ userId }: UserChallengesProps) {
  const [challenges, setChallenges] = useState<any[]>([]);

  useEffect(() => {
    fetchChallenges();
  }, [userId]);

  const fetchChallenges = async () => {
    try {
      if (!userId) return;

      const response = await getUserChallenges(userId);

      if (response.data.status === "success") {
        setChallenges(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2 className="mb-3 text-lg font-semibold text-gray-800 dark:text-white/90">
        User Challenges
      </h2>

      <div className="space-y-4">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className="rounded-xl border border-gray-200 p-4 dark:border-gray-800"
          >
            <p>Capital: {challenge.trading_capital}</p>
            <p>Status: {challenge.challenge_status}</p>
            <p>PnL: {challenge.final_pnl}</p>
          </div>
        ))}
      </div>
    </div>
  );
}