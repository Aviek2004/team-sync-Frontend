import { lazy } from "react";
import Home from "../../features/dashboard/ui/pages/Home";

const Chat = lazy(() => import("../../features/chats/ui/pages/Chat"));
const Setting = lazy(() => import("../../features/settings/ui/pages/Setting"));

export let commonRoutes = [
  {
    path: "",
    element: <Home />,
  },
  {
    path: "chat",
    element: <Chat />,
  },
  {
    path: "setting",
    element: <Setting />,
  },
];
