import React from "react";
import { Building2, ClipboardList, UserCheck, Users } from "lucide-react";
import { useDepartment } from "../../../admin Module/departments/hooks/useDepartment";
import { useEmployeeCounts } from "../../../admin Module/employees/hooks/useEmployees";
import { useTaskAnalytics } from "../../../admin Module/tasks/hooks/useTasks";
import ErrorState from "../../../../shared/ui/ErrorState";
import { useDashboardStats, useRecentEmployees } from "../../hooks/useDashboard";
import DashboardCard, { SkeletonRows } from "./DashboardCard";
import DashboardStat from "./DashboardStat";
import DepartmentChart from "./DepartmentChart";
import RecentActivity from "./RecentActivity";
import TaskProgress from "./TaskProgress";
import TaskSummaryList from "./TaskSummaryList";

const AdminDashboard = () => {
  let counts = useEmployeeCounts();
  let departments = useDepartment();
  let employees = useRecentEmployees();
  let stats = useDashboardStats();
  let analytics = useTaskAnalytics();

  return (
    <>
      <section
        aria-label="Statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <DashboardStat
          title="Total Employees"
          value={counts.data.total}
          icon={<Users size={22} />}
          link="/home/employee"
          isPending={counts.isPending}
        />
        <DashboardStat
          title="Active Employees"
          value={counts.data.active}
          hint={counts.data.inactive ? `${counts.data.inactive} inactive` : ""}
          icon={<UserCheck size={22} />}
          link="/home/employee"
          isPending={counts.isPending}
        />
        <DashboardStat
          title="Departments"
          value={departments.data?.length}
          icon={<Building2 size={22} />}
          link="/home/all-departments"
          isPending={departments.isPending}
        />
        <DashboardStat
          title="Open Tasks"
          value={stats.data?.pendingTask}
          hint={stats.data ? `${stats.data.totalTasks} in total` : ""}
          icon={<ClipboardList size={22} />}
          link="/home/task"
          isPending={stats.isPending}
        />
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <DepartmentChart departments={departments} />
        </div>
        <TaskProgress
          analytics={analytics}
          title="Task progress"
          subtitle="Across the organization"
          link="/home/task"
        />
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <DashboardCard
            title="Latest tasks"
            subtitle="The five most recent tasks"
            link="/home/task"
            linkLabel="View tasks"
          >
            {stats.isPending ? (
              <SkeletonRows />
            ) : stats.isError ? (
              <ErrorState error={stats.error} onRetry={stats.refetch} />
            ) : stats.data.recentTasks.length ? (
              <TaskSummaryList tasks={stats.data.recentTasks} showAssignee />
            ) : (
              <p className="py-8 text-center text-sm text-[var(--text-muted)]">
                No tasks yet.
              </p>
            )}
          </DashboardCard>
        </div>
        <RecentActivity employees={employees} departments={departments} stats={stats} />
      </section>
    </>
  );
};

export default AdminDashboard;
