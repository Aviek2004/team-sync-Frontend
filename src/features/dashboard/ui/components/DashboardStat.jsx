import React from "react";
import { Link } from "react-router";

const DashboardStat = ({ title, value, hint, icon, link, isPending }) => (
  <Link
    to={link}
    className="block rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--accent)]/50"
  >
    <div className="flex items-center justify-between gap-2">
      <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
        {icon}
      </span>
      <span className="text-right text-xs text-[var(--text-muted)]">{hint}</span>
    </div>
    <p className="mt-5 text-sm text-[var(--text-secondary)]">{title}</p>
    {isPending ? (
      <span className="mt-2 block h-8 w-16 animate-pulse rounded-lg bg-[var(--bg-hover)]" />
    ) : (
      <p className="mt-1 text-3xl font-bold">{value ?? "—"}</p>
    )}
  </Link>
);

export default DashboardStat;
