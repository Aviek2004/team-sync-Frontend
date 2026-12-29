
import { useMemo, useState } from "react";
import {
  CalendarDays,
  CalendarCheck,
  CalendarX,
  Clock3,
  TrendingUp,
  LogIn,
  LogOut,
  Timer,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Search,
  Download,
  CheckCircle2,
  AlertCircle,
  Coffee,
  CircleDot,
} from "lucide-react";

const initialAttendance = [
  {
    id: 1,
    date: "2026-12-28",
    checkIn: "09:05 AM",
    checkOut: "06:10 PM",
    workingHours: "09h 05m",
    status: "Present",
  },
  {
    id: 2,
    date: "2026-12-27",
    checkIn: "09:35 AM",
    checkOut: "06:15 PM",
    workingHours: "08h 40m",
    status: "Late",
  },
  {
    id: 3,
    date: "2026-12-26",
    checkIn: "--",
    checkOut: "--",
    workingHours: "--",
    status: "Absent",
  },
  {
    id: 4,
    date: "2026-12-25",
    checkIn: "09:00 AM",
    checkOut: "06:00 PM",
    workingHours: "09h 00m",
    status: "Present",
  },
  {
    id: 5,
    date: "2026-12-24",
    checkIn: "09:20 AM",
    checkOut: "06:05 PM",
    workingHours: "08h 45m",
    status: "Late",
  },
  {
    id: 6,
    date: "2026-12-23",
    checkIn: "09:02 AM",
    checkOut: "06:00 PM",
    workingHours: "08h 58m",
    status: "Present",
  },
];

const formatDate = (date) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getTime = () =>
  new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

const getToday = () => {
  const date = new Date();
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
};

const StatusBadge = ({ status }) => {
  const styles = {
    Present:
      "text-green-500 bg-green-500/10 border-green-500/20",
    Absent:
      "text-red-500 bg-red-500/10 border-red-500/20",
    Late:
      "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
    Leave:
      "text-blue-500 bg-blue-500/10 border-blue-500/20",
    Holiday:
      "text-purple-500 bg-purple-500/10 border-purple-500/20",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${
        styles[status] || ""
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
};

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => {
  return (
    <div className=" border border-[var(--border-color)] rounded-2xl p-5 transition-all duration-200 hover:border-[var(--tertiary)]/50">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--text-secondary)]">
            {title}
          </p>
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mt-2">
            {value}
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-2">
            {subtitle}
          </p>
        </div>

        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
};

export default function Attendance() {
  const [attendance, setAttendance] = useState(initialAttendance);
  const [selectedMonth, setSelectedMonth] = useState(
    getToday().slice(0, 7)
  );
  const [search, setSearch] = useState("");
  const [todayAttendance, setTodayAttendance] = useState({
    checkIn: null,
    checkOut: null,
  });

  const today = getToday();

  const todayRecord = attendance.find(
    (item) => item.date === today
  );

  const isCheckedIn = Boolean(
    todayAttendance.checkIn || todayRecord?.checkIn !== undefined &&
    todayRecord?.checkIn !== "--"
  );

  const isCheckedOut = Boolean(
    todayAttendance.checkOut || todayRecord?.checkOut !== undefined &&
    todayRecord?.checkOut !== "--"
  );

  const checkInTime =
    todayAttendance.checkIn || todayRecord?.checkIn || null;

  const checkOutTime =
    todayAttendance.checkOut || todayRecord?.checkOut || null;

  const filteredAttendance = useMemo(() => {
    return attendance
      .filter((item) => item.date.startsWith(selectedMonth))
      .filter((item) => {
        const query = search.toLowerCase();

        return (
          item.status.toLowerCase().includes(query) ||
          formatDate(item.date).toLowerCase().includes(query)
        );
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [attendance, selectedMonth, search]);

  const stats = useMemo(() => {
    const records = attendance.filter(
      (item) => item.date.startsWith(selectedMonth)
    );

    const present = records.filter(
      (item) => ["Present", "Late"].includes(item.status)
    ).length;

    const absent = records.filter(
      (item) => item.status === "Absent"
    ).length;

    const late = records.filter(
      (item) => item.status === "Late"
    ).length;

    const total = records.length;

    return {
      present,
      absent,
      late,
      rate: total ? Math.round((present / total) * 100) : 0,
    };
  }, [attendance, selectedMonth]);

  const handleCheckIn = () => {
    if (isCheckedIn) return;

    const time = getTime();

    setTodayAttendance({
      checkIn: time,
      checkOut: null,
    });

    setAttendance((prev) => [
      {
        id: Date.now(),
        date: today,
        checkIn: time,
        checkOut: "--",
        workingHours: "In progress",
        status: "Present",
      },
      ...prev.filter((item) => item.date !== today),
    ]);
  };

  const handleCheckOut = () => {
    if (!isCheckedIn || isCheckedOut) return;

    const time = getTime();

    setTodayAttendance((prev) => ({
      ...prev,
      checkOut: time,
    }));

    setAttendance((prev) =>
      prev.map((item) =>
        item.date === today
          ? {
              ...item,
              checkOut: time,
              workingHours: "Completed",
            }
          : item
      )
    );
  };

  const changeMonth = (direction) => {
    const [year, month] = selectedMonth.split("-").map(Number);
    const date = new Date(year, month - 1 + direction, 1);

    setSelectedMonth(
      `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`
    );
  };

  const monthLabel = new Date(
    `${selectedMonth}-01T00:00:00`
  ).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen w-full  text-[var(--text-primary)] p-4 sm:p-6 lg:p-8">

      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] mb-2">
            <BriefcaseBusiness size={15} />
            <span>Employee Portal</span>
            <span>/</span>
            <span>Attendance</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold">
            My Attendance
          </h1>

          <p className="text-sm text-[var(--text-secondary)] mt-2">
            Track your daily attendance and working hours.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)] border border-[var(--border-color)] px-4 py-3 rounded-xl">
          <CalendarDays size={17} className="text-[var(--tertiary)]" />
          {formatDate(today)}
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">

        <StatCard
          title="Present Days"
          value={stats.present}
          subtitle="Present + late attendance"
          icon={CalendarCheck}
          color="bg-green-500/10 text-green-500"
        />

        <StatCard
          title="Absent Days"
          value={stats.absent}
          subtitle="Total absent days"
          icon={CalendarX}
          color="bg-red-500/10 text-red-500"
        />

        <StatCard
          title="Late Arrivals"
          value={stats.late}
          subtitle="Late check-in records"
          icon={Clock3}
          color="bg-yellow-500/10 text-yellow-500"
        />

        <StatCard
          title="Attendance Rate"
          value={`${stats.rate}%`}
          subtitle="Based on available records"
          icon={TrendingUp}
          color="bg-purple-500/10 text-purple-500"
        />

      </div>

      {/* CHECK IN / CHECK OUT */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-7">

        <div className="xl:col-span-2 border border-[var(--border-color)] rounded-2xl p-5 sm:p-6">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="font-semibold text-lg">
                Today's Attendance
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                Record your daily check-in and check-out.
              </p>
            </div>

            {isCheckedOut ? (
              <StatusBadge status="Present" />
            ) : isCheckedIn ? (
              <span className="flex items-center gap-2 text-xs font-semibold text-green-500">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Currently Working
              </span>
            ) : (
              <StatusBadge status="Absent" />
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

            <div className="bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl p-5">
              <div className="flex items-center gap-2 text-[var(--text-muted)] text-sm">
                <LogIn size={17} />
                Check In
              </div>

              <h3 className="text-2xl font-bold mt-3">
                {checkInTime || "--:--"}
              </h3>

              <p className="text-xs text-[var(--text-muted)] mt-2">
                {checkInTime ? "Successfully checked in" : "Not checked in yet"}
              </p>
            </div>

            <div className="bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl p-5">
              <div className="flex items-center gap-2 text-[var(--text-muted)] text-sm">
                <LogOut size={17} />
                Check Out
              </div>

              <h3 className="text-2xl font-bold mt-3">
                {checkOutTime || "--:--"}
              </h3>

              <p className="text-xs text-[var(--text-muted)] mt-2">
                {checkOutTime ? "Successfully checked out" : "Not checked out yet"}
              </p>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row gap-3">

            <button
              onClick={handleCheckIn}
              disabled={isCheckedIn}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-sm bg-[var(--tertiary)] text-[#16121f] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <LogIn size={18} />
              {isCheckedIn ? "Already Checked In" : "Check In"}
            </button>

            <button
              onClick={handleCheckOut}
              disabled={!isCheckedIn || isCheckedOut}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-sm border border-[var(--border-color)] bg-[var(--bg-main)] hover:bg-[var(--hover-bg)] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <LogOut size={18} />
              {isCheckedOut ? "Already Checked Out" : "Check Out"}
            </button>

          </div>
        </div>

        {/* WORKING STATUS */}
        <div className="border border-[var(--border-color)] rounded-2xl p-5 sm:p-6">

          <div className="flex items-center gap-2 mb-5">
            <Timer size={19} className="text-[var(--tertiary)]" />
            <h2 className="font-semibold text-lg">
              Working Status
            </h2>
          </div>

          <div className="flex flex-col items-center justify-center py-5">

            <div className="w-20 h-20 rounded-full border-4 border-[var(--tertiary)]/30 flex items-center justify-center mb-4">
              <Clock3 size={32} className="text-[var(--tertiary)]" />
            </div>

            <h3 className="text-2xl font-bold">
              {isCheckedOut
                ? "Completed"
                : isCheckedIn
                  ? "In Progress"
                  : "Not Started"}
            </h3>

            <p className="text-xs text-[var(--text-muted)] mt-2">
              {isCheckedIn
                ? "Your attendance session is active."
                : "Waiting for your check-in."}
            </p>

          </div>

          <div className="border-t border-[var(--border-color)] pt-4 space-y-3">

            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)]">
                Attendance Date
              </span>
              <span className="font-medium">{formatDate(today)}</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)]">
                Check-in Status
              </span>
              <span className={isCheckedIn ? "text-green-500" : "text-yellow-500"}>
                {isCheckedIn ? "Completed" : "Pending"}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)]">
                Check-out Status
              </span>
              <span className={isCheckedOut ? "text-green-500" : "text-yellow-500"}>
                {isCheckedOut ? "Completed" : "Pending"}
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* ATTENDANCE HISTORY */}
      <div className="border border-[var(--border-color)] rounded-2xl overflow-hidden">

        {/* TABLE HEADER */}
        <div className="p-5 sm:p-6 border-b border-[var(--border-color)]">

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

            <div>
              <h2 className="text-lg font-semibold">
                Attendance History
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                View and track your previous attendance records.
              </p>
            </div>

            <button
              onClick={() => window.print()}
              className="flex items-center justify-center gap-2 border border-[var(--border-color)] rounded-lg px-4 py-2.5 text-sm hover:bg-[var(--hover-bg)] transition-all"
            >
              <Download size={16} />
              Export / Print
            </button>

          </div>

          {/* FILTERS */}
          <div className="flex flex-col sm:flex-row gap-3 mt-5">

            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />

              <input
                type="text"
                placeholder="Search date or status..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--tertiary)] transition-all"
              />
            </div>

            <div className="flex items-center gap-2 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl px-3">

              <button
                onClick={() => changeMonth(-1)}
                className="p-1.5 hover:bg-[var(--hover-bg)] rounded-lg"
                aria-label="Previous month"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="text-sm font-medium min-w-32 text-center">
                {monthLabel}
              </span>

              <button
                onClick={() => changeMonth(1)}
                disabled={selectedMonth >= today.slice(0, 7)}
                className="p-1.5 hover:bg-[var(--hover-bg)] rounded-lg disabled:opacity-30"
                aria-label="Next month"
              >
                <ChevronRight size={18} />
              </button>

            </div>

          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px] text-left">

            <thead>
              <tr className="bg-[var(--bg-main)] text-[var(--text-secondary)] text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Check In</th>
                <th className="px-6 py-4 font-semibold">Check Out</th>
                <th className="px-6 py-4 font-semibold">Working Hours</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--border-color)]">

              {filteredAttendance.length > 0 ? (
                filteredAttendance.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[var(--hover-bg)] transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium">
                      {formatDate(item.date)}
                      {item.date === today && (
                        <span className="ml-2 text-[10px] text-[var(--tertiary)]">
                          TODAY
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4 text-sm text-[var(--text-secondary)]">
                      {item.checkIn}
                    </td>

                    <td className="px-6 py-4 text-sm text-[var(--text-secondary)]">
                      {item.checkOut}
                    </td>

                    <td className="px-6 py-4 text-sm">
                      {item.workingHours}
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <CalendarX
                      size={35}
                      className="mx-auto mb-3 text-[var(--text-muted)]"
                    />
                    <p className="font-medium text-sm">
                      No attendance records found
                    </p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">
                      Try changing the month or search keyword.
                    </p>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* TABLE FOOTER */}
        <div className="px-5 sm:px-6 py-4 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-2">

          <p className="text-xs text-[var(--text-muted)]">
            Showing {filteredAttendance.length} attendance records
          </p>

          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <CircleDot size={13} className="text-green-500" />
            Present

            <CircleDot size={13} className="text-yellow-500 ml-2" />
            Late

            <CircleDot size={13} className="text-red-500 ml-2" />
            Absent
          </div>

        </div>

      </div>

    </div>
  );
}
