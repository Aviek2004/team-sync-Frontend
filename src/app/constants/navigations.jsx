import {
  Building,
  File,
  LayoutDashboard,
  List,
  MessageCircle,
  CalendarCheck,
  Users,
  Settings,
  UserPen,
} from "lucide-react";

export let employeeNavigation = [
  {
    path: "/home",
    title: "Dashboard",
    icon: <LayoutDashboard />,
  },
  {
    path: "/home/myTask",
    title: "My Tasks",
    icon: <List />,
  },
  {
    path: "/home/chat",
    title: "Chats",
    icon: <MessageCircle />,
  },
  {
    path: "/home/attendance",
    title: "Attendance",
    icon: <CalendarCheck />,
  },
  {
    path: "/home/my-documents",
    title: "Documents",
    icon: <File />,
  },
  {
    path: "/home/profile",
    title: "Profile",
    icon: <UserPen />,
  },
  {
    path: "/home/setting",
    title: "Settings",
    icon: <Settings />,
  },
];

export let adminNavigation = [
  {
    path: "/home",
    title: "Dashboard",
    icon: <LayoutDashboard />,
  },
  {
    path: "/home/task",
    title: "Tasks",
    icon: <List />,
  },
  {
    path: "/home/chat",
    title: "Chats",
    icon: <MessageCircle />,
  },
  {
    path: "/home/department",
    // other pages that belong to this item
    relatedPaths: ["/home/all-departments"],
    title: "Departments",
    icon: <Building />,
  },
  {
    path: "/home/employee",
    relatedPaths: ["/home/add-employee"],
    title: "Employees",
    icon: <Users />,
  },
  {
    path: "/home/team-attendance",
    title: "Attendance",
    icon: <CalendarCheck />,
  },
  {
    path: "/home/document",
    title: "Documents",
    icon: <File />,
  },
  {
    path: "/home/setting",
    title: "Settings",
    icon: <Settings />,
  },
];
