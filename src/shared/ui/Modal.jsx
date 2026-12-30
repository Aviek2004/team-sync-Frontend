import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]';

const Modal = ({ title, subtitle, icon, onClose, children, width = "max-w-2xl" }) => {
  let titleId = useId();
  let panelRef = useRef(null);
  let onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // move focus into the dialog, keep it there, and give it back on close
  useEffect(() => {
    let previouslyFocused = document.activeElement;
    let panel = panelRef.current;
    if (!panel.contains(previouslyFocused)) panel.focus();

    const handler = (e) => {
      if (e.key === "Escape") return onCloseRef.current();
      if (e.key !== "Tab") return;

      let items = [...panel.querySelectorAll(FOCUSABLE)];
      let first = items[0];
      let last = items[items.length - 1];
      let isOutside = !panel.contains(document.activeElement);

      if (e.shiftKey && (isOutside || [first, panel].includes(document.activeElement))) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (isOutside || document.activeElement === last)) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handler);
    return () => {
      document.removeEventListener("keydown", handler);
      previouslyFocused?.focus?.();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`flex max-h-[90vh] w-full ${width} flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-md)] outline-none`}
      >
        {/* HEADER */}
        <div className="flex items-center gap-4 border-b border-[var(--border-color)] p-5 sm:p-6">
          {icon && (
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--tertiary)]/15 text-[var(--tertiary)]">
              {icon}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="truncate text-lg font-semibold">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 break-words text-sm text-[var(--text-muted)]">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-10 shrink-0 items-center justify-center rounded-xl text-[var(--text-muted)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* BODY */}
        <div className="overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
