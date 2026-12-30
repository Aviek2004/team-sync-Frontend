import { ShieldCheck, UserCheck, Users, UserX } from "lucide-react";
import StatCard from "../StatCard";
import { useEmployeeCounts } from "../../../hooks/useEmployees";

const EmployeeStats = () => {
  let { data } = useEmployeeCounts();

  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      <StatCard title="Total Employees" value={data.total} icon={<Users size={22} />} />

      <StatCard
        title="Active"
        value={data.active}
        icon={<UserCheck size={22} />}
        color="text-[var(--success)] bg-[var(--success)]/10"
      />

      <StatCard
        title="Inactive"
        value={data.inactive}
        icon={<UserX size={22} />}
        color="text-[var(--danger)] bg-[var(--danger)]/10"
      />

      <StatCard
        title="Administrators"
        value={data.admins}
        icon={<ShieldCheck size={22} />}
        color="text-[var(--tertiary)] bg-[var(--tertiary)]/10"
      />
    </div>
  );
};

export default EmployeeStats;
