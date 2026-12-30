import React from "react";
import ErrorState from "../../../../shared/ui/ErrorState";
import DashboardCard, { SkeletonRows } from "./DashboardCard";

const MAX_BARS = 6;

const DepartmentChart = ({ departments }) => {
  let rows = (departments.data || [])
    .map(({ _id, name, employees }) => ({ _id, name, count: employees?.length || 0 }))
    .sort((a, b) => b.count - a.count);
  let largest = Math.max(1, ...rows.map((row) => row.count));

  return (
    <DashboardCard
      title="Members by department"
      subtitle={
        rows.length > MAX_BARS
          ? `Largest ${MAX_BARS} of ${rows.length} departments`
          : "People assigned to each department"
      }
      link="/home/all-departments"
      linkLabel="View all"
    >
      {departments.isPending ? (
        <SkeletonRows />
      ) : departments.isError ? (
        <ErrorState error={departments.error} onRetry={departments.refetch} />
      ) : !rows.length ? (
        <p className="py-8 text-center text-sm text-[var(--text-muted)]">
          No departments yet.
        </p>
      ) : (
        <dl className="space-y-4">
          {rows.slice(0, MAX_BARS).map((row) => (
            <div
              key={row._id}
              title={`${row.name}: ${row.count} ${row.count === 1 ? "member" : "members"}`}
              className="grid grid-cols-[minmax(0,8rem)_1fr_2rem] items-center gap-3 text-sm sm:grid-cols-[minmax(0,11rem)_1fr_2rem]"
            >
              <dt className="truncate text-[var(--text-secondary)]">{row.name}</dt>
              <dd className="contents">
                <span aria-hidden="true" className="h-4">
                  <span
                    className="block h-full rounded-r bg-[var(--accent)]"
                    style={{ width: `${(row.count / largest) * 100}%` }}
                  />
                </span>
                <span className="text-right font-semibold">{row.count}</span>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </DashboardCard>
  );
};

export default DepartmentChart;
