import { Pencil } from "lucide-react";
import Avatar from "../../../../../../shared/ui/Avatar";
import Modal from "../../../../../../shared/ui/Modal";
import { formatDate } from "../../../../../../shared/utils/format";
import { getDepartmentLabel } from "../../../constants/employeeConstants";
import StatusBadge from "./StatusBadge";

const EmployeeDetails = ({ employee, onClose, onEdit }) => (
  <Modal title="Employee Details" width="max-w-lg" onClose={onClose}>
    <div className="p-5 sm:p-6">
      <div className="flex items-center gap-5">
        <Avatar name={employee.name} src={employee.avatar} size="lg" />
        <div className="min-w-0">
          <h3 className="break-words text-xl font-bold">{employee.name}</h3>
          <div className="mt-2">
            <StatusBadge status={employee.status} />
          </div>
        </div>
      </div>

      <dl className="mt-6">
        {[
          ["Email", employee.email],
          ["Role", employee.role === "admin" ? "Admin" : "Employee"],
          ["Department", getDepartmentLabel(employee.department)],
          ["Added on", formatDate(employee.createdAt)],
          ["Last updated", formatDate(employee.updatedAt)],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex flex-wrap justify-between gap-2 border-b border-[var(--border-color)] py-3 text-sm"
          >
            <dt className="text-[var(--text-muted)]">{label}</dt>
            <dd className="break-all text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <button
        type="button"
        onClick={() => onEdit(employee)}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
      >
        <Pencil size={16} />
        Edit Employee
      </button>
    </div>
  </Modal>
);

export default EmployeeDetails;
