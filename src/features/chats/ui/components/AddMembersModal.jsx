import { useState } from "react";
import { UserPlus } from "lucide-react";
import EmployeePicker from "../../../../shared/ui/EmployeePicker";
import Modal from "../../../../shared/ui/Modal";
import { getErrorMessage } from "../../../../shared/utils/errors";

const AddMembersModal = ({ conversation, employees, onSubmit, onClose }) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  let memberIds = conversation.members.map((member) => member._id);
  let available = (employees.data || []).filter(
    (employee) => !memberIds.includes(employee._id),
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedIds.length || isSaving) return;

    setIsSaving(true);
    setError("");
    try {
      await onSubmit(selectedIds);
      onClose();
    } catch (saveError) {
      // stay open with the same selection
      setError(getErrorMessage(saveError));
      setIsSaving(false);
    }
  };

  return (
    <Modal
      title="Add members"
      subtitle={conversation.name}
      icon={<UserPlus size={24} />}
      width="max-w-lg"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="p-5 sm:p-6">
        <EmployeePicker
          employees={available}
          selectedIds={selectedIds}
          onChange={setSelectedIds}
          isPending={employees.isPending}
          error={employees.error}
          onRetry={employees.refetch}
          emptyMessage="Everyone is already in this conversation."
        />

        {error && (
          <p role="alert" className="mt-4 text-sm text-[var(--danger)]">
            {error}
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
              disabled={!selectedIds.length || isSaving}
              className="rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? "Adding..." : "Add members"}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default AddMembersModal;
