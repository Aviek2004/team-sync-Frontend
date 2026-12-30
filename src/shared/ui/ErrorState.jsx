import { AlertCircle, RotateCcw } from "lucide-react";
import { getErrorMessage } from "../utils/errors";

const ErrorState = ({ error, onRetry }) => (
  <div
    role="alert"
    className="flex flex-wrap items-center gap-3 p-6 text-sm text-[var(--danger)]"
  >
    <AlertCircle size={18} className="shrink-0" />
    <span className="min-w-0 flex-1 break-words">{getErrorMessage(error)}</span>
    {onRetry && (
      <button
        type="button"
        onClick={() => onRetry()}
        className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] px-4 py-2 font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)]"
      >
        <RotateCcw size={15} />
        Try again
      </button>
    )}
  </div>
);

export default ErrorState;
