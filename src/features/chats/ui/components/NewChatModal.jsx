import { useState } from "react";
import { MessageCirclePlus } from "lucide-react";
import EmployeePicker from "../../../../shared/ui/EmployeePicker";
import Modal from "../../../../shared/ui/Modal";
import { getErrorMessage } from "../../../../shared/utils/errors";

// one person opens a direct chat, more people or a name make a group
const NewChatModal = ({ people, onSubmit, onClose }) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [name, setName] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  let isGroup = selectedIds.length > 1 || Boolean(name.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedIds.length || isSaving) return;
    if (isGroup && !name.trim()) return setError("Give the group a name.");

    setIsSaving(true);
    setError("");
    try {
      await onSubmit({ isGroup, name: name.trim(), members: selectedIds });
      onClose();
    } catch (saveError) {
      setError(getErrorMessage(saveError));
      setIsSaving(false);
    }
  };

  return (
    <Modal
      title="New chat"
      subtitle="Choose one person, or several for a group"
      icon={<MessageCirclePlus size={24} />}
      width="max-w-lg"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="p-5 sm:p-6">
        <EmployeePicker
          employees={people.data}
          selectedIds={selectedIds}
          onChange={setSelectedIds}
          isPending={people.isPending}
          error={people.error}
          onRetry={people.refetch}
          emptyMessage="There is nobody else to chat with yet."
        />

        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
            Group name{" "}
            {selectedIds.length < 2 && (
              <span className="text-[var(--text-muted)]">(only for a group)</span>
            )}
          </span>
          <input
            type="text"
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Launch team"
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
          />
        </label>

        {error && (
          <p role="alert" className="mt-4 text-sm text-[var(--danger)]">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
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
            {isSaving ? "Opening..." : isGroup ? "Create group" : "Start chat"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default NewChatModal;
