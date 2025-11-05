import React from "react";
import StatCard from "../../Elements/Common/StatCard";
import { Users, ShieldQuestion, ShieldCheck } from "lucide-react";

const UserStatsSection = ({ stats }) => {
  const {
    totalUsers = 0,
    pendingVerification = 0,
    verified = 0,
  } = stats || {};

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      <StatCard
        title="Total Pengguna"
        value={totalUsers}
        icon={Users}
        iconColor="black-600"
      />
      <StatCard
        title="Menunggu Verifikasi"
        value={pendingVerification}
        icon={ShieldQuestion}
        iconColor="text-blue-600"
        
      />
      <StatCard
        title="Terverifikasi"
        value={verified}
        icon={ShieldCheck}
        iconColor="text-green-600"
      />
    </div>
  );
};
export default UserStatsSection;
