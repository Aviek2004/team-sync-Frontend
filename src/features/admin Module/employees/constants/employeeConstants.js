// must match the enums in the backend employee model
export const EMPLOYEE_DEPARTMENTS = [
  { value: "common", label: "Common" },
  { value: "administrative", label: "Administrative" },
  { value: "developer", label: "Developer" },
  { value: "hr", label: "HR" },
  { value: "management", label: "Management" },
  { value: "marketing", label: "Marketing" },
  { value: "sales", label: "Sales" },
  { value: "security", label: "Security" },
];

export const EMPLOYEE_ROLES = [
  { value: "employee", label: "Employee" },
  { value: "admin", label: "Admin" },
];

export const EMPLOYEE_STATUSES = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

export const EMPLOYEE_LIST_LIMIT = 10;

export const MIN_PASSWORD_LENGTH = 6;

export const getDepartmentLabel = (value) =>
  EMPLOYEE_DEPARTMENTS.find((item) => item.value === value)?.label || value || "—";

export const inputClass =
  "w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 disabled:cursor-not-allowed disabled:opacity-60";
