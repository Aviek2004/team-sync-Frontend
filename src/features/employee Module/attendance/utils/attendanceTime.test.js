import { describe, expect, it } from "vitest";
import { formatClock, formatWorked, getAttendanceStats } from "./attendanceTime";

describe("attendance time", () => {
  it("shows times on the office clock", () => {
    expect(formatClock("2026-12-30T04:05:00Z", "Asia/Kolkata")).toMatch(/^09:35/);
    expect(formatClock(null, "Asia/Kolkata")).toBeNull();
  });

  it("counts worked time only after check-out", () => {
    expect(formatWorked("2026-12-30T04:00:00Z", "2026-12-30T12:35:00Z")).toBe("8h 35m");
    expect(formatWorked("2026-12-30T04:00:00Z", null)).toBeNull();
  });

  it("leaves leave and holidays out of the rate", () => {
    let records = ["Present", "Late", "Absent", "Leave", "Holiday"].map((status) => ({ status }));
    expect(getAttendanceStats(records)).toMatchObject({ present: 2, absent: 1, late: 1, rate: "67%" });
    expect(getAttendanceStats([{ status: "Leave" }]).rate).toBe("—");
  });
});
