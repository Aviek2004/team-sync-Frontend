
import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ShieldCheck,
  Pencil,
  Save,
  X,
  Camera,
  IdCard,
  Clock3,
  BadgeCheck,
  Contact,
} from "lucide-react";

const EmployeeProfile = ({ employee = {}, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: employee.name || "",
    email: employee.email || "",
    phone: employee.phone || "",
    employeeId: employee.employeeId || employee._id || "",
    department: employee.department || "",
    designation: employee.designation || "",
    joiningDate: employee.joiningDate || "",
    status: employee.status || "Active",
    address: employee.address || "",
    gender: employee.gender || "",
    dateOfBirth: employee.dateOfBirth || "",
    emergencyContact: employee.emergencyContact || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (onSave) {
      await onSave(formData);
    }

    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: employee.name || "",
      email: employee.email || "",
      phone: employee.phone || "",
      employeeId: employee.employeeId || employee._id || "",
      department: employee.department || "",
      designation: employee.designation || "",
      joiningDate: employee.joiningDate || "",
      status: employee.status || "Active",
      address: employee.address || "",
      gender: employee.gender || "",
      dateOfBirth: employee.dateOfBirth || "",
      emergencyContact: employee.emergencyContact || "",
    });

    setIsEditing(false);
  };

  const getInitials = (name) => {
    return name
      ? name
          .split(" ")
          .map((word) => word[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()
      : "EM";
  };

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const Field = ({
    label,
    name,
    value,
    icon: Icon,
    type = "text",
    editable = true,
  }) => (
    <div className="space-y-2">
      <label className="text-sm font-medium text-[var(--text-secondary)]">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
        )}

        {isEditing && editable ? (
          <input
            type={type}
            name={name}
            value={value || ""}
            onChange={handleChange}
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] py-3 pl-10 pr-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--tertiary)]"
          />
        ) : (
          <div className="min-h-[46px] flex items-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 pl-10 text-sm text-[var(--text-primary)]">
            {value || "Not provided"}
          </div>
        )}
      </div>
    </div>
  );

  const Section = ({ title, subtitle, icon: Icon, children }) => (
    <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)]">
      <div className="flex items-center gap-3 border-b border-[var(--border-color)] px-5 py-4 sm:px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-hover)] text-[var(--tertiary)]">
          <Icon size={20} />
        </div>

        <div>
          <h2 className="font-semibold text-[var(--text-primary)]">
            {title}
          </h2>
          <p className="text-xs text-[var(--text-muted)]">{subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">
        {children}
      </div>
    </section>
  );

  return (
    <div className="min-h-full space-y-6 bg-[var(--bg-main)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <span>Employee</span>
            <span>/</span>
            <span className="text-[var(--tertiary)]">My Profile</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            View and manage your personal and professional information.
          </p>
        </div>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 rounded-xl bg-[var(--tertiary)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <Pencil size={16} />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
            >
              <X size={16} />
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-[var(--tertiary)] px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Profile Header */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)]">
        <div className="h-32 bg-gradient-to-r from-[var(--primary)] via-[var(--secondary)] to-[var(--tertiary)] opacity-90 sm:h-40" />

        <div className="relative px-5 pb-6 sm:px-8">
          <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-[var(--bg-surface)] bg-[var(--bg-hover)] text-3xl font-bold text-[var(--tertiary)] shadow-lg sm:h-28 sm:w-28">
                {getInitials(formData.name)}
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold sm:text-2xl">
                  {formData.name || "Employee Name"}
                </h2>

                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {formData.designation || "Designation not assigned"}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[var(--bg-hover)] px-3 py-1 text-xs font-medium text-[var(--tertiary)]">
                    ID: {formData.employeeId || "Not assigned"}
                  </span>

                  <span className="flex items-center gap-1 rounded-full bg-[var(--success)]/10 px-3 py-1 text-xs font-semibold text-[var(--success)]">
                    <BadgeCheck size={13} />
                    {formData.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-sm text-[var(--text-secondary)] sm:pb-2">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} className="text-[var(--tertiary)]" />
                Joined {formatDate(formData.joiningDate)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <Section
        title="Personal Information"
        subtitle="Your basic personal details"
        icon={UserRound}
      >
        <Field
          label="Full Name"
          name="name"
          value={formData.name}
          icon={UserRound}
        />

        <Field
          label="Date of Birth"
          name="dateOfBirth"
          value={formData.dateOfBirth?.slice(0, 10)}
          type="date"
          icon={CalendarDays}
        />

        <Field
          label="Gender"
          name="gender"
          value={formData.gender}
          icon={Contact}
        />

        <Field
          label="Phone Number"
          name="phone"
          value={formData.phone}
          icon={Phone}
        />

        <Field
          label="Email Address"
          name="email"
          value={formData.email}
          icon={Mail}
        />

        <Field
          label="Emergency Contact"
          name="emergencyContact"
          value={formData.emergencyContact}
          icon={Phone}
        />

        <div className="sm:col-span-2">
          <Field
            label="Residential Address"
            name="address"
            value={formData.address}
            icon={MapPin}
          />
        </div>
      </Section>

      {/* Professional Information */}
      <Section
        title="Professional Information"
        subtitle="Your employment and department details"
        icon={BriefcaseBusiness}
      >
        <Field
          label="Employee ID"
          name="employeeId"
          value={formData.employeeId}
          icon={IdCard}
          editable={false}
        />

        <Field
          label="Designation"
          name="designation"
          value={formData.designation}
          icon={BriefcaseBusiness}
          editable={false}
        />

        <Field
          label="Department"
          name="department"
          value={formData.department}
          icon={Building2}
          editable={false}
        />

        <Field
          label="Joining Date"
          name="joiningDate"
          value={formatDate(formData.joiningDate)}
          icon={CalendarDays}
          editable={false}
        />

        <Field
          label="Employment Status"
          name="status"
          value={formData.status}
          icon={ShieldCheck}
          editable={false}
        />

        <Field
          label="Work Experience"
          name="experience"
          value="—"
          icon={Clock3}
          editable={false}
        />
      </Section>

      {/* Account Information */}
      <Section
        title="Account Information"
        subtitle="Your employee account details"
        icon={ShieldCheck}
      >
        <Field
          label="Registered Email"
          name="email"
          value={formData.email}
          icon={Mail}
          editable={false}
        />

        <Field
          label="Account Status"
          name="status"
          value={formData.status}
          icon={ShieldCheck}
          editable={false}
        />
      </Section>

      {/* Footer Note */}
      <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4">
        <ShieldCheck
          size={20}
          className="mt-0.5 shrink-0 text-[var(--tertiary)]"
        />

        <div>
          <p className="text-sm font-semibold">
            Keep your information up to date
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
            Some employment details can only be updated by your HR or
            administrator. Contact your HR department if you need to
            correct any restricted information.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
