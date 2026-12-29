
import React from "react";
import {
  Users,
  UserCheck,
  CalendarDays,
  Building2,
  TrendingUp,
  TrendingDown,
  ClipboardList,
  CheckCircle2,
  BriefcaseBusiness,
  Pencil,
  UserPlus,
  AlertTriangle,
  ArrowRight,
  MoreHorizontal,
  Clock3,
  CalendarCheck,
} from "lucide-react";

const dashboardStats = [
  {
    title: "Total Employees",
    value: "128",
    change: "+12%",
    trend: "up",
    icon: Users,
    color: "purple",
  },
  {
    title: "Present Today",
    value: "94",
    change: "+5%",
    trend: "up",
    icon: UserCheck,
    color: "yellow",
  },
  {
    title: "Pending Leaves",
    value: "12",
    change: "Requires action",
    trend: "neutral",
    icon: CalendarDays,
    color: "purple",
  },
  {
    title: "Departments",
    value: "08",
    change: "Active",
    trend: "neutral",
    icon: Building2,
    color: "purple",
  },
];

const attendanceData = [
  { day: "Mon", value: 48 },
  { day: "Tue", value: 72 },
  { day: "Wed", value: 62 },
  { day: "Thu", value: 88 },
  { day: "Fri", value: 53 },
  { day: "Sat", value: 35 },
  { day: "Sun", value: 30 },
];

const activities = [
  {
    title: "New employee added",
    description: "Rahul joined the Development team",
    time: "2 hours ago",
    icon: UserPlus,
    color: "yellow",
  },
  {
    title: "Leave request submitted",
    description: "Priya requested 2 days of leave",
    time: "5 hours ago",
    icon: CalendarDays,
    color: "purple",
  },
  {
    title: "Department updated",
    description: "Marketing department details updated",
    time: "Yesterday",
    icon: Building2,
    color: "yellow",
  },
  {
    title: "Attendance updated",
    description: "Daily attendance records completed",
    time: "Yesterday",
    icon: AlertTriangle,
    color: "red",
  },
];

const teamMembers = [
  {
    name: "Sarah J.",
    role: "In Meeting",
    initials: "SJ",
    color: "pink",
  },
  {
    name: "Alex M.",
    role: "Working",
    initials: "AM",
    color: "cyan",
  },
  {
    name: "Elena R.",
    role: "On Leave",
    initials: "ER",
    color: "orange",
  },
  {
    name: "Marcus L.",
    role: "Out of Office",
    initials: "ML",
    color: "green",
  },
];

function DashboardCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-[var(--border-color)] ${className}`}
    >
      {children}
    </div>
  );
}

function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <DashboardCard className="p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between">
        <div
          className={`rounded-lg p-2.5 ${
            item.color === "yellow"
              ? "bg-yellow-500/10 text-yellow-500"
              : "bg-[var(--accent)]/10 text-[var(--accent)]"
          }`}
        >
          <Icon size={22} />
        </div>

        <div className="flex items-center gap-1 text-[11px] font-semibold text-[var(--text-secondary)]">
          {item.trend === "up" && (
            <TrendingUp size={14} className="text-emerald-500" />
          )}
          {item.change}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-sm text-[var(--text-secondary)]">
          {item.title}
        </p>

        <h3 className="mt-1 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {item.value}
        </h3>
      </div>
    </DashboardCard>
  );
}

function AttendanceChart() {
  return (
    <DashboardCard className="p-5 sm:p-6">
      <div className="mb-8 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[var(--text-primary)]">
            Attendance Overview
          </h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Employee attendance for the last 7 days
          </p>
        </div>

        <select className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent)]">
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
        </select>
      </div>

      <div className="relative flex h-[220px] items-end justify-between gap-3 border-b border-[var(--border-color)] px-1">
        {[25, 50, 75].map((line) => (
          <div
            key={line}
            className="absolute left-0 right-0 border-t border-dashed border-[var(--border-color)]"
            style={{ bottom: `${line}%` }}
          />
        ))}

        {attendanceData.map((item) => (
          <div
            key={item.day}
            className="relative z-10 flex h-full flex-1 flex-col items-center justify-end"
          >
            <div
              title={`${item.value}% attendance`}
              className={`w-full max-w-[65px] rounded-t-lg transition-all duration-300 ${
                item.day === "Thu"
                  ? "bg-[var(--accent)]"
                  : "bg-[#77728f]/40 hover:bg-[var(--accent)]/60"
              }`}
              style={{ height: `${item.value}%` }}
            />

            <span className="absolute -bottom-7 text-xs font-medium text-[var(--text-secondary)]">
              {item.day}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[var(--text-muted)]">
            Average attendance
          </p>
          <p className="mt-1 text-xl font-bold">84.5%</p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <span className="h-2.5 w-2.5 rounded-sm bg-[var(--accent)]" />
          Attendance percentage
        </div>
      </div>
    </DashboardCard>
  );
}

function ActivityTimeline() {
  return (
    <DashboardCard className="p-5 sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold">Activity Timeline</h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Latest organization updates
          </p>
        </div>

        <button className="rounded-lg p-2 hover:bg-[var(--bg-hover)]">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="space-y-6 rounded-xl border border-[var(--border-color)] bg-[var(--bg-hover)]/40 p-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <div key={index} className="flex gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  activity.color === "yellow"
                    ? "bg-yellow-500/15 text-yellow-500"
                    : activity.color === "red"
                    ? "bg-red-500/15 text-red-500"
                    : "bg-[var(--accent)]/15 text-[var(--accent)]"
                }`}
              >
                <Icon size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {activity.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {activity.description}
                </p>
                <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                  {activity.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardCard>
  );
}

function TeamMembers() {
  return (
    <DashboardCard className="p-5 sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold">Active Team Members</h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Your employees and their current status
          </p>
        </div>

        <button className="text-xs font-semibold text-[var(--accent)] hover:underline">
          View All
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        {teamMembers.map((member) => (
          <div
            key={member.name}
            className="flex min-w-[145px] flex-1 items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-hover)]/50 p-3"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                member.color === "pink"
                  ? "bg-pink-500/20 text-pink-400"
                  : member.color === "cyan"
                  ? "bg-cyan-500/20 text-cyan-400"
                  : member.color === "orange"
                  ? "bg-orange-500/20 text-orange-400"
                  : "bg-emerald-500/20 text-emerald-400"
              }`}
            >
              {member.initials}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold">{member.name}</p>
              <p
                className={`mt-1 text-xs ${
                  member.role === "On Leave" ||
                  member.role === "Out of Office"
                    ? "text-amber-500"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {member.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}

function AdminSuggestion() {
  return (
    <div className="flex h-full min-h-[240px] flex-col justify-center rounded-xl border border-[var(--border-color)] bg-gradient-to-br from-[var(--bg-card)] to-[var(--bg-hover)] p-6">
      <div className="mb-4 flex h-11 w-fit items-center gap-2 rounded-lg bg-[var(--accent)]/10 px-3 text-[var(--accent)]">
        <BriefcaseBusiness size={21} />
        <span className="text-sm font-bold">ERP INSIGHTS</span>
      </div>

      <h3 className="text-lg font-bold">Admin Suggestions</h3>

      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
        You have pending leave requests. Review employee requests
        and keep your organization's attendance up to date.
      </p>

      <button className="mt-6 flex w-fit items-center gap-2 text-sm font-semibold text-[var(--accent)] transition hover:gap-3">
        Review Requests
        <ArrowRight size={17} />
      </button>
    </div>
  );
}

export default function Dashboard() {
  const currentHour = new Date().getHours();

  const greeting =
    currentHour < 12
      ? "Good morning"
      : currentHour < 17
      ? "Good afternoon"
      : "Good evening";

  return (
    <div className="min-h-full space-y-7 p-5 sm:p-6 lg:p-8">

      {/* Welcome section */}
      <section>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {greeting},  👋
        </h1>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Here's what's happening in your organization today.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((item) => (
          <StatCard key={item.title} item={item} />
        ))}
      </section>

      {/* Attendance and activities */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AttendanceChart />
        </div>

        <ActivityTimeline />
      </section>

      {/* Team and suggestion */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <TeamMembers />
        </div>

        <AdminSuggestion />
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-color)] pt-5 text-center text-xs text-[var(--text-muted)]">
        © {new Date().getFullYear()} Team Sync. All rights reserved.
      </footer>
    </div>
  );
}
