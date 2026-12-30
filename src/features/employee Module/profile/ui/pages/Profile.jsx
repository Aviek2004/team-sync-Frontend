import React from "react";
import {
  BadgeCheck,
  Building2,
  CalendarDays,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useSelector } from "react-redux";
import AvatarUpload from "../../../../auth/ui/components/AvatarUpload";
import { getDepartmentLabel } from "../../../../admin Module/employees/constants/employeeConstants";
import { useDepartment } from "../../../../admin Module/departments/hooks/useDepartment";
import { formatDate } from "../../../../../shared/utils/format";

const Field = ({ label, icon, children }) => (
  <div className="min-w-0">
    <dt className="mb-2 text-sm font-medium text-[var(--text-secondary)]">{label}</dt>
    <dd className="flex min-h-[46px] items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 text-sm">
      <span className="shrink-0 text-[var(--text-muted)]">{icon}</span>
      <span className="min-w-0 break-words py-2">{children || "Not provided"}</span>
    </dd>
  </div>
);

const Profile = () => {
  let { employee } = useSelector((store) => store.auth);
  let departments = useDepartment();

  let teams = (departments.data || []).filter(
    (department) =>
      department.manager?._id === employee._id ||
      department.employees?.some((member) => member._id === employee._id),
  );

  return (
    <div className="min-h-full bg-[var(--bg-main)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Page Heading */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <span>Employee</span>
            <span>/</span>
            <span className="text-[var(--tertiary)]">My Profile</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">My Profile</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Your account details and the departments you belong to.
          </p>
        </div>

        {/* Profile Header */}
        <section className="flex flex-col gap-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center sm:p-6">
          <AvatarUpload />
          <div className="min-w-0">
            <h2 className="break-words text-xl font-bold sm:text-2xl">{employee.name}</h2>
            <p className="mt-1 break-all text-sm text-[var(--text-secondary)]">
              {employee.email}
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--success)]/10 px-3 py-1 text-xs font-semibold capitalize text-[var(--success)]">
              <BadgeCheck size={13} />
              {employee.status}
            </span>
          </div>
        </section>

        {/* Account Information */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <h2 className="mb-5 font-semibold">Account Information</h2>
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Full Name" icon={<UserRound size={17} />}>
              {employee.name}
            </Field>
            <Field label="Email Address" icon={<Mail size={17} />}>
              {employee.email}
            </Field>
            <Field label="Work Area" icon={<Building2 size={17} />}>
              {getDepartmentLabel(employee.department)}
            </Field>
            <Field label="Role" icon={<ShieldCheck size={17} />}>
              {employee.role === "admin" ? "Admin" : "Employee"}
            </Field>
            <Field label="Member Since" icon={<CalendarDays size={17} />}>
              {formatDate(employee.createdAt)}
            </Field>
          </dl>
          <p className="mt-5 text-xs leading-relaxed text-[var(--text-secondary)]">
            Only an administrator can change these details. You can update your photo
            yourself.
          </p>
        </section>

        {/* Departments */}
        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <h2 className="mb-5 font-semibold">My Departments</h2>
          {departments.isPending ? (
            <div className="h-16 animate-pulse rounded-xl bg-[var(--bg-hover)]" />
          ) : departments.isError ? (
            <p role="alert" className="text-sm text-[var(--danger)]">
              Your departments couldn&apos;t be loaded.
            </p>
          ) : teams.length ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {teams.map((team) => (
                <li
                  key={team._id}
                  className="min-w-0 rounded-xl border border-[var(--border-color)] p-4"
                >
                  <p className="truncate font-medium">{team.name}</p>
                  <p className="mt-1 truncate text-xs text-[var(--text-muted)]">
                    {team.manager?._id === employee._id
                      ? "You manage this department"
                      : `Manager: ${team.manager?.name || "Not assigned"}`}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[var(--text-muted)]">
              You haven&apos;t been added to a department yet.
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

export default Profile;
