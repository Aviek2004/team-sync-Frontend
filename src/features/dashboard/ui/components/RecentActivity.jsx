import React from "react";
import { Building2, ClipboardList, UserPlus } from "lucide-react";
import { timeAgo } from "../../../../shared/utils/format";
import ErrorState from "../../../../shared/ui/ErrorState";
import DashboardCard, { SkeletonRows } from "./DashboardCard";

const MAX_ITEMS = 6;

// the backend has no activity log, so this is built from creation dates
const RecentActivity = ({ employees, departments, stats }) => {
  let items = [
    ...(employees.data?.employees || []).map((employee) => ({
      id: employee._id,
      icon: <UserPlus size={18} />,
      title: "Employee added",
      text: employee.name,
      date: employee.createdAt,
    })),
    ...(departments.data || []).map((department) => ({
      id: department._id,
      icon: <Building2 size={18} />,
      title: "Department created",
      text: department.name,
      date: department.createdAt,
    })),
    ...(stats.data?.recentTasks || []).map((task) => ({
      id: task._id,
      icon: <ClipboardList size={18} />,
      title: "Task created",
      text: task.title,
      date: task.createdAt,
    })),
  ]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, MAX_ITEMS);

  return (
    <DashboardCard title="Recently added" subtitle="New people, departments and tasks">
      {employees.isPending || departments.isPending ? (
        <SkeletonRows />
      ) : employees.isError && departments.isError ? (
        <ErrorState error={employees.error} onRetry={employees.refetch} />
      ) : !items.length ? (
        <p className="py-8 text-center text-sm text-[var(--text-muted)]">
          Nothing added yet.
        </p>
      ) : (
        <ul className="space-y-5">
          {items.map((item) => (
            <li key={item.id} className="flex gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                {item.icon}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium">{item.title}</p>
                <p className="truncate text-xs text-[var(--text-secondary)]">
                  {item.text}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {timeAgo(item.date)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </DashboardCard>
  );
};

export default RecentActivity;
