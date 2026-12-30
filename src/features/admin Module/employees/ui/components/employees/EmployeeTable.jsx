import { Users } from "lucide-react";
import EmptyState from "../../../../../../shared/ui/EmptyState";
import EmployeeRow from "./EmployeeRow";

const COLUMNS = ["Employee", "Role", "Department", "Status", "Added On"];

const EmployeeTable = ({ employees = [], ownId, updatingId, ...actions }) => {
  if (!employees.length) {
    return (
      <EmptyState
        icon={<Users size={26} />}
        title="No employees found"
        message="Try changing your search or filters."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px]">
        <thead className="bg-[var(--bg-main)]">
          <tr className="text-left text-xs uppercase tracking-wide text-[var(--text-muted)]">
            {COLUMNS.map((column) => (
              <th key={column} className="px-5 py-4 font-medium">
                {column}
              </th>
            ))}
            <th className="px-5 py-4 text-right font-medium">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <EmployeeRow
              key={employee._id}
              employee={employee}
              isOwnAccount={employee._id === ownId}
              isUpdating={employee._id === updatingId}
              {...actions}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
