import { getDepartmentLabel } from "../constants/employeeConstants";
import { formatDate } from "../../../../shared/utils/format";

// a leading = + - @ would run as a formula in Excel
const toCell = (value) => {
  let text = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
};

export const employeesToCsv = (employees) =>
  [
    ["Name", "Email", "Role", "Department", "Status", "Added On"],
    ...employees.map((employee) => [
      employee.name,
      employee.email,
      employee.role,
      getDepartmentLabel(employee.department),
      employee.status,
      formatDate(employee.createdAt),
    ]),
  ]
    .map((row) => row.map(toCell).join(","))
    .join("\n");

export const downloadEmployees = (employees) => {
  // the BOM makes Excel read names with accents correctly
  let blob = new Blob(["\uFEFF" + employeesToCsv(employees)], {
    type: "text/csv;charset=utf-8;",
  });
  let url = URL.createObjectURL(blob);
  let link = document.createElement("a");

  link.href = url;
  link.download = "employees.csv";
  link.click();
  URL.revokeObjectURL(url);
};
