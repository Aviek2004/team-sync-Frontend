import Avatar from "../../../../../../shared/ui/Avatar";
import { formatDate } from "../../../../../../shared/utils/format";
import { getDepartmentLabel } from "../../../constants/employeeConstants";
import EmployeeActions from "./EmployeeActions";
import StatusBadge from "./StatusBadge";

const EmployeeRow = ({ employee, isOwnAccount, ...actions }) => {
  return (
    <tr className="border-t border-[var(--border-color)] transition hover:bg-[var(--bg-hover)]/40">
      {/* PROFILE */}
      <td className="max-w-[300px] px-5 py-4">
        <div className="flex items-center gap-3">
          <Avatar name={employee.name} src={employee.avatar} />

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {employee.name}
              {isOwnAccount && (
                <span className="ml-2 text-xs font-medium text-[var(--accent)]">
                  You
                </span>
              )}
            </p>
            <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
              {employee.email}
            </p>
          </div>
        </div>
      </td>

      {/* ROLE */}
      <td className="px-5 py-4 text-sm capitalize text-[var(--text-secondary)]">
        {employee.role}
      </td>

      {/* DEPARTMENT */}
      <td className="px-5 py-4 text-sm text-[var(--text-secondary)]">
        {getDepartmentLabel(employee.department)}
      </td>

      {/* STATUS */}
      <td className="px-5 py-4">
        <StatusBadge status={employee.status} />
      </td>

      {/* DATE */}
      <td className="whitespace-nowrap px-5 py-4 text-sm text-[var(--text-secondary)]">
        {formatDate(employee.createdAt)}
      </td>

      {/* ACTIONS */}
      <td className="px-5 py-4">
        <EmployeeActions employee={employee} isOwnAccount={isOwnAccount} {...actions} />
      </td>
    </tr>
  );
};

export default EmployeeRow;
