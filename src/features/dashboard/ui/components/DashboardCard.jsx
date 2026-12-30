import React from "react";
import { Link } from "react-router";

export const SkeletonRows = ({ rows = 4 }) => (
  <div role="status" aria-label="Loading" className="space-y-3">
    {[...Array(rows)].map((_, index) => (
      <div
        key={index}
        className="h-12 animate-pulse rounded-xl bg-[var(--bg-hover)]"
      />
    ))}
  </div>
);

const DashboardCard = ({ title, subtitle, link, linkLabel, children }) => (
  <section className="flex h-full min-w-0 flex-col rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 sm:p-6">
    <div className="mb-5 flex items-start justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-xs text-[var(--text-muted)]">{subtitle}</p>
        )}
      </div>
      {link && (
        <Link
          to={link}
          className="shrink-0 text-xs font-semibold text-[var(--accent)] hover:underline"
        >
          {linkLabel}
        </Link>
      )}
    </div>
    {children}
  </section>
);

export default DashboardCard;
