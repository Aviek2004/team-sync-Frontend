import { useForm } from "react-hook-form";
import FormField from "./FormField";
import {
  EMPLOYEE_DEPARTMENTS,
  EMPLOYEE_ROLES,
  EMPLOYEE_STATUSES,
  MIN_PASSWORD_LENGTH,
  inputClass,
} from "../../constants/employeeConstants";
import { emailRules } from "../../../../auth/hooks/useAuth";
import { getErrorMessage } from "../../../../../shared/utils/errors";

const Options = ({ items }) =>
  items.map((item) => (
    <option key={item.value} value={item.value}>
      {item.label}
    </option>
  ));

// used by the add page and the edit dialog
const EmployeeForm = ({
  employee,
  isOwnAccount,
  mutation,
  submitLabel,
  pendingLabel,
  onSubmit,
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: employee?.name || "",
      email: employee?.email || "",
      password: "",
      role: employee?.role || "employee",
      department: employee?.department || "common",
      status: employee?.status || "active",
    },
  });

  const submit = ({ password, ...data }) => {
    if (mutation.isPending) return;
    let values = { ...data, name: data.name.trim(), email: data.email.trim().toLowerCase() };

    // the update API stores a password as plain text, so it is only sent on create
    onSubmit(employee ? values : { ...values, password });
  };

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="space-y-5 p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="employee-name" label="Full Name" required error={errors.name}>
          <input
            id="employee-name"
            type="text"
            autoComplete="off"
            placeholder="e.g. Sarah Jenkins"
            {...register("name", {
              validate: (value) => value.trim().length > 0 || "Full name is required",
            })}
            className={inputClass}
          />
        </FormField>

        <FormField id="employee-email" label="Email Address" required error={errors.email}>
          <input
            id="employee-email"
            type="email"
            autoComplete="off"
            placeholder="sarah@company.com"
            {...register("email", emailRules)}
            className={inputClass}
          />
        </FormField>

        {!employee && (
          <FormField
            id="employee-password"
            label="Temporary Password"
            required
            error={errors.password}
            hint="Share this with the employee so they can sign in."
          >
            <input
              id="employee-password"
              type="text"
              autoComplete="off"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: MIN_PASSWORD_LENGTH,
                  message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
                },
              })}
              className={inputClass}
            />
          </FormField>
        )}

        <FormField id="employee-department" label="Department">
          <select id="employee-department" {...register("department")} className={inputClass}>
            <Options items={EMPLOYEE_DEPARTMENTS} />
          </select>
        </FormField>

        {/* changing these on your own account could lock you out */}
        {!isOwnAccount && (
          <>
            <FormField id="employee-role" label="Role">
              <select id="employee-role" {...register("role")} className={inputClass}>
                <Options items={EMPLOYEE_ROLES} />
              </select>
            </FormField>

            <FormField id="employee-status" label="Status">
              <select id="employee-status" {...register("status")} className={inputClass}>
                <Options items={EMPLOYEE_STATUSES} />
              </select>
            </FormField>
          </>
        )}
      </div>

      {mutation.isError && (
        <p
          role="alert"
          className="rounded-xl border border-[var(--danger)]/30 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]"
        >
          {getErrorMessage(mutation.error)}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-[var(--border-color)] pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-[var(--border-color)] px-5 py-3 text-sm font-medium transition hover:bg-[var(--bg-hover)]"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] disabled:cursor-wait disabled:opacity-60"
        >
          {mutation.isPending ? pendingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
