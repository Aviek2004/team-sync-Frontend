import React from "react";
import { AlarmClock, CheckCircle2, CircleDashed, ClipboardList } from "lucide-react";
import {
  useKanbanTasks,
  useTaskAnalytics,
} from "../../../admin Module/tasks/hooks/useTasks";
import { isOverdue, parseAnalytics } from "../../../admin Module/tasks/utils/taskHelpers";
import ErrorState from "../../../../shared/ui/ErrorState";
import DashboardCard, { SkeletonRows } from "./DashboardCard";
import DashboardStat from "./DashboardStat";
import TaskProgress from "./TaskProgress";
import TaskSummaryList from "./TaskSummaryList";

const MAX_TASKS = 6;

// tasks without a due date go last
const byDueDate = (a, b) =>
  (a.dueDate ? new Date(a.dueDate).getTime() : Infinity) -
    (b.dueDate ? new Date(b.dueDate).getTime() : Infinity) || 0;

const EmployeeDashboard = () => {
  let analytics = useTaskAnalytics();
  let board = useKanbanTasks();

  let { total, completed, pending, byStatus } = parseAnalytics(analytics.data);
  let openTasks = [...(board.data?.todo || []), ...(board.data?.inProgress || [])].sort(
    byDueDate,
  );

  const statOf = (query, value) => (query.isError ? null : value);

  return (
    <>
      <section
        aria-label="Statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <DashboardStat
          title="My Tasks"
          value={statOf(analytics, total)}
          icon={<ClipboardList size={22} />}
          link="/home/myTask"
          isPending={analytics.isPending}
        />
        <DashboardStat
          title="Open"
          value={statOf(analytics, pending)}
          hint={
            byStatus["in-progress"] ? `${byStatus["in-progress"]} in progress` : ""
          }
          icon={<CircleDashed size={22} />}
          link="/home/myTask"
          isPending={analytics.isPending}
        />
        <DashboardStat
          title="Completed"
          value={statOf(analytics, completed)}
          icon={<CheckCircle2 size={22} />}
          link="/home/myTask"
          isPending={analytics.isPending}
        />
        <DashboardStat
          title="Overdue"
          value={statOf(board, openTasks.filter(isOverdue).length)}
          icon={<AlarmClock size={22} />}
          link="/home/myTask"
          isPending={board.isPending}
        />
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <DashboardCard
            title="Up next"
            subtitle="Your open tasks, earliest due date first"
            link="/home/myTask"
            linkLabel="View all"
          >
            {board.isPending ? (
              <SkeletonRows />
            ) : board.isError ? (
              <ErrorState error={board.error} onRetry={board.refetch} />
            ) : openTasks.length ? (
              <TaskSummaryList tasks={openTasks.slice(0, MAX_TASKS)} />
            ) : (
              <p className="py-8 text-center text-sm text-[var(--text-muted)]">
                You have no open tasks.
              </p>
            )}
          </DashboardCard>
        </div>
        <TaskProgress
          analytics={analytics}
          title="My progress"
          subtitle="All tasks assigned to you"
          link="/home/myTask"
        />
      </section>
    </>
  );
};

export default EmployeeDashboard;
