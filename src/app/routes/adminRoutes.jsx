import { lazy } from "react";

const AllDepartment = lazy(
  () => import("../../features/admin Module/departments/ui/pages/AllDepartment"),
);
const Department = lazy(
  () => import("../../features/admin Module/departments/ui/pages/Department"),
);
const Document = lazy(
  () => import("../../features/admin Module/documents/ui/pages/Document"),
);
const AddEmployee = lazy(
  () => import("../../features/admin Module/employees/ui/pages/AddEmployee"),
);
const Employee = lazy(
  () => import("../../features/admin Module/employees/ui/pages/Employee"),
);
const Task = lazy(() => import("../../features/admin Module/tasks/ui/pages/Task"));

const TeamAttendance = lazy(
  () => import("../../features/admin Module/attendance/ui/pages/TeamAttendance"),
);

export let adminRoutes = [
  {
    path: "/home/employee",
    element: <Employee />,
  },
  {
    path: "/home/add-employee",
    element: <AddEmployee />,
  },
  {
    path: "/home/task",
    element: <Task />,
  },
  {
    path: "/home/department",
    element: <Department />,
  },
  {
    path: "/home/all-departments",
    element: <AllDepartment />,
  },
  {
    path: "/home/document",
    element: <Document />,
  },
  {
    path: "/home/team-attendance",
    element: <TeamAttendance />,
  },
];
