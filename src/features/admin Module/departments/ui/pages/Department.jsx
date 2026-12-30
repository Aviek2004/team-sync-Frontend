import React, { useState } from "react";
import {
  Building2,
  Users,
  UserRound,
  FileText,
  Plus,
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import { useAssignableEmployees } from "../../../employees/hooks/useEmployees";
import { useDepartment, useDepartmentMutations } from "../../hooks/useDepartment";
import EmployeePicker from "../../../../../shared/ui/EmployeePicker";
import { useToast } from "../../../../../shared/hooks/useToast";
import { getErrorMessage } from "../../../../../shared/utils/errors";
import Avatar from "../../../../../shared/ui/Avatar";
import { useNavigate } from "react-router";

const MAX_DESCRIPTION = 500;

const emptyForm = {
  name: "",
  description: "",
  manager: "",
  employees: [],
};

const DepartmentPage = () => {
  let navigate = useNavigate();
  let notify = useToast();
  let { data, isPending, error, refetch } = useAssignableEmployees();
  let { data: departments } = useDepartment();
  let { createDepartment } = useDepartmentMutations();

  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const inputClass =
    "w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--tertiary)] focus:ring-2 focus:ring-[var(--tertiary)]/20";

  const labelClass =
    "mb-2 block text-sm font-medium text-[var(--text-secondary)]";

  const handleChange = (values) => {
    setFormData({ ...formData, ...values });
    setFormError("");
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setFormError("");
    createDepartment.reset();
  };

  const selectedManager = data?.employees.find(
    (employee) => employee._id === formData.manager,
  );

  let handleDepartmentFormSubmit = (e) => {
    e.preventDefault();
    if (createDepartment.isPending) return;

    let name = formData.name.trim();
    let isDuplicate = departments?.some(
      (department) => department.name.toLowerCase() === name.toLowerCase(),
    );

    if (!name) return setFormError("Department name is required.");
    if (isDuplicate) {
      return setFormError("A department with this name already exists.");
    }
    if (!formData.manager) return setFormError("Choose a department manager.");

    setFormError("");
    createDepartment.mutate(
      { ...formData, name, description: formData.description.trim() },
      {
        onSuccess: () => {
          resetForm();
          notify("success", `${name} department created`);
          navigate("/home/all-departments");
        },
      },
    );
  };

  let errorMessage =
    formError || (createDepartment.isError && getErrorMessage(createDepartment.error));

  return (
    <div className="min-h-full bg-[var(--bg-main)] p-4 text-[var(--text-primary)] transition-colors duration-300 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <span>Admin</span>
              <span>/</span>
              <span className="text-[var(--tertiary)]">Departments</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Department Management
            </h1>

            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Create and organize your departments and team members.
            </p>
          </div>

          <div className="flex gap-5">
            <div className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4">
              <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--tertiary)]/15 text-[var(--tertiary)]">
                <Building2 size={23} />
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)]">Departments</p>
                <p className="text-xl font-bold">{departments?.length ?? "—"}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate("/home/all-departments")}
              className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 text-sm font-medium transition hover:bg-[var(--bg-hover)]"
            >
              View all departments
            </button>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          {/* Form */}
          <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)]">
            <div className="flex items-center gap-4 border-b border-[var(--border-color)] p-5 sm:p-6">
              <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--tertiary)]/15 text-[var(--tertiary)]">
                <Plus size={24} />
              </div>

              <div>
                <h2 className="text-lg font-semibold">Create Department</h2>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Fill in the details to set up a new department.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleDepartmentFormSubmit}
              className="space-y-7 p-5 sm:p-6"
            >
              {/* Basic Details */}
              <div>
                <div className="mb-5 flex items-center gap-2">
                  <FileText size={18} className="text-[var(--tertiary)]" />
                  <h3 className="font-semibold">Basic Information</h3>
                </div>

                <div className="space-y-5">
                  <div>
                    <label htmlFor="department-name" className={labelClass}>
                      Department Name
                      <span className="ml-1 text-[var(--danger)]">*</span>
                    </label>

                    <input
                      id="department-name"
                      type="text"
                      placeholder="e.g. Engineering"
                      value={formData.name}
                      onChange={(e) =>
                        handleChange({ name: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="department-description" className={labelClass}>
                      Description
                    </label>

                    <textarea
                      id="department-description"
                      rows={4}
                      maxLength={MAX_DESCRIPTION}
                      placeholder="Describe the department's purpose and responsibilities..."
                      value={formData.description}
                      onChange={(e) =>
                        handleChange({ description: e.target.value })
                      }
                      className={`${inputClass} resize-y`}
                    />

                    <p className="mt-2 text-right text-xs text-[var(--text-muted)]">
                      {formData.description.length}/{MAX_DESCRIPTION}
                    </p>
                  </div>
                </div>
              </div>

              <div className="h-px bg-[var(--border-color)]" />

              {/* Manager */}
              <div>
                <div className="mb-5 flex items-center gap-2">
                  <UserRound size={18} className="text-[var(--tertiary)]" />
                  <h3 className="font-semibold">Department Manager</h3>
                </div>

                <label htmlFor="department-manager" className={labelClass}>
                  Select Manager
                  <span className="ml-1 text-[var(--danger)]">*</span>
                </label>

                <div className="relative">
                  <select
                    id="department-manager"
                    value={formData.manager}
                    onChange={(e) =>
                      handleChange({ manager: e.target.value })
                    }
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    <option value="">
                      {isPending ? "Loading employees..." : "Choose a manager"}
                    </option>
                    {data?.employees?.map((employee) => (
                      <option key={employee._id} value={employee._id}>
                        {employee.name}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  />
                </div>

                {selectedManager && (
                  <div className="mt-3 flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] p-3">
                    <Avatar name={selectedManager.name} src={selectedManager.avatar} />

                    <div className="min-w-0">
                      <p className="text-sm font-medium">
                        {selectedManager.name}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {selectedManager.email}
                      </p>
                    </div>

                    <span className="ml-auto rounded-full bg-[var(--success)]/10 px-2.5 py-1 text-xs text-[var(--success)]">
                      Manager
                    </span>
                  </div>
                )}
              </div>

              <div className="h-px bg-[var(--border-color)]" />

              {/* Employees */}
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-[var(--tertiary)]" />
                    <h3 className="font-semibold">Assign Employees</h3>
                  </div>

                  <span className="rounded-full bg-[var(--tertiary)]/15 px-3 py-1 text-xs font-semibold text-[var(--tertiary)]">
                    {formData.employees.length} selected
                  </span>
                </div>

                <EmployeePicker
                  employees={data?.employees}
                  selectedIds={formData.employees}
                  onChange={(employees) => handleChange({ employees })}
                  isPending={isPending}
                  error={error}
                  onRetry={refetch}
                />
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="rounded-xl border border-[var(--danger)]/30 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]"
                >
                  {errorMessage}
                </p>
              )}

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-[var(--border-color)] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-color)] px-5 py-3 text-sm font-medium transition hover:bg-[var(--bg-hover)]"
                >
                  <RotateCcw size={16} />
                  Reset
                </button>

                <button
                  type="submit"
                  disabled={createDepartment.isPending}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[var(--tertiary)] px-6 py-3 text-sm font-semibold text-[var(--bg-surface)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
                >
                  <Plus size={18} />
                  {createDepartment.isPending ? "Creating..." : "Create Department"}
                </button>
              </div>
            </form>
          </section>

          {/* Preview Sidebar */}
          <aside className="space-y-5 xl:sticky xl:top-6">
            <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-md)]">
              <h3 className="font-semibold">Department Preview</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Preview your department details.
              </p>

              <div className="mt-6 flex size-14 items-center justify-center rounded-2xl bg-[var(--tertiary)]/15 text-[var(--tertiary)]">
                <Building2 size={28} />
              </div>

              <h2 className="mt-4 break-words text-xl font-bold">
                {formData.name || "Department Name"}
              </h2>

              <p className="mt-2 min-h-12 break-words text-sm leading-6 text-[var(--text-muted)]">
                {formData.description ||
                  "Your department description will appear here."}
              </p>

              <div className="my-5 h-px bg-[var(--border-color)]" />

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--bg-card)]">
                    <UserRound size={18} className="text-[var(--tertiary)]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--text-muted)]">
                      Department Manager
                    </p>
                    <p className="truncate text-sm font-medium">
                      {selectedManager?.name || "Not assigned"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--bg-card)]">
                    <Users size={18} className="text-[var(--tertiary)]" />
                  </div>
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">
                      Team Members
                    </p>
                    <p className="text-sm font-medium">
                      {formData.employees.length} employees
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Setup Checklist */}
            <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
              <h3 className="font-semibold">Setup Checklist</h3>

              <div className="mt-5 space-y-4">
                {[
                  {
                    label: "Department name",
                    done: Boolean(formData.name.trim()),
                  },
                  {
                    label: "Manager assigned",
                    done: Boolean(formData.manager),
                  },
                  {
                    label: "Employees selected",
                    done: formData.employees.length > 0,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span
                      className={`flex size-5 items-center justify-center rounded-full text-xs ${
                        item.done
                          ? "bg-[var(--success)]/15 text-[var(--success)]"
                          : "bg-[var(--bg-card)] text-[var(--text-muted)]"
                      }`}
                    >
                      {item.done ? "✓" : "○"}
                    </span>
                    <span
                      className={
                        item.done
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-muted)]"
                      }
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default DepartmentPage;
