import { lazy } from "react";

const Attendance = lazy(
  () => import("../../features/employee Module/attendance/ui/pages/Attendance"),
);
const MyTask = lazy(
  () => import("../../features/employee Module/MyTask/ui/pages/MyTask"),
);
const MyDocuments = lazy(
  () => import("../../features/employee Module/documents/ui/pages/MyDocuments"),
);
const Profile = lazy(
  () => import("../../features/employee Module/profile/ui/pages/Profile"),
);

export let employeeRoutes = [
  {
    path: "/home/myTask",
    element: <MyTask />,
  },

  {
    path: "/home/attendance",
    element: <Attendance />,
  },

  {
    path: "/home/my-documents",
    element: <MyDocuments />,
  },

  {
    path: "/home/profile",
    element: <Profile />,
  },
];
