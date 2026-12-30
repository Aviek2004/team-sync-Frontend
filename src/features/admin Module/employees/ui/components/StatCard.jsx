const StatCard = ({ title, value, icon, color = "text-[var(--accent)] bg-[var(--accent)]/10" }) => (
  <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
    <div className={`flex size-11 items-center justify-center rounded-xl ${color}`}>
      {icon}
    </div>
    <p className="mt-5 text-sm text-[var(--text-secondary)]">{title}</p>
    <p className="mt-1 text-3xl font-bold text-[var(--text-primary)]">
      {value ?? "—"}
    </p>
  </div>
);

export default StatCard;
