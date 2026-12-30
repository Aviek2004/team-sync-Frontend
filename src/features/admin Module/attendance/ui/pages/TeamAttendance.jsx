import { useState } from "react";
import {
  CalendarCheck,
  CalendarOff,
  CalendarX,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Search,
  UserMinus,
} from "lucide-react";
import { useDayAttendance, useMarkAttendance } from "../../hooks/useDayAttendance";
import {
  formatClock,
  formatDay,
  formatWorked,
  getAttendanceStats,
} from "../../../../employee Module/attendance/utils/attendanceTime";
import AttendanceStatus from "../../../../employee Module/attendance/ui/components/AttendanceStatus";
import StatCard from "../../../employees/ui/components/StatCard";
import { getDepartmentLabel, inputClass } from "../../../employees/constants/employeeConstants";
import { useToast } from "../../../../../shared/hooks/useToast";
import Avatar from "../../../../../shared/ui/Avatar";
import ConfirmModal from "../../../../../shared/ui/ConfirmModal";
import EmptyState from "../../../../../shared/ui/EmptyState";
import ErrorState from "../../../../../shared/ui/ErrorState";
import PageLoader from "../../../../../shared/ui/PageLoader";
import { getErrorMessage } from "../../../../../shared/utils/errors";

const STATUSES = ["Present", "Late", "Absent", "Leave", "Holiday"];

const moveDay = (day, count) => {
  let date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
};

const navButton =
  "flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] transition hover:bg-[var(--bg-hover)]";

const TeamAttendance = () => {
  let notify = useToast();
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");
  const [isHolidayOpen, setIsHolidayOpen] = useState(false);

  let { data, isPending, error, refetch } = useDayAttendance(date);
  let mark = useMarkAttendance();

  let records = data?.records || [];
  let day = data?.date || date;
  let stats = getAttendanceStats(records);
  let query = search.trim().toLowerCase();
  let matches = records.filter(({ employee }) =>
    `${employee.name} ${employee.email}`.toLowerCase().includes(query),
  );
  // a holiday must not overwrite someone who did work that day
  let withoutCheckIn = records.filter((record) => !record.checkIn);

  let emptyLabel = !data
    ? ""
    : data.isDayOff
      ? "Day off"
      : day === data.today
        ? "Not checked in"
        : "No record";

  const save = (status, employees, message) =>
    mark.mutate(
      { date: day, status, employees },
      {
        onSuccess: () => {
          notify("success", message);
          setIsHolidayOpen(false);
        },
        onError: (saveError) => notify("error", getErrorMessage(saveError)),
      },
    );

  return (
    <div className="min-h-full p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <header className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-sm text-[var(--text-muted)]">
              Admin / <span className="text-[var(--accent)]">Attendance</span>
            </p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Team Attendance
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {data ? formatDay(day) : "See who is working and correct the records."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-label="Previous day"
              disabled={!data}
              onClick={() => setDate(moveDay(day, -1))}
              className={navButton}
            >
              <ChevronLeft size={18} />
            </button>
            <input
              type="date"
              aria-label="Day"
              value={day}
              onChange={(e) => setDate(e.target.value)}
              className={`${inputClass} !w-44`}
            />
            <button
              type="button"
              aria-label="Next day"
              disabled={!data}
              onClick={() => setDate(moveDay(day, 1))}
              className={navButton}
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              disabled={!withoutCheckIn.length}
              onClick={() => setIsHolidayOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] px-4 py-3 text-sm font-medium transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CalendarOff size={17} />
              Mark as holiday
            </button>
          </div>
        </header>

        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <StatCard
            title="Present"
            value={data && stats.present}
            icon={<CalendarCheck size={21} />}
            color="bg-green-500/10 text-green-500"
          />
          <StatCard
            title="Late"
            value={data && stats.late}
            icon={<Clock3 size={21} />}
            color="bg-yellow-500/10 text-yellow-500"
          />
          <StatCard
            title="Absent"
            value={data && stats.absent}
            icon={<CalendarX size={21} />}
            color="bg-red-500/10 text-red-500"
          />
          <StatCard
            title="On leave"
            value={data && stats.leave}
            icon={<UserMinus size={21} />}
            color="bg-blue-500/10 text-blue-500"
          />
        </div>

        <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]">
          <div className="relative border-b border-[var(--border-color)] p-5">
            <Search
              size={18}
              className="absolute left-9 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="search"
              aria-label="Search employees"
              placeholder="Search employees..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`${inputClass} pl-11`}
            />
          </div>

          {isPending && <PageLoader />}
          {!isPending && !data && <ErrorState error={error} onRetry={refetch} />}

          {data && !matches.length && (
            <EmptyState
              icon={<UserMinus size={26} />}
              title={query ? "No employees found" : "No active employees"}
              message={
                query
                  ? "Try another name or email."
                  : "Active accounts with the employee role appear here."
              }
            />
          )}

          {matches.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead className="bg-[var(--bg-main)] text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  <tr>
                    {["Employee", "Check in", "Check out", "Worked", "Status", "Change status"].map(
                      (title) => (
                        <th key={title} className="px-5 py-4 font-semibold">
                          {title}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {matches.map(({ employee, checkIn, checkOut, status }) => (
                    <tr key={employee._id} className="hover:bg-[var(--bg-hover)]">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar name={employee.name} src={employee.avatar} />
                          <div className="min-w-0">
                            <p className="max-w-52 truncate font-medium">{employee.name}</p>
                            <p className="text-xs text-[var(--text-muted)]">
                              {getDepartmentLabel(employee.department)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">{formatClock(checkIn, data.timeZone) || "--"}</td>
                      <td className="px-5 py-4">{formatClock(checkOut, data.timeZone) || "--"}</td>
                      <td className="px-5 py-4">{formatWorked(checkIn, checkOut) || "--"}</td>
                      <td className="px-5 py-4">
                        <AttendanceStatus status={status} emptyLabel={emptyLabel} />
                      </td>
                      <td className="px-5 py-4">
                        <select
                          aria-label={`Change status of ${employee.name}`}
                          value={status || ""}
                          disabled={mark.isPending}
                          onChange={(e) =>
                            save(
                              e.target.value,
                              [employee._id],
                              `${employee.name} is marked as ${e.target.value}`,
                            )
                          }
                          className={`${inputClass} !w-36 !py-2`}
                        >
                          <option value="" disabled>
                            Choose...
                          </option>
                          {STATUSES.map((item) => (
                            <option key={item}>{item}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {isHolidayOpen && (
        <ConfirmModal
          title="Mark as holiday?"
          message={`${formatDay(day)} becomes a holiday for ${withoutCheckIn.length} ${
            withoutCheckIn.length === 1 ? "person" : "people"
          }. Anyone who already checked in keeps their record.`}
          confirmLabel="Mark as holiday"
          pendingLabel="Saving..."
          isPending={mark.isPending}
          onConfirm={() =>
            save(
              "Holiday",
              withoutCheckIn.map((record) => record.employee._id),
              `${formatDay(day)} is marked as a holiday`,
            )
          }
          onClose={() => setIsHolidayOpen(false)}
        />
      )}
    </div>
  );
};

export default TeamAttendance;
