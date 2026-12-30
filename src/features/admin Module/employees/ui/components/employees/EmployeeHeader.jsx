import { Download, UserPlus } from "lucide-react";
import { useNavigate } from "react-router";

const EmployeeHeader = ({ onExport, isExporting }) => {
  let navigate = useNavigate();

  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
          <span>Admin</span>
          <span>/</span>
          <span className="text-[var(--accent)]">Employees</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Employee Management
        </h1>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Manage your employees, their information and account status.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onExport}
          disabled={isExporting}
          className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] px-5 py-3 text-sm font-medium transition hover:bg-[var(--bg-hover)] disabled:cursor-wait disabled:opacity-60"
        >
          <Download size={17} />
          {isExporting ? "Exporting..." : "Export CSV"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/home/add-employee")}
          className="flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
        >
          <UserPlus size={17} />
          Add Employee
        </button>
      </div>
    </div>
  );
};

export default EmployeeHeader;
