const StatusBadge = ({ status }) => {
  let isActive = status === "active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
        isActive
          ? "bg-[var(--success)]/10 text-[var(--success)]"
          : "bg-[var(--danger)]/10 text-[var(--danger)]"
      }`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status || "Unknown"}
    </span>
  );
};

export default StatusBadge;
