import { useState } from "react";
import { Search, X } from "lucide-react";
import Avatar from "./Avatar";
import ErrorState from "./ErrorState";

// searchable multi-select, used wherever people are added to something
const EmployeePicker = ({
  employees = [],
  selectedIds,
  onChange,
  isPending,
  error,
  onRetry,
  emptyMessage = "No employees available.",
}) => {
  const [search, setSearch] = useState("");

  let query = search.trim().toLowerCase();
  let matches = employees.filter((employee) =>
    `${employee.name} ${employee.email}`.toLowerCase().includes(query),
  );
  let selected = employees.filter((employee) => selectedIds.includes(employee._id));

  const toggle = (id) =>
    onChange(
      selectedIds.includes(id)
        ? selectedIds.filter((item) => item !== id)
        : [...selectedIds, id],
    );

  if (error) return <ErrorState error={error} onRetry={onRetry} />;

  return (
    <div>
      <div className="relative mb-4">
        <Search
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          type="search"
          aria-label="Search employees"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          // Enter would submit the surrounding form
          onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
          className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] py-3 pl-11 pr-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--tertiary)]"
        />
      </div>

      {selected.length > 0 && (
        <ul aria-label="Selected employees" className="mb-4 flex flex-wrap gap-2">
          {selected.map((employee) => (
            <li
              key={employee._id}
              className="flex max-w-full items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-main)] px-3 py-2 text-xs"
            >
              <span className="truncate">{employee.name}</span>
              <button
                type="button"
                aria-label={`Remove ${employee.name}`}
                onClick={() => toggle(employee._id)}
                className="text-[var(--text-muted)] hover:text-[var(--danger)]"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
        {isPending &&
          [...Array(3)].map((_, index) => (
            <div
              key={index}
              className="h-16 animate-pulse rounded-xl bg-[var(--bg-main)]"
            />
          ))}

        {matches.map((employee) => {
          let isSelected = selectedIds.includes(employee._id);

          return (
            <label
              key={employee._id}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${
                isSelected
                  ? "border-[var(--tertiary)] bg-[var(--tertiary)]/10"
                  : "border-[var(--border-color)] hover:bg-[var(--bg-hover)]"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggle(employee._id)}
                className="size-4 shrink-0 accent-[var(--tertiary)]"
              />
              <Avatar name={employee.name} src={employee.avatar} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  {employee.name}
                </span>
                <span className="block truncate text-xs text-[var(--text-muted)]">
                  {employee.email}
                </span>
              </span>
            </label>
          );
        })}

        {!isPending && !matches.length && (
          <p className="py-6 text-center text-sm text-[var(--text-muted)]">
            {query ? `No employees match "${search.trim()}".` : emptyMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default EmployeePicker;
