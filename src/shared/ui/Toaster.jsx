import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { hideToast } from "../state/toastSlice";

const Toaster = () => {
  let dispatch = useDispatch();
  let { toast } = useSelector((store) => store.toast);

  useEffect(() => {
    if (!toast) return;
    let timer = setTimeout(() => dispatch(hideToast()), 5000);
    return () => clearTimeout(timer);
  }, [toast, dispatch]);

  if (!toast) return null;
  let isError = toast.type === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`fixed inset-x-4 bottom-6 z-[120] flex items-center gap-3 rounded-xl border bg-[var(--bg-surface)] px-4 py-3 text-sm shadow-[var(--shadow-md)] sm:left-auto sm:right-6 sm:max-w-sm ${
        isError ? "border-[var(--danger)]/40" : "border-[var(--success)]/40"
      }`}
    >
      {isError ? (
        <AlertCircle size={18} className="shrink-0 text-[var(--danger)]" />
      ) : (
        <CheckCircle2 size={18} className="shrink-0 text-[var(--success)]" />
      )}
      <span className="min-w-0 flex-1 break-words text-[var(--text-primary)]">
        {toast.message}
      </span>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => dispatch(hideToast())}
        className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default Toaster;
