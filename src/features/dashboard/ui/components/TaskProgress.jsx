import React from "react";
import { TASK_STATUSES } from "../../../admin Module/tasks/constants/taskConstants";
import { parseAnalytics } from "../../../admin Module/tasks/utils/taskHelpers";
import ErrorState from "../../../../shared/ui/ErrorState";
import DashboardCard, { SkeletonRows } from "./DashboardCard";

const TaskProgress = ({ analytics, link, title, subtitle }) => {
  let { total, completed, byStatus } = parseAnalytics(analytics.data);

  return (
    <DashboardCard title={title} subtitle={subtitle} link={link} linkLabel="View tasks">
      {analytics.isPending ? (
        <SkeletonRows rows={3} />
      ) : analytics.isError ? (
        <ErrorState error={analytics.error} onRetry={analytics.refetch} />
      ) : !total ? (
        <p className="py-8 text-center text-sm text-[var(--text-muted)]">
          No tasks yet.
        </p>
      ) : (
        <>
          <p className="text-3xl font-bold">
            {Math.round((completed / total) * 100)}%
            <span className="ml-2 text-sm font-normal text-[var(--text-secondary)]">
              {completed} of {total} completed
            </span>
          </p>

          <dl className="mt-6 space-y-4">
            {TASK_STATUSES.map(({ value, label }) => {
              let count = byStatus[value] || 0;

              return (
                <div key={value} className="text-sm">
                  <div className="mb-1.5 flex justify-between">
                    <dt className="text-[var(--text-secondary)]">{label}</dt>
                    <dd className="font-semibold">{count}</dd>
                  </div>
                  <div className="h-2 rounded bg-[var(--bg-hover)]">
                    <div
                      className="h-2 rounded bg-[var(--accent)]"
                      style={{ width: `${(count / total) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </dl>
        </>
      )}
    </DashboardCard>
  );
};

export default TaskProgress;
