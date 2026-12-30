const STYLES = {
  Present: "text-green-500 bg-green-500/10 border-green-500/20",
  Absent: "text-red-500 bg-red-500/10 border-red-500/20",
  Late: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
  Leave: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  Holiday: "text-purple-500 bg-purple-500/10 border-purple-500/20",
};

const AttendanceStatus = ({ status, emptyLabel = "Not checked in" }) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold ${
      STYLES[status] || "border-[var(--border-color)] text-[var(--text-secondary)]"
    }`}
  >
    <span className="size-1.5 rounded-full bg-current" />
    {status || emptyLabel}
  </span>
);

export default AttendanceStatus;
