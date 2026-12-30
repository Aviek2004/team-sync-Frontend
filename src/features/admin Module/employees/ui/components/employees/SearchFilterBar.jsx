import { RotateCcw, Search } from "lucide-react";
import {
  EMPLOYEE_DEPARTMENTS,
  EMPLOYEE_ROLES,
  EMPLOYEE_STATUSES,
  inputClass,
} from "../../../constants/employeeConstants";

const FILTERS = [
  { name: "department", all: "All Departments", items: EMPLOYEE_DEPARTMENTS },
  { name: "role", all: "All Roles", items: EMPLOYEE_ROLES },
  { name: "status", all: "All Status", items: EMPLOYEE_STATUSES },
];

const SearchFilterBar = ({ filters, handleSearchFilters, onReset }) => {
  let hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className="flex flex-col gap-3 border-b border-[var(--border-color)] p-5 xl:flex-row xl:items-center">
      {/* SEARCH */}
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          type="search"
          aria-label="Search employees"
          placeholder="Search by name..."
          value={filters.search}
          onChange={(e) => handleSearchFilters("search", e.target.value)}
          className={`${inputClass} pl-11`}
        />
      </div>

      {/* FILTERS */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:w-[520px]">
        {FILTERS.map(({ name, all, items }) => (
          <select
            key={name}
            aria-label={`Filter by ${name}`}
            value={filters[name]}
            onChange={(e) => handleSearchFilters(name, e.target.value)}
            className={inputClass}
          >
            <option value="">{all}</option>
            {items.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        ))}
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        >
          <RotateCcw size={15} />
          Clear
        </button>
      )}
    </div>
  );
};

export default SearchFilterBar;
