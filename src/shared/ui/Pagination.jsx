import { ChevronLeft, ChevronRight } from "lucide-react";

// first, last and the pages around the current one, with gaps marked as "..."
const getVisiblePages = (page, totalPages) => {
  let pages = [];

  for (let number = 1; number <= totalPages; number++) {
    if (number === 1 || number === totalPages || Math.abs(number - page) <= 1) {
      pages.push(number);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return pages;
};

const Pagination = ({ pagination, onPageChange, label = "records" }) => {
  if (!pagination?.total) return null;

  const { page, totalPages, total, limit } = pagination;
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const navButton =
    "flex size-10 items-center justify-center rounded-xl border border-[var(--border-color)] transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-col items-center justify-between gap-4 border-t border-[var(--border-color)] px-5 py-4 sm:flex-row"
    >
      <p className="text-sm text-[var(--text-muted)]">
        Showing{" "}
        <span className="font-semibold text-[var(--text-primary)]">{start}</span>{" "}
        to <span className="font-semibold text-[var(--text-primary)]">{end}</span>{" "}
        of{" "}
        <span className="font-semibold text-[var(--text-primary)]">{total}</span>{" "}
        {label}
      </p>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className={navButton}
        >
          <ChevronLeft size={18} />
        </button>

        {getVisiblePages(page, totalPages).map((item, index) =>
          item === "..." ? (
            <span key={`gap-${index}`} className="px-1 text-[var(--text-muted)]">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-label={`Page ${item}`}
              aria-current={page === item ? "page" : undefined}
              onClick={() => onPageChange(item)}
              className={`size-10 rounded-xl text-sm font-medium transition ${
                page === item
                  ? "bg-[var(--tertiary)] text-[var(--bg-surface)]"
                  : "border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          aria-label="Next page"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className={navButton}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </nav>
  );
};

export default Pagination;
