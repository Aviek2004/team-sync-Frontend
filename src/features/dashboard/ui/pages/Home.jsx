import React from "react";
import { ClipboardList, UserPlus, UserRound, Building2 } from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router";
import AdminDashboard from "../components/AdminDashboard";
import EmployeeDashboard from "../components/EmployeeDashboard";

const quickActions = {
  admin: [
    { label: "Add employee", path: "/home/add-employee", icon: <UserPlus size={16} /> },
    { label: "New department", path: "/home/department", icon: <Building2 size={16} /> },
    { label: "Manage tasks", path: "/home/task", icon: <ClipboardList size={16} /> },
  ],
  employee: [
    { label: "My tasks", path: "/home/myTask", icon: <ClipboardList size={16} /> },
    { label: "My profile", path: "/home/profile", icon: <UserRound size={16} /> },
  ],
};

const getGreeting = (hour) => {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

export default function Dashboard() {
  let { employee } = useSelector((store) => store.auth);
  let isAdmin = employee?.role === "admin";
  let actions = quickActions[isAdmin ? "admin" : "employee"];

  return (
    <div className="mx-auto max-w-7xl space-y-7 p-4 sm:p-6 lg:p-8">
      <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="min-w-0">
          <h1 className="break-words text-2xl font-bold tracking-tight sm:text-3xl">
            {getGreeting(new Date().getHours())}, {employee?.name?.split(" ")[0]} 👋
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {isAdmin
              ? "Here's what's happening in your organization today."
              : "Here's what's on your plate today."}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {actions.map((action) => (
            <Link
              key={action.path}
              to={action.path}
              className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] px-4 py-2.5 text-sm font-medium transition hover:border-[var(--accent)]/50 hover:bg-[var(--bg-hover)]"
            >
              {action.icon}
              {action.label}
            </Link>
          ))}
        </div>
      </section>

      {isAdmin ? <AdminDashboard /> : <EmployeeDashboard />}
    </div>
  );
}
