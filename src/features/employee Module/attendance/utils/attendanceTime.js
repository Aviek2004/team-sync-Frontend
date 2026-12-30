// a day such as "2026-12-30" has no time zone, so it is read as local midnight
export const formatDay = (day) =>
  new Date(`${day}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

// times are shown on the office clock, like the server counts them
export const formatClock = (time, timeZone) =>
  time
    ? new Date(time).toLocaleTimeString("en-IN", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

export const formatWorked = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return null;
  let minutes = Math.floor((new Date(checkOut) - new Date(checkIn)) / 60000);
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
};

// leave and holidays count neither for nor against the rate
export const getAttendanceStats = (records) => {
  const count = (...statuses) =>
    records.filter((record) => statuses.includes(record.status)).length;

  let present = count("Present", "Late");
  let absent = count("Absent");

  return {
    present,
    absent,
    late: count("Late"),
    leave: count("Leave"),
    rate:
      present + absent ? `${Math.round((present / (present + absent)) * 100)}%` : "—",
  };
};
