const STYLES = {
  Approved: "bg-emerald-500/10 text-emerald-500",
  Pending: "bg-amber-500/10 text-amber-500",
  Rejected: "bg-red-500/10 text-red-500",
};

const DocumentStatus = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${STYLES[status]}`}
  >
    <span className="size-1.5 rounded-full bg-current" />
    {status}
  </span>
);

export default DocumentStatus;
