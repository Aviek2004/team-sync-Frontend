import { expect, it } from "vitest";
import { employeesToCsv } from "./exportEmployees";

it("escapes quotes and stops values running as formulas", () => {
  let csv = employeesToCsv([
    {
      name: 'Ann "AJ" Jones',
      email: "=HYPERLINK(1)",
      role: "admin",
      department: "hr",
      status: "active",
      createdAt: "2026-12-30T10:00:00Z",
    },
  ]);

  expect(csv.split("\n")[1]).toBe(
    `"Ann ""AJ"" Jones","'=HYPERLINK(1)","admin","HR","active","30 Dec 2026"`,
  );
});
