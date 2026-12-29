
import React, { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  CalendarDays,
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Download,
  Mail,
  Phone,
  Building2,
  BriefcaseBusiness,
  X,
  UserRound,
  ArrowUpDown,
  RotateCcw,
} from "lucide-react";

// --------------------------------------------------
// DEMO DATA - Replace with your API response
// --------------------------------------------------

const initialEmployees = [
  {
    id: 1,
    employeeId: "EMP001",
    name: "Sarah Johnson",
    email: "sarah.johnson@gmail.com",
    phone: "+91 98765 43210",
    department: "Design",
    designation: "UI/UX Designer",
    joiningDate: "2024-02-12",
    status: "Active",
  },
  {
    id: 2,
    employeeId: "EMP002",
    name: "Alex Morgan",
    email: "alex.morgan@gmail.com",
    phone: "+91 98765 43211",
    department: "Engineering",
    designation: "Frontend Developer",
    joiningDate: "2023-08-15",
    status: "Active",
  },
  {
    id: 3,
    employeeId: "EMP003",
    name: "Elena Rodriguez",
    email: "elena.rodriguez@gmail.com",
    phone: "+91 98765 43212",
    department: "HR",
    designation: "HR Manager",
    joiningDate: "2022-11-20",
    status: "On Leave",
  },
  {
    id: 4,
    employeeId: "EMP004",
    name: "Marcus Lee",
    email: "marcus.lee@gmail.com",
    phone: "+91 98765 43213",
    department: "Engineering",
    designation: "Backend Developer",
    joiningDate: "2023-04-10",
    status: "Active",
  },
  {
    id: 5,
    employeeId: "EMP005",
    name: "Priya Sharma",
    email: "priya.sharma@gmail.com",
    phone: "+91 98765 43214",
    department: "Marketing",
    designation: "Marketing Executive",
    joiningDate: "2024-05-18",
    status: "Inactive",
  },
  {
    id: 6,
    employeeId: "EMP006",
    name: "Rahul Verma",
    email: "rahul.verma@gmail.com",
    phone: "+91 98765 43215",
    department: "Finance",
    designation: "Accountant",
    joiningDate: "2023-09-01",
    status: "Active",
  },
  {
    id: 7,
    employeeId: "EMP007",
    name: "Ananya Das",
    email: "ananya.das@gmail.com",
    phone: "+91 98765 43216",
    department: "Design",
    designation: "Graphic Designer",
    joiningDate: "2024-01-08",
    status: "Active",
  },
  {
    id: 8,
    employeeId: "EMP008",
    name: "David Wilson",
    email: "david.wilson@gmail.com",
    phone: "+91 98765 43217",
    department: "Operations",
    designation: "Operations Manager",
    joiningDate: "2021-06-22",
    status: "On Leave",
  },
];

const departments = [
  "All Departments",
  "Design",
  "Engineering",
  "HR",
  "Marketing",
  "Finance",
  "Operations",
];

const emptyForm = {
  employeeId: "",
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  joiningDate: "",
  status: "Active",
};

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-[var(--border-color)] ${className}`}
    >
      {children}
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-emerald-500/10 text-emerald-500",
    "On Leave": "bg-amber-500/10 text-amber-500",
    Inactive: "bg-red-500/10 text-red-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        styles[status] || "bg-[var(--bg-hover)] text-[var(--text-secondary)]"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function Avatar({ name }) {
  const colors = [
    "bg-violet-500/15 text-violet-400",
    "bg-cyan-500/15 text-cyan-400",
    "bg-pink-500/15 text-pink-400",
    "bg-emerald-500/15 text-emerald-400",
    "bg-amber-500/15 text-amber-400",
  ];

  const index = name.charCodeAt(0) % colors.length;

  const initials = name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${colors[index]}`}
    >
      {initials}
    </div>
  );
}

// --------------------------------------------------
// STATISTICS CARD
// --------------------------------------------------

function EmployeeStats({ employees }) {
  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
      icon: Users,
      color: "text-[var(--accent)]",
      bg: "bg-[var(--accent)]/10",
    },
    {
      title: "Active Employees",
      value: employees.filter((e) => e.status === "Active").length,
      icon: UserCheck,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "On Leave",
      value: employees.filter((e) => e.status === "On Leave").length,
      icon: CalendarDays,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      title: "Inactive Employees",
      value: employees.filter((e) => e.status === "Inactive").length,
      icon: UserX,
      color: "text-red-500",
      bg: "bg-red-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            className="p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg p-3 ${item.bg} ${item.color}`}>
                <Icon size={22} />
              </div>
              <MoreHorizontal
                size={20}
                className="text-[var(--text-muted)]"
              />
            </div>

            <p className="mt-5 text-sm text-[var(--text-secondary)]">
              {item.title}
            </p>

            <h3 className="mt-1 text-3xl font-bold">
              {item.value.toString().padStart(2, "0")}
            </h3>
          </Card>
        );
      })}
    </div>
  );
}

// --------------------------------------------------
// EMPLOYEE FORM MODAL
// --------------------------------------------------

function EmployeeModal({
  open,
  onClose,
  onSave,
  employee,
}) {
  const [form, setForm] = useState(emptyForm);

  React.useEffect(() => {
    if (open) {
      setForm(employee || emptyForm);
    }
  }, [open, employee]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-2xl">

        {/* Modal header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-card)] px-6 py-5">
          <div>
            <h2 className="text-xl font-bold">
              {employee ? "Edit Employee" : "Add New Employee"}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Enter employee information below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField label="Employee ID" required>
              <input
                name="employeeId"
                value={form.employeeId}
                onChange={handleChange}
                placeholder="EMP009"
                required
                className="form-input"
              />
            </FormField>

            <FormField label="Full Name" required>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
                className="form-input"
              />
            </FormField>

            <FormField label="Email Address" required>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="employee@example.com"
                required
                className="form-input"
              />
            </FormField>

            <FormField label="Phone Number" required>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                required
                className="form-input"
              />
            </FormField>

            <FormField label="Department" required>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                required
                className="form-input"
              >
                <option value="">Select department</option>
                {departments.slice(1).map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Designation" required>
              <input
                name="designation"
                value={form.designation}
                onChange={handleChange}
                placeholder="Enter designation"
                required
                className="form-input"
              />
            </FormField>

            <FormField label="Joining Date" required>
              <input
                type="date"
                name="joiningDate"
                value={form.joiningDate}
                onChange={handleChange}
                required
                className="form-input"
              />
            </FormField>

            <FormField label="Employment Status">
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="form-input"
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </select>
            </FormField>
          </div>

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-[var(--border-color)] pt-5 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--border-color)] px-5 py-2.5 text-sm font-medium hover:bg-[var(--bg-hover)]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
            >
              {employee ? "Save Changes" : "Create Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormField({ label, required, children }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-[var(--text-secondary)]">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}

// --------------------------------------------------
// EMPLOYEE DETAILS MODAL
// --------------------------------------------------

function EmployeeDetails({ employee, onClose, onEdit }) {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <Card className="w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border-color)] p-5">
          <h2 className="text-lg font-bold">Employee Details</h2>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-[var(--bg-hover)]">
            <X size={19} />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent)]/15 text-xl font-bold text-[var(--accent)]">
              {employee.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
            </div>

            <div>
              <h3 className="text-xl font-bold">{employee.name}</h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {employee.designation}
              </p>
              <div className="mt-2">
                <StatusBadge status={employee.status} />
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {[
              ["Employee ID", employee.employeeId],
              ["Email", employee.email],
              ["Phone", employee.phone],
              ["Department", employee.department],
              ["Joining Date", employee.joiningDate],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-wrap justify-between gap-2 border-b border-[var(--border-color)] pb-3 text-sm">
                <span className="text-[var(--text-muted)]">{label}</span>
                <span className="font-medium text-right">{value || "—"}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => onEdit(employee)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            <Pencil size={16} />
            Edit Employee
          </button>
        </div>
      </Card>
    </div>
  );
}

// --------------------------------------------------
// MAIN EMPLOYEE PAGE
// --------------------------------------------------

export default function Employee() {
  const [employees, setEmployees] = useState(initialEmployees);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [sortOrder, setSortOrder] = useState("newest");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  // Search, filter and sort
  const filteredEmployees = useMemo(() => {
    let result = employees.filter((employee) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        employee.name.toLowerCase().includes(searchValue) ||
        employee.email.toLowerCase().includes(searchValue) ||
        employee.employeeId.toLowerCase().includes(searchValue);

      const matchesDepartment =
        departmentFilter === "All Departments" ||
        employee.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All Status" ||
        employee.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });

    result = [...result].sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.joiningDate) - new Date(a.joiningDate);
      }

      if (sortOrder === "oldest") {
        return new Date(a.joiningDate) - new Date(b.joiningDate);
      }

      return a.name.localeCompare(b.name);
    });

    return result;
  }, [employees, search, departmentFilter, statusFilter, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / pageSize));

  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  React.useEffect(() => {
    setCurrentPage(1);
  }, [search, departmentFilter, statusFilter, sortOrder]);

  React.useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // Add or update employee
  const handleSaveEmployee = (formData) => {
    if (editingEmployee) {
      setEmployees((prev) =>
        prev.map((employee) =>
          employee.id === editingEmployee.id
            ? { ...employee, ...formData }
            : employee
        )
      );
    } else {
      setEmployees((prev) => [
        {
          ...formData,
          id: Date.now(),
        },
        ...prev,
      ]);
    }

    setModalOpen(false);
    setEditingEmployee(null);
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(null);
    setEditingEmployee(employee);
    setModalOpen(true);
    setOpenMenu(null);
  };

  const handleDelete = (id) => {
    const employee = employees.find((e) => e.id === id);

    if (window.confirm(`Delete ${employee?.name || "this employee"}?`)) {
      setEmployees((prev) => prev.filter((e) => e.id !== id));
    }

    setOpenMenu(null);
  };

  const resetFilters = () => {
    setSearch("");
    setDepartmentFilter("All Departments");
    setStatusFilter("All Status");
    setSortOrder("newest");
  };

  // CSV export
  const exportEmployees = () => {
    const headers = [
      "Employee ID",
      "Name",
      "Email",
      "Phone",
      "Department",
      "Designation",
      "Joining Date",
      "Status",
    ];

    const rows = filteredEmployees.map((e) =>
      [
        e.employeeId,
        e.name,
        e.email,
        e.phone,
        e.department,
        e.designation,
        e.joiningDate,
        e.status,
      ]
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "employees.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-full space-y-7 p-5 text-[var(--text-primary)] sm:p-6 lg:p-8">

      {/* PAGE HEADER */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>Admin</span>
            <span>/</span>
            <span className="text-[var(--accent)]">Employees</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Employee Management
          </h1>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Manage your employees, their information and employment status.
          </p>
        </div>

        <button
          className="flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[var(--accent-hover)]"
        >
          <Plus size={18} />
          Add Employee
        </button>
      </section>

      {/* STATISTICS */}
      <EmployeeStats employees={employees} />

      {/* EMPLOYEE TABLE */}
      <Card className="overflow-hidden">

        {/* Table header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-color)] p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-bold">All Employees</h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {filteredEmployees.length} employee records found
            </p>
          </div>

          <button
            onClick={exportEmployees}
            className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border-color)] px-4 py-2.5 text-sm font-medium transition hover:bg-[var(--bg-hover)]"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col gap-3 border-b border-[var(--border-color)] p-5 sm:px-6 lg:flex-row lg:items-center">

          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email or employee ID..."
              className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[var(--accent)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="min-w-0 rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            >
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="min-w-0 rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            >
              <option>All Status</option>
              <option>Active</option>
              <option>On Leave</option>
              <option>Inactive</option>
            </select>

            <button
              onClick={resetFilters}
              className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border-color)] px-3 py-2.5 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)]"
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>
        </div>

        {/* Employee table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="bg-[var(--bg-hover)]/50 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <th className="px-6 py-4">Employee</th>
                <th className="px-4 py-4">Employee ID</th>
                <th className="px-4 py-4">Department</th>
                <th className="px-4 py-4">Joining Date</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--border-color)]">
              {paginatedEmployees.length > 0 ? (
                paginatedEmployees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="transition hover:bg-[var(--bg-hover)]/40"
                  >
                    {/* Employee information */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={employee.name} />

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {employee.name}
                          </p>

                          <p className="mt-1 truncate text-xs text-[var(--text-muted)]">
                            {employee.designation}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm font-medium text-[var(--text-secondary)]">
                      {employee.employeeId}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                        <Building2 size={15} className="text-[var(--text-muted)]" />
                        {employee.department}
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-[var(--text-secondary)]">
                      {employee.joiningDate
                        ? new Date(`${employee.joiningDate}T00:00:00`).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "—"}
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge status={employee.status} />
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-4">
                      <div className="relative flex justify-end">
                        <button
                          onClick={() =>
                            setOpenMenu(
                              openMenu === employee.id ? null : employee.id
                            )
                          }
                          className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                        >
                          <MoreHorizontal size={19} />
                        </button>

                        {openMenu === employee.id && (
                          <div className="absolute right-8 top-0 z-20 w-44 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-1.5 shadow-xl">
                            <button
                              onClick={() => {
                                setSelectedEmployee(employee);
                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-[var(--bg-hover)]"
                            >
                              <Eye size={15} />
                              View Details
                            </button>

                            <button
                              onClick={() => handleEdit(employee)}
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-[var(--bg-hover)]"
                            >
                              <Pencil size={15} />
                              Edit Employee
                            </button>

                            <div className="my-1 border-t border-[var(--border-color)]" />

                            <button
                              onClick={() => handleDelete(employee.id)}
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-500 hover:bg-red-500/10"
                            >
                              <Trash2 size={15} />
                              Delete Employee
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--hover-bg)] text-[var(--accent)]">
                      <Users size={26} />
                    </div>

                    <h3 className="mt-4 text-base font-semibold">
                      No employees found
                    </h3>

                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      Try changing your search or filter criteria.
                    </p>

                    <button
                      onClick={resetFilters}
                      className="mt-4 text-sm font-semibold text-[var(--accent)] hover:underline"
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-color)] p-5 sm:flex-row sm:items-center sm:px-6">
          <p className="text-xs text-[var(--text-muted)]">
            Showing{" "}
            {filteredEmployees.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}{" "}
            to {Math.min(currentPage * pageSize, filteredEmployees.length)}{" "}
            of {filteredEmployees.length} employees
          </p>

          <div className="flex items-center justify-between gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-lg border border-[var(--border-color)] p-2 transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition ${
                  currentPage === page
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border-color)] hover:bg-[var(--bg-hover)]"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-lg border border-[var(--border-color)] p-2 transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </Card>

      {selectedEmployee && (
        <EmployeeDetails
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
}