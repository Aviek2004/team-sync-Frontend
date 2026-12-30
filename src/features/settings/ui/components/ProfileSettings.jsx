import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { emailRules } from "../../../auth/hooks/useAuth";
import { addEmployee } from "../../../auth/state/auth/authSlice";
import AvatarUpload from "../../../auth/ui/components/AvatarUpload";
import { useEmployeeMutations } from "../../../admin Module/employees/hooks/useEmployees";
import { inputClass } from "../../../admin Module/employees/constants/employeeConstants";
import FormField from "../../../admin Module/employees/ui/components/FormField";
import { useToast } from "../../../../shared/hooks/useToast";
import { getErrorMessage } from "../../../../shared/utils/errors";

const ProfileSettings = () => {
  let dispatch = useDispatch();
  let notify = useToast();
  let { employee } = useSelector((store) => store.auth);
  let { editEmployee } = useEmployeeMutations();

  // the backend only lets administrators change employee details
  let canEdit = employee.role === "admin";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    defaultValues: { name: employee.name, email: employee.email },
  });

  const onSubmit = ({ name, email }) => {
    if (editEmployee.isPending) return;
    let data = { name: name.trim(), email: email.trim().toLowerCase() };

    editEmployee.mutate(
      { empId: employee._id, data },
      {
        onSuccess: (updated) => {
          dispatch(addEmployee(updated));
          reset({ name: updated.name, email: updated.email });
          notify("success", "Profile updated");
        },
        onError: (error) => notify("error", getErrorMessage(error)),
      },
    );
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-7 md:flex-row"
    >
      <AvatarUpload />

      <div className="min-w-0 flex-1 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField id="profile-name" label="Full Name" error={errors.name}>
            <input
              id="profile-name"
              autoComplete="name"
              readOnly={!canEdit}
              {...register("name", {
                validate: (value) =>
                  value.trim().length > 0 || "Full name is required",
              })}
              className={inputClass}
            />
          </FormField>

          <FormField id="profile-email" label="Email Address" error={errors.email}>
            <input
              id="profile-email"
              type="email"
              autoComplete="email"
              readOnly={!canEdit}
              {...register("email", emailRules)}
              className={inputClass}
            />
          </FormField>
        </div>

        {canEdit ? (
          <div className="flex justify-end gap-3 border-t border-[var(--border-color)] pt-5">
            <button
              type="button"
              onClick={() => reset()}
              disabled={!isDirty}
              className="rounded-xl border border-[var(--border-color)] px-5 py-3 text-sm font-medium transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Discard
            </button>
            <button
              type="submit"
              disabled={!isDirty || editEmployee.isPending}
              className="rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {editEmployee.isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        ) : (
          <p className="text-xs text-[var(--text-secondary)]">
            Ask an administrator to change your name or email.
          </p>
        )}
      </div>
    </form>
  );
};

export default ProfileSettings;
