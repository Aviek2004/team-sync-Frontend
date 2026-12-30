import { AlertTriangle } from "lucide-react";
import Modal from "./Modal";

const ConfirmModal = ({
  title,
  message,
  confirmLabel,
  pendingLabel,
  isPending,
  onConfirm,
  onClose,
}) => (
  <Modal
    title={title}
    icon={<AlertTriangle size={24} />}
    width="max-w-md"
    onClose={() => !isPending && onClose()}
  >
    <div className="p-5 sm:p-6">
      <p className="break-words text-sm leading-6 text-[var(--text-secondary)]">
        {message}
      </p>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          disabled={isPending}
          className="rounded-xl border border-[var(--border-color)] px-5 py-3 text-sm font-medium transition hover:bg-[var(--bg-hover)] disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={isPending}
          className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-wait disabled:opacity-60"
        >
          {isPending ? pendingLabel : confirmLabel}
        </button>
      </div>
    </div>
  </Modal>
);

export default ConfirmModal;
