import { useState } from "react";
import { UserPlus } from "lucide-react";
import EmployeePicker from "../../../../../shared/ui/EmployeePicker";
import Modal from "../../../../../shared/ui/Modal";
import { getErrorMessage } from "../../../../../shared/utils/errors";
import { useAssignableEmployees } from "../../../employees/hooks/useEmployees";

const AddMembersModal = ({ department, assignEmployees, onClose, onAdded }) => {
  let { data, isPending, error, refetch } = useAssignableEmployees();
  const [selectedIds, setSelectedIds] = useState([]);

  let memberIds = (department.employees || []).map((member) => member._id);
  let available = (data?.employees || []).filter(
    (employee) => !memberIds.includes(employee._id),
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (assignEmployees.isPending) return;

    assignEmployees.mutate(
      { departmentId: department._id, employees: selectedIds },
      { onSuccess: () => onAdded(selectedIds.length) },
    );
  };

  return (
    <Modal
      title="Add members"
      subtitle={department.name}
      icon={<UserPlus size={24} />}
      width="max-w-lg"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="p-5 sm:p-6">
        <EmployeePicker
          employees={available}
          selectedIds={selectedIds}
          onChange={setSelectedIds}
          isPending={isPending}
          error={error}
          onRetry={refetch}
          emptyMessage="Every active employee is already in this department."
        />

        {assignEmployees.isError && (
          <p role="alert" className="mt-4 text-sm text-[var(--danger)]">
            {getErrorMessage(assignEmployees.error)}
          </p>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="text-sm text-[var(--text-muted)]">
            {selectedIds.length} selected
          </span>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border-color)] px-5 py-3 text-sm font-medium transition hover:bg-[var(--bg-hover)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!selectedIds.length || assignEmployees.isPending}
              className="rounded-xl bg-[var(--tertiary)] px-5 py-3 text-sm font-semibold text-[var(--bg-surface)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {assignEmployees.isPending ? "Adding..." : "Add members"}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default AddMembersModal;
